/**
 * `create_artifact`: Lumo's own document/creation tool. In the web app it is a client tool
 * that shows the content in the canvas (applications/lumo/.../artifact/createArtifactTool.ts,
 * GPL-3.0); the schema and deck format are kept so the model uses it as it was trained to.
 * Here the creation is saved as files on this machine, with DOCX/PDF/PPTX exports.
 */
import { mkdir, writeFile } from 'node:fs/promises';
import { join, relative } from 'node:path';

import { markdownToDocx } from '../../documents/docx.js';
import { markdownToPdf } from '../../documents/pdf.js';
import { deckToMarkdown, deckToPptx, parseDeck } from '../../documents/pptx.js';
import { str, type LocalTool, type ToolContext } from './types.js';

export const CREATE_ARTIFACT_TOOL_NAME = 'create_artifact';

const FORMATS = ['md', 'docx', 'pdf', 'pptx', 'html', 'json', 'source'] as const;
type Format = (typeof FORMATS)[number];

// Verbatim from Lumo's web client (PRESENTATION_DECK_FORMAT, D18).
const PRESENTATION_DECK_FORMAT =
    'Use `type: "presentation"` for a slide deck meant to be presented slide by slide. For this ' +
    'type, `content` is a JSON object (as a string), never HTML; the app designs the slides and ' +
    'makes the PowerPoint file. Shape: {"title": string, "slides": [slide, ...], "gaps": [string], ' +
    '"calculated": [{"value": string, "how": string}]}. Each slide has a `layout` and optional ' +
    '`notes` (speaker notes, plain text). Layouts: ' +
    '{"layout": "title", "title": string, "subtitle": string}; ' +
    '{"layout": "bullets", "title": string, "bullets": [string or {"text": string, "level": 2}]} ' +
    '(level 2 is a sub-point of the bullet before it); ' +
    '{"layout": "chart", "title": string, ' +
    '"chart": {"kind": "bar" | "line" | "pie", "categories": [string], "series": [{"name": string, ' +
    '"values": [number]}], "unit": string, "source": string}, "takeaway": string}; ' +
    '{"layout": "section", "title": string, "subtitle": string} (a chapter-break divider); ' +
    '{"layout": "two-column", "title": string, ' +
    '"left": [string or {"text": string, "level": 2}], ' +
    '"right": [string or {"text": string, "level": 2}]} (two equal bullet columns); ' +
    '{"layout": "quote", "quote": string, "attribution": string} (a large pull quote; title is optional). ' +
    'Start with a title slide. Use section dividers to break a long deck into chapters. ' +
    'Keep slides short: at most 6 bullets of about 15 words each; split a long list ' +
    'over several slides and put detail in the notes. A chart has at most 4 series; a pie has ' +
    "one. Never invent data: every number on a slide or in a chart must come from the user's " +
    'messages, their files, or web search results in this conversation, and a chart\'s `source` ' +
    'says which. If a slide needs data you don\'t have, use {"layout": "chart", ' +
    '"title": string, "chart": {"missing": "what data is needed"}} and add it to `gaps`; never use ' +
    "placeholder or example numbers. Write the slides in the user's language. ";

const DESCRIPTION =
    'Create a substantial, standalone deliverable and save it as files on the user\'s machine: a drafted ' +
    'email, letter, essay, report or other document (`type: "document"`, Markdown content), a complete ' +
    'script or program (`code`), a self-contained web page, demo or small game (`webpage`, full HTML with ' +
    'inline CSS/JS), or a slide deck (`presentation`). Use it whenever the user asks for a document, report, ' +
    'letter, presentation, slides, Word/PDF/PowerPoint file, or similar. Do NOT use it for answers, ' +
    'explanations or short snippets: write those in the chat. ' +
    PRESENTATION_DECK_FORMAT +
    'Exports (`formats`): a document is saved as Markdown and, by default, also as Word (docx); add "pdf" ' +
    'when the user wants a PDF. A presentation is saved as PowerPoint (pptx) plus a Markdown outline. ' +
    'A webpage is saved as .html, code with its own file extension. To revise a creation, call again with ' +
    'the same `id` and the full updated content (never a diff): the files are overwritten. ' +
    'After calling it, reply briefly with what you made; do not repeat the content.';

const EXT: Record<string, string> = {
    python: 'py', typescript: 'ts', javascript: 'js', tsx: 'tsx', jsx: 'jsx', html: 'html', css: 'css', bash: 'sh',
    shell: 'sh', sh: 'sh', zsh: 'sh', powershell: 'ps1', rust: 'rs', go: 'go', java: 'java', kotlin: 'kt', swift: 'swift',
    c: 'c', cpp: 'cpp', 'c++': 'cpp', csharp: 'cs', 'c#': 'cs', ruby: 'rb', php: 'php', sql: 'sql', json: 'json',
    yaml: 'yaml', yml: 'yml', toml: 'toml', markdown: 'md', lua: 'lua', r: 'r', dart: 'dart', scala: 'scala', text: 'txt',
};

