import { mkdir, mkdtemp, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import { afterEach, beforeEach, describe, expect, it } from 'vitest';

import { Agent, type AgentEvent, type ApprovalRequest } from '../src/agent/agent.js';
import { agentDirs, DEFAULT_AGENT_MODELS, loadAgents, parseAgentFile, routeModel } from '../src/agent/subagents.js';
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

    it('applies the effort written in the role, which then thinks', () => {
        const role = (effort?: string) => ({ name: 'r', description: '', instructions: 'x', source: 'f', model: 'haiku', ...(effort ? { effort } : {}) });
        const parent = { model: 'lumo-max' as const, reasoning: false };
        expect(routeModel(role('high'), DEFAULT_AGENT_MODELS, parent)).toMatchObject({ model: 'lumo-lite', reasoning: true, effort: 'high' });
        expect([routeModel(role('low'), {}, parent).effort, routeModel(role('xhigh'), {}, parent).effort]).toEqual(['medium', 'max']);
        expect(routeModel(role(), DEFAULT_AGENT_MODELS, parent)).toMatchObject({ reasoning: false, effort: undefined });
        expect(routeModel({ ...role(), model: 'opus' }, DEFAULT_AGENT_MODELS, parent)).toMatchObject({ model: 'lumo-max', reasoning: true });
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

    it('runs the delegations of one reply in parallel and returns results in call order', async () => {
        await writeFile(join(cwd, 'a.txt'), 'A');
        mock = installMockLumo([
            sse([
                {
                    choices: [
                        {
                            delta: {
                                tool_calls: [
                                    { index: 0, id: 'p1', type: 'function', function: { name: 'delegate', arguments: JSON.stringify({ description: 'x', prompt: 'leggi a.txt', subagent_type: 'reader' }) } },
                                    { index: 1, id: 'p2', type: 'function', function: { name: 'delegate', arguments: JSON.stringify({ description: 'y', prompt: 'leggi a.txt', subagent_type: 'reader' }) } },
                                ],
                            },
                        },
                    ],
                },
            ]),
            call('s1', 'read_file', { file_path: 'a.txt' }),
            call('s2', 'read_file', { file_path: 'a.txt' }),
            say('report'),
            say('report'),
            say('fatto'),
        ]);
        const events: AgentEvent[] = [];
        await (await parent()).run('vai', (e) => events.push(e));
        const chats = mock.requests.filter((r) => r.url.endsWith('/chat/completions'));
        // Messages are encrypted; a sub-agent's first request has just system + user. In parallel both
        // first requests come before either second one (sequential would be 2, then 4 messages).
        expect(chats.slice(1, 3).map((r) => (r.body.messages as unknown[]).length)).toEqual([2, 2]);
        expect(new Set(events.filter((e) => e.type === 'subagent').map((e) => (e as { name: string }).name))).toEqual(new Set(['reader#1', 'reader#2']));
        const results = events.filter((e) => e.type === 'tool_result') as Extract<AgentEvent, { type: 'tool_result' }>[];
        expect(results.map((r) => r.id)).toEqual(['p1', 'p2']);
        expect(results[0]!.content).toContain('[sub-agent reader#1:');
    });
});
