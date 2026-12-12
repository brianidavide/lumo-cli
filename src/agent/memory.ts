/**
 * Persistent notes Lumo reads at the start of every request, like CLAUDE.md:
 * - project: LUMO.md and AGENTS.md in the working folder (shareable, versionable)
 * - personal: ~/.config/lumo-cli/LUMO.md (applies everywhere)
 * `/remember <note>` appends to the project file.
 */
import { appendFile, readFile } from 'node:fs/promises';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { configDir } from '../config.js';

export const MEMORY_FILE = 'LUMO.md';
const MAX_CHARS = 12_000;

export function memoryFiles(cwd: string): { scope: 'personal' | 'project'; path: string }[] {
    return [
        { scope: 'personal', path: join(configDir(), MEMORY_FILE) },
        { scope: 'project', path: join(cwd, MEMORY_FILE) },
        // The cross-tool convention (Codex, Cursor, Jules, ...): read it too, never written by /remember.
        { scope: 'project', path: join(cwd, 'AGENTS.md') },
    ];
}

function readIfAny(path: string): string {
    try {
        return readFileSync(path, 'utf8').trim();
    } catch {
        return '';
    }
}

/** Memory text for the system prompt, or ''. Synchronous: read on every request so edits apply at once. */
export function memoryPrompt(cwd: string): string {
    const parts = memoryFiles(cwd)
        .map((f) => ({ ...f, text: readIfAny(f.path) }))
        .filter((f) => f.text)
        .map((f) => `${f.scope === 'project' ? `Project notes (${f.path})` : `User's personal notes (${f.path})`}:\n${f.text}`);
    if (!parts.length) return '';
    let text = parts.join('\n\n');
    if (text.length > MAX_CHARS) text = `${text.slice(0, MAX_CHARS)}\n[notes truncated]`;
    return `Notes the user asked you to keep in mind (follow them unless the user says otherwise now):\n${text}`;
}

export async function remember(cwd: string, note: string): Promise<string> {
    const path = join(cwd, MEMORY_FILE);
    const existing = await readFile(path, 'utf8').catch(() => '');
    const prefix = existing ? (existing.endsWith('\n') ? '' : '\n') : '# Notes for Lumo\n\n';
    await appendFile(path, `${prefix}- ${note.trim()}\n`);
    return path;
}
