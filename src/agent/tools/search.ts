import { spawn } from 'node:child_process';
import { glob, readFile, stat } from 'node:fs/promises';
import { relative } from 'node:path';

import { resolvePath } from './files.js';
import { str, truncate, type LocalTool } from './types.js';

const IGNORED = ['**/node_modules/**', '**/.git/**', '**/dist/**'];

export const globTool: LocalTool = {
    readOnly: true,
    definition: {
        type: 'function',
        function: {
            name: 'glob',
            description: 'Find files by glob pattern, e.g. "src/**/*.ts". Skips node_modules, .git and dist.',
            parameters: {
                type: 'object',
                properties: {
                    pattern: { type: 'string', description: 'Glob pattern' },
                    path: { type: 'string', description: 'Folder to search in (default: working directory)' },
                },
                required: ['pattern'],
            },
        },
    },
    describe: (a) => `glob ${String(a.pattern)}`,
    async run(args, ctx) {
        const root = resolvePath(ctx, str(args, 'path', false) || '.');
        const found: string[] = [];
        for await (const entry of glob(str(args, 'pattern'), { cwd: root, exclude: (p: string) => IGNORED.some((g) => matchesIgnored(p, g)) })) {
            found.push(String(entry));
            if (found.length >= 500) break;
        }
        found.sort();
        return { content: found.length ? truncate(found.join('\n')) : 'No files found' };
    },
};

function matchesIgnored(p: string, g: string): boolean {
    const name = g.replace(/\*\*\//g, '').replace(/\/\*\*/g, '');
    return p.split(/[\\/]/).includes(name);
}

function hasRipgrep(): Promise<boolean> {
    return new Promise((res) => {
        const p = spawn('rg', ['--version'], { stdio: 'ignore', windowsHide: true });
        p.on('error', () => res(false));
        p.on('exit', (code) => res(code === 0));
    });
}

export const grepTool: LocalTool = {
    readOnly: true,
    definition: {
        type: 'function',
        function: {
            name: 'grep_search',
            description:
                'Search file contents with a regular expression. Returns matching lines as path:line:text. ' +
                'Optionally restrict to files matching a glob.',
            parameters: {
                type: 'object',
                properties: {
                    pattern: { type: 'string', description: 'Regular expression' },
                    path: { type: 'string', description: 'Folder or file to search (default: working directory)' },
                    glob: { type: 'string', description: 'Only search files matching this glob, e.g. "*.ts"' },
                },
                required: ['pattern'],
            },
        },
    },
    describe: (a) => `grep ${String(a.pattern)}`,
    async run(args, ctx) {
        const pattern = str(args, 'pattern');
        const target = resolvePath(ctx, str(args, 'path', false) || '.');
        const fileGlob = str(args, 'glob', false);

        if (await hasRipgrep()) {
            const rgArgs = ['--line-number', '--no-heading', '--color=never', '--max-count=50'];
            if (fileGlob) rgArgs.push('--glob', fileGlob);
            rgArgs.push('--', pattern, target);
            const out = await new Promise<string>((res, rej) => {
                const p = spawn('rg', rgArgs, { cwd: ctx.cwd, windowsHide: true });
                let buf = '';
                p.stdout.on('data', (d: Buffer) => (buf += d.toString()));
                p.on('error', rej);
                p.on('exit', () => res(buf));
            });
            const lines = out
                .split('\n')
                .filter(Boolean)
                .map((l) => (l.startsWith(ctx.cwd) ? relative(ctx.cwd, l.slice(0, l.indexOf(':'))) + l.slice(l.indexOf(':')) : l));
            return { content: lines.length ? truncate(lines.slice(0, 500).join('\n')) : 'No matches' };
        }

        // Fallback without ripgrep.
        const re = new RegExp(pattern);
        const results: string[] = [];
        const s = await stat(target);
        const files: string[] = [];
        if (s.isFile()) files.push(target);
        else
            for await (const f of glob(fileGlob ? `**/${fileGlob}` : '**/*', {
                cwd: target,
                exclude: (p: string) => IGNORED.some((g) => matchesIgnored(p, g)),
            }))
                files.push(resolvePath({ cwd: target }, String(f)));
        for (const f of files) {
            if (results.length >= 500) break;
            let text: string;
            try {
                if (!(await stat(f)).isFile()) continue;
                text = await readFile(f, 'utf8');
            } catch {
                continue;
            }
            if (text.includes('\u0000')) continue;
            text.split('\n').forEach((line, i) => {
                if (re.test(line) && results.length < 500) results.push(`${relative(ctx.cwd, f)}:${i + 1}:${line}`);
            });
        }
        return { content: results.length ? truncate(results.join('\n')) : 'No matches' };
    },
};
