/** Local conversation history, so a session can be resumed (`--resume <id>`). */
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

import { sessionsDir } from '../config.js';
import type { Turn } from '../lumo/types.js';

interface SavedSession {
    id: string;
    cwd: string;
    updatedAt: string;
    turns: Turn[];
}

function fileFor(id: string): string {
    if (!/^[\w-]{1,128}$/.test(id)) throw new Error(`invalid session id "${id}"`);
    return join(sessionsDir(), `${id}.json`);
}

export async function loadTurns(id: string): Promise<Turn[] | null> {
    try {
        const data = JSON.parse(await readFile(fileFor(id), 'utf8')) as SavedSession;
        return data.turns;
    } catch {
        return null;
    }
}

export async function saveTurns(id: string, cwd: string, turns: Turn[]): Promise<void> {
    await mkdir(sessionsDir(), { recursive: true, mode: 0o700 });
    const data: SavedSession = { id, cwd, updatedAt: new Date().toISOString(), turns };
    await writeFile(fileFor(id), JSON.stringify(data), { mode: 0o600 });
}
