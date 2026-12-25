import { mkdtemp, writeFile } from 'node:fs/promises';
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
    // The review has its own tests (review.test.ts): here it would take the mocked replies.
    process.env.LUMO_CLI_REVIEW = 'off';
    cwd = await mkdtemp(join(tmpdir(), 'lumo-guard-'));
    await saveSession({ uid: 'u', accessToken: 'at', refreshToken: 'rt', expiresAt: new Date(Date.now() + 3600_000).toISOString(), createdAt: new Date().toISOString() });
});
afterEach(() => {
    delete process.env.LUMO_CLI_REVIEW;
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
    it('does not run the third identical call, and after a loop answers without tools', async () => {
        mock = installMockLumo([...Array.from({ length: 4 }, (_, i) => call(`c${i}`, 'list_directory', { path: '.' })), say('Non riesco a leggere la cartella.')]);
        const notices: string[] = [];
        const a = await agent();
        const text = await a.run('lavora', (e) => e.type === 'notice' && notices.push(e.message));
        expect(chats()).toHaveLength(5);
        expect(text).toBe('Non riesco a leggere la cartella.');
        // The meter closes each step's last result; apart from it, the second call gets no note.
        const results = a.turns.filter((t) => t.role === 'tool_result').map((t) => t.content.replace(/\n\n\[lumo-cli: context about [^\]]*\]$/, ''));
        expect(results[1]).not.toContain('[lumo-cli:');
        expect(results[2]).toMatch(/^\[lumo-cli: not run: this exact call already gave the same result 2 times/);
        expect(notices.some((n) => n.includes('writes its answer without tools'))).toBe(true);
        expect(chats()[4]!.body.tools ?? []).toEqual([]);
        expect(a.turns.some((t) => t.role === 'user' && t.content.includes('tools are now off'))).toBe(true);
    });

    it('after the first blocked call the tools stay on, and the block quotes the earlier result', async () => {
        await writeFile(join(cwd, 'x.txt'), 'x');
        mock = installMockLumo([
            ...Array.from({ length: 3 }, (_, i) => call(`c${i}`, 'list_directory', { path: '.' })),
            call('c3', 'read_file', { file_path: 'x.txt' }),
            say('Fatto.'),
        ]);
        const a = await agent({ lookCheck: false });
        expect(await a.run('lavora', () => {})).toBe('Fatto.');
        const results = a.turns.filter((t) => t.role === 'tool_result').map((t) => t.content);
        expect(results[2]).toMatch(/same result 2 times in the last steps, which was:\n.*x\.txt/);
        expect(results[3]).toContain('x');
        expect(a.turns.some((t) => t.role === 'user' && t.content.includes('tools are now off'))).toBe(false);
    });

    it('the same call after a change is not a loop, however often it comes', async () => {
        const edit = (i: number) => call(`e${i}`, 'write_file', { file_path: 'pagina.txt', content: `versione ${i}` });
        mock = installMockLumo([...Array.from({ length: 5 }, (_, i) => [edit(i), call(`l${i}`, 'list_directory', { path: '.' })]).flat(), say('Fatto.')]);
        const a = await agent({ lookCheck: false });
        expect(await a.run('lavora', () => {})).toBe('Fatto.');
        expect(a.turns.some((t) => t.content.includes('not run: this exact call'))).toBe(false);
    });

    it('two calls that alternate with the same results are a loop', async () => {
        const pair = (i: number) => [call(`w${i}`, 'write_file', { file_path: 'x.txt', content: 'x' }), call(`l${i}`, 'list_directory', { path: '.' })];
        await writeFile(join(cwd, 'x.txt'), 'x');
        mock = installMockLumo([...Array.from({ length: 8 }, (_, i) => pair(i)).flat(), say('mai')]);
        const a = await agent({ lookCheck: false });
        await a.run('lavora', () => {});
        expect(a.turns.some((t) => t.content.includes('not run: this exact call'))).toBe(true);
        expect(a.turns.some((t) => t.content.includes('tools are now off'))).toBe(true);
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

describe('before the final answer', () => {
    const notes = (a: Agent) => a.turns.filter((t) => t.role === 'user' && t.content.startsWith('[lumo-cli: before this answer')).map((t) => t.content);

    it('asks once to look at a visual file made in the turn and not looked at', async () => {
        await writeFile(join(cwd, 'old.html'), '<p>old</p>');
        mock = installMockLumo([call('c1', 'write_file', { file_path: 'chart.svg', content: '<svg xmlns="http://www.w3.org/2000/svg"/>' }), say('Fatto, il grafico è perfetto.'), say('Fatto: chart.svg (non controllato a vista).')]);
        const a = await agent();
        expect(await a.run('fai un grafico', () => {})).toBe('Fatto: chart.svg (non controllato a vista).');
        const [note] = notes(a);
        expect(note).toContain('chart.svg');
        expect(note).not.toContain('old.html');
        expect(notes(a)).toHaveLength(1);
    });

    it('names files the answer mentions that were not written, only when the turn wrote files', async () => {
        mock = installMockLumo([call('c1', 'write_file', { file_path: 'note.txt', content: 'x' }), say('Ho salvato report.pdf e note.txt.'), say('Ho salvato note.txt.')]);
        const a = await agent();
        await a.run('scrivi', () => {});
        expect(notes(a)[0]).toMatch(/names files that do not exist: report\.pdf\./);
        mock.restore();
        mock = installMockLumo([say('Apri index.html nel browser.')]);
        const b = await agent();
        expect(await b.run('come apro un sito?', () => {})).toBe('Apri index.html nel browser.');
        expect(notes(b)).toHaveLength(0);
    });

    it('does not take names of software such as Node.js for missing files', async () => {
        mock = installMockLumo([call('c1', 'write_file', { file_path: 'node-lts.md', content: 'x' }), say('Scritto node-lts.md: consiglio Node.js 26, non Vue.js.')]);
        const a = await agent();
        expect(await a.run('scrivi', () => {})).toBe('Scritto node-lts.md: consiglio Node.js 26, non Vue.js.');
        expect(notes(a)).toHaveLength(0);
        mock.restore();
        mock = installMockLumo([call('c1', 'write_file', { file_path: 'a.txt', content: 'x' }), say('Ho scritto `Server.js`.'), say('Ho scritto a.txt.')]);
        const b = await agent();
        await b.run('scrivi', () => {});
        expect(notes(b)[0]).toMatch(/do not exist: Server\.js/);
        expect(notes(b)[0]).toMatch(/replaces the previous one/);
    });

    it('a local page shot in the browser counts as looked at', async () => {
        const tool = (name: string) => ({
            readOnly: true,
            definition: { type: 'function' as const, function: { name, description: '', parameters: { type: 'object', properties: {} } } },
            describe: () => name,
            run: async () => ({ content: `${name} ok` }),
        });
        const extraTools = ['mcp__browser__new_page', 'mcp__browser__take_screenshot'].map(tool);
        const page = { file_path: 'p.html', content: '<p>x</p>' };
        mock = installMockLumo([call('c1', 'write_file', page), call('c2', 'mcp__browser__new_page', { url: `file://${join(cwd, 'p.html')}` }), call('c3', 'mcp__browser__take_screenshot', {}), say('Fatto.')]);
        const a = await agent({ extraTools });
        expect(await a.run('fai una pagina', () => {})).toBe('Fatto.');
        expect(notes(a)).toHaveLength(0);
        mock.restore();
        mock = installMockLumo([call('c1', 'write_file', { ...page, content: '<p>y</p>' }), call('c2', 'mcp__browser__take_screenshot', {}), say('Fatto.'), say('Fatto, guardata.')]);
        const b = await agent({ extraTools });
        await b.run('fai una pagina', () => {});
        expect(notes(b)[0]).toContain('p.html');
    });

    it('asks to fix what the last preview measured when the file was not changed after it', async () => {
        await writeFile(join(cwd, 'dash.html'), '<p>x</p>');
        await writeFile(join(cwd, 'ok.html'), '<p>x</p>');
        const a = await agent();
        // What the preview tool reports (it needs Chrome, so its result is given here as it comes back).
        const note = (a as unknown as { noteCall: (n: string, i: Record<string, unknown>, o: { content: string }) => void }).noteCall.bind(a);
        mock = installMockLumo([say('Fatto.'), say('Fatto: le etichette restano piccole.')]);
        note('preview', { path: 'dash.html' }, { content: 'dash.html\nphone (390px): page height 800px; PROBLEMS TO FIX: 3 text element(s) shown under 12px (smallest 5px)' });
        note('preview', { path: 'ok.html' }, { content: 'ok.html\nphone (390px): page height 800px; PROBLEMS TO FIX: page too wide' });
        note('preview', { path: 'ok.html' }, { content: 'ok.html\nphone (390px): page height 800px; no width, text-size or image problem measured' });
        expect(await a.run('fai una dashboard', () => {})).toBe('Fatto: le etichette restano piccole.');
        expect(notes(a)).toHaveLength(1);
        expect(notes(a)[0]).toMatch(/measured problems you have not fixed: dash\.html \(3 text element\(s\) shown under 12px/);
        expect(notes(a)[0]).not.toContain('ok.html');
        // The next turn starts clean.
        mock.restore();
        mock = installMockLumo([say('ok')]);
        expect(await a.run('grazie', () => {})).toBe('ok');
    });

    it('asks once to write again an answer in another language than the request', async () => {
        mock = installMockLumo([say('Fix the file in place of a new call, as it does not exist. Please reference the tool documentation for further details.'), say('Ho sistemato il file e la pagina adesso funziona anche sul telefono.')]);
        const a = await agent();
        expect(await a.run('sistema la pagina che non si vede bene sul telefono e dimmi cosa hai fatto', () => {})).toBe('Ho sistemato il file e la pagina adesso funziona anche sul telefono.');
        expect(a.turns.some((t) => t.role === 'user' && t.content.includes('not in the language the user writes in'))).toBe(true);
        mock.restore();
        mock = installMockLumo([say('This is the translation of the text and it is in English for the reader.')]);
        const b = await agent();
        expect(await b.run('traduci in inglese questo testo per il lettore che non è italiano', () => {})).toMatch(/^This is/);
        expect(b.turns.some((t) => t.role === 'user' && t.content.includes('not in the language'))).toBe(false);
    });

    it('can be turned off', async () => {
        mock = installMockLumo([call('c1', 'write_file', { file_path: 'p.html', content: '<p>x</p>' }), say('fatto')]);
        const a = await agent({ lookCheck: false });
        expect(await a.run('pagina', () => {})).toBe('fatto');
    });
});

describe('working notes in the request', () => {
    it('sends the reasoning of earlier steps back to Lumo inside the messages', async () => {
        const thinkThenCall = sse([
            { choices: [{ delta: { reasoning_content: 'Prima guardo la cartella, poi scrivo.' } }] },
            { choices: [{ delta: { tool_calls: [{ index: 0, id: 'c1', type: 'function', function: { name: 'list_directory', arguments: '{"path":"."}' } }] }, finish_reason: 'tool_calls' }] },
        ]);
        mock = installMockLumo([thinkThenCall, say('Fatto.')]);
        const a = await agent({ lookCheck: false });
        expect(await a.run('lavora', () => {})).toBe('Fatto.');
        // Requests are encrypted: what goes out is checked on the turns as they are prepared.
        const sent = (a as unknown as { requestTurns: () => { role: string; content: string }[] }).requestTurns();
        expect(sent.find((t) => t.role === 'assistant')!.content).toMatch(/^\[my working notes\]\nPrima guardo la cartella, poi scrivo\.\n\[\/my working notes\]/);
        expect(sent[0]!.content).toContain('[my working notes]');
        process.env.LUMO_CLI_NOTES = 'off';
        const off = (a as unknown as { requestTurns: () => { role: string; content: string }[] }).requestTurns();
        expect(off.map((t) => t.content).join('\n')).not.toContain('Prima guardo');
        expect(off.filter((t) => t.role === 'assistant').map((t) => t.content)).toEqual(['Fatto.']);
        delete process.env.LUMO_CLI_NOTES;
    });
});

describe('browser guide', () => {
    it('comes with the first browser call only', async () => {
        const tool = (name: string) => ({
            readOnly: true,
            definition: { type: 'function' as const, function: { name, description: '', parameters: { type: 'object', properties: {} } } },
            describe: () => name,
            run: async () => ({ content: `${name} ok` }),
        });
        const extraTools = ['mcp__chrome__take_snapshot', 'mcp__chrome__click', 'mcp__chrome__navigate_page', 'mcp__notes__click'].map(tool);
        mock = installMockLumo([call('c1', 'mcp__notes__click', {}), call('c2', 'mcp__chrome__take_snapshot', {}), call('c3', 'mcp__chrome__click', {}), say('ok')]);
        const a = await agent({ extraTools, lookCheck: false });
        await a.run('apri', () => {});
        const results = a.turns.filter((t) => t.role === 'tool_result').map((t) => t.content);
        expect(results[0]).not.toContain('how to use this browser');
        expect(results[1]).toContain('how to use this browser');
        expect(results[2]).not.toContain('how to use this browser');
    });
});
