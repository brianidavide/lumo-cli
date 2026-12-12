/**
 * Local skills, in the open Agent Skills format Lumo's web app also uses: a folder with a SKILL.md
 * (frontmatter `name`, `description`, then instructions) and any bundled files. Lumo sees a catalogue
 * (name + description) in the system prompt and loads a skill with `use_skill` when a request matches
 * (tool shapes from Lumo's web client, skillTool.ts, GPL-3.0).
 *
 * Folders: <cwd>/.lumo/skills, ~/.config/lumo-cli/skills, plus any given with --skill-dir.
 */
import { readdir, readFile, stat } from 'node:fs/promises';
import { extname, isAbsolute, join, relative, resolve, sep } from 'node:path';

import { configDir } from '../config.js';
import { truncate, type LocalTool } from './tools/types.js';
import { shellTool } from './tools/shell.js';

export interface Skill {
    handle: string;
    description: string;
    dir: string;
}

const MAX_FILES = 200;
const MAX_FILE_CHARS = 60_000;
const SCRIPT_RUNNERS: Record<string, string[]> = {
    '.py': ['python3'],
    '.sh': ['bash'],
    '.bash': ['bash'],
    '.js': ['node'],
    '.mjs': ['node'],
    '.cjs': ['node'],
    '.rb': ['ruby'],
    '.ps1': ['pwsh', '-File'],
};

export function skillDirs(cwd: string, extra: string[] = []): string[] {
    return [join(cwd, '.lumo', 'skills'), join(configDir(), 'skills'), ...extra.map((d) => resolve(cwd, d))];
}

