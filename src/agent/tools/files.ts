import { mkdir, readdir, readFile, stat, writeFile } from 'node:fs/promises';
import { dirname, isAbsolute, relative, resolve, extname } from 'node:path';

import { pdfText } from '../attachments.js';
import { num, str, truncate, type LocalTool, type ToolContext } from './types.js';

export function resolvePath(ctx: ToolContext, p: string): string {
    return isAbsolute(p) ? p : resolve(ctx.cwd, p);
}

function show(ctx: ToolContext, p: string): string {
    const rel = relative(ctx.cwd, p);
    return rel && !rel.startsWith('..') ? rel : p;
}

const IMAGE_TYPES: Record<string, string> = { '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.gif': 'image/gif', '.webp': 'image/webp' };
export const MAX_IMAGE_BYTES = 5 * 1024 * 1024;

export const readFileTool: LocalTool = {
    readOnly: true,
    definition: {
        type: 'function',
        function: {
            name: 'read_file',
            description:
                'Read a file from the local machine. Text files come back as numbered lines (use offset/limit for large ' +
                'files); PDFs as their extracted text; images (png, jpg, gif, webp) are shown to you so you can look at them.',
            parameters: {
                type: 'object',
                properties: {
                    file_path: { type: 'string', description: 'Path of the file, absolute or relative to the working directory' },
                    offset: { type: 'number', description: 'First line to read, 1-based (optional)' },
                    limit: { type: 'number', description: 'Maximum number of lines to read (optional, default 2000)' },
                },
                required: ['file_path'],
            },
        },
    },
    describe: (a) => `read ${String(a.file_path)}`,
    async run(args, ctx) {
        const file = resolvePath(ctx, str(args, 'file_path'));
        const mime = IMAGE_TYPES[extname(file).toLowerCase()];
        if (mime) {
            const bytes = await readFile(file);
            if (bytes.length > MAX_IMAGE_BYTES) return { content: `${file} is an image of ${bytes.length} bytes: too large to show (max ${MAX_IMAGE_BYTES}).`, isError: true };
            return { content: `[image ${file}, ${bytes.length} bytes: attached for you to look at]`, images: [{ data: bytes.toString('base64'), mimeType: mime }] };
        }
        const text = extname(file).toLowerCase() === '.pdf' ? (await pdfText(await readFile(file))).text : await readFile(file, 'utf8');
        const lines = text.split('\n');
        const offset = Math.max(1, num(args, 'offset') ?? 1);
        const limit = num(args, 'limit') ?? 2000;
        const slice = lines.slice(offset - 1, offset - 1 + limit);
        const width = String(offset + slice.length).length;
        const body = slice.map((l, i) => `${String(offset + i).padStart(width)}\t${l}`).join('\n');
        const more = offset - 1 + slice.length < lines.length ? `\n[file has ${lines.length} lines]` : '';
        return { content: truncate(body + more) };
    },
};

export const writeFileTool: LocalTool = {
    readOnly: false,
    definition: {
        type: 'function',
        function: {
            name: 'write_file',
            description:
                'Create or overwrite a file on the local machine with the given content. Parent folders are created.',
            parameters: {
                type: 'object',
                properties: {
                    file_path: { type: 'string', description: 'Path of the file, absolute or relative to the working directory' },
                    content: { type: 'string', description: 'Full content of the file' },
                },
                required: ['file_path', 'content'],
            },
        },
    },
    describe: (a) => `write ${String(a.file_path)}`,
    async plan(args, ctx) {
        if (typeof args.file_path !== 'string' || typeof args.content !== 'string') return undefined;
        const file = resolvePath(ctx, args.file_path);
        const before = await readFile(file, 'utf8').catch(() => null);
        return { path: file, before, after: args.content };
    },
    async run(args, ctx) {
        const file = resolvePath(ctx, str(args, 'file_path'));
        const content = str(args, 'content');
        await mkdir(dirname(file), { recursive: true });
        await writeFile(file, content, 'utf8');
        return { content: `Wrote ${content.length} characters to ${show(ctx, file)}` };
    },
};

export const editFileTool: LocalTool = {
    readOnly: false,
    definition: {
        type: 'function',
        function: {
            name: 'edit',
            description:
                'Replace an exact piece of text in an existing file. old_string must match exactly (including indentation) ' +
                'and be unique in the file unless replace_all is true. Read the file first.',
            parameters: {
                type: 'object',
                properties: {
                    file_path: { type: 'string', description: 'Path of the file to change' },
                    old_string: { type: 'string', description: 'Exact text to replace' },
                    new_string: { type: 'string', description: 'Replacement text' },
                    replace_all: { type: 'boolean', description: 'Replace every occurrence (default false)' },
                },
                required: ['file_path', 'old_string', 'new_string'],
            },
        },
    },
    describe: (a) => `edit ${String(a.file_path)}`,
    async plan(args, ctx) {
        if (typeof args.file_path !== 'string' || typeof args.old_string !== 'string' || typeof args.new_string !== 'string') return undefined;
        if (!args.old_string) return undefined;
        const file = resolvePath(ctx, args.file_path);
        const text = await readFile(file, 'utf8').catch(() => null);
        if (text === null) return undefined;
        const count = text.split(args.old_string).length - 1;
        const all = args.replace_all === true;
        if (count === 0 || (count > 1 && !all)) return undefined;
        const newS = args.new_string;
        const after = all ? text.split(args.old_string).join(newS) : text.replace(args.old_string, () => newS);
        return { path: file, before: text, after };
    },
    async run(args, ctx) {
        const file = resolvePath(ctx, str(args, 'file_path'));
        const oldS = str(args, 'old_string');
        const newS = str(args, 'new_string');
        const all = args.replace_all === true;
        const text = await readFile(file, 'utf8');
        if (!oldS) return { content: 'old_string must not be empty', isError: true };
        const count = text.split(oldS).length - 1;
        if (count === 0) return { content: `old_string not found in ${show(ctx, file)}`, isError: true };
        if (count > 1 && !all) {
            return {
                content: `old_string occurs ${count} times in ${show(ctx, file)}; add context to make it unique or set replace_all`,
                isError: true,
            };
        }
        const next = all ? text.split(oldS).join(newS) : text.replace(oldS, () => newS);
        await writeFile(file, next, 'utf8');
        return { content: `Edited ${show(ctx, file)} (${all ? count : 1} replacement${count > 1 && all ? 's' : ''})` };
    },
};

export const listDirTool: LocalTool = {
    readOnly: true,
    definition: {
        type: 'function',
        function: {
            name: 'list_directory',
            description: 'List the entries of a folder on the local machine (folders end with /).',
            parameters: {
                type: 'object',
                properties: { path: { type: 'string', description: 'Folder path (default: working directory)' } },
                required: [],
            },
        },
    },
    describe: (a) => `list ${String(a.path ?? '.')}`,
    async run(args, ctx) {
        const dir = resolvePath(ctx, str(args, 'path', false) || '.');
        const entries = await readdir(dir, { withFileTypes: true });
        const lines = entries
            .sort((a, b) => a.name.localeCompare(b.name))
            .map((e) => (e.isDirectory() ? `${e.name}/` : e.name));
        return { content: truncate(lines.join('\n') || '(empty)') };
    },
};

export async function exists(p: string): Promise<boolean> {
    try {
        await stat(p);
        return true;
    } catch {
        return false;
    }
}
