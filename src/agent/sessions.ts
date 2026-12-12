/** Local conversation history, so a session can be resumed (`--resume <id>`), listed, renamed and forked. */
import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

import { sessionsDir } from '../config.js';
import type { Turn } from '../lumo/types.js';

export interface SavedSession {
    id: string;
    cwd: string;
    updatedAt: string;
    title?: string;
    turns: Turn[];
}

function fileFor(id: string): string {
    if (!/^[\w-]{1,128}$/.test(id)) throw new Error(`invalid session id "${id}"`);
    return join(sessionsDir(), `${id}.json`);
}

export async function loadSession(id: string): Promise<SavedSession | null> {
    try {
        return JSON.parse(await readFile(fileFor(id), 'utf8')) as SavedSession;
    } catch {
        return null;
    }
}

export async function loadTurns(id: string): Promise<Turn[] | null> {
    return (await loadSession(id))?.turns ?? null;
}

/** Save the turns; the title is kept unless a new one is given. */
export async function saveTurns(id: string, cwd: string, turns: Turn[], title?: string): Promise<void> {
    await mkdir(sessionsDir(), { recursive: true, mode: 0o700 });
    const keptTitle = title ?? (await loadSession(id))?.title;
    const data: SavedSession = { id, cwd, updatedAt: new Date().toISOString(), ...(keptTitle ? { title: keptTitle } : {}), turns };
    await writeFile(fileFor(id), JSON.stringify(data), { mode: 0o600 });
}

export async function renameSession(id: string, title: string): Promise<void> {
    const s = await loadSession(id);
    if (!s) throw new Error(`no saved session "${id}"`);
    await saveTurns(id, s.cwd, s.turns, title);
}

export function firstPrompt(turns: Turn[]): string {
    const t = turns.find((x) => x.role === 'user' && !x.content.startsWith(SUMMARY_PREFIX));
    return (t?.content ?? '').replace(/\s+/g, ' ').trim();
}

export interface SessionInfo {
    id: string;
    cwd: string;
    updatedAt: string;
    title: string;
    prompts: number;
}

/** Most recent first. */
export async function listSessions(limit = 20, cwd?: string): Promise<SessionInfo[]> {
    let names: string[];
    try {
        names = (await readdir(sessionsDir())).filter((n) => n.endsWith('.json'));
    } catch {
        return [];
    }
    const all: SessionInfo[] = [];
    for (const n of names) {
        const s = await loadSession(n.slice(0, -5));
        if (!s || (cwd && s.cwd !== cwd)) continue;
        all.push({
            id: s.id,
            cwd: s.cwd,
            updatedAt: s.updatedAt,
            title: s.title ?? (firstPrompt(s.turns).slice(0, 60) || '(empty)'),
            prompts: s.turns.filter((t) => t.role === 'user' && !t.content.startsWith(SUMMARY_PREFIX)).length,
        });
    }
    return all.sort((a, b) => b.updatedAt.localeCompare(a.updatedAt)).slice(0, limit);
}

export const SUMMARY_PREFIX = '[Summary of the conversation so far]';
