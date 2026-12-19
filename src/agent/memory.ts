/**
 * What Lumo keeps in mind across sessions, read again on every request (so edits apply at once):
 *
 * - Project notes, shareable and versioned: in every folder from the repository's root down to the
 *   working folder, LUMO.md (or CLAUDE.md / .claude/CLAUDE.md when there is no LUMO.md), and AGENTS.md
 *   (the cross-tool convention). `/remember <note>` appends to ./LUMO.md.
 * - Personal notes: ~/.config/lumo-cli/LUMO.md, for every project.
 * - Lumo's own memory of this project, private (never in the repository):
 *   ~/.config/lumo-cli/projects/<project>/memory/, one file per fact (with name, description and type
 *   in a front matter) and MEMORY.md as the index. The `remember` and `forget` tools write there.
 */
import { appendFile, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { basename, dirname, join, relative, resolve } from 'node:path';

import { configDir } from '../config.js';

export const MEMORY_FILE = 'LUMO.md';
const MAX_CHARS = 12_000;
const MAX_MEMORY_CHARS = 8_000;
export const MEMORY_TYPES = ['user', 'feedback', 'project', 'reference'] as const;
export type MemoryType = (typeof MEMORY_TYPES)[number];

export interface MemoryFile {
    scope: 'personal' | 'project';
    path: string;
}

/** The repository's root (the nearest folder up with .git), or undefined. */
export function repoRoot(cwd: string): string | undefined {
    let dir = resolve(cwd);
    for (;;) {
        if (existsSync(join(dir, '.git'))) return dir;
        const up = dirname(dir);
        if (up === dir) return undefined;
        dir = up;
    }
}

/** Folders from the repository's root (or the working folder, outside a repository) down to the working folder. */
function chain(cwd: string): string[] {
    const here = resolve(cwd);
    const root = repoRoot(here) ?? here;
    const out = [root];
    for (const part of relative(root, here).split(/[\\/]/).filter(Boolean)) out.push(join(out.at(-1)!, part));
    return out;
}

/** The notes files that exist, personal first, then the project's from the root down. */
export function memoryFiles(cwd: string): MemoryFile[] {
    const out: MemoryFile[] = [];
    const personal = join(configDir(), MEMORY_FILE);
    if (existsSync(personal)) out.push({ scope: 'personal', path: personal });
    for (const dir of chain(cwd)) {
        const own = [join(dir, MEMORY_FILE), join(dir, 'CLAUDE.md'), join(dir, '.claude', 'CLAUDE.md')].find((p) => existsSync(p));
        if (own) out.push({ scope: 'project', path: own });
        const agents = join(dir, 'AGENTS.md');
        if (existsSync(agents)) out.push({ scope: 'project', path: agents });
    }
    return out;
}

function readIfAny(path: string): string {
    try {
        return readFileSync(path, 'utf8').trim();
    } catch {
        return '';
    }
}

/** The private memory folder of this project (by repository root, or working folder). */
export function memoryDir(cwd: string): string {
    const root = repoRoot(cwd) ?? resolve(cwd);
    const slug = root.replace(/[^a-zA-Z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'root';
    return join(configDir(), 'projects', slug, 'memory');
}

interface Fact {
    name: string;
    description: string;
    type: string;
    body: string;
    file: string;
}

function parseFact(file: string): Fact | undefined {
    const text = readIfAny(file);
    const m = /^---\n([\s\S]*?)\n---\n?([\s\S]*)$/.exec(text);
    if (!m) return text ? { name: basename(file, '.md'), description: '', type: 'project', body: text, file } : undefined;
    const field = (k: string) => new RegExp(`^${k}:\\s*(.*)$`, 'm').exec(m[1]!)?.[1]?.trim().replace(/^"(.*)"$/, '$1') ?? '';
    return { name: field('name') || basename(file, '.md'), description: field('description'), type: field('type') || 'project', body: m[2]!.trim(), file };
}

/** Lumo's own facts about this project, newest index order. */
export function memoryFacts(cwd: string): Fact[] {
    const dir = memoryDir(cwd);
    let names: string[];
    try {
        names = readdirSync(dir).filter((n) => n.endsWith('.md') && n !== 'MEMORY.md').sort();
    } catch {
        return [];
    }
    return names.map((n) => parseFact(join(dir, n))).filter((f): f is Fact => Boolean(f));
}

/** Memory text for the system prompt, or ''. Synchronous: read on every request so edits apply at once. */
export function memoryPrompt(cwd: string): string {
    const out: string[] = [];
    const parts = memoryFiles(cwd)
        .map((f) => ({ ...f, text: readIfAny(f.path) }))
        .filter((f) => f.text)
        // The same text twice (AGENTS.md as a copy or a link of CLAUDE.md): once is enough.
        .filter((f, i, all) => all.findIndex((g) => g.text === f.text) === i)
        .map((f) => `${f.scope === 'project' ? `Project notes (${f.path})` : `User's personal notes (${f.path})`}:\n${f.text}`);
    if (parts.length) {
        let text = parts.join('\n\n');
        if (text.length > MAX_CHARS) text = `${text.slice(0, MAX_CHARS)}\n[notes truncated]`;
        out.push(`Notes the user asked you to keep in mind (follow them unless the user says otherwise now):\n${text}`);
    }
    const facts = memoryFacts(cwd);
    let mem = facts.map((f) => `- [${f.type}] ${f.name}: ${f.body.replace(/\s*\n\s*/g, ' ')}`).join('\n');
    if (mem.length > MAX_MEMORY_CHARS) mem = `${mem.slice(0, MAX_MEMORY_CHARS)}\n[memory truncated: forget what is no longer true]`;
    out.push(
        `Your own memory of this project (private, in ${memoryDir(cwd)}; kept with the remember and forget tools):\n` +
            (mem || '(empty)') +
            '\nWhen you learn something that will matter in later sessions (who the user is and how they like to work, a correction ' +
            'or a confirmed way of working, a decision or constraint of the project that the code does not show, where to find ' +
            'something outside it), save it with remember; update a fact by its name instead of adding a second one, and forget ' +
            'what turns out to be wrong. Do not save what the code, git history or the notes files already say, nor details of ' +
            'the current task. A fact is what was true when saved: check a file or command it names before relying on it.'
    );
    return out.join('\n\n');
}

/** `/remember`: a line in ./LUMO.md (shared with whoever uses the repository). */
export async function remember(cwd: string, note: string): Promise<string> {
    const path = join(cwd, MEMORY_FILE);
    const existing = await readFile(path, 'utf8').catch(() => '');
    const prefix = existing ? (existing.endsWith('\n') ? '' : '\n') : '# Notes for Lumo\n\n';
    await appendFile(path, `${prefix}- ${note.trim()}\n`);
    return path;
}

export const factSlug = (name: string) =>
    name
        .toLowerCase()
        .normalize('NFKD')
        .replace(/[̀-ͯ]/g, '')
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '')
        .slice(0, 60) || 'nota';

async function writeIndex(cwd: string): Promise<void> {
    const dir = memoryDir(cwd);
    const lines = memoryFacts(cwd).map((f) => `- [${f.name}](${basename(f.file)}) — ${f.description || f.body.split('\n')[0]!.slice(0, 120)}`);
    await writeFile(join(dir, 'MEMORY.md'), `# Memory\n\n${lines.join('\n')}${lines.length ? '\n' : ''}`);
}

/** Save (or replace, by name) one fact in the private memory; returns its file. */
export async function saveFact(cwd: string, fact: { name: string; description?: string; type?: string; body: string }): Promise<string> {
    const dir = memoryDir(cwd);
    await mkdir(dir, { recursive: true, mode: 0o700 });
    const slug = factSlug(fact.name);
    const type = (MEMORY_TYPES as readonly string[]).includes(fact.type ?? '') ? fact.type! : 'project';
    const file = join(dir, `${slug}.md`);
    const q = (s: string) => JSON.stringify(s.replace(/\s+/g, ' ').trim());
    await writeFile(file, `---\nname: ${slug}\ndescription: ${q(fact.description ?? '')}\ntype: ${type}\n---\n\n${fact.body.trim()}\n`);
    await writeIndex(cwd);
    return file;
}

/** Remove a fact by name; false when there is none. */
export async function forgetFact(cwd: string, name: string): Promise<boolean> {
    const file = join(memoryDir(cwd), `${factSlug(name)}.md`);
    if (!existsSync(file)) return false;
    await rm(file);
    await writeIndex(cwd);
    return true;
}
