import { mkdir, mkdtemp, realpath, rm, writeFile } from 'node:fs/promises';
import { homedir, tmpdir } from 'node:os';
import { join } from 'node:path';

import { beforeEach, describe, expect, it } from 'vitest';

import { Agent } from '../src/agent/agent.js';
import { LumoApi } from '../src/auth/api.js';
import { saveSession } from '../src/auth/session.js';
import { givenFolder, pickers, pickFolder, recentFolders, rememberFolder } from '../src/gui/folders.js';
import type { GuiAsk } from '../src/gui/protocol.js';
import { type GuiConversation, runGui } from '../src/gui/run.js';
import { GuiSession } from '../src/gui/session.js';
import { tempConfigHome } from './helpers/mock-lumo.js';

let dir: string;
beforeEach(async () => {
    await tempConfigHome();
    process.env.LUMO_CLI_SESSION_STORE = 'file';
    dir = await realpath(await mkdtemp(join(tmpdir(), 'lumo-cartelle-')));
});
const made = async (name: string) => (await mkdir(join(dir, name), { recursive: true }), join(dir, name));

function session(extra: Partial<ConstructorParameters<typeof GuiSession>[0]> = {}) {
    return new GuiSession({
        cwd: dir,
        prefs: { alwaysOpen: false, view: {} },
        saveAlwaysOpen: async () => {},
        saveView: async () => {},
        previewUrl: (p) => p,
        contextWindow: () => 1000,
        runTurn: async () => {},
        expand: async () => undefined,
        apiKey: () => false,
        ...extra,
    });
}
const agent = async (cwd: string) => {
    await saveSession({ uid: 'u', accessToken: 'a', refreshToken: 'r', expiresAt: new Date(Date.now() + 3600e3).toISOString(), createdAt: 'x' });
    return new Agent({ api: await LumoApi.fromStoredSession(), cwd, model: 'lumo-max', reasoning: false, mode: 'ask', webSearch: false, images: false, clientType: 'frontend', approve: async () => false });
};
const asked = async (s: GuiSession, n: number): Promise<GuiAsk> => {
    for (;;) {
        const all = s.log.flatMap((e) => (e.type === 'ask' ? [e.ask] : []));
        if (all.length >= n) return all[n - 1]!;
        await new Promise((r) => setTimeout(r, 2));
    }
};

