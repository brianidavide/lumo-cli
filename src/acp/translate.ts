/**
 * ACP (Agent Client Protocol, v1) ↔ lumo-cli: prompt content blocks into a prompt, agent events into
 * `session/update` payloads. Kept free of I/O so it can be tested on its own.
 */
import { randomUUID } from 'node:crypto';
import { relative } from 'node:path';

import type { AgentEvent, ApprovalRequest } from '../agent/agent.js';
import { toolByName } from '../agent/tools/index.js';
import type { McpServerConfig } from '../agent/mcp.js';
import type { TurnImage } from '../lumo/types.js';

/** What `session/update` carries (the subset lumo-cli sends). */
export type SessionUpdate =
    | { sessionUpdate: 'agent_message_chunk' | 'agent_thought_chunk' | 'user_message_chunk'; content: { type: 'text'; text: string } }
    | {
          sessionUpdate: 'tool_call';
          toolCallId: string;
          title: string;
          kind: ToolKind;
          status: 'pending' | 'in_progress';
          rawInput?: unknown;
          locations?: { path: string }[];
      }
    | {
          sessionUpdate: 'tool_call_update';
          toolCallId: string;
          status: 'completed' | 'failed';
          content?: ({ type: 'content'; content: { type: 'text'; text: string } } | { type: 'diff'; path: string; oldText: string | null; newText: string })[];
      }
    | { sessionUpdate: 'current_mode_update'; currentModeId: string };

type ToolKind = 'read' | 'edit' | 'delete' | 'move' | 'search' | 'execute' | 'think' | 'fetch' | 'switch_mode' | 'other';

const KINDS: Record<string, ToolKind> = {
    read_file: 'read',
    list_directory: 'read',
    glob: 'search',
    grep_search: 'search',
    write_file: 'edit',
    edit: 'edit',
    run_shell_command: 'execute',
    web_search: 'fetch',
    web_extract: 'fetch',
    delegate: 'think',
    use_skill: 'read',
    read_skill_file: 'read',
    execute_skill_script: 'execute',
    create_artifact: 'edit',
};

export function toolKind(name: string): ToolKind {
    return KINDS[name] ?? (name.startsWith('mcp__') ? 'other' : 'other');
}

function title(name: string, input: unknown): string {
    const args = (input && typeof input === 'object' ? input : {}) as Record<string, unknown>;
    const local = toolByName(name);
    if (local) return local.describe(args);
    if (name.startsWith('mcp__')) return name.slice(5).replace('__', ': ');
    if (name === 'delegate') return `delegate: ${String(args.description ?? args.subagent_type ?? '')}`;
    if (name === 'web_search') return `search: ${String(args.query ?? '')}`;
    return name;
}

function locations(input: unknown, cwd: string): { path: string }[] | undefined {
    const args = (input && typeof input === 'object' ? input : {}) as Record<string, unknown>;
    const p = args.file_path ?? args.path;
    if (typeof p !== 'string' || !p) return undefined;
    return [{ path: p.startsWith('/') ? p : `${cwd}/${p}` }];
}

/** One agent event → zero or more ACP updates. */
export function eventToUpdates(e: AgentEvent, cwd: string): SessionUpdate[] {
    switch (e.type) {
        case 'text':
            return [{ sessionUpdate: 'agent_message_chunk', content: { type: 'text', text: e.text } }];
        case 'reasoning':
            return [{ sessionUpdate: 'agent_thought_chunk', content: { type: 'text', text: e.text } }];
        case 'tool_use': {
            const loc = locations(e.input, cwd);
            return [
                {
                    sessionUpdate: 'tool_call',
                    toolCallId: e.id,
                    title: title(e.name, e.input),
                    kind: toolKind(e.name),
                    status: 'in_progress',
                    rawInput: e.input,
                    ...(loc ? { locations: loc } : {}),
                },
            ];
        }
        case 'tool_result':
            return [
                {
                    sessionUpdate: 'tool_call_update',
                    toolCallId: e.id,
                    status: e.isError ? 'failed' : 'completed',
                    content: [{ type: 'content', content: { type: 'text', text: e.content } }],
                },
            ];
        case 'image':
            return [{ sessionUpdate: 'agent_message_chunk', content: { type: 'text', text: `\n![image](${e.path})\n` } }];
        case 'notice':
            return [{ sessionUpdate: 'agent_thought_chunk', content: { type: 'text', text: `\n[${e.message}]\n` } }];
        case 'error':
            return [{ sessionUpdate: 'agent_message_chunk', content: { type: 'text', text: `\n✗ ${e.message}\n` } }];
        case 'subagent': {
            const s = e.event;
            if (s.type === 'tool_use') return [{ sessionUpdate: 'agent_thought_chunk', content: { type: 'text', text: `\n[${e.name}] ${title(s.name, s.input)}\n` } }];
            if (s.type === 'turn_end') return [{ sessionUpdate: 'agent_thought_chunk', content: { type: 'text', text: `\n[${e.name}] done in ${s.rounds} steps\n` } }];
            return [];
        }
        default:
            return [];
    }
}

