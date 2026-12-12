/**
 * Custom slash commands in Claude Code's format: `commands/<name>.md` (a subfolder adds a namespace,
 * `commands/git/commit.md` → `/git:commit`), frontmatter `description`, `argument-hint`, `allowed-tools`,
 * and a body that becomes the prompt:
 *   $ARGUMENTS    all the arguments; $1 … $9 positional ones (quotes group words);
 *   @path         the content of a file, relative to the working directory;
 *   !`command`    the output of a shell command, only when `allowed-tools` lists Bash (as in Claude Code).
 *
 * Folders: <cwd>/.lumo/commands, ~/.config/lumo-cli/commands, and plugins' commands/ as `<plugin>:<name>`.
 */
import { execFile } from 'node:child_process';
import { readdir, readFile, stat } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { promisify } from 'node:util';

import { configDir } from '../config.js';
import { parseSkillMarkdown } from './skills.js';

const run = promisify(execFile);

export interface SlashCommand {
    name: string;
    description: string;
    argumentHint?: string;
    allowedTools: string[];
    body: string;
    source: string;
}

export function commandDirs(cwd: string): string[] {
    return [join(cwd, '.lumo', 'commands'), join(configDir(), 'commands')];
}

async function walk(dir: string, prefix: string[], out: { file: string; parts: string[] }[]): Promise<void> {
    let names: string[];
    try {
        names = (await readdir(dir)).sort();
    } catch {
        return;
    }
    for (const n of names) {
        const p = join(dir, n);
        const s = await stat(p).catch(() => undefined);
        if (s?.isDirectory()) await walk(p, [...prefix, n], out);
        else if (n.endsWith('.md')) out.push({ file: p, parts: [...prefix, n.slice(0, -3)] });
    }
}

/** Commands from folders; the first one wins on a name clash. `prefix` namespaces plugin commands. */
export async function loadCommands(dirs: string[], prefix = ''): Promise<SlashCommand[]> {
    const out = new Map<string, SlashCommand>();
    for (const dir of dirs) {
        const files: { file: string; parts: string[] }[] = [];
        await walk(dir, [], files);
        for (const { file, parts } of files) {
            const { frontmatter: fm, body } = parseSkillMarkdown(await readFile(file, 'utf8'));
            const name = [prefix, ...parts].filter(Boolean).join(':');
            if (!body || out.has(name)) continue;
            out.set(name, {
                name,
                description: (fm.description ?? body.split('\n')[0] ?? '').trim(),
                ...(fm['argument-hint'] ? { argumentHint: fm['argument-hint'].trim() } : {}),
                allowedTools: (fm['allowed-tools'] ?? '')
                    .replace(/^\[|\]$/g, '')
                    .split(/,(?![^(]*\))/)
                    .map((x) => x.trim().replace(/^["']|["']$/g, ''))
                    .filter(Boolean),
                body,
                source: file,
            });
        }
    }
    return [...out.values()];
}

/** Split arguments like a shell would for $1…$9: quotes group words. */
export function splitArgs(args: string): string[] {
    const out: string[] = [];
    const re = /"([^"]*)"|'([^']*)'|(\S+)/g;
    for (let m = re.exec(args); m; m = re.exec(args)) out.push(m[1] ?? m[2] ?? m[3] ?? '');
    return out;
}

/** The prompt a command expands to. */
export async function expandCommand(cmd: SlashCommand, args: string, cwd: string): Promise<string> {
    const positional = splitArgs(args);
    let text = cmd.body.replace(/\$ARGUMENTS/g, args).replace(/\$([1-9])/g, (_, d: string) => positional[Number(d) - 1] ?? '');
    const bashAllowed = cmd.allowedTools.some((t) => t === 'Bash' || t.startsWith('Bash('));
    const shell: string[] = [];
    for (const m of text.matchAll(/!`([^`]+)`/g)) shell.push(m[1]!);
    for (const command of shell) {
        let output: string;
        if (!bashAllowed) output = `[not run: ${command} — the command's allowed-tools does not list Bash]`;
        else {
            try {
                const r = await run('bash', ['-c', command], { cwd, timeout: 30_000, maxBuffer: 1024 * 1024 });
                output = (r.stdout + r.stderr).trim();
            } catch (error) {
                const e = error as { stdout?: string; stderr?: string; message: string };
                output = `${e.stdout ?? ''}${e.stderr ?? ''}`.trim() || e.message;
            }
        }
        text = text.replace(`!\`${command}\``, output);
    }
    // @path → file content (only paths that exist; an e-mail address or a handle stays as written).
    const refs = [...text.matchAll(/(^|\s)@([\w./~-]+[\w/-])/g)].map((m) => m[2]!);
    for (const ref of new Set(refs)) {
        const file = resolve(cwd, ref.replace(/^~(?=\/)/, process.env.HOME ?? '~'));
        const content = await readFile(file, 'utf8').catch(() => undefined);
        if (content !== undefined) text = text.split(`@${ref}`).join(`${ref}:\n\`\`\`\n${content.slice(0, 50_000)}\n\`\`\``);
    }
    return text;
}