function slug(id: string, title: string): string {
    const base = (id || title || 'creation')
        .toLowerCase()
        .normalize('NFKD')
        .replace(/[̀-ͯ]/g, '')
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '')
        .slice(0, 60);
    return base || 'creation';
}

function requestedFormats(raw: unknown, type: string): Set<Format> {
    const asked = Array.isArray(raw) ? raw.map(String).filter((f): f is Format => (FORMATS as readonly string[]).includes(f)) : [];
    const set = new Set<Format>(asked);
    switch (type) {
        case 'document':
            set.add('md');
            if (asked.length === 0) set.add('docx');
            break;
        case 'presentation':
            set.add('pptx');
            set.add('md');
            break;
        case 'webpage':
            set.add('html');
            break;
        default:
            set.add('source');
    }
    return set;
}

export interface ArtifactOptions {
    /** Folder for creations, relative to the working directory. Default: the working directory. */
    dir?: string;
}

export function createArtifactTool(opts: ArtifactOptions = {}): LocalTool {
    return {
        readOnly: false,
        definition: {
            type: 'function',
            function: {
                name: CREATE_ARTIFACT_TOOL_NAME,
                description: DESCRIPTION,
                parameters: {
                    type: 'object',
                    properties: {
                        id: {
                            type: 'string',
                            description:
                                'A short lowercase-kebab-case slug (2-4 words, e.g. "report-outline") that stably identifies this ' +
                                'creation and names its files. Reuse the exact same value when revising it.',
                        },
                        type: { type: 'string', enum: ['document', 'code', 'webpage', 'presentation'] },
                        title: { type: 'string', description: 'Title case, 2-5 words, describing the content.' },
                        language: { type: 'string', description: 'Programming language, only when type is "code".' },
                        formats: {
                            type: 'array',
                            items: { type: 'string', enum: ['md', 'docx', 'pdf', 'pptx', 'html'] },
                            description: 'Extra export formats, e.g. ["docx","pdf"]. Optional.',
                        },
                        content: { type: 'string', description: 'The full content.' },
                    },
                    required: ['id', 'type', 'title', 'content'],
                    additionalProperties: false,
                },
            },
        },
        describe: (a) => `create ${String(a.type ?? 'document')} "${String(a.title ?? a.id ?? '')}"`,
        async run(args, ctx: ToolContext) {
            const type = str(args, 'type');
            const title = str(args, 'title', false);
            const content = str(args, 'content');
            const language = str(args, 'language', false).toLowerCase();
            const name = slug(str(args, 'id', false), title);
            const dir = join(ctx.cwd, opts.dir ?? '.');
            await mkdir(dir, { recursive: true });
            const formats = requestedFormats(args.formats, type);
            const saved: string[] = [];
            const save = async (ext: string, data: string | Buffer) => {
                const file = join(dir, `${name}.${ext}`);
                await writeFile(file, data);
                saved.push(relative(ctx.cwd, file) || file);
            };

            if (type === 'presentation') {
                let deck;
                try {
                    deck = parseDeck(content);
                } catch (error) {
                    return {
                        content: `The presentation content is not valid deck JSON (${(error as Error).message}). Call create_artifact again with content as a JSON string in the documented shape.`,
                        isError: true,
                    };
                }
                await save('pptx', await deckToPptx(deck));
                const md = deckToMarkdown(deck);
                if (formats.has('md')) await save('md', md);
                if (formats.has('json')) await save('json', JSON.stringify(deck, null, 2));
                if (formats.has('docx')) await save('docx', await markdownToDocx(md, deck.title ?? title));
                if (formats.has('pdf')) await save('pdf', await markdownToPdf(md, deck.title ?? title));
            } else if (type === 'webpage') {
                await save('html', content);
            } else if (type === 'code') {
                await save(EXT[language] ?? (language && /^[a-z0-9]{1,5}$/.test(language) ? language : 'txt'), content);
            } else {
                // document (and anything unknown) is Markdown.
                if (formats.has('md')) await save('md', content);
                if (formats.has('docx')) await save('docx', await markdownToDocx(content, title));
                if (formats.has('pdf')) await save('pdf', await markdownToPdf(content, title));
                if (formats.has('html')) {
                    const { marked } = await import('marked');
                    const body = await marked.parse(content);
                    await save(
                        'html',
                        `<!DOCTYPE html>\n<html><head><meta charset="utf-8"><title>${escapeHtml(title)}</title>` +
                            '<style>body{font-family:system-ui,sans-serif;max-width:46rem;margin:2rem auto;padding:0 1rem;line-height:1.55}' +
                            'pre{background:#f3f3f3;padding:.8rem;overflow:auto}table{border-collapse:collapse}td,th{border:1px solid #ccc;padding:.3rem .5rem}</style>' +
                            `</head><body>\n${body}</body></html>\n`
                    );
                }
            }

            return {
                content: JSON.stringify({
                    ok: true,
                    files: saved,
                    message: "Saved on the user's machine. Don't repeat the content; tell the user briefly what you made and where.",
                }),
            };
        },
    };
}

function escapeHtml(s: string): string {
    return s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c] ?? c);
}
