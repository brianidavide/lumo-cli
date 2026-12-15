import { mkdtemp } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import { afterEach, beforeEach, describe, expect, it } from 'vitest';

import { Agent, type AgentEvent } from '../src/agent/agent.js';
import { shellKillTool, shellOutputTool, shellTool } from '../src/agent/tools/shell.js';
import { todoTool } from '../src/agent/tools/todo.js';
import { LumoApi } from '../src/auth/api.js';
import { saveSession } from '../src/auth/session.js';
import { installMockLumo, sse, tempConfigHome } from './helpers/mock-lumo.js';

let cwd: string;
let mock: ReturnType<typeof installMockLumo> | undefined;
const call = (id: string, name: string, args: object, usage?: object) =>
    sse([{ choices: [{ delta: { tool_calls: [{ index: 0, id, type: 'function', function: { name, arguments: JSON.stringify(args) } }] } }] }, ...(usage ? [{ usage }] : [])]);
const say = (t: string) => sse([{ choices: [{ delta: { content: t } }] }]);
const chats = () => mock!.requests.filter((r) => r.url.endsWith('/chat/completions'));

beforeEach(async () => {
    await tempConfigHome();
    cwd = await mkdtemp(join(tmpdir(), 'lumo-guard-'));
    await saveSession({ uid: 'u', accessToken: 'at', refreshToken: 'rt', expiresAt: new Date(Date.now() + 3600_000).toISOString(), createdAt: new Date().toISOString() });
});
afterEach(() => {
    mock?.restore();
    mock = undefined;
});

const agent = async (extra: Partial<ConstructorParameters<typeof Agent>[0]> = {}) =>
    new Agent({ api: await LumoApi.fromStoredSession(), cwd, model: 'lumo-max', reasoning: false, mode: 'yolo', webSearch: false, images: false, clientType: 'frontend', ...extra });

describe('no fixed step limit', () => {
    it('keeps working past 60 steps until Lumo answers', async () => {
        const rounds = Array.from({ length: 70 }, (_, i) => call(`c${i}`, 'list_directory', { path: `.${'/.'.repeat(i)}` }));
        mock = installMockLumo([...rounds, say('fatto')]);
        const ends: AgentEvent[] = [];
        const text = await (await agent()).run('lavora', (e) => e.type === 'turn_end' && ends.push(e));
        expect(text).toBe('fatto');
        expect(chats()).toHaveLength(71);
        expect(ends[0]).toMatchObject({ isError: false, rounds: 71 });
    });

    it('--max-turns still sets a limit', async () => {
        mock = installMockLumo([call('a', 'list_directory', { path: '.' }), call('b', 'list_directory', { path: './.' }), say('x')]);
        const text = await (await agent({ maxRounds: 2 })).run('lavora', () => {});
        expect(text).toBe('Stopped after 2 tool rounds.');
    });
});

describe('going round in circles', () => {
    it('tells Lumo at the third identical call and result, and stops at the fifth with nobody to ask', async () => {
        mock = installMockLumo([...Array.from({ length: 6 }, (_, i) => call(`c${i}`, 'list_directory', { path: '.' })), say('mai')]);
        const notices: string[] = [];
        const a = await agent();
        const text = await a.run('lavora', (e) => e.type === 'notice' && notices.push(e.message));
        expect(chats()).toHaveLength(5);
        expect(text).toMatch(/^Stopped: Lumo repeated the same list_directory call 5 times/);
        const results = a.turns.filter((t) => t.role === 'tool_result').map((t) => t.content);
        expect(results[1]).not.toContain('[lumo-cli:');
        expect(results[2]).toContain('this exact result 3 times');
        expect(notices.some((n) => n.includes('repeated the same'))).toBe(true);
    });

    it('asks, and goes on when the user says yes', async () => {
        mock = installMockLumo([...Array.from({ length: 6 }, (_, i) => call(`c${i}`, 'list_directory', { path: '.' })), say('finito')]);
        const asked: string[] = [];
        const a = await agent({ confirmContinue: async (why) => (asked.push(why), true) });
        expect(await a.run('lavora', () => {})).toBe('finito');
        expect(asked).toHaveLength(1);
    });

    it('waiting on a background job is not a loop', async () => {
        mock = installMockLumo([...Array.from({ length: 6 }, (_, i) => call(`c${i}`, 'shell_output', { id: 'bg-none' })), say('ok')]);
        expect(await (await agent()).run('aspetta', () => {})).toBe('ok');
    });
});

