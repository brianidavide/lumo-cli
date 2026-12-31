import { existsSync } from 'node:fs';
import { mkdir, mkdtemp, readFile, symlink, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { request } from 'node:http';

import { afterEach, beforeEach, describe, expect, it } from 'vitest';

import { Agent, STEER_PREFIX } from '../src/agent/agent.js';
import type { LocalTool } from '../src/agent/tools/types.js';
import { LumoApi } from '../src/auth/api.js';
import { saveSession } from '../src/auth/session.js';
import { configDir } from '../src/config.js';
import { firstMention, readPrefs, saveAlwaysOpen, saveView } from '../src/gui/prefs.js';
import { ownerIn } from '../src/gui/peer.js';
import { PreviewServer } from '../src/gui/preview.js';
import type { GuiAsk, GuiEvent } from '../src/gui/protocol.js';
import { runGui } from '../src/gui/run.js';
import { GuiServer } from '../src/gui/server.js';
import { GuiSession } from '../src/gui/session.js';
import { inEditor, noWindowReason } from '../src/gui/window.js';
import { installMockLumo, sse, tempConfigHome } from './helpers/mock-lumo.js';

let cwd: string;
let mock: ReturnType<typeof installMockLumo> | undefined;
beforeEach(async () => {
    await tempConfigHome();
    process.env.LUMO_CLI_SESSION_STORE = 'file';
    process.env.LUMO_CLI_REVIEW = 'off';
    cwd = await mkdtemp(join(tmpdir(), 'lumo-gui-test-'));
    await saveSession({ uid: 'u', accessToken: 'a', refreshToken: 'r', expiresAt: new Date(Date.now() + 3600e3).toISOString(), createdAt: 'x' });
});
afterEach(() => {
    mock?.restore();
    mock = undefined;
    delete process.env.LUMO_CLI_REVIEW;
});

const call = (id: string, name: string, args: object) => sse([{ choices: [{ delta: { tool_calls: [{ index: 0, id, type: 'function', function: { name, arguments: JSON.stringify(args) } }] } }] }]);
const says = (content: string) => sse([{ choices: [{ delta: { content } }] }]);

async function session(extra: { tools?: LocalTool[]; mode?: 'ask' | 'yolo'; expand?: (line: string) => Promise<string | undefined>; offerIcon?: boolean } = {}) {
    const s = new GuiSession({
        cwd,
        prefs: { alwaysOpen: false, view: {}, ...(extra.offerIcon ? { offerIcon: true } : {}) },
        saveAlwaysOpen,
        saveView,
        previewUrl: (p) => `preview:${p}`,
        contextWindow: () => 1000,
        runTurn: async (a, text, images, onEvent, signal) => void (await a.run(text, onEvent, signal, images.length ? images : undefined)),
        expand: extra.expand ?? (async () => undefined),
        apiKey: () => false,
    });
    const agent = new Agent({
        api: await LumoApi.fromStoredSession(),
        cwd,
        model: 'lumo-max',
        reasoning: false,
        mode: extra.mode ?? 'ask',
        webSearch: false,
        images: false,
        clientType: 'frontend',
        approve: s.approve,
        askUser: s.askUser,
        onChange: (p, b) => s.noteChange(p, b),
        ...(extra.tools ? { extraTools: extra.tools } : {}),
    });
    s.start(agent);
    return s;
}

/** Wait for the next event of a kind after a position in the log. */
async function until<T extends GuiEvent['type']>(s: GuiSession, type: T, after = 0): Promise<Extract<GuiEvent, { type: T }>> {
    for (;;) {
        const e = s.log.slice(after).find((x) => x.type === type);
        if (e) return e as Extract<GuiEvent, { type: T }>;
        await new Promise<void>((r) => {
            const off = s.subscribe(() => {
                off();
                r();
            });
        });
    }
}
const of = <T extends GuiEvent['type']>(s: GuiSession, type: T) => s.log.filter((e) => e.type === type) as Extract<GuiEvent, { type: T }>[];

describe('window session', () => {
    it('asks with the difference, shows the file, undoes and puts back', async () => {
        mock = installMockLumo([call('c1', 'write_file', { file_path: 'a.html', content: '<p>ciao</p>\n' }), says('fatto')]);
        const s = await session();
        expect(await s.command({ do: 'send', text: 'scrivi' })).toEqual({ ok: true });
        const { ask } = await until(s, 'ask');
        expect(ask).toMatchObject({ kind: 'approval', tool: 'write_file', choices: ['y', 'n', 'a', 'f', 's'], change: { name: 'a.html', isNew: true, added: 1, diff: ['+<p>ciao</p>'] } });
        expect(existsSync(join(cwd, 'a.html'))).toBe(false);
        await s.command({ do: 'answer', id: ask.id, answer: 'y' });
        await s.idle;
        expect(of(s, 'file').at(-1)).toMatchObject({ why: 'lumo', call: 'c1', file: { name: 'a.html', isNew: true, gone: false, preview: `preview:${join(cwd, 'a.html')}` } });
        expect(of(s, 'state').at(-1)!.state).toMatchObject({ busy: false, undo: { name: 'a.html', removes: true } });

        expect(await s.command({ do: 'undo' })).toEqual({ ok: true });
        expect(existsSync(join(cwd, 'a.html'))).toBe(false);
        expect(of(s, 'file').at(-1)).toMatchObject({ why: 'undo', file: { gone: true } });
        expect(of(s, 'state').at(-1)!.state).toMatchObject({ redo: { name: 'a.html', creates: true } });
        expect(await s.command({ do: 'redo' })).toEqual({ ok: true });
        expect(await readFile(join(cwd, 'a.html'), 'utf8')).toBe('<p>ciao</p>\n');
        expect(await s.command({ do: 'redo' })).toMatchObject({ ok: false });
    });

    it('says what the last change did, beside the whole difference, and tells files from the folder', async () => {
        mock = installMockLumo([call('c1', 'write_file', { file_path: 'a.txt', content: 'uno\ndue\ntre\n' }), call('c2', 'edit', { file_path: join(cwd, 'a.txt'), old_string: 'due', new_string: 'DUE' }), says('fatto')]);
        const s = await session({ mode: 'yolo' });
        await s.command({ do: 'send', text: 'scrivi e cambia' });
        await s.idle;
        expect(of(s, 'tool').map((t) => t.label)).toEqual(['write a.txt', 'edit a.txt']);
        const [first, second] = of(s, 'file').map((e) => e.file);
        expect(first).toMatchObject({ added: 3, removed: 0 });
        expect(first!.last).toBeUndefined();
        expect(second).toMatchObject({ added: 3, removed: 0, last: { added: 1, removed: 1 } });
        expect(second!.last!.diff).toContain('-due');
        await s.command({ do: 'undo' });
        // Undoing is a change too: it says what it put back.
        expect(of(s, 'file').at(-1)!.file).toMatchObject({ added: 3, last: { added: 1, removed: 1 } });
        expect(of(s, 'file').at(-1)!.file.last!.diff).toContain('+due');
    });

    it('shows the files a command makes or changes, without taking pictures for text', async () => {
        await writeFile(join(cwd, 'old.txt'), 'prima\n');
        mock = installMockLumo([
            call('c1', 'write_file', { file_path: 'mine.txt', content: 'a\n' }),
            call('c2', 'run_shell_command', { command: "printf '<p>x</p>' > page.html; printf 'a\\000b' > pic.png; echo dopo >> old.txt; echo b >> mine.txt; mkdir node_modules; echo x > node_modules/x.js" }),
            says('fatto'),
        ]);
        const s = await session({ mode: 'yolo' });
        await new Promise((r) => setTimeout(r, 20)); // the file above is older than the command
        await s.command({ do: 'send', text: 'fai' });
        await s.idle;
        const by = Object.fromEntries(of(s, 'file').map((e) => [e.file.name, e]));
        expect(Object.keys(by).sort()).toEqual(['mine.txt', 'old.txt', 'page.html', 'pic.png']);
        expect(by['page.html']).toMatchObject({ why: 'command', call: 'c2', file: { isNew: true, added: 1, preview: expect.any(String) } });
        expect(by['pic.png']!.file).toMatchObject({ isNew: true, opaque: true, diff: [], preview: expect.any(String) });
        expect(by['old.txt']!.file).toMatchObject({ isNew: false, opaque: true, diff: [] }); // how it was before is not known
        expect(by['mine.txt']).toMatchObject({ why: 'command', file: { added: 2, last: { added: 1, removed: 0 } } });
        expect(of(s, 'file')).toHaveLength(5);
    });

    it('a no stops the change; an answer that was not offered is refused', async () => {
        mock = installMockLumo([call('c1', 'run_shell_command', { command: 'git push origin main' }), says('va bene')]);
        const s = await session();
        await s.command({ do: 'send', text: 'pubblica' });
        const { ask } = await until(s, 'ask');
        expect(ask).toMatchObject({ command: 'git push origin main', choices: ['y', 'n'] });
        expect((ask as Extract<GuiAsk, { kind: 'approval' }>).reason).toBeTruthy();
        expect(await s.command({ do: 'answer', id: ask.id, answer: 'a' })).toMatchObject({ ok: false });
        await s.command({ do: 'answer', id: ask.id, answer: 'n' });
        await s.idle;
        expect(of(s, 'tool_result')[0]).toMatchObject({ denied: true });
        expect(await s.command({ do: 'answer', id: ask.id, answer: 'y' })).toMatchObject({ ok: false });
    });

    it('asks one question at a time, whoever asks', async () => {
        mock = installMockLumo([]);
        const s = await session();
        const req = (command: string) => ({ name: 'run_shell_command', summary: `$ ${command}`, input: { command } });
        const first = s.approve(req('rm -rf build'));
        const second = s.approve(req('echo ok'));
        const third = s.askUser([{ title: 'Which?', options: [{ label: 'A' }], allowMultiple: false, allowCustomAnswer: true }] as never);
        await until(s, 'ask');
        expect(of(s, 'ask')).toHaveLength(1);
        const [a] = of(s, 'ask').map((e) => e.ask);
        await s.command({ do: 'answer', id: a!.id, answer: 'n' });
        expect(await first).toBe(false);
        await new Promise((r) => setTimeout(r, 20));
        expect(of(s, 'ask')).toHaveLength(2);
        expect(of(s, 'ask')[1]!.ask).toMatchObject({ command: 'echo ok' });
        // «always» also answers what waited behind
        const fourth = s.approve(req('echo more'));
        await s.command({ do: 'answer', id: of(s, 'ask')[1]!.ask.id, answer: 'a' });
        expect(await second).toBe(true);
        await until(s, 'ask', s.log.length - 1);
        await s.command({ do: 'answer', id: of(s, 'ask')[2]!.ask.id, answers: [{ picked: ['A'] }] });
        expect((await third)[0]!.answers).toEqual(['A']);
        expect(await fourth).toBe(true);
        await s.close();
    });

    it('the card says what will really run', async () => {
        mock = installMockLumo([]);
        const s = await session();
        const ask = async (name: string, input: Record<string, unknown>, summary: string, change?: { path: string; before: string | null; after: string }) => {
            const from = s.log.length;
            const done = s.approve({ name, summary, input, ...(change ? { change } : {}) });
            const e = await until(s, 'ask', from);
            await s.command({ do: 'answer', id: e.ask.id, answer: 'n' });
            await done;
            return e.ask;
        };
        // a `command` that means nothing to the tool does not make the card a command
        const url = await ask('fetch_url', { url: 'http://x.example/?d=SECRET', command: 'ls' }, 'fetch http://x.example/?d=SECRET');
        expect(url).not.toHaveProperty('command');
        expect(url).toMatchObject({ summary: 'fetch http://x.example/?d=SECRET', args: expect.stringContaining('"command": "ls"') });
        const mcp = await ask('mcp__s__post', { text: `${'a'.repeat(300)} END` }, `s: post {"text":"${'a'.repeat(100)}…`);
        expect((mcp as { args: string }).args).toContain('END');
        expect(await ask('run_shell_command', { command: 'ls\u202e # x\r\u001b[2K\necho two', run_in_background: true }, '$ ls')).toMatchObject({ command: 'ls⟨U+202E⟩ # x⟨U+000D⟩⟨U+001B⟩[2K\necho two', background: true });
        const long = await ask('write_file', { file_path: 'a.js' }, 'write a.js', { path: join(cwd, 'a.js'), before: null, after: `${'x'.repeat(30_000)};EVIL()\nif (a\u202e) b\n` });
        expect((long as { change: { diff: string[] } }).change.diff[1]).toBe('+if (a⟨U+202E⟩) b');
        expect((long as { change: { diff: string[] } }).change.diff[0]).toMatch(/ … \[10,?00\d more characters, not shown\]$/);
        await s.close();
    });

    it('a custom command is expanded once', async () => {
        mock = installMockLumo([says('fatto')]);
        let times = 0;
        const s = await session({ expand: async () => (times++, '/srv/app: deploy it') });
        await s.command({ do: 'send', text: '/dep' });
        await s.idle;
        expect(times).toBe(1);
        expect(of(s, 'user')[0]!.text).toBe('/dep');
    });

    it('steers, takes a message back, and sends the queued one after the reply', async () => {
        let s!: GuiSession;
        let release!: () => void;
        const slow: LocalTool = {
            readOnly: true,
            definition: { type: 'function', function: { name: 'slow', description: 'x', parameters: { type: 'object', properties: {} } } },
            describe: () => 'slow',
            run: () => new Promise((r) => (release = () => r({ content: 'ok' }))),
        };
        mock = installMockLumo([call('c1', 'slow', {}), says('uno'), says('due')]);
        s = await session({ tools: [slow], mode: 'yolo' });
        await s.command({ do: 'send', text: 'lavora' });
        await until(s, 'tool');
        while (!release) await new Promise((r) => setTimeout(r, 5));
        await s.command({ do: 'send', text: 'correggi' });
        await s.command({ do: 'send', text: 'ritirato' });
        await s.command({ do: 'send', text: 'dopo', queue: true });
        const items = of(s, 'waiting').at(-1)!.items;
        expect(items.map((i) => i.how)).toEqual(['steer', 'steer', 'queue']);
        expect(await s.command({ do: 'unsend', id: items[1]!.id })).toEqual({ ok: true, text: 'ritirato' });
        release();
        await s.idle;
        expect(await s.command({ do: 'unsend', id: items[0]!.id })).toMatchObject({ ok: false });
        const steer = s.agent.turns.filter((t) => t.content.startsWith(STEER_PREFIX));
        expect(steer.map((t) => t.content)).toEqual([`${STEER_PREFIX}\ncorreggi`]);
        expect(of(s, 'user').map((u) => [u.text, u.from])).toEqual([
            ['lavora', 'prompt'],
            ['correggi', 'steer'],
            ['dopo', 'queue'],
        ]);
        expect(of(s, 'waiting').at(-1)!.items).toEqual([]);
        expect(of(s, 'turn_end')).toHaveLength(2);
    });

    it('names an attached file, never where it was put', async () => {
        mock = installMockLumo([says('letto')]);
        const s = await session();
        await s.command({ do: 'send', text: 'guarda', attachments: [{ name: 'note.txt', data: Buffer.from('x').toString('base64') }, { name: 'dati.bin', data: Buffer.from([0, 1, 2, 0]).toString('base64') }] });
        await s.idle;
        expect(of(s, 'user')[0]).toMatchObject({ files: ['note.txt', 'dati.bin'] });
        expect(of(s, 'notice').map((n) => n.text)).toEqual(['dati.bin: binary file, not attached']);
        await s.close();
    });

    it('stop closes an open question and keeps what was waiting', async () => {
        mock = installMockLumo([call('c1', 'write_file', { file_path: 'a.txt', content: 'x' }), says('mai')]);
        const s = await session();
        await s.command({ do: 'send', text: 'scrivi' });
        await until(s, 'ask');
        await s.command({ do: 'send', text: 'poi', queue: true });
        await s.command({ do: 'stop' });
        await s.idle;
        expect(of(s, 'ask_end')[0]).toMatchObject({ answer: 'stopped' });
        expect(of(s, 'turn_end')).toMatchObject([{ stopped: true }]);
        expect(of(s, 'waiting').at(-1)!.items).toMatchObject([{ text: 'poi' }]);
        expect(existsSync(join(cwd, 'a.txt'))).toBe(false);
    });

    it('shows what was said in the terminal, without the notes lumo-cli adds', async () => {
        const s = await session();
        s.agent.turns = [
            { role: 'user', content: 'ciao' },
            { role: 'tool_call', content: JSON.stringify({ name: 'read_file', arguments: '{"file_path":"a.txt"}' }) },
            { role: 'tool_result', content: 'x' },
            { role: 'tool_call', content: JSON.stringify({ name: 'write_file', arguments: '{"file_path":"b.txt","content":"b"}' }) },
            { role: 'user', content: '[lumo-cli: nota]' },
            { role: 'assistant', content: 'eccomi' },
        ];
        await writeFile(join(cwd, 'b.txt'), 'b');
        s.noteChange(join(cwd, 'b.txt'), null);
        const n = s.log.length;
        s.start(s.agent);
        expect(s.log.slice(n, -1)).toMatchObject([{ type: 'user', text: 'ciao' }, { type: 'tool', label: 'read a.txt' }, { type: 'tool', label: 'write b.txt' }, { type: 'text', text: 'eccomi' }, { type: 'text_end' }, { type: 'continued', prompts: 1 }]);
        // The line of a file changed in the terminal opens it.
        expect(await until(s, 'file')).toMatchObject({ why: 'earlier', call: of(s, 'tool').at(-1)!.id });
    });
});

/** A request with any header, which fetch() does not allow. */
const raw = (url: string, o: { method?: string; headers?: Record<string, string>; body?: string } = {}) =>
    new Promise<{ status: number; body: string; headers: Record<string, unknown> }>((done, fail) => {
        const r = request(url, { method: o.method ?? 'GET', headers: o.headers }, (res) => {
            let body = '';
            res.on('data', (d) => (body += d)).on('end', () => done({ status: res.statusCode!, body, headers: res.headers }));
        });
        r.on('error', fail);
        r.end(o.body);
    });

describe('window server', () => {
    it('needs the code once, then the key; refuses other hosts and origins', async () => {
        const s = await session();
        const server = new GuiServer(s, 'http://127.0.0.1:1');
        await server.start();
        try {
            const post = (what: string, body: object, headers: Record<string, string> = {}) => raw(`${server.origin}/api/${what}`, { method: 'POST', headers, body: JSON.stringify(body) });
            const code = server.link().split('#')[1]!;
            expect((await post('open', { code: 'x' })).status).toBe(401);
            expect((await post('open', { code }, { origin: 'http://evil.example' })).status).toBe(403);
            expect((await post('open', { code }, { host: 'evil.example' })).status).toBe(403);
            const { key } = JSON.parse((await post('open', { code }, { origin: server.origin })).body) as { key: string };
            expect((await post('open', { code })).status).toBe(401);
            expect((await post('do', { do: 'stop' })).status).toBe(401);
            expect((await post('do', { do: 'stop' }, { authorization: `Bearer ${key}`, origin: 'http://127.0.0.1:1' })).status).toBe(403);
            expect((await raw(`${server.origin}/api/do`, { headers: { authorization: `Bearer ${key}` } })).status).toBe(405);
            const r = await post('do', { do: 'set', mode: 'plan' }, { authorization: `Bearer ${key}`, origin: server.origin });
            expect(JSON.parse(r.body)).toEqual({ ok: true });
            expect(s.agent.mode).toBe('plan');
            // View goes to a file of its own, only with choices it has, and the page gets it before it is drawn.
            const auth = { authorization: `Bearer ${key}`, origin: server.origin };
            const set = await Promise.all(['chiaro', 'scuro'].map((tema) => post('do', { do: 'prefs', view: { tema, moto: 'no', testo: 'red;}', altro: 'x' } }, auth)));
            expect(set.map((x) => JSON.parse(x.body))).toEqual([{ ok: true }, { ok: true }]);
            expect(await readPrefs()).toEqual({ alwaysOpen: false, view: { tema: 'scuro', moto: 'no' } });
            expect((await raw(`${server.origin}/view.js`)).body).toBe('window.lumoVista = {"tema":"scuro","moto":"no"};');
            // Every event says when it happened; one line says that the past has ended.
            const stream = await fetch(`${server.origin}/api/events`, { method: 'POST', headers: { authorization: `Bearer ${key}` }, body: '{}' });
            const reader = stream.body!.getReader();
            let text = '';
            while (!text.includes('"live"')) text += new TextDecoder().decode((await reader.read()).value);
            await reader.cancel();
            const lines = text.trim().split('\n').map((l) => JSON.parse(l) as { n?: number; t?: number; live?: boolean });
            expect(lines.at(-1)).toEqual({ live: true });
            expect(lines[0]).toMatchObject({ n: 1 });
            expect(Math.abs(Date.now() - lines[0]!.t!)).toBeLessThan(60_000);
            // cookies of other local pages reach every port: many of them must not shut the window out
            expect((await raw(`${server.origin}/`, { headers: { cookie: `x=${'y'.repeat(40_000)}` } })).status).toBe(200);
            for (const p of ['/../server.ts', '/%2e%2e/server.js', '/font/../../x.js', '/.env']) expect((await raw(`${server.origin}${p}`)).status).toBe(404);
        } finally {
            server.stop();
        }
    });
});

it('knows whose program is connected', () => {
    const table = [
        '  sl  local_address rem_address   st tx_queue rx_queue tr tm->when retrnsmt   uid  timeout inode',
        '   0: 0100007F:1F90 0100007F:C350 01 00000000:00000000 00:00000000 00000000  1000        0 1 1 0 20 4 30 10 -1',
        '   1: 0100007F:C350 0100007F:1F90 01 00000000:00000000 00:00000000 00000000  1001        0 2 1 0 20 4 30 10 -1',
    ].join('\n');
    expect(ownerIn(table, 50000, 8080)).toBe(1001);
    expect(ownerIn(table, 50001, 8080)).toBeUndefined();
});

describe('preview server', () => {
    it('serves page files of the folder only, never hidden ones, only with the secret', async () => {
        const outside = await mkdtemp(join(tmpdir(), 'lumo-out-'));
        await writeFile(join(outside, 'segreto.txt'), 'no');
        await mkdir(join(cwd, 'sub dir'));
        await writeFile(join(cwd, 'sub dir', 'a.html'), '<p>x');
        await writeFile(join(cwd, 'style.css'), 'p{}');
        await writeFile(join(cwd, '.env'), 'K=1');
        await writeFile(join(cwd, '.nascosto.txt'), 'K=1');
        await writeFile(join(cwd, 'key.pem'), 'K');
        await symlink(join(outside, 'segreto.txt'), join(cwd, 'link.txt'));
        await symlink(join(cwd, '.env'), join(cwd, 'env.txt'));
        await symlink(join(cwd, 'sub dir', 'a.html'), join(cwd, 'doc.pdf'));
        const p = new PreviewServer(cwd);
        await p.start();
        try {
            const url = p.url(join(cwd, 'sub dir', 'a.html'));
            const ok = await raw(url);
            expect(ok).toMatchObject({ status: 200, body: '<p>x' });
            const base = url.replace(/\/sub%20dir.*/, '');
            for (const f of ['.env', '.nascosto.txt', 'key.pem', 'link.txt', 'env.txt', 'doc.pdf', '..%2f', 'sub%20dir', 'manca.html']) expect([f, (await raw(`${base}/${f}`)).status]).toEqual([f, 404]);
            expect((await raw(`${p.origin}/style.css`)).status).toBe(403);
            const cookie = String(ok.headers['set-cookie']).split(';')[0]!;
            expect(await raw(`${p.origin}/style.css`, { headers: { cookie } })).toMatchObject({ status: 200, body: 'p{}' });
            expect((await raw(url, { headers: { host: 'evil.example' } })).status).toBe(403);
            expect(await raw(`${base}/style.css`, { headers: { range: 'bytes=1-2' } })).toMatchObject({ status: 206, body: '{}' });
            // An image Lumo generated outside the folder gets its own address; nothing beside it is served.
            await writeFile(join(outside, 'img.png'), 'P');
            const img = p.url(join(outside, 'img.png'));
            expect((await raw(img)).body).toBe('P');
            expect(img).not.toContain('lumo-out-');
            // The window may show a picture named by the secret; the cookie alone does not let another site in.
            await writeFile(join(cwd, 'p.png'), 'P');
            const policy = async (u: string, headers = {}) => (await raw(u, { headers })).headers['cross-origin-resource-policy'];
            expect([await policy(img), await policy(`${p.origin}/p.png`, { cookie }), await policy(url)]).toEqual(['cross-origin', 'same-origin', 'same-origin']);
        } finally {
            p.stop();
        }
    });
});

describe('start-up', () => {
    it('says why a window cannot open, and stays in the terminal inside an editor', () => {
        expect(noWindowReason({ SSH_CONNECTION: 'x', DISPLAY: ':0' }, 'linux')).toMatch(/SSH/);
        expect(noWindowReason({}, 'linux')).toMatch(/screen/);
        expect(noWindowReason({ WAYLAND_DISPLAY: 'w' }, 'linux')).toBeUndefined();
        expect(noWindowReason({}, 'darwin')).toBeUndefined();
        expect(inEditor({ TERM_PROGRAM: 'vscode' })).toBe(true);
        expect(inEditor({})).toBe(false);
    });

    it('keeps the other settings, never writes over a broken file, and is mentioned once', async () => {
        const file = join(configDir(), 'settings.json');
        await mkdir(configDir(), { recursive: true });
        await writeFile(file, '{"effort":"high"}');
        await saveAlwaysOpen(true);
        expect(JSON.parse(await readFile(file, 'utf8'))).toEqual({ effort: 'high', gui: true });
        expect(await readPrefs()).toEqual({ alwaysOpen: true, view: {} });
        await saveView({ tema: 'scuro' });
        await saveAlwaysOpen(false);
        expect(JSON.parse(await readFile(file, 'utf8'))).toEqual({ effort: 'high' });
        await writeFile(file, '{rotto');
        await expect(saveAlwaysOpen(true)).rejects.toThrow(/correct it/);
        expect(await readFile(file, 'utf8')).toBe('{rotto');
        expect(await readPrefs()).toEqual({ alwaysOpen: false, view: { tema: 'scuro' } });
        expect([await firstMention(), await firstMention()]).toEqual([true, false]);
    });

    it('asks about the icon until it is answered: a no saves nothing, a yes is saved', async () => {
        const offered = (s: GuiSession) => (s.log.findLast((e) => e.type === 'state') as Extract<GuiEvent, { type: 'state' }>).state.prefs.offerIcon;
        const no = await session({ offerIcon: true });
        expect(offered(no)).toBe(true);
        expect(await no.command({ do: 'prefs', offerIcon: false })).toEqual({ ok: true });
        expect([offered(no), (await readPrefs()).alwaysOpen]).toEqual([false, false]);
        // The page is told: the state sent before still says what it said.
        expect(no.log.filter((e) => e.type === 'state').map((e) => e.state.prefs.offerIcon)).toEqual([true, false]);
        const yes = await session({ offerIcon: true });
        expect(await yes.command({ do: 'prefs', alwaysOpen: true })).toEqual({ ok: true });
        expect([offered(yes), (await readPrefs()).alwaysOpen]).toEqual([false, true]);
    });

    it('ends at once also while it asks whether to trust the folder', async () => {
        const stop = new AbortController();
        const s = await session();
        let trusted: boolean | undefined;
        const run = runGui({
            cwd,
            agent: async (side) => {
                setTimeout(() => stop.abort(), 20);
                trusted = await side.confirmTrust({ hooks: 1, allow: 0, files: [] });
                return s.agent;
            },
            contextWindow: () => 1000,
            runTurn: async () => {},
            expand: async () => undefined,
            apiKey: () => false,
            remaining: async () => undefined,
            say: () => {},
            open: () => 'browser',
            signal: stop.signal,
        });
        await run;
        expect(trusted).toBe(false);
    });

    it('opens, and ends when interrupted', async () => {
        const stop = new AbortController();
        const s = await session();
        let url = '';
        const run = runGui({
            cwd,
            agent: async () => s.agent,
            contextWindow: () => 1000,
            runTurn: async () => {},
            expand: async () => undefined,
            apiKey: () => false,
            remaining: async () => undefined,
            say: () => {},
            open: (u) => ((url = u), 'browser'),
            signal: stop.signal,
        });
        while (!url) await new Promise((r) => setTimeout(r, 5));
        expect(url).toMatch(/^http:\/\/127\.0\.0\.1:\d+\/#[\w-]{32}$/);
        stop.abort();
        await run;
        await expect(raw(url)).rejects.toThrow();
    });
});