describe('the folder where Lumo works', () => {
    it('keeps the last six, newest first, without those that are gone', async () => {
        const all = await Promise.all([1, 2, 3, 4, 5, 6, 7].map((n) => made(`p${n}`)));
        for (const p of all) await rememberFolder(p);
        await rememberFolder(all[3]!);
        await rm(all[6]!, { recursive: true });
        expect(await recentFolders()).toEqual([all[3], all[5], all[4], all[2], all[1]]);
    });

    it('takes a folder as a person writes it, and nothing else', async () => {
        const p = await made('with space');
        await writeFile(join(dir, 'file.txt'), '');
        expect(await givenFolder(` "${p}" `)).toBe(p);
        expect(await givenFolder('~')).toBe(await realpath(homedir()));
        for (const bad of ['', 'with space', join(dir, 'file.txt'), join(dir, 'gone')]) expect(await givenFolder(bad)).toBeUndefined();
    });

    it('asks the system, tries the next dialog when one is missing, and says when there is none', async () => {
        const p = await made('chosen');
        const missing: [string, string[]] = [join(dir, 'no-such-program'), []];
        const answers = (out: string): [string, string[]] => [process.execPath, ['-e', 'process.stdout.write(process.argv[1])', out]];
        expect(await pickFolder('x', [missing, answers(`${p}\n`)])).toBe(p);
        expect(await pickFolder('x', [answers('')])).toBeUndefined();
        await expect(pickFolder('x', [missing])).rejects.toThrow();
        expect(pickers("it's", 'win32')[0]![1].at(-1)).toContain("Description='it''s'");
        expect(pickers('a "b"', 'darwin')[0]![1].at(-1)).toBe('a "b"');
    });

    it('moves only to a folder that is there; without a dialog the window lets the person write it', async () => {
        const moved: string[] = [];
        const s = session({ pickFolder: async () => Promise.reject(new Error('no dialog')), givenFolder, moveTo: (p) => void moved.push(p) });
        s.start(await agent(dir));
        expect(await s.command({ do: 'folder' })).toEqual({ ok: true, write: true });
        expect(await s.command({ do: 'folder', path: join(dir, 'gone') })).toMatchObject({ ok: false });
        expect(await s.command({ do: 'folder', path: dir })).toEqual({ ok: true }); // already here
        expect(moved).toEqual([]);
        const p = await made('next');
        expect(await s.command({ do: 'folder', path: p })).toEqual({ ok: true });
        expect(moved).toEqual([p]);
        const terminal = session(); // `/gui`: the terminal's conversation stays
        terminal.start(await agent(dir));
        expect(await terminal.command({ do: 'folder', path: p })).toMatchObject({ ok: false, error: expect.stringContaining('cannot change the folder') });
    });

    it('a new conversation starts in the chosen folder, in the same window', async () => {
        const next = await made('next');
        const stop = new AbortController();
        const starts: string[] = [];
        let url = '';
        const conversation = (cwd: string): GuiConversation => ({
            cwd,
            agent: async () => {
                const a = await agent(cwd);
                starts.push(cwd);
                return a;
            },
            contextWindow: () => 1000,
            runTurn: async () => {},
            expand: async () => undefined,
            apiKey: () => false,
            remaining: async () => undefined,
        });
        const run = runGui({ ...conversation(dir), another: async (cwd) => conversation(cwd), say: () => {}, open: (u) => ((url = u), 'browser'), signal: stop.signal });
        while (!starts.length || !url) await new Promise((r) => setTimeout(r, 2));
        const { origin, hash } = new URL(url);
        const post = (what: string, body: unknown, key?: string) => fetch(`${origin}/api/${what}`, { method: 'POST', headers: { origin, ...(key ? { authorization: `Bearer ${key}` } : {}) }, body: JSON.stringify(body) });
        const { key } = (await (await post('open', { code: hash.slice(1) })).json()) as { key: string };
        for (let i = 0; i < 100 && !(await (await post('do', { do: 'folder', path: next }, key)).json() as { ok: boolean }).ok; i++) await new Promise((x) => setTimeout(x, 5));
        for (let i = 0; i < 500 && starts.length < 2; i++) await new Promise((x) => setTimeout(x, 2));
        expect(starts).toEqual([dir, next]);
        expect((await recentFolders())[0]).toBe(next);
        stop.abort();
        await run;
    });
});

describe('sign-in from the window', () => {
    it('asks again with the reason until it works, and shows the address', async () => {
        const s = session();
        let n = 0;
        const done = s.signIn(async (onUrl) => {
            onUrl(`https://example.test/${++n}`);
            if (n === 1) throw new Error('The sign-in has expired');
        });
        const first = await asked(s, 1);
        expect(first).toMatchObject({ kind: 'signin' });
        expect(first).not.toHaveProperty('error');
        await s.command({ do: 'answer', id: first.id, answer: 'y' });
        const second = await asked(s, 2);
        expect(second).toMatchObject({ kind: 'signin', error: 'The sign-in has expired' });
        await s.command({ do: 'answer', id: second.id, answer: 'y' });
        expect(await done).toBe(true);
        expect(s.log.flatMap((e) => (e.type === 'signin' ? [e.url] : []))).toEqual(['https://example.test/1', 'https://example.test/2']);
    });

    it('stops waiting for Proton when the window ends', async () => {
        const s = session();
        const done = s.signIn((_, signal) => new Promise((_ok, no) => signal.addEventListener('abort', () => no(new Error('stopped')))));
        await s.command({ do: 'answer', id: (await asked(s, 1)).id, answer: 'y' });
        await new Promise((r) => setTimeout(r, 5));
        s.close();
        expect(await done).toBe(false);
    });
});
