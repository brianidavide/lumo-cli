import { mkdir, readdir, readFile, stat, writeFile } from 'node:fs/promises';
import { furtherOn } from './outline.js';
import { dirname, isAbsolute, relative, resolve, extname } from 'node:path';

import { officeText, OFFICE_EXTENSIONS } from '../../documents/read-office.js';
import { pdfText } from '../attachments.js';
import { num, str, truncate, type LocalTool, type ToolContext, type ToolResult } from './types.js';
import { syntaxNote, syntaxProblem } from './syntax.js';

export function resolvePath(ctx: ToolContext, p: string): string {
    return isAbsolute(p) ? p : resolve(ctx.cwd, p);
}

function show(ctx: ToolContext, p: string): string {
    const rel = relative(ctx.cwd, p);
    return rel && !rel.startsWith('..') ? rel : p;
}

const IMAGE_TYPES: Record<string, string> = { '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.gif': 'image/gif', '.webp': 'image/webp' };
export const MAX_IMAGE_BYTES = 5 * 1024 * 1024;
/** As many as the agent passes on from one step. */
const IMAGES_AT_ONCE = 4;

/** The text of a file: PDFs and office documents extracted, other files as UTF-8. */
async function textOf(file: string): Promise<string> {
    const ext = extname(file).toLowerCase();
    if (ext === '.pdf') return (await pdfText(await readFile(file))).text;
    if (OFFICE_EXTENSIONS.has(ext)) return officeText(await readFile(file), ext);
    if (ext === '.doc' || ext === '.xls' || ext === '.ppt') throw new Error(`${ext} is the old binary format: save it as ${ext}x to read it`);
    return readFile(file, 'utf8');
}

export const readFileTool: LocalTool = {
    readOnly: true,
    definition: {
        type: 'function',
        function: {
            name: 'read_file',
            description:
                'Read a file from the local machine. Text files come back as numbered lines (use offset/limit for large ' +
                'files); PDFs and office documents (docx, odt, xlsx, ods, rtf) as their extracted text; images (png, jpg, gif, ' +
                'webp) are shown to you so you can look at them. To read several files at once, give file_paths instead. ' +
                'One read gives whole lines up to about 25k characters; when it stops before the end it lists what the rest of the file defines, with line numbers.',
            parameters: {
                type: 'object',
                properties: {
                    file_path: { type: 'string', description: 'Path of the file, absolute or relative to the working directory' },
                    file_paths: { type: 'array', items: { type: 'string' }, description: 'Several files to read in one call (at most 10, of which 4 images)' },
                    offset: { type: 'number', description: 'First line to read, 1-based (optional)' },
                    limit: { type: 'number', description: 'Maximum number of lines to read (optional, default 2000)' },
                },
                required: [],
            },
        },
    },
    describe: (a) => (Array.isArray(a.file_paths) ? `read ${a.file_paths.map(String).join(', ')}` : `read ${String(a.file_path)}`),
    async run(args, ctx) {
        if (Array.isArray(args.file_paths) && args.file_paths.length) {
            const paths = args.file_paths.map(String).slice(0, 10);
            const parts: string[] = [];
            const images: NonNullable<ToolResult['images']> = [];
            for (const p of paths) {
                try {
                    const type = IMAGE_TYPES[extname(p).toLowerCase()];
                    if (type) {
                        const bytes = await readFile(resolvePath(ctx, p));
                        const why = bytes.length > MAX_IMAGE_BYTES ? `too large to show (max ${MAX_IMAGE_BYTES} bytes)` : images.length >= IMAGES_AT_ONCE ? `not shown: at most ${IMAGES_AT_ONCE} images in one call, read it in another` : '';
                        if (!why) images.push({ data: bytes.toString('base64'), mimeType: type });
                        parts.push(`==> ${p} <==\n[image, ${bytes.length} bytes: ${why || 'attached for you to look at'}]`);
                        continue;
                    }
                    const text = await textOf(resolvePath(ctx, p));
                    const lines = text.split('\n');
                    const width = String(Math.min(lines.length, 2000)).length;
                    parts.push(`==> ${p} <==\n${lines.slice(0, 2000).map((l, i) => `${String(i + 1).padStart(width)}\t${l}`).join('\n')}${lines.length > 2000 ? `\n${furtherOn(p, lines, 2000)}` : ''}`);
                } catch (error) {
                    parts.push(`==> ${p} <==\nError: ${(error as Error).message}`);
                }
            }
            return { content: truncate(parts.join('\n\n')), ...(images.length ? { images } : {}) };
        }
        const file = resolvePath(ctx, str(args, 'file_path'));
        const mime = IMAGE_TYPES[extname(file).toLowerCase()];
        if (mime) {
            const bytes = await readFile(file);
            if (bytes.length > MAX_IMAGE_BYTES) return { content: `${file} is an image of ${bytes.length} bytes: too large to show (max ${MAX_IMAGE_BYTES}).`, isError: true };
            return { content: `[image ${file}, ${bytes.length} bytes: attached for you to look at]`, images: [{ data: bytes.toString('base64'), mimeType: mime }] };
        }
        const text = await textOf(file);
        const lines = text.split('\n');
        const offset = Math.max(1, num(args, 'offset') ?? 1);
        const limit = num(args, 'limit') ?? 2000;
        let slice = lines.slice(offset - 1, offset - 1 + limit);
        // One read gives whole lines up to about READ_CHARS, never a cut in the middle of the file.
        let size = 0;
        const fits = slice.findIndex((l) => (size += l.length + 8) > READ_CHARS);
        if (fits > 0) slice = slice.slice(0, fits);
        const width = String(offset + slice.length).length;
        const body = slice.map((l, i) => `${String(offset + i).padStart(width)}\t${l}`).join('\n');
        const end = offset - 1 + slice.length;
        // What the rest of the file defines, so the next read goes where it is needed (idea from Lumo Code).
        const more = end < lines.length ? `\n${furtherOn(file, lines, end)}` : '';
        return { content: truncate(body + more) };
    },
};

