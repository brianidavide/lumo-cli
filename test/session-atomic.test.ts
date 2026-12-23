import { mkdtemp, readdir, readFile, lstat, rename, symlink } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';

import { beforeEach, expect, it } from 'vitest';

import { loadSession, saveSession } from '../src/auth/session.js';
import { sessionFile } from '../src/config.js';
import { tempConfigHome } from './helpers/mock-lumo.js';

const session = (n: number) => ({ uid: 'u', accessToken: `at${n}`.repeat(200), refreshToken: 'rt', expiresAt: new Date().toISOString(), createdAt: new Date().toISOString() });

beforeEach(async () => {
    await tempConfigHome();
    await saveSession(session(0));
});

it('a session read while another lumo-cli renews it is never missing', async () => {
    let writing = true;
    const writer = (async () => {
        for (let i = 0; i < 300; i++) await saveSession(session(i));
        writing = false;
    })();
    let missing = 0;
    while (writing) if (!(await loadSession())) missing++;
    await writer;
    expect(missing).toBe(0);
    expect((await readdir(dirname(sessionFile()))).filter((f) => f.includes('.tmp'))).toEqual([]);
});

it('keeps a session.json that is a link, and writes what it points to', async () => {
    const real = join(await mkdtemp(join(tmpdir(), 'lumo-real-')), 'session.json');
    await rename(sessionFile(), real);
    await symlink(real, sessionFile());
    await saveSession(session(7));
    expect((await lstat(sessionFile())).isSymbolicLink()).toBe(true);
    expect(await readFile(real, 'utf8')).toContain('at7');
    expect((await lstat(real)).mode & 0o777).toBe(0o600);
});
