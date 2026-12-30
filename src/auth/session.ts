import { randomUUID } from 'node:crypto';
import { chmod, mkdir, open, readFile, realpath, rename, rm, stat, writeFile } from 'node:fs/promises';
import { dirname } from 'node:path';

import { sessionFile } from '../config.js';
import { systemKeychain } from './keychain.js';

/** A Proton session forked to this CLI. Never contains the password. */
export interface StoredSession {
    uid: string;
    accessToken: string;
    refreshToken: string;
    /** ISO time the access token expires. */
    expiresAt: string;
    createdAt: string;
    scopes?: string[];
}

/**
 * Where the session lives: in the system keychain when there is one (session.json then holds only a
 * marker, no tokens), otherwise in session.json with mode 0600.
 */
interface KeychainMarker {
    store: 'keychain';
    uid: string;
}

const valid = (d: Partial<StoredSession> | null | undefined): d is StoredSession => Boolean(d?.uid && d.accessToken && d.refreshToken);

async function writePrivate(text: string): Promise<void> {
    const file = sessionFile();
    await mkdir(dirname(file), { recursive: true, mode: 0o700 });
    // Written aside and swapped in one step: another lumo-cli reading during a plain write found the file empty
    // and said "Not signed in". A session.json that is a link stays one.
    const target = await realpath(file).catch(() => file);
    const aside = `${target}.${process.pid}.${randomUUID().slice(0, 8)}.tmp`;
    try {
        await writeFile(aside, text, { mode: 0o600 });
        await chmod(aside, 0o600);
        await rename(aside, target);
    } catch (error) {
        await rm(aside, { force: true });
        throw error;
    }
}

/**
 * One lumo-cli process at a time: the others wait here. The lock sits next to the real session.json, so processes with
 * different configuration folders linked to the same session share it. One older than `staleMs` was left by a dead process.
 * Where the lock cannot be written, work goes on without it.
 */
export async function lockSession(staleMs: number): Promise<() => Promise<void>> {
    const lock = `${await realpath(sessionFile()).catch(() => sessionFile())}.lock`;
    for (;;) {
        try {
            await (await open(lock, 'wx', 0o600)).close();
            return () => rm(lock, { force: true }).catch(() => {});
        } catch (error) {
            if ((error as NodeJS.ErrnoException).code !== 'EEXIST') return async () => {};
        }
        const age = await stat(lock).then((s) => Date.now() - s.mtimeMs, () => 0);
        if (age > staleMs) await rm(lock, { force: true }).catch(() => {});
        else await new Promise((done) => setTimeout(done, 100));
    }
}

export async function loadSession(): Promise<StoredSession | null> {
    let data: (StoredSession & Partial<KeychainMarker>) | KeychainMarker;
    try {
        data = JSON.parse(await readFile(sessionFile(), 'utf8'));
    } catch {
        return null;
    }
    if (data.store === 'keychain') {
        const kc = await systemKeychain();
        const secret = kc ? await kc.get() : null;
        if (!secret) return null;
        try {
            const s = JSON.parse(secret) as StoredSession;
            return valid(s) ? s : null;
        } catch {
            return null;
        }
    }
    if (!valid(data)) return null;
    // A session saved in the file before a keychain was available moves there now.
    if (await systemKeychain()) await saveSession(data).catch(() => undefined);
    return data;
}

export async function saveSession(session: StoredSession): Promise<void> {
    const kc = await systemKeychain();
    if (kc) {
        try {
            await kc.set(JSON.stringify(session));
            const marker: KeychainMarker = { store: 'keychain', uid: session.uid };
            await writePrivate(JSON.stringify(marker, null, 2));
            return;
        } catch {
            /* fall back to the file */
        }
    }
    await writePrivate(JSON.stringify(session, null, 2));
}

export async function clearSession(): Promise<void> {
    const kc = await systemKeychain();
    if (kc) await kc.delete().catch(() => undefined);
    await rm(sessionFile(), { force: true });
}

/** Where the session is stored, for `status`. */
export async function sessionStore(): Promise<string> {
    try {
        const data = JSON.parse(await readFile(sessionFile(), 'utf8')) as Partial<KeychainMarker>;
        if (data.store === 'keychain') return `system keychain (${(await systemKeychain())?.name ?? 'not reachable now'})`;
    } catch {
        return 'none';
    }
    return `${sessionFile()} (mode 0600)`;
}
