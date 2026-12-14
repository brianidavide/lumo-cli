/**
 * A Markdown table drawn for a terminal. The rows come as the lines of the model's text (`| a | b |`, the
 * separator `|---|---|` second); what comes out are lines of text with ANSI styles, as wide as the room allows:
 *
 *   Host              │ Stato │ Problema
 *   ──────────────────┼───────┼─────────────────────────
 *   www.example.test  │ 200   │ Manca HSTS
 *
 * The header is bold, the separator row becomes the rule under it, `**bold**` and `code` in the cells are drawn,
 * columns are aligned by their visible width (wide characters count twice) and follow `:---:` / `---:`.
 * When the table is wider than the room, the widest columns are narrowed and their cells wrap between words;
 * when even that does not fit (a column cannot go under its longest word, nor under a minimum of 8), each row
 * becomes a card:
 *
 *   • www.example.test
 *     Stato: 200
 *     Problema: Manca HSTS
 */
import { displayWidth } from '../cli/screen.js';

/** SGR base of the whole table (e.g. '2;3' inside the thinking block); '' for none. */
export interface TableStyle {
    base: string;
}

const BOLD = 1;
const CODE = 2;
const DIM = 4;

/** Text with a style per character (code point). */
interface Styled {
    chars: string[];
    flags: number[];
}

const MIN_COLUMN = 8;
const SEPARATOR = ' │ ';

// ---- parsing ---------------------------------------------------------------------------------------

/** The cells of a table line: between the pipes, a `\|` is a pipe inside the cell. */
function splitRow(line: string): string[] {
    let text = line.trim();
    if (text.startsWith('|')) text = text.slice(1);
    if (text.endsWith('|') && !text.endsWith('\\|')) text = text.slice(0, -1);
    const cells: string[] = [];
    let cell = '';
    for (let i = 0; i < text.length; i++) {
        const ch = text[i]!;
        if (ch === '\\' && text[i + 1] === '|') {
            cell += '|';
            i++;
        } else if (ch === '|') {
            cells.push(cell.trim());
            cell = '';
        } else cell += ch;
    }
    cells.push(cell.trim());
    return cells;
}

const SEPARATOR_CELL = /^:?-+:?$/;

/** The alignments of a separator row (`:---`, `:---:`, `---:`), or undefined when the line is not one. */
function alignments(cells: string[]): ('left' | 'center' | 'right')[] | undefined {
    if (!cells.length || !cells.every((c) => SEPARATOR_CELL.test(c))) return undefined;
    return cells.map((c) => (c.startsWith(':') && c.endsWith(':') ? 'center' : c.endsWith(':') ? 'right' : 'left'));
}

/** `**bold**` and `code` become styles, `<br>` a line break; the marks themselves go. */
function parseInline(text: string): Styled {
    const source = text.replace(/<br\s*\/?>/gi, '\n');
    const chars: string[] = [];
    const flags: number[] = [];
    let bold = false;
    let code = false;
    for (let i = 0; i < source.length; i++) {
        if (!code && source.startsWith('**', i)) {
            bold = !bold;
            i++;
        } else if (source[i] === '`') code = !code;
        else {
            // Whole code points, so an emoji is one character.
            const cp = String.fromCodePoint(source.codePointAt(i)!);
            i += cp.length - 1;
            chars.push(cp);
            flags.push((bold ? BOLD : 0) | (code ? CODE : 0));
        }
    }
    return { chars, flags };
}

// ---- measuring and wrapping ----------------------------------------------------------------------

const width = (chars: string[]) => displayWidth(chars.join(''));

/** The words of a styled text (runs of non-space characters), with their style. */
function words(s: Styled): Styled[] {
    const out: Styled[] = [];
    let cur: Styled = { chars: [], flags: [] };
    s.chars.forEach((ch, i) => {
        if (ch === ' ' || ch === '\t') {
            if (cur.chars.length) out.push(cur);
            cur = { chars: [], flags: [] };
        } else {
            cur.chars.push(ch);
            cur.flags.push(s.flags[i]!);
        }
    });
    if (cur.chars.length) out.push(cur);
    return out;
}

