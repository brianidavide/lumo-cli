/** Local conversation history, so a session can be resumed (`--resume <id>`), listed, renamed and forked. */
import { mkdir, readFile, readdir, rename, rm, writeFile } from 'node:fs/promises';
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

let ephemeral = false;

/** `--no-save`: nothing of this run is written to disk. */
export function setEphemeral(on: boolean): void {
    ephemeral = on;
}

export function isEphemeral(): boolean {
    return ephemeral;
}

/** Titles already known, so a save during a long task does not read the whole file back for it. */
const titles = new Map<string, string>();
/** One write at a time per session, in the order they were asked for. */
const writes = new Map<string, Promise<void>>();

/**
 * Write the file whole or not at all: first a temporary file beside it, then a rename over the old
 * one. A process killed while writing leaves the previous version intact, never half a file.
 */
async function writeAtomic(file: string, text: string): Promise<void> {
    const tmp = `${file}.${process.pid}.${Math.random().toString(36).slice(2)}.tmp`;
    try {
        await writeFile(tmp, text, { mode: 0o600 });
        await rename(tmp, file);
    } catch (err) {
        await rm(tmp, { force: true });
        throw err;
    }
}

/** Save the turns; the title is kept unless a new one is given. Nothing is written with --no-save. */
export async function saveTurns(id: string, cwd: string, turns: Turn[], title?: string): Promise<void> {
    if (ephemeral) return;
    const file = fileFor(id);
    // The turns are taken now: a later step must not change what this save writes.
    const snapshot = turns.slice();
    const job = (writes.get(id) ?? Promise.resolve()).then(async () => {
        await mkdir(sessionsDir(), { recursive: true, mode: 0o700 });
        if (title) titles.set(id, title);
        else if (!titles.has(id)) {
            const old = (await loadSession(id))?.title;
            if (old) titles.set(id, old);
        }
        const keptTitle = titles.get(id);
        const data: SavedSession = { id, cwd, updatedAt: new Date().toISOString(), ...(keptTitle ? { title: keptTitle } : {}), turns: snapshot };
        await writeAtomic(file, JSON.stringify(data));
    });
    const tail = job.catch(() => undefined);
    writes.set(id, tail);
    void tail.then(() => {
        if (writes.get(id) === tail) writes.delete(id);
    });
    return job;
}

/** Shortest time between two saves during a request (a long session can be several MB to rewrite). */
export const PROGRESS_SAVE_GAP_MS = 2000;

export interface ProgressSaver {
    /** Something changed: save now, or at most `minGapMs` later. */
    poke(): void;
    /** Cancel a waiting save and wait for the one under way. */
    settle(): Promise<void>;
}

/**
 * Saves a session while a request is still running, step by step, without rewriting a large file
 * more often than every `minGapMs`. The final save after the request stays with the caller.
 */