/** Characters of numbered lines one read_file gives at most (below the 30k cut of tool output). */
const READ_CHARS = 25_000;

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
        const problem = await syntaxProblem(file, content);
        return { content: `Wrote ${content.length} characters to ${show(ctx, file)}${syntaxNote(problem)}` };
    },
};

interface Replacement {
    old_string: string;
    new_string: string;
    replace_all?: boolean;
}

/**
 * Apply one replacement to `text`. An exact match comes first; if there is none, a match that ignores
 * each line's leading whitespace (the usual slip when code is retyped), as long as it is unique.
 */
export function applyReplacement(text: string, r: Replacement): { text: string; count: number; loose?: boolean } | { error: string } {
    if (!r.old_string) return { error: 'old_string must not be empty' };
    const count = text.split(r.old_string).length - 1;
    if (count > 1 && !r.replace_all) return { error: `old_string occurs ${count} times; add context to make it unique or set replace_all` };
    if (count >= 1) {
        const next = r.replace_all ? text.split(r.old_string).join(r.new_string) : text.replace(r.old_string, () => r.new_string);
        return { text: next, count: r.replace_all ? count : 1 };
    }
    const want = r.old_string.split('\n').map((l) => l.trim());
    while (want.length && want[want.length - 1] === '') want.pop();
    if (!want.length) return { error: 'old_string not found' };
    const lines = text.split('\n');
    const hits: number[] = [];
    for (let i = 0; i + want.length <= lines.length; i++) {
        if (want.every((w, j) => lines[i + j]!.trim() === w)) hits.push(i);
    }
    if (hits.length === 0) return { error: 'old_string not found' };
    if (hits.length > 1) return { error: `old_string matches ${hits.length} places when indentation is ignored; add context` };
    const at = hits[0]!;
    // Keep the file's indentation: shift the new lines by the difference on the first line.
    const fileIndent = /^\s*/.exec(lines[at]!)![0];
    const givenIndent = /^\s*/.exec(r.old_string.split('\n')[0]!)![0];
    const replaced = r.new_string.split('\n').map((l) => (l.startsWith(givenIndent) ? fileIndent + l.slice(givenIndent.length) : l));
    return { text: [...lines.slice(0, at), ...replaced, ...lines.slice(at + want.length)].join('\n'), count: 1, loose: true };
}

function replacements(args: Record<string, unknown>): Replacement[] | string {
    if (Array.isArray(args.edits) && args.edits.length) {
        const list: Replacement[] = [];
        for (const [i, e] of (args.edits as Record<string, unknown>[]).entries()) {
            if (typeof e?.old_string !== 'string' || typeof e?.new_string !== 'string') return `edits[${i}] needs old_string and new_string`;
            list.push({ old_string: e.old_string, new_string: e.new_string, replace_all: e.replace_all === true });
        }
        return list;
    }
    if (typeof args.old_string !== 'string' || typeof args.new_string !== 'string') return 'give old_string and new_string, or edits';
    return [{ old_string: args.old_string, new_string: args.new_string, replace_all: args.replace_all === true }];
}

