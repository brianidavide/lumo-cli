import { mkdir, mkdtemp, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import { afterEach, beforeEach, describe, expect, it } from 'vitest';

import { Agent, type AgentEvent, type ApprovalRequest } from '../src/agent/agent.js';
import { agentDirs, loadAgents, parseAgentFile, routeModel } from '../src/agent/subagents.js';
import { LumoApi } from '../src/auth/api.js';
import { saveSession } from '../src/auth/session.js';
import { installMockLumo, sse, tempConfigHome } from './helpers/mock-lumo.js';

let cwd: string;
let mock: ReturnType<typeof installMockLumo> | undefined;
const call = (id: string, name: string, args: object) =>
    sse([{ choices: [{ delta: { tool_calls: [{ index: 0, id, type: 'function', function: { name, arguments: JSON.stringify(args) } }] } }] }]);
const say = (t: string) => sse([{ choices: [{ delta: { content: t } }] }]);
const toolNames = (body: any) => (body.tools ?? []).map((t: any) => t.function?.name ?? t.name);

beforeEach(async () => {
    await tempConfigHome();
    cwd = await mkdtemp(join(tmpdir(), 'lumo-sub-'));
    await saveSession({ uid: 'u', accessToken: 'at', refreshToken: 'rt', expiresAt: new Date(Date.now() + 3600_000).toISOString(), createdAt: new Date().toISOString() });
    await mkdir(join(cwd, '.lumo', 'agents'), { recursive: true });
    await writeFile(
        join(cwd, '.lumo', 'agents', 'research.md'),
        '---\nname: research\ndescription: Collect sources.\nmodel: haiku\ndisallowedTools: Write, Edit, Agent, Task\n---\nCollect sources and list every URL.\n'
    );
    await writeFile(join(cwd, '.lumo', 'agents', 'reader.md'), '---\nname: reader\ndescription: Reads files.\nmodel: lumo-lite\ntools: Read, Glob\n---\nRead only.\n');
});
afterEach(() => {
    mock?.restore();
    mock = undefined;
});

describe('agent definitions', () => {
    it('parses Claude Code agent files', () => {
        expect(parseAgentFile('---\nname: x\ndescription: d\nmodel: opus\neffort: high\ntools: [Read, "Bash"]\n---\nBody', 'f', 'x')).toMatchObject({
            name: 'x',
            model: 'opus',
            effort: 'high',
            tools: ['Read', 'Bash'],
            instructions: 'Body',
        });
    });

    it('routes models: explicit Lumo model, agentModels table, otherwise inherit', async () => {
        const [reader, research] = await loadAgents(agentDirs(cwd));
        const parent = { model: 'lumo-max' as const, reasoning: false };
        expect(routeModel(reader, {}, parent)).toMatchObject({ model: 'lumo-lite', via: 'agent file' });
        expect(routeModel(research, {}, parent)).toMatchObject({ model: 'lumo-max', via: 'haiku → inherit (no agentModels entry)' });
        expect(routeModel(research, { haiku: { model: 'lumo-lite', reasoning: true } }, parent)).toMatchObject({ model: 'lumo-lite', reasoning: true });
    });
});

describe('delegate', () => {
    async function parent(approve?: (r: ApprovalRequest) => Promise<boolean>) {
        return new Agent({
            api: await LumoApi.fromStoredSession(),
            cwd,
            model: 'lumo-max',
            reasoning: false,
            mode: approve ? 'ask' : 'yolo',
            webSearch: false,
            images: false,
            clientType: 'frontend',
            agents: await loadAgents(agentDirs(cwd)),
            agentModels: { haiku: { model: 'lumo-lite' } },
            ...(approve ? { approve } : {}),
        });
    }

    it('runs the sub-agent with its role, model and tool limits, and returns its report', async () => {
        mock = installMockLumo([
            call('p1', 'delegate', { description: 'trova fonti', prompt: 'Trova fonti su X', subagent_type: 'research' }),
            say('Fonti: https://a.example'), // sub-agent
            say('Ecco le fonti.'), // parent
        ]);
        const events: AgentEvent[] = [];
        const text = await (await parent()).run('ricerca X', (e) => events.push(e));
        expect(text).toBe('Ecco le fonti.');
        const chats = mock.requests.filter((r) => r.url.endsWith('/chat/completions'));
        expect(toolNames(chats[0]!.body)).toContain('delegate');
        expect(chats[1]!.body.model).toBe('lumo-lite');
        const subTools = toolNames(chats[1]!.body);
        expect(subTools).not.toContain('delegate');
        expect(subTools).not.toContain('write_file');
        expect(subTools).not.toContain('edit');
        expect(subTools).toContain('read_file');
        const result = events.find((e) => e.type === 'tool_result') as Extract<AgentEvent, { type: 'tool_result' }>;
        expect(result.content).toContain('Fonti: https://a.example');
        expect(result.content).toContain('[sub-agent research: 1 step, model lumo-lite]');
        expect(events.some((e) => e.type === 'subagent' && e.name === 'research')).toBe(true);
    });

    it('allow-lists tools and labels approvals with the role', async () => {
        mock = installMockLumo([
            call('p1', 'delegate', { description: 'leggi', prompt: 'scrivi x', subagent_type: 'reader' }),
            call('s1', 'run_shell_command', { command: 'ls' }), // not offered to reader -> unknown tool for it
            say('non posso'),
            say('ok'),
        ]);
        const asked: string[] = [];
        await (await parent(async (r) => (asked.push(r.summary), true))).run('vai', () => {});
        const chats = mock.requests.filter((r) => r.url.endsWith('/chat/completions'));
        expect(toolNames(chats[1]!.body).sort()).toEqual(['glob', 'proton_info', 'read_file'].sort());
        expect(asked).toEqual([]);
    });

    it('rejects an unknown role and is not offered without agents', async () => {
        mock = installMockLumo([call('p1', 'delegate', { description: 'x', prompt: 'y', subagent_type: 'nope' }), say('ok')]);
        const results: string[] = [];
        await (await parent()).run('vai', (e) => e.type === 'tool_result' && results.push(e.content));
        expect(results[0]).toContain('Unknown subagent_type "nope"');

        mock.restore();
        mock = installMockLumo([say('ok')]);
        await new Agent({ api: await LumoApi.fromStoredSession(), cwd, model: 'lumo-max', reasoning: false, mode: 'yolo', webSearch: false, images: false, clientType: 'frontend' }).run('x', () => {});
        expect(toolNames(mock.requests[0]!.body)).not.toContain('delegate');
    });
});