export function progressSaver(save: () => Promise<void>, minGapMs = PROGRESS_SAVE_GAP_MS, onError?: (err: unknown) => void): ProgressSaver {
    let last = 0;
    let timer: NodeJS.Timeout | undefined;
    let running: Promise<void> = Promise.resolve();
    const fire = () => {
        timer = undefined;
        last = Date.now();
        running = running.then(save).catch((err: unknown) => onError?.(err));
    };
    return {
        poke() {
            if (ephemeral || timer) return;
            const wait = last + minGapMs - Date.now();
            if (wait <= 0) fire();
            else timer = setTimeout(fire, wait).unref();
        },
        async settle() {
            if (timer) clearTimeout(timer);
            timer = undefined;
            await running;
        },
    };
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

/** The text a person reads in a session: prompts and answers, without tool plumbing. */
function readable(t: Turn): string | undefined {
    if (t.role === 'user' && !t.content.startsWith('[Images returned by') && !t.content.startsWith('<stop-hook-feedback>')) return t.content;
    if (t.role === 'assistant' && t.content.trim()) return t.content;
    return undefined;
}

function words(text: string): string[] {
    const raw = text.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').match(/[\p{L}\p{N}_./-]+/gu) ?? [];
    // Paths and names keep their dots and slashes inside; sentence punctuation at the ends goes.
    // A path or file name also counts as its parts: "calc.py" is found by "calc".
    return raw
        .map((w) => w.replace(/^[./-]+|[./-]+$/g, ''))
        .flatMap((w) => (/[./-]/.test(w) ? [w, ...w.split(/[./-]+/)] : [w]))
        .filter((w) => w.length >= 2);
}

export interface SessionHit {
    id: string;
    cwd: string;
    updatedAt: string;
    title: string;
    score: number;
    /** The best matching passage, shortened. */
    snippet: string;
    /** Index of that turn, for read_session. */
    turn: number;
}

/**
 * Search saved sessions (BM25 over each prompt and answer). Only this folder's sessions unless
 * `allFolders`. The current session can be left out with `exclude`.
 */
export async function searchSessions(query: string, opts: { cwd?: string; allFolders?: boolean; limit?: number; exclude?: string } = {}): Promise<SessionHit[]> {
    const terms = [...new Set(words(query))];
    if (!terms.length) return [];
    let names: string[];
    try {
        names = (await readdir(sessionsDir())).filter((n) => n.endsWith('.json'));
    } catch {
        return [];
    }
    const docs: { s: SavedSession; turn: number; text: string; tokens: string[] }[] = [];
    for (const n of names) {
        const s = await loadSession(n.slice(0, -5));
        if (!s || s.id === opts.exclude || (!opts.allFolders && opts.cwd && s.cwd !== opts.cwd)) continue;
        s.turns.forEach((t, turn) => {
            const text = readable(t);
            if (text) docs.push({ s, turn, text, tokens: words(text) });
        });
    }
    if (!docs.length) return [];
    const avg = docs.reduce((n, d) => n + d.tokens.length, 0) / docs.length;
    const df = new Map(terms.map((t) => [t, docs.filter((d) => d.tokens.includes(t)).length]));
    const k1 = 1.2;
    const b = 0.75;
    const best = new Map<string, SessionHit>();
    for (const d of docs) {
        let score = 0;
        for (const t of terms) {
            const f = d.tokens.filter((x) => x === t).length;
            if (!f) continue;
            const idf = Math.log(1 + (docs.length - df.get(t)! + 0.5) / (df.get(t)! + 0.5));
            score += (idf * f * (k1 + 1)) / (f + k1 * (1 - b + (b * d.tokens.length) / avg));
        }
        if (score <= 0) continue;
        const prev = best.get(d.s.id);
        if (prev && prev.score >= score) continue;
        const lower = d.text.toLowerCase();
        const at = Math.max(0, Math.min(...terms.map((t) => lower.indexOf(t)).filter((i) => i >= 0)) - 60);
        best.set(d.s.id, {
            id: d.s.id,
            cwd: d.s.cwd,
            updatedAt: d.s.updatedAt,
            title: d.s.title ?? (firstPrompt(d.s.turns).slice(0, 60) || '(empty)'),
            score,
            snippet: `${at > 0 ? '…' : ''}${d.text.slice(at, at + 200).replace(/\s+/g, ' ').trim()}${at + 200 < d.text.length ? '…' : ''}`,
            turn: d.turn,
        });
    }
    return [...best.values()].sort((a, b) => b.score - a.score).slice(0, opts.limit ?? 10);
}

/** A saved session as Markdown: prompts, answers, and one line per tool call. */
export function sessionMarkdown(s: SavedSession): string {
    const out = [`# ${s.title ?? (firstPrompt(s.turns).slice(0, 80) || 'Session')}`, '', `Session \`${s.id}\` · ${s.cwd} · ${s.updatedAt}`, ''];
    for (const t of s.turns) {
        if (t.role === 'user' && t.content.startsWith(SUMMARY_PREFIX)) out.push('## Summary of the earlier part', '', t.content.slice(SUMMARY_PREFIX.length).trim(), '');
        else if (t.role === 'user' && readable(t)) out.push('## You', '', t.content.trim(), '');
        else if (t.role === 'assistant' && t.content.trim()) out.push('## Lumo', '', t.content.trim(), '');
        else if (t.role === 'tool_call') {
            try {
                const c = JSON.parse(t.content) as { name?: string; arguments?: unknown };
                out.push(`> tool \`${c.name ?? '?'}\` ${JSON.stringify(c.arguments ?? {}).slice(0, 200)}`, '');
            } catch {
                /* skip */
            }
        }
    }
    return `${out.join('\n').trimEnd()}\n`;
}

/** The most recent session saved in this folder, if any. */
export async function latestSession(cwd: string): Promise<SessionInfo | undefined> {
    return (await listSessions(1, cwd))[0];
}

/**
 * Run one request and save the session after every step of it (prompt, tool round), not only at the
 * end: a crash or a kill during a long task then loses at most the step under way. If the request
 * fails, what it did so far is saved before the error goes on. The usual save after a request that
 * ends normally stays with the caller.
 */
export async function withProgressSaves<T>(
    agent: { onProgress?: (() => void) | undefined },
    save: () => Promise<void>,
    run: () => Promise<T>,
    onError?: (err: unknown) => void,
    gapMs = PROGRESS_SAVE_GAP_MS
): Promise<T> {
    const saver = progressSaver(save, gapMs, onError);
    agent.onProgress = () => saver.poke();
    try {
        return await run();
    } catch (err) {
        await saver.settle();
        await save().catch((e: unknown) => onError?.(e));
        throw err;
    } finally {
        agent.onProgress = undefined;
        await saver.settle();
    }
}