/** All replacements in order on one text; all or nothing. */
function applyAll(text: string, list: Replacement[]): { text: string; count: number; loose: number } | { error: string } {
    let cur = text;
    let count = 0;
    let loose = 0;
    for (const [i, r] of list.entries()) {
        const res = applyReplacement(cur, r);
        if ('error' in res) {
            // Seen in the benchmark (18/12/2026): after "edits[0]: ... No change was made." Lumo took the other
            // edits for done and rebuilt the document without them. Say it so it cannot be read otherwise.
            const where = /not found/.test(res.error) ? nearest(text, r.old_string) : undefined;
            const what =
                list.length > 1
                    ? `edits[${i}] failed: ${res.error}. NONE of the ${list.length} edits was applied: the file is unchanged. ` +
                      `Send all ${list.length} again with edits[${i}] fixed.`
                    : `${res.error}: the file is unchanged.`;
            return { error: where ? `${what} Copy old_string from the file as it is now; the closest text in it is:\n${where}` : `${what} Read the file and copy old_string from it.` };
        }
        cur = res.text;
        count += res.count;
        if (res.loose) loose++;
    }
    return { text: cur, count, loose };
}

/**
 * The lines of `text` closest to the first line of `wanted`, with line numbers, so that a failed edit
 * shows what is really there instead of leaving Lumo to retype it from memory once more.
 */
export function nearest(text: string, wanted: string): string | undefined {
    const first = wanted.split('\n').map((l) => l.trim()).find(Boolean);
    if (!first) return undefined;
    const words = (s: string) => new Set(s.toLowerCase().match(/[\p{L}\p{N}_]+/gu) ?? []);
    const want = words(first);
    if (!want.size) return undefined;
    const lines = text.split('\n');
    let best = -1;
    let score = 0;
    for (const [i, line] of lines.entries()) {
        const have = words(line);
        let common = 0;
        for (const w of want) if (have.has(w)) common++;
        const s = common / Math.max(want.size, have.size);
        if (s > score) [best, score] = [i, s];
    }
    if (best < 0 || score < 0.3) return undefined;
    const span = Math.max(1, wanted.split('\n').length);
    return lines
        .slice(Math.max(0, best - 1), Math.min(lines.length, best + span + 1))
        .map((l, k) => `${Math.max(0, best - 1) + k + 1}\t${l.length > 300 ? `${l.slice(0, 300)}…` : l}`)
        .join('\n');
}

export const editFileTool: LocalTool = {
    readOnly: false,
    definition: {
        type: 'function',
        function: {
            name: 'edit',
            description:
                'Replace an exact piece of text in an existing file. old_string must match exactly (including indentation) ' +
                'and be unique in the file unless replace_all is true. Read the file first. For several changes to the same ' +
                'file give edits: [{old_string, new_string, replace_all?}, ...], applied in order, all or none.',
            parameters: {
                type: 'object',
                properties: {
                    file_path: { type: 'string', description: 'Path of the file to change' },
                    old_string: { type: 'string', description: 'Exact text to replace' },
                    new_string: { type: 'string', description: 'Replacement text' },
                    replace_all: { type: 'boolean', description: 'Replace every occurrence (default false)' },
                    edits: {
                        type: 'array',
                        description: 'Several replacements in this file, in order (instead of old_string/new_string)',
                        items: {
                            type: 'object',
                            properties: { old_string: { type: 'string' }, new_string: { type: 'string' }, replace_all: { type: 'boolean' } },
                            required: ['old_string', 'new_string'],
                        },
                    },
                },
                required: ['file_path'],
            },
        },
    },
    describe: (a) => `edit ${String(a.file_path)}${Array.isArray(a.edits) ? ` (${a.edits.length} changes)` : ''}`,
    async plan(args, ctx) {
        if (typeof args.file_path !== 'string') return undefined;
        const list = replacements(args);
        if (typeof list === 'string') return undefined;
        const file = resolvePath(ctx, args.file_path);
        const text = await readFile(file, 'utf8').catch(() => null);
        if (text === null) return undefined;
        const res = applyAll(text, list);
        return 'error' in res ? undefined : { path: file, before: text, after: res.text };
    },
    async run(args, ctx) {
        const file = resolvePath(ctx, str(args, 'file_path'));
        const list = replacements(args);
        if (typeof list === 'string') return { content: list, isError: true };
        const text = await readFile(file, 'utf8');
        const res = applyAll(text, list);
        if ('error' in res) return { content: `${res.error} (${show(ctx, file)})`, isError: true };
        await writeFile(file, res.text, 'utf8');
        const loose = res.loose ? `; ${res.loose} matched ignoring indentation, kept the file's indentation` : '';
        const problem = await syntaxProblem(file, res.text);
        return { content: `Edited ${show(ctx, file)} (${res.count} replacement${res.count === 1 ? '' : 's'}${loose})${syntaxNote(problem)}` };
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