describe('plan quota', () => {
    it('stops a running task when the messages left fall to the reserve, with nobody to ask', async () => {
        const low = { applied_limit_category: 'max', remaining_limits: { max: 40, lite: 900 } };
        mock = installMockLumo([call('a', 'list_directory', { path: '.' }, low), say('mai')]);
        const text = await (await agent()).run('lavora', () => {});
        expect(text).toBe('Stopped: Only 40 max messages are left in your plan, and this task is still going.');
        expect(chats()).toHaveLength(1);
    });

    it('asks once per prompt, and respects quotaReserve 0', async () => {
        const low = { applied_limit_category: 'max', remaining_limits: { max: 40 } };
        mock = installMockLumo([call('a', 'list_directory', { path: '.' }, low), call('b', 'list_directory', { path: './.' }, low), say('ok')]);
        const asked: string[] = [];
        expect(await (await agent({ confirmContinue: async (w) => (asked.push(w), true) })).run('x', () => {})).toBe('ok');
        expect(asked).toHaveLength(1);
        mock.restore();
        mock = installMockLumo([call('a', 'list_directory', { path: '.' }, low), say('ok')]);
        expect(await (await agent({ quotaReserve: 0 })).run('x', () => {})).toBe('ok');
    });
});

describe('background commands', () => {
    it('start, report output, wait for the end, and stop', async () => {
        const ctx = { cwd };
        const started = await shellTool.run({ command: 'echo uno; sleep 0.5; echo due', run_in_background: true }, ctx);
        const id = /bg-\d+/.exec(started.content)![0];
        expect(started.content).toContain('Started in the background');
        const done = await shellOutputTool.run({ id, wait_seconds: 10 }, ctx);
        expect(done.content).toMatch(/ended after \d+s, exit code 0/);
        expect(done.content).toContain('uno');
        expect(done.content).toContain('due');
        expect((await shellOutputTool.run({ id }, ctx)).content).toContain('(no new output)');

        const long = await shellTool.run({ command: 'sleep 30', run_in_background: true }, ctx);
        const id2 = /bg-\d+/.exec(long.content)![0];
        expect((await shellOutputTool.run({}, ctx)).content).toContain(`${id2}  running`);
        expect((await shellKillTool.run({ id: id2 }, ctx)).content).toContain('stopped');
        expect((await shellOutputTool.run({ id: id2 }, ctx)).content).toMatch(/ended after/);
    });

    it('a command that fails at once is reported at once', async () => {
        const r = await shellTool.run({ command: 'exit 3', run_in_background: true }, { cwd });
        expect(r.isError).toBe(true);
        expect(r.content).toContain('exit code 3');
    });
});

describe('task list', () => {
    it('shows the whole list and warns about two items in progress', async () => {
        const r = await todoTool.run(
            { todos: [{ content: 'Leggere', status: 'completed' }, { content: 'Scrivere', status: 'in_progress' }, { content: 'Provare', status: 'pending' }] },
            { cwd }
        );
        expect(r.content).toBe('☑ Leggere\n◐ Scrivere\n☐ Provare');
        const two = await todoTool.run({ todos: [{ content: 'a', status: 'in_progress' }, { content: 'b', status: 'in_progress' }] }, { cwd });
        expect(two.content).toContain('keep exactly one');
    });
});