/** The lines of a cell: its own line breaks, each broken between words to `max` columns (`first` for the first line). */
function wrap(cell: Styled, max: number, first = max): Styled[] {
    const lines: Styled[] = [];
    const paragraphs: Styled[] = [{ chars: [], flags: [] }];
    cell.chars.forEach((ch, i) => {
        if (ch === '\n') paragraphs.push({ chars: [], flags: [] });
        else {
            paragraphs[paragraphs.length - 1]!.chars.push(ch);
            paragraphs[paragraphs.length - 1]!.flags.push(cell.flags[i]!);
        }
    });
    for (const paragraph of paragraphs) {
        let line: Styled = { chars: [], flags: [] };
        let used = 0;
        const limit = () => (lines.length === 0 ? first : max);
        const flush = () => {
            lines.push(line);
            line = { chars: [], flags: [] };
            used = 0;
        };
        for (const word of words(paragraph)) {
            const w = width(word.chars);
            if (used && used + 1 + w > limit()) flush();
            if (w > limit()) {
                // A word wider than the column is cut where the line ends.
                for (let i = 0; i < word.chars.length; i++) {
                    const cw = displayWidth(word.chars[i]!);
                    if (used + cw > limit() && used) flush();
                    line.chars.push(word.chars[i]!);
                    line.flags.push(word.flags[i]!);
                    used += cw;
                }
                continue;
            }
            if (used) {
                line.chars.push(' ');
                line.flags.push(0);
                used++;
            }
            line.chars.push(...word.chars);
            line.flags.push(...word.flags);
            used += w;
        }
        flush();
    }
    // An empty cell is one empty line; trailing empty lines of <br><br> do not count.
    while (lines.length > 1 && !lines[lines.length - 1]!.chars.length) lines.pop();
    return lines;
}

// ---- painting ------------------------------------------------------------------------------------

function sgr(base: string, flags: number, extra = 0): string {
    const all = flags | extra;
    const codes = [base, all & BOLD ? '1' : '', all & DIM ? '2' : '', all & CODE ? '36' : ''].filter(Boolean);
    return codes.length ? `\x1b[${codes.join(';')}m` : '';
}

/** A styled line as text with ANSI codes: one run per change of style. */
function paintLine(line: Styled, base: string, extra = 0): string {
    let out = '';
    let run = '';
    let flags = -1;
    const close = () => {
        if (run) {
            const on = sgr(base, flags, extra);
            out += on ? `${on}${run}\x1b[0m` : run;
        }
        run = '';
    };
    line.chars.forEach((ch, i) => {
        if (line.flags[i] !== flags) {
            close();
            flags = line.flags[i]!;
        }
        run += ch;
    });
    close();
    return out;
}

const plain = (text: string, base: string, flags = 0) => {
    const on = sgr(base, flags);
    return on && text ? `${on}${text}\x1b[0m` : text;
};

function pad(painted: string, visible: number, target: number, align: 'left' | 'center' | 'right'): string {
    const gap = Math.max(0, target - visible);
    if (align === 'right') return ' '.repeat(gap) + painted;
    if (align === 'center') return ' '.repeat(Math.floor(gap / 2)) + painted + ' '.repeat(gap - Math.floor(gap / 2));
    return painted + ' '.repeat(gap);
}

// ---- layout --------------------------------------------------------------------------------------

/** Column widths that fit in `room` (or undefined): the widest are narrowed first, down to `floor`. */
function fitColumns(natural: number[], floor: number[], room: number): number[] | undefined {
    const gaps = SEPARATOR.length * (natural.length - 1);
    const w = [...natural];
    const total = () => w.reduce((a, b) => a + b, 0) + gaps;
    while (total() > room) {
        let widest = -1;
        for (let i = 0; i < w.length; i++) if (w[i]! > floor[i]! && (widest < 0 || w[i]! > w[widest]!)) widest = i;
        if (widest < 0) return undefined;
        w[widest]!--;
    }
    return w;
}

/**
 * The table as lines (ANSI styled, no trailing newline), or undefined when `rows` is not a table (the second
 * row must be the separator). `room` is the number of columns the lines may use.
 */