/** ACP prompt content blocks → prompt text and images. */
export function promptFromBlocks(blocks: unknown[], cwd: string): { text: string; images: TurnImage[] } {
    const parts: string[] = [];
    const images: TurnImage[] = [];
    for (const b of blocks as Record<string, any>[]) {
        if (b?.type === 'text') parts.push(String(b.text ?? ''));
        else if (b?.type === 'image' && typeof b.data === 'string') images.push({ id: randomUUID(), data: b.data });
        else if (b?.type === 'resource' && b.resource) {
            const uri = String(b.resource.uri ?? '');
            const name = uri.startsWith('file://') ? relative(cwd, decodeURIComponent(uri.slice(7))) : uri;
            if (typeof b.resource.text === 'string') parts.push(`${name}:\n\`\`\`\n${b.resource.text}\n\`\`\``);
            else parts.push(`[${name}]`);
        } else if (b?.type === 'resource_link') {
            const uri = String(b.uri ?? '');
            const path = uri.startsWith('file://') ? decodeURIComponent(uri.slice(7)) : uri;
            // A file link becomes an @mention, so lumo-cli attaches the file as it does in the terminal.
            parts.push(uri.startsWith('file://') ? `@${JSON.stringify(path)}` : `[${b.name ?? uri}](${uri})`);
        }
    }
    return { text: parts.join('\n'), images };
}

/** ACP `mcpServers` (session/new, session/load) → lumo-cli's MCP config. */
export function mcpServersFromAcp(servers: unknown[]): Record<string, McpServerConfig> {
    const out: Record<string, McpServerConfig> = {};
    for (const s of servers as Record<string, any>[]) {
        if (!s?.name) continue;
        const name = String(s.name).replace(/[^a-zA-Z0-9_-]/g, '_');
        const pairs = (list: unknown) => Object.fromEntries(((list as { name: string; value: string }[]) ?? []).map((p) => [p.name, p.value]));
        if (s.type === 'http' || s.type === 'sse') out[name] = { type: s.type, url: String(s.url), headers: pairs(s.headers) } as McpServerConfig;
        else if (s.command) out[name] = { type: 'stdio', command: String(s.command), args: (s.args ?? []).map(String), env: pairs(s.env) } as McpServerConfig;
    }
    return out;
}

/** The options offered in `session/request_permission` for an approval. */
export function permissionRequest(req: ApprovalRequest, toolCallId: string, cwd: string) {
    const always = !req.reason; // always-confirmed calls get no "always"
    return {
        toolCall: {
            toolCallId,
            title: req.summary,
            kind: toolKind(req.name),
            status: 'pending' as const,
            rawInput: req.input,
            ...(req.change
                ? { content: [{ type: 'diff' as const, path: req.change.path, oldText: req.change.before, newText: req.change.after }] }
                : {}),
            ...(locations(req.input, cwd) ? { locations: locations(req.input, cwd) } : {}),
        },
        options: [
            { optionId: 'allow_once', name: 'Allow', kind: 'allow_once' as const },
            ...(always ? [{ optionId: 'allow_always', name: `Always allow ${req.name} in this session`, kind: 'allow_always' as const }] : []),
            { optionId: 'reject_once', name: req.reason ? `Reject (${req.reason})` : 'Reject', kind: 'reject_once' as const },
        ],
    };
}

export const ACP_MODES = [
    { id: 'ask', name: 'Ask', description: 'Ask before editing files or running commands' },
    { id: 'auto-edit', name: 'Auto-edit', description: 'Edit files without asking; ask before commands' },
    { id: 'yolo', name: 'Yolo', description: 'Act without asking (risky actions still need a yes)' },
    { id: 'plan', name: 'Plan', description: 'Read-only: explore and propose a plan' },
] as const;
