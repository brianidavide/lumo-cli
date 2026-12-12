import { chmod, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { dirname } from 'node:path';

import { sessionFile } from '../config.js';

/** A Proton session forked to this CLI. Stored with mode 0600; never contains the password. */
export interface StoredSession {
    uid: string;
    accessToken: string;
    refreshToken: string;
    /** ISO time the access token expires. */
    expiresAt: string;
    createdAt: string;
    scopes?: string[];
}

export async function loadSession(): Promise<StoredSession | null> {
    try {
        const raw = await readFile(sessionFile(), 'utf8');
        const data = JSON.parse(raw) as StoredSession;
        if (!data.uid || !data.accessToken || !data.refreshToken) {
            return null;
        }
        return data;
    } catch {
        return null;
    }
}

export async function saveSession(session: StoredSession): Promise<void> {
    const file = sessionFile();
    await mkdir(dirname(file), { recursive: true, mode: 0o700 });
    await writeFile(file, JSON.stringify(session, null, 2), { mode: 0o600 });
    await chmod(file, 0o600);
}

export async function clearSession(): Promise<void> {
    await rm(sessionFile(), { force: true });
}
