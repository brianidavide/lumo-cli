import { chmod, mkdir, mkdtemp, readFile, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import { afterEach, beforeEach, describe, expect, it } from 'vitest';

import { resetKeychainProbe } from '../src/auth/keychain.js';
import { clearSession, loadSession, saveSession, sessionStore } from '../src/auth/session.js';
import { sessionFile } from '../src/config.js';
import { tempConfigHome } from './helpers/mock-lumo.js';

/**
 * A fake secret-tool with the real one's interface: `store` reads the secret on stdin, `lookup`
 * prints it, `clear` removes it; it logs its argv so the test can check no secret is on it.
 */
const FAKE = `#!/bin/bash
echo "$@" >> "$FAKE_DIR/argv.log"
key=$(echo "$@" | sed 's/--label=[^ ]* [^ ]* //' | tr ' ' '_')
case "$1" in
  store) cat > "$FAKE_DIR/$(echo "$@" | grep -o 'account [a-z]*' | tr ' ' '_')" ;;
  lookup) f="$FAKE_DIR/$(echo "$@" | grep -o 'account [a-z]*' | tr ' ' '_')"; [ -f "$f" ] && cat "$f" || exit 1 ;;
  clear) rm -f "$FAKE_DIR/$(echo "$@" | grep -o 'account [a-z]*' | tr ' ' '_')" ;;
esac
`;

const session = { uid: 'uid-1', accessToken: 'AT-secret', refreshToken: 'RT-secret', expiresAt: '2030-01-01T00:00:00Z', createdAt: '2026-12-12T00:00:00Z' };
const savedPath = process.env.PATH;
const savedPlatform = Object.getOwnPropertyDescriptor(process, 'platform')!;
let fakeDir: string;

beforeEach(async () => {
    await tempConfigHome();
    delete process.env.LUMO_CLI_SESSION_STORE;
    fakeDir = await mkdtemp(join(tmpdir(), 'fake-keyring-'));
    await mkdir(join(fakeDir, 'bin'));
    await writeFile(join(fakeDir, 'bin', 'secret-tool'), FAKE);
    await chmod(join(fakeDir, 'bin', 'secret-tool'), 0o755);
    process.env.FAKE_DIR = fakeDir;
    process.env.PATH = `${join(fakeDir, 'bin')}:${savedPath}`;
    Object.defineProperty(process, 'platform', { value: 'linux' });
    resetKeychainProbe();
});
afterEach(() => {
    process.env.PATH = savedPath;
    process.env.LUMO_CLI_SESSION_STORE = 'file';
    Object.defineProperty(process, 'platform', savedPlatform);
    resetKeychainProbe();
});

describe('session in the system keychain', () => {
    it('stores tokens in the keychain, leaves only a marker in the file, never puts them on argv', async () => {
        await saveSession(session);
        const file = JSON.parse(await readFile(sessionFile(), 'utf8'));
        expect(file).toEqual({ store: 'keychain', uid: 'uid-1' });
        expect(await loadSession()).toEqual(session);
        expect(await readFile(join(fakeDir, 'argv.log'), 'utf8')).not.toContain('secret');
        expect(await sessionStore()).toContain('system keychain');
        await clearSession();
        expect(existsSync(sessionFile())).toBe(false);
        expect(existsSync(join(fakeDir, 'account_session'))).toBe(false);
    });

    it('moves a session saved in the file into the keychain', async () => {
        process.env.LUMO_CLI_SESSION_STORE = 'file';
        await saveSession(session);
        delete process.env.LUMO_CLI_SESSION_STORE;
        resetKeychainProbe();
        expect(await loadSession()).toEqual(session);
        expect(JSON.parse(await readFile(sessionFile(), 'utf8')).store).toBe('keychain');
    });

    it('falls back to the 0600 file when the Secret Service does not answer', async () => {
        await writeFile(join(fakeDir, 'bin', 'secret-tool'), '#!/bin/bash\necho "Could not connect: No such file or directory" >&2\nexit 1\n');
        await saveSession(session);
        expect(JSON.parse(await readFile(sessionFile(), 'utf8')).accessToken).toBe('AT-secret');
        expect(await sessionStore()).toContain('mode 0600');
    });

    it('LUMO_CLI_SESSION_STORE=file keeps the file', async () => {
        process.env.LUMO_CLI_SESSION_STORE = 'file';
        await saveSession(session);
        expect(JSON.parse(await readFile(sessionFile(), 'utf8')).refreshToken).toBe('RT-secret');
    });
});
