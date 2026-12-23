/**
 * The check before Lumo's final answer: files people will look at that were made or changed in this
 * turn and never looked at, and files the answer names that do not exist. Seen in the behaviour
 * benchmark (15/12/2026): decks, PDFs and pages delivered without a look ("the layout is fine"), and
 * answers pointing to file names that were never written.
 */
import { existsSync, statSync } from 'node:fs';
import { readdir, stat } from 'node:fs/promises';
import { basename, extname, isAbsolute, join, relative, resolve } from 'node:path';

export const VISUAL_EXTENSIONS = new Set(['.html', '.htm', '.svg', '.pdf', '.pptx', '.docx', '.odt', '.odp', '.png', '.jpg', '.jpeg', '.webp', '.mp4', '.webm', '.mov']);
const SKIP_DIRS = new Set(['lumo-images', 'node_modules', '.git', '.venv', 'venv', '__pycache__', 'target', '.next', '.cache']);
const MAX_ENTRIES = 4000;

export interface ProjectFiles {
    /** Visual files (absolute paths) with their mtime; after `since`, only those new or changed since that scan. */
    changed: Map<string, number>;
    /** Every file name seen (basename), to check names mentioned in the answer. */
    names: Set<string>;
}

export async function scanProject(cwd: string, since?: Map<string, number>, depth = 4): Promise<ProjectFiles> {
    const changed = new Map<string, number>();
    const names = new Set<string>();
    let seen = 0;
    const walk = async (dir: string, level: number): Promise<void> => {
        if (seen > MAX_ENTRIES) return;
        const entries = await readdir(dir, { withFileTypes: true }).catch(() => []);
        for (const e of entries) {
            if (++seen > MAX_ENTRIES) return;
            const full = join(dir, e.name);
            if (e.isDirectory()) {
                if (level < depth && !SKIP_DIRS.has(e.name) && !e.name.startsWith('.')) await walk(full, level + 1);
                continue;
            }
            names.add(e.name);
            if (!VISUAL_EXTENSIONS.has(extname(e.name).toLowerCase())) continue;
            const s = await stat(full).catch(() => undefined);
            if (s && since?.get(full) !== s.mtimeMs) changed.set(full, s.mtimeMs);
        }
    };
    await walk(cwd, 0);
    return { changed, names };
}

const NAMED_FILE = /(?<![\w/:.-])((?:\.{0,2}\/)?(?:[\w-][\w .-]*\/)*[\w][\w-]*(?:\.[\w-]+)*\.(?:html?|pdf|pptx|docx|xlsx|csv|svg|png|jpe?g|md|txt|py|js|mjs|ts|json|sh))(?![\w/])/gi;

/** File names the answer mentions that exist nowhere in the project. */
export function missingNamed(answer: string, cwd: string, files: ProjectFiles): string[] {
    const out = new Set<string>();
    // Text in code blocks is often an example, not a claim about a file.
    const text = answer.replace(/```[\s\S]*?```/g, ' ');
    for (const m of text.matchAll(NAMED_FILE)) {
        const name = m[1]!.trim();
        if (/^https?:|^www\./i.test(name)) continue;
        // "Node.js", "Vue.js", "Next.js": names of software, not files (seen on 17/12/2026: a right
        // answer about Node.js was sent back as naming a missing file). A file in backticks still counts.
        const at = m.index ?? 0;
        if (/^[A-Z][\w]*\.js$/.test(name) && !(text[at - 1] === '`' && text[at + m[0].length] === '`')) continue;
        const full = isAbsolute(name) ? name : resolve(cwd, name);
        if (existsSync(full) || files.names.has(basename(name))) continue;
        out.add(name);
    }
    return [...out].slice(0, 6);
}

/** The visual files changed in this turn and not looked at since their last change. */
export function notLookedAt(files: ProjectFiles, looked: Map<string, number>, cwd: string): string[] {
    const out: string[] = [];
    for (const [file, mtime] of files.changed) {
        const at = looked.get(file);
        if (at !== undefined && at >= mtime - 1) continue;
        out.push(relative(cwd, file) || file);
    }
    // A site has many images: name the pages and documents first.
    return out.sort((a, b) => Number(/\.(png|jpe?g|webp)$/i.test(a)) - Number(/\.(png|jpe?g|webp)$/i.test(b))).slice(0, 8);
}

/** Problems a preview measured in this turn, on files not changed since (seen 16/12/2026: 5px chart labels left as they were). */
export function stillFlagged(flagged: Map<string, { at: number; problems: string }>, cwd: string): string[] {
    const out: string[] = [];
    for (const [file, f] of flagged) {
        let mtime: number;
        try {
            mtime = statSync(file).mtimeMs;
        } catch {
            continue;
        }
        // mtimeMs has a fraction and Date.now() does not: a write in the same millisecond as the preview is not a change.
        if (Math.floor(mtime) <= f.at) out.push(`${relative(cwd, file) || file} (${f.problems})`);
    }
    return out.slice(0, 4);
}

export function lookNote(unchecked: string[], missing: string[], prefix: string, flagged: string[] = []): string {
    const parts: string[] = [];
    if (flagged.length) {
        parts.push(
            `your last preview measured problems you have not fixed: ${flagged.join('; ')}. Fix them and preview again, ` +
                'or, if one cannot or should not be fixed, say so in the answer'
        );
    }
    if (unchecked.length) {
        parts.push(
            `these files people will look at were made or changed and you have not looked at them since: ${unchecked.join(', ')}. ` +
                'Call preview on each (or on the PDF/HTML they become), compare what you see with the request, fix what is wrong'
        );
    }
    if (missing.length) parts.push(`your answer names files that do not exist: ${missing.join(', ')}. Save them under those names, or correct the names in the answer`);
    // The answer written after this note replaces the first one, which the user never sees. "Saying only
    // what you checked" made Lumo report the check instead of answering (benchmark 17/12/2026).
    return (
        `${prefix} before this answer goes to the user: ${parts.join('; and ')}. ` +
        'Then write your final answer again, complete and in the language and form the user asked for: it replaces the previous one, ' +
        'which the user will not see. Answer the request, not this note; do not describe how something looks unless you saw it, ' +
        'and if a file cannot be checked, say so.]'
    );
}
