/**
 * Sub-agents in Claude Code's format: `agents/<name>.md` with frontmatter `name`, `description`,
 * `model` (haiku | sonnet | opus | inherit | a Lumo model), `effort`, `tools`, `disallowedTools`, and the
 * role's instructions as body. Lumo hands work to one with the `delegate` tool (Claude Code's
 * `Agent`/`Task`); the sub-agent runs its own loop and its final answer is the tool result.
 *
 * Model routing: Claude names (haiku/sonnet/opus) map through DEFAULT_AGENT_MODELS, chosen from the
 * benchmark in docs/benchmark-modelli.md (issue #34); `agentModels` in settings.json overrides it.
 *
 * Folders: <cwd>/.lumo/agents, ~/.config/lumo-cli/agents, plus plugin agents.
 */
import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';

import { configDir } from '../config.js';
import { parseEffort, type ReasoningEffort } from '../lumo/body.js';
import { MODELS, type FunctionTool, type ModelChoice } from '../lumo/types.js';
import { parseSkillMarkdown } from './skills.js';

export interface AgentDefinition {
    name: string;
    description: string;
    /** As written in the file (haiku, opus, inherit, lumo-max, ...). */
    model?: string;
    effort?: string;
    /** Claude Code tool names; undefined = all. */
    tools?: string[];
    disallowedTools?: string[];
    instructions: string;
    source: string;
}

export interface ModelRoute {
    model?: ModelChoice;
    reasoning?: boolean;
}

/** settings.json `agentModels`: {"haiku": {"model": "lumo-lite", "reasoning": false}, ...}. */
export type AgentModelTable = Record<string, ModelRoute>;

/**
 * From the benchmark of 12/12/2026 (docs/benchmark-modelli.md), whose tasks were too easy to tell lite from max. `opus` marks
 * the roles that judge and decide: it thinks, since reasoning at full effort is what raised the grade most (26-27/12/2026).
 */
export const DEFAULT_AGENT_MODELS: AgentModelTable = {
    haiku: { model: 'lumo-lite', reasoning: false },
    sonnet: { model: 'lumo-lite', reasoning: true },
    opus: { model: 'lumo-max', reasoning: true },
};

export const DELEGATE_TOOL_NAME = 'delegate';

const list = (v: string | undefined) =>
    v
        ? v
              .replace(/^\[|\]$/g, '')
              .split(',')
              .map((x) => x.trim().replace(/^["']|["']$/g, ''))
              .filter(Boolean)
        : undefined;

export function parseAgentFile(text: string, source: string, fallbackName: string): AgentDefinition | undefined {
    const { frontmatter: fm, body } = parseSkillMarkdown(text);
    const name = (fm.name || fallbackName).trim();
    if (!name || !body) return undefined;
    const tools = list(fm.tools);
    const disallowed = list(fm.disallowedTools);
    return {
        name,
        description: (fm.description ?? '').trim(),
        ...(fm.model ? { model: fm.model.trim() } : {}),
        ...(fm.effort ? { effort: fm.effort.trim() } : {}),
        ...(tools ? { tools } : {}),
        ...(disallowed ? { disallowedTools: disallowed } : {}),
        instructions: body,
        source,
    };
}

export function agentDirs(cwd: string): string[] {
    return [join(cwd, '.lumo', 'agents'), join(configDir(), 'agents')];
}

/** Agents from folders; the first one wins on a name clash. `prefix` namespaces plugin agents. */
export async function loadAgents(dirs: string[], prefix = ''): Promise<AgentDefinition[]> {
    const out = new Map<string, AgentDefinition>();
    for (const dir of dirs) {
        let names: string[];
        try {
            names = (await readdir(dir)).filter((n) => n.endsWith('.md')).sort();
        } catch {
            continue;
        }
        for (const n of names) {
            const file = join(dir, n);
            const def = parseAgentFile(await readFile(file, 'utf8'), file, n.slice(0, -3));
            if (!def) continue;
            const name = prefix ? `${prefix}:${def.name}` : def.name;
            if (!out.has(name)) out.set(name, { ...def, name });
        }
    }
    return [...out.values()];
}

/** Claude Code's levels in Lumo's three. */
const roleEffort = (text: string | undefined): ReasoningEffort | undefined => parseEffort({ low: 'medium', xhigh: 'max' }[text ?? ''] ?? text);

/** Model, reasoning and effort for a sub-agent. An effort in its file means that it thinks. */
export function routeModel(def: AgentDefinition | undefined, table: AgentModelTable, parent: { model: ModelChoice; reasoning: boolean }) {
    const route = modelRoute(def, table, parent);
    const effort = roleEffort(def?.effort?.toLowerCase());
    return effort ? { ...route, reasoning: true, effort } : { ...route, effort };
}

/** Explicit Lumo model, then the table, then the parent's. */
function modelRoute(def: AgentDefinition | undefined, table: AgentModelTable, parent: { model: ModelChoice; reasoning: boolean }) {
    // A row for this agent by name (a plugin's .lumo-plugin agentModels, or the user's) comes first.
    const own = def ? table[def.name] : undefined;
    if (own) return { model: own.model ?? parent.model, reasoning: own.reasoning ?? parent.reasoning, via: `agentModels["${def!.name}"]` };
    const wanted = def?.model?.toLowerCase();
    if (wanted && (MODELS as readonly string[]).includes(wanted)) return { model: wanted as ModelChoice, reasoning: parent.reasoning, via: 'agent file' };
    const row = wanted && wanted !== 'inherit' ? table[wanted] : undefined;
    if (row) return { model: row.model ?? parent.model, reasoning: row.reasoning ?? parent.reasoning, via: `agentModels.${wanted}` };
    return { model: parent.model, reasoning: parent.reasoning, via: wanted && wanted !== 'inherit' ? `${wanted} → inherit (no agentModels entry)` : 'inherit' };
}

export function delegateToolDefinition(agents: AgentDefinition[]): FunctionTool {
    const catalogue = agents.map((a) => `- ${a.name}: ${a.description.replace(/\s+/g, ' ').slice(0, 300)}`).join('\n');
    return {
        type: 'function',
        function: {
            name: DELEGATE_TOOL_NAME,
            description:
                'Hand a self-contained task to a sub-agent that works in its own clean context with the same tools on this ' +
                'machine, and get back its final report. Use it for independent work (research, a separate part of a task, a ' +
                'review) when its role fits; give it everything it needs in the prompt, since it sees nothing of this ' +
                'conversation. Each sub-agent step uses one Lumo message, so do not delegate what you can do in a few steps.\n' +
                `Roles (subagent_type):\n- general-purpose: any multi-step task\n${catalogue}`,
            parameters: {
                type: 'object',
                properties: {
                    description: { type: 'string', description: 'A short (3-5 word) description of the task.' },
                    prompt: { type: 'string', description: 'The full task for the sub-agent.' },
                    subagent_type: { type: 'string', description: 'The role, from the list. Default: general-purpose.' },
                },
                required: ['description', 'prompt'],
                additionalProperties: false,
            },
        },
    };
}