/** Flat `key: value` frontmatter (plain, quoted, or `|` / `>` blocks). */
export function parseSkillMarkdown(text: string): { frontmatter: Record<string, string>; body: string } {
    const m = /^﻿?---[ \t]*\r?\n([\s\S]*?)\r?\n---[ \t]*(?:\r?\n|$)/.exec(text);
    if (!m) return { frontmatter: {}, body: text.trim() };
    const fm: Record<string, string> = {};
    const lines = m[1]!.split(/\r?\n/);
    for (let i = 0; i < lines.length; ) {
        const kv = /^([A-Za-z0-9_-]+):(.*)$/.exec(lines[i]!);
        i++;
        if (!kv) continue;
        const value = kv[2]!.trim();
        const block = /^([|>])[+-]?$/.exec(value)?.[1];
        if (block || value === '') {
            const acc: string[] = [];
            while (i < lines.length && (/^\s+\S/.test(lines[i]!) || lines[i]!.trim() === '')) acc.push(lines[i++]!.trim());
            fm[kv[1]!] = (block === '|' ? acc.join('\n') : acc.join(' ').replace(/\s+/g, ' ')).trim();
        } else {
            fm[kv[1]!] = value.replace(/^(["'])(.*)\1$/, '$2');
        }
    }
    return { frontmatter: fm, body: text.slice(m[0].length).trim() };
}

const normalize = (name: string) =>
    name
        .trim()
        .replace(/^\//, '')
        .toLowerCase()
        .replace(/[^a-z0-9_:-]+/g, '-');

/** Discover skills; the first folder wins on a name clash (project before personal). */
export async function loadSkills(dirs: string[], prefix = ''): Promise<Skill[]> {
    const found = new Map<string, Skill>();
    for (const root of dirs) {
        let entries: string[];
        try {
            entries = await readdir(root);
        } catch {
            continue;
        }
        for (const entry of entries.sort()) {
            const dir = join(root, entry);
            let text: string;
            try {
                text = await readFile(join(dir, 'SKILL.md'), 'utf8');
            } catch {
                continue;
            }
            const { frontmatter } = parseSkillMarkdown(text);
            const base = normalize(frontmatter.name || entry);
            const handle = prefix && base ? `${normalize(prefix)}:${base}` : base;
            if (!handle || found.has(handle)) continue;
            found.set(handle, { handle, description: (frontmatter.description ?? '').slice(0, 1024), dir });
        }
    }
    return [...found.values()];
}

/** Catalogue for the system prompt (wording from Lumo's web client). */
export function skillCatalogue(skills: Skill[]): string {
    if (!skills.length) return '';
    const lines = skills.map((s) => (s.description ? `- ${s.handle}: ${s.description.replace(/\s+/g, ' ')}` : `- ${s.handle}`));
    return (
        '[Available skills: the user has set up these skills. When a request clearly matches one, call the ' +
        'use_skill tool with its name before answering, then follow the instructions it returns. Load only ' +
        `the skills you need, and don't mention skills or tools unless the user asks.\n${lines.join('\n')}]`
    );
}

async function listFiles(dir: string): Promise<string[]> {
    const out: string[] = [];
    const walk = async (d: string) => {
        if (out.length >= MAX_FILES) return;
        let entries;
        try {
            entries = await readdir(d, { withFileTypes: true });
        } catch {
            return;
        }
        for (const e of entries.sort((a, b) => a.name.localeCompare(b.name))) {
            if (e.name.startsWith('.') || e.name === 'node_modules' || e.name === '__pycache__') continue;
            const p = join(d, e.name);
            if (e.isDirectory()) await walk(p);
            else if (e.isFile() && e.name !== 'SKILL.md') out.push(relative(dir, p).split(sep).join('/'));
            if (out.length >= MAX_FILES) return;
        }
    };
    await walk(dir);
    return out;
}

/** A path inside the skill folder, or undefined (no escaping with ../ or absolute paths). */
function inside(skill: Skill, path: string): string | undefined {
    const abs = resolve(skill.dir, path);
    const rel = relative(skill.dir, abs);
    return rel && !rel.startsWith('..') && !isAbsolute(rel) ? abs : undefined;
}

const err = (error: string) => ({ content: JSON.stringify({ ok: false, error }), isError: true });

export function skillTools(skills: Skill[]): LocalTool[] {
    if (!skills.length) return [];
    const byHandle = new Map(skills.map((s) => [s.handle, s]));
    const find = (name: unknown) => (typeof name === 'string' ? byHandle.get(normalize(name)) : undefined);
    const unknown = (name: unknown) => err(`Unknown skill "${String(name).slice(0, 64)}". Use one of: ${[...byHandle.keys()].join(', ')}`);

    const useSkill: LocalTool = {
        readOnly: true,
        definition: {
            type: 'function',
            function: {
                name: 'use_skill',
                description:
                    "Load the full instructions of one of the user's skills listed under Available skills. Call it " +
                    'before answering a request that a skill covers, then follow the instructions it returns. Never ' +
                    "mention this tool's name to the user.",
                parameters: {
                    type: 'object',
                    properties: { name: { type: 'string', description: 'The skill name, exactly as listed under Available skills.' } },
                    required: ['name'],
                    additionalProperties: false,
                },
            },
        },
        describe: (a) => `skill ${String(a.name ?? '')}`,
        async run(args) {
            const skill = find(args.name);
            if (!skill) return unknown(args.name);
            const { body } = parseSkillMarkdown(await readFile(join(skill.dir, 'SKILL.md'), 'utf8'));
            if (!body) return err(`The skill "${skill.handle}" has no instructions. Answer without it.`);
            const files = await listFiles(skill.dir);
            return {
                content: JSON.stringify({
                    ok: true,
                    skill: skill.handle,
                    instructions: body,
                    ...(files.length ? { files } : {}),
                    message: files.length
                        ? `Follow these instructions for this request. Read references with read_skill_file. Run bundled scripts with execute_skill_script using skill "${skill.handle}" and paths from the file list; do not copy scripts or construct shell commands.`
                        : 'Follow these instructions for this request.',
                }),
            };
        },
    };

    const readSkillFile: LocalTool = {
        readOnly: true,
        definition: {
            type: 'function',
            function: {
                name: 'read_skill_file',
                description:
                    "Read a file bundled with one of the user's skills, such as a reference document or template its " +
                    "instructions point to. Only paths from the skill's file list can be read. Use execute_skill_script for scripts. Never mention this tool's name to the user.",
                parameters: {
                    type: 'object',
                    properties: {
                        skill: { type: 'string', description: 'The skill name the file belongs to.' },
                        path: { type: 'string', description: "The file's path as given in the skill's file list or instructions." },
                    },
                    required: ['skill', 'path'],
                    additionalProperties: false,
                },
            },
        },
        describe: (a) => `skill file ${String(a.skill ?? '')}/${String(a.path ?? '')}`,
        async run(args) {
            const skill = find(args.skill);
            if (!skill) return unknown(args.skill);
            const path = typeof args.path === 'string' ? inside(skill, args.path) : undefined;
            if (!path) return err(`The skill "${skill.handle}" has no file "${String(args.path).slice(0, 64)}". Use a path from its file list.`);
            let buf: Buffer;
            try {
                buf = await readFile(path);
            } catch {
                return err(`The skill "${skill.handle}" has no file "${String(args.path).slice(0, 64)}". Use a path from its file list.`);
            }
            if (buf.subarray(0, 8000).includes(0)) return err(`"${String(args.path)}" is not a text file, so it can't be read.`);
            const text = buf.toString('utf8');
            const isScript = extname(path).toLowerCase() in SCRIPT_RUNNERS;
            return {
                content: JSON.stringify({
                    ok: true,
                    skill: skill.handle,
                    path: args.path,
                    content: text.slice(0, MAX_FILE_CHARS),
                    ...(text.length > MAX_FILE_CHARS ? { truncated: true } : {}),
                    ...(isScript ? { message: 'Run this bundled script with execute_skill_script, passing its file-list path and arguments.' } : {}),
                }),
            };
        },
    };

    const executeSkillScript: LocalTool = {
        readOnly: false,
        exec: true,
        definition: {
            type: 'function',
            function: {
                name: 'execute_skill_script',
                description:
                    "Execute a bundled skill script on the user's machine, in the working directory. Use a path from the skill's file list and pass arguments as separate strings. Do not copy scripts or construct shell commands to execute them.",
                parameters: {
                    type: 'object',
                    properties: {
                        skill: { type: 'string', description: 'Skill name.' },
                        path: { type: 'string', description: 'Bundled script path from the skill file list.' },
                        args: { type: 'array', items: { type: 'string' }, description: 'Script arguments, without an interpreter or script filename.' },
                    },
                    required: ['skill', 'path', 'args'],
                    additionalProperties: false,
                },
            },
        },
        describe: (a) =>
            `run skill script ${String(a.skill ?? '')}/${String(a.path ?? '')}${Array.isArray(a.args) && a.args.length ? ` ${a.args.join(' ')}` : ''}`,
        async run(args, ctx) {
            const skill = find(args.skill);
            if (!skill) return unknown(args.skill);
            const path = typeof args.path === 'string' ? inside(skill, args.path) : undefined;
            if (!path || !(await stat(path).then((s) => s.isFile(), () => false))) {
                return err(`The skill "${skill.handle}" has no script "${String(args.path).slice(0, 64)}".`);
            }
            const list = Array.isArray(args.args) ? args.args : [];
            if (list.length > 256 || list.some((x) => typeof x !== 'string')) return err('Expected args as an array of strings');
            const runner = SCRIPT_RUNNERS[extname(path).toLowerCase()];
            const argv = [...(runner ?? []), path, ...(list as string[])];
            const q = (s: string) => (process.platform === 'win32' ? `'${s.replace(/'/g, "''")}'` : `'${s.replace(/'/g, `'\\''`)}'`);
            const command = (process.platform === 'win32' ? '& ' : '') + argv.map(q).join(' ');
            const res = await shellTool.run({ command }, ctx);
            return { content: truncate(res.content, 30_000), ...(res.isError ? { isError: true } : {}) };
        },
    };

    return [useSkill, readSkillFile, executeSkillScript];
}