export function drawTable(rows: string[], room: number, style: TableStyle): string[] | undefined {
    if (rows.length < 2) return undefined;
    const aligns = alignments(splitRow(rows[1]!));
    if (!aligns) return undefined;
    const base = style.base;
    const head = splitRow(rows[0]!);
    const body = rows.slice(2).map(splitRow);
    const n = Math.max(head.length, aligns.length, ...body.map((r) => r.length));
    const cell = (row: string[], i: number): Styled => parseInline(row[i] ?? '');
    const headCells = Array.from({ length: n }, (_, i) => cell(head, i));
    const bodyCells = body.map((r) => Array.from({ length: n }, (_, i) => cell(r, i)));
    const all = [headCells, ...bodyCells];
    const align = (i: number) => aligns[i] ?? 'left';

    // Natural width of a column: its widest line; and the widest word (below that a word has to be cut).
    const natural = Array.from({ length: n }, (_, i) => Math.max(1, ...all.map((r) => Math.max(...wrap(r[i]!, Infinity).map((l) => width(l.chars))))));
    const longest = Array.from({ length: n }, (_, i) => Math.max(1, ...all.map((r) => Math.max(0, ...words(r[i]!).map((w) => width(w.chars))))));
    // A column is narrowed only down to its longest word (and not under the minimum): wrapping stays between words.
    const floor = natural.map((w, i) => Math.min(w, Math.max(MIN_COLUMN, longest[i]!)));
    const cols = fitColumns(natural, floor, room);
    return cols ? grid(headCells, bodyCells, cols, align, base) : cards(headCells, bodyCells, room, base);
}

function grid(head: Styled[], body: Styled[][], cols: number[], align: (i: number) => 'left' | 'center' | 'right', base: string): string[] {
    const sep = plain(SEPARATOR, base, DIM);
    const render = (row: Styled[], extra: number): string[] => {
        const cells = row.map((c, i) => wrap(c, cols[i]!));
        const height = Math.max(...cells.map((c) => c.length));
        const lines: string[] = [];
        for (let k = 0; k < height; k++) {
            const parts = cells.map((c, i) => {
                const line = c[k] ?? { chars: [], flags: [] };
                const last = i === cols.length - 1 && align(i) === 'left';
                const painted = paintLine(line, base, extra);
                return last ? painted : pad(painted, width(line.chars), cols[i]!, align(i));
            });
            // Empty cells at the end of the row leave no blanks (nor bars) behind.
            let used = parts.length;
            while (used > 1 && !cells[used - 1]![k]?.chars.length) used--;
            lines.push(parts.slice(0, used).join(sep).replace(/ +$/, ''));
        }
        return lines;
    };
    const out = render(head, BOLD);
    out.push(plain(cols.map((w) => '─'.repeat(w)).join('─┼─'), base, DIM));
    // Rows that wrap run together unless they are told apart: a line with just the column bars on each side of a
    // row that takes several lines (rows of one line need nothing).
    let before: string[] | undefined;
    for (const row of body) {
        const lines = render(row, 0);
        if (before && (before.length > 1 || lines.length > 1)) out.push(cols.slice(0, -1).map((w, i) => ' '.repeat(w) + (i === cols.length - 2 ? plain(' │', base, DIM) : sep)).join(''));
        out.push(...lines);
        before = lines;
    }
    return out;
}

/** One card per row: the first cell as a bullet, the others as `Header: value`, wrapped under it. */
function cards(head: Styled[], body: Styled[][], room: number, base: string): string[] {
    const out: string[] = [];
    for (const row of body) {
        const first = wrap(row[0]!, Math.max(8, room - 2));
        first.forEach((line, k) => out.push(`${k === 0 ? plain('•', base) : ' '} ${paintLine(line, base, BOLD)}`));
        if (!first.length) out.push(plain('•', base));
        for (let i = 1; i < row.length; i++) {
            const value = row[i]!;
            if (!value.chars.length) continue;
            const label = head[i]!.chars.length ? { chars: [...head[i]!.chars, ':', ' '], flags: [...head[i]!.flags.map(() => DIM), DIM, 0] } : { chars: [], flags: [] };
            const text: Styled = { chars: [...label.chars, ...value.chars], flags: [...label.flags, ...value.flags] };
            // Under the bullet's text, and the lines of a long value hang a little further.
            wrap(text, Math.max(8, room - 4), Math.max(8, room - 2)).forEach((line, k) => out.push(`${k === 0 ? '  ' : '    '}${paintLine(line, base)}`));
        }
    }
    return out;
}
