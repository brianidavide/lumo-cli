/**
 * Files in the user's messages: `@path` in a prompt (REPL, -p) and image/document blocks in
 * stream-json input. Images go to Lumo as images; text files and PDFs (as extracted text) go into the
 * message. Only paths that exist are taken: an e-mail address or a handle stays as written.
 */
import { officeText, OFFICE_EXTENSIONS } from '../documents/read-office.js';
import { readFile, stat } from 'node:fs/promises';
import { extname, resolve } from 'node:path';
import { randomUUID } from 'node:crypto';

import type { TurnImage } from '../lumo/types.js';

export const IMAGE_EXTENSIONS: Record<string, string> = {
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.gif': 'image/gif',
    '.webp': 'image/webp',
};
const MAX_IMAGE_BYTES = 5 * 1024 * 1024;
const MAX_TEXT_CHARS = 100_000;

/** Text of a PDF, page by page. */
export async function pdfText(bytes: Uint8Array): Promise<{ pages: number; text: string }> {
    const { extractText, getDocumentProxy } = await import('unpdf');
    const pdf = await getDocumentProxy(new Uint8Array(bytes));
    const { totalPages, text } = await extractText(pdf, { mergePages: false });
    const pages = (text as string[]).map((t, i) => `--- page ${i + 1} ---\n${t.trim()}`);
    return { pages: totalPages, text: pages.join('\n\n') };
}

const clip = (s: string) => (s.length > MAX_TEXT_CHARS ? `${s.slice(0, MAX_TEXT_CHARS)}\n[… cut at ${MAX_TEXT_CHARS} characters]` : s);

export interface Attached {
    text: string;
    images: TurnImage[];
    /** One line per attached file, for the user. */
    notes: string[];
}

/** Resolve `@path` mentions in a prompt. */
export async function attachMentions(prompt: string, cwd: string): Promise<Attached> {
    const images: TurnImage[] = [];
    const notes: string[] = [];
    const blocks: string[] = [];
    let text = prompt;
    const refs = new Set([...prompt.matchAll(/(^|\s)@("[^"]+"|[\w./~+-]*[\w/+-])/g)].map((m) => m[2]!));
    for (const ref of refs) {
        const raw = ref.startsWith('"') ? ref.slice(1, -1) : ref;
        const file = resolve(cwd, raw.replace(/^~(?=\/)/, process.env.HOME ?? '~'));
        const info = await stat(file).catch(() => undefined);
        if (!info?.isFile()) continue;
        const ext = extname(file).toLowerCase();
        try {
            if (IMAGE_EXTENSIONS[ext]) {
                if (info.size > MAX_IMAGE_BYTES) {
                    notes.push(`${raw}: image too large (${info.size} bytes, max ${MAX_IMAGE_BYTES})`);
                    continue;
                }
                images.push({ id: randomUUID(), data: (await readFile(file)).toString('base64') });
                text = text.split(`@${ref}`).join(`[image ${raw}, attached]`);
                notes.push(`attached image ${raw}`);
            } else if (ext === '.pdf') {
                const { pages, text: body } = await pdfText(await readFile(file));
                blocks.push(`${raw} (PDF, ${pages} pages, extracted text):\n\`\`\`\n${clip(body)}\n\`\`\``);
                text = text.split(`@${ref}`).join(raw);
                notes.push(`attached ${raw} (PDF, ${pages} pages, as text)`);
            } else if (OFFICE_EXTENSIONS.has(ext)) {
                const body = await officeText(await readFile(file), ext);
                blocks.push(`${raw} (${ext.slice(1)}, extracted text):\n\`\`\`\n${clip(body)}\n\`\`\``);
                text = text.split(`@${ref}`).join(raw);
                notes.push(`attached ${raw} (as text)`);
            } else {
                const body = await readFile(file, 'utf8');
                if (body.includes('\u0000')) {
                    notes.push(`${raw}: binary file, not attached`);
                    continue;
                }
                blocks.push(`${raw}:\n\`\`\`\n${clip(body)}\n\`\`\``);
                text = text.split(`@${ref}`).join(raw);
                notes.push(`attached ${raw}`);
            }
        } catch (error) {
            notes.push(`${raw}: ${(error as Error).message}`);
        }
    }
    return { text: blocks.length ? `${text}\n\n${blocks.join('\n\n')}` : text, images, notes };
}

/** Content blocks of a stream-json user message (Claude's shape) → text and images. */
export async function attachBlocks(content: unknown): Promise<{ text: string; images: TurnImage[] }> {
    if (typeof content === 'string') return { text: content, images: [] };
    if (!Array.isArray(content)) return { text: '', images: [] };
    const texts: string[] = [];
    const images: TurnImage[] = [];
    for (const b of content as Record<string, any>[]) {
        if (b?.type === 'text') texts.push(String(b.text ?? ''));
        else if (b?.type === 'image' && b.source?.type === 'base64' && typeof b.source.data === 'string') {
            images.push({ id: randomUUID(), data: b.source.data });
        } else if (b?.type === 'document' && b.source?.type === 'base64' && b.source.media_type === 'application/pdf') {
            try {
                const { pages, text } = await pdfText(Buffer.from(String(b.source.data), 'base64'));
                texts.push(`${b.title ?? 'document'} (PDF, ${pages} pages, extracted text):\n\`\`\`\n${clip(text)}\n\`\`\``);
            } catch (error) {
                texts.push(`[a PDF could not be read: ${(error as Error).message}]`);
            }
        } else if (b?.type === 'document' && b.source?.type === 'text') {
            texts.push(`${b.title ?? 'document'}:\n\`\`\`\n${clip(String(b.source.data ?? ''))}\n\`\`\``);
        }
    }
    return { text: texts.join('\n'), images };
}
