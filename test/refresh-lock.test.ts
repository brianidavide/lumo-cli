import { mkdir, mkdtemp, readdir, rm, symlink, utimes, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

/** Proton's rule: each refresh token works once; using it again ends the session for everybody. */
let valid: string;
let ended: boolean;
let refreshes: number;
let base: string;
const old = process.env.XDG_CONFIG_HOME;
const expired = { uid: 'u', accessToken: 'at0', refreshToken: 'rt0', expiresAt: new Date(0).toISOString(), createdAt: '2026-01-01T00:00:00Z' };

beforeEach(async () => {
    base = await mkdtemp(join(tmpdir(), 'lumo-refresh-'));
    [valid, ended, refreshes] = ['rt0', false, 0];
    vi.stubGlobal('fetch', async (_url: string, init: RequestInit) => {
        const { RefreshToken } = JSON.parse(String(init.body)) as { RefreshToken: string };
        await new Promise((done) => setTimeout(done, 30));
        if (ended || RefreshToken !== valid) {
            ended = true;
            return new Response('{"Code":10013,"Error":"Invalid refresh token"}', { status: 400 });
        }
        valid = `rt${++refreshes}`;
        return Response.json({ UID: 'u', AccessToken: `at${refreshes}`, RefreshToken: valid, ExpiresIn: 3600 });
    });
});
afterEach(async () => {
    vi.unstubAllGlobals();
    process.env.XDG_CONFIG_HOME = old;
    if (old === undefined) delete process.env.XDG_CONFIG_HOME;
    await rm(base, { recursive: true, force: true });
});

/** A module of its own is what another process has: nothing in memory is shared, only the file. */
async function another() {
    vi.resetModules();
    return (await import('../src/auth/api.js')).renewSession;
}

describe('refresh between processes', () => {
    it('refreshes once when several processes find the token expired together', async () => {
        const dir = join(base, 'lumo-cli');
        await mkdir(dir);
        await writeFile(join(dir, 'session.json'), JSON.stringify(expired));
        process.env.XDG_CONFIG_HOME = base;
        const processes = [];
        for (let i = 0; i < 5; i++) processes.push(await another()); // one after the other: together they would share a module
        const all = await Promise.all(processes.map((renew) => renew(expired)));
        expect(all.map((s) => s.accessToken)).toEqual(Array(5).fill('at1'));
        expect([refreshes, ended]).toEqual([1, false]);
        expect(await readdir(dir)).toEqual(['session.json']);
    });

    it('puts the lock beside the real file when session.json is a link, and passes over one left by a dead process', async () => {
        await mkdir(join(base, 'real'));
        await mkdir(join(base, 'lumo-cli'));
        const real = join(base, 'real', 'session.json');
        await writeFile(real, JSON.stringify(expired));
        await symlink(real, join(base, 'lumo-cli', 'session.json'));
        await writeFile(`${real}.lock`, '');
        await utimes(`${real}.lock`, new Date(0), new Date(0));
        process.env.XDG_CONFIG_HOME = base;
        expect((await (await another())(expired)).accessToken).toBe('at1');
        expect(await readdir(join(base, 'real'))).toEqual(['session.json']);
    });
});
