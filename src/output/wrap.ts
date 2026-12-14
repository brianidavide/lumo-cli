/**
 * Streaming word wrap for the terminal, with a light Markdown look: text arrives in small chunks
 * and goes out a word at a time, broken between words at the terminal width, every line behind the
 * same left gutter. **bold**, `code`, # headings and list bullets are drawn instead of shown as
 * marks; fenced code passes through unwrapped so it stays as written. Lines that start with | are held
 * back until the block ends and drawn as a table (table.ts); when they do not form one they print as they came.
 */
import { displayWidth } from '../cli/screen.js';
import { drawTable } from './table.js';

export interface WrapStyle {
    /** SGR codes applied to all the text of the block (e.g. '2;3' dim italic for thinking). */
    base: string;
    /** Printed at the start of every line (may hold ANSI). */
    gutter: string;
}

export class Wrapper {
    private col = 0;
    private word = '';
    private space = false;
    private lineStart = true;
    private lead = 0;
    private raw = false;
    /** The next word follows a mark that was not printed (a heading's #): no space before it. */
    private noSpace = false;
    private rawCode = false;
    private fence = false;
    private heading = false;
    private hang = 0;
    private bold = false;
    private code = false;
    private gutterWidth: number;
    /** A table being collected: its rows so far (held back, drawn when it ends), the row in progress, spaces before the next row. */
    private rows: string[] | undefined;
    private rowRaw: string | undefined;
    private gap = '';
    private tableLead = 0;

    constructor(
        private readonly write: (s: string) => void,
        private readonly width: () => number,
        private readonly style: WrapStyle
    ) {
        this.gutterWidth = displayWidth(style.gutter);
    }

    private sgr(extra: string[] = []): string {
        const codes = [this.style.base, this.heading || this.bold ? '1' : '', this.code ? '36' : '', ...extra].filter(Boolean);
        return codes.length ? `\x1b[${codes.join(';')}m` : '';
    }

    private paint(s: string): string {
        const on = this.sgr();
        return on ? `${on}${s}\x1b[0m` : s;
    }

    private startLine(): void {
        this.write(this.style.gutter);
        this.col = this.gutterWidth;
    }

    push(text: string): void {
        for (const ch of text) {
            if (ch === '\r') continue;
            if (this.rows && this.rowRaw === undefined) {
                // Between the rows of a table: another row goes on, anything else ends it.
                if (ch === '|') {
                    this.gap = '';
                    this.rowRaw = '|';
                    continue;
                }
                if (ch === ' ' || ch === '\t') {
                    this.gap += ch;
                    continue;
                }
                const gap = this.gap;
                this.gap = '';
                this.flushTable();
                for (const g of gap) this.push(g);
            }
            if (this.rowRaw !== undefined) {
                if (ch === '\n') {
                    this.rows!.push(this.rowRaw);
                    this.rowRaw = undefined;
                } else this.rowRaw += ch;
                continue;
            }
            if (ch === '\n') {
                // A short line inside a ``` block (a single backtick) was waiting for a third character.
                if (this.fence && this.lineStart && this.word) this.beginRaw();
                this.flushWord();
                this.endLine();
                continue;
            }
            if (this.raw) {
                this.write(this.paintRaw(ch));
                continue;
            }
            if (ch === ' ' || ch === '\t') {
                if (this.lineStart && !this.word) this.lead += ch === '\t' ? 4 : 1;
                else {
                    this.flushWord();
                    this.space = true;
                }
                continue;
            }
            this.word += ch;
            // Decide early on lines that must not be wrapped, so they still stream. Inside a ``` block every
            // line is code, but a line that starts with one or two backticks may turn out to be the closing
            // ```: wait for the third character, so the closing fence is recognised and the block ends.
            if (this.lineStart && !this.fence && this.word === '|') {
                // A line that starts with | may be a table: hold its rows back until the table ends.
                this.word = '';
                this.rows = [];
                this.rowRaw = '|';
                this.tableLead = this.lead;
            } else if (this.lineStart && (this.fence ? this.word.length >= 3 || !/^`+$/.test(this.word) : this.word === '```')) this.beginRaw();
        }
    }

    /** End of the block: print what is still held and close the line. */
    end(): void {
        if (this.rows) {
            if (this.rowRaw !== undefined) this.rows.push(this.rowRaw);
            this.rowRaw = undefined;
            this.flushTable();
        }
        if (this.fence && this.lineStart && this.word) this.beginRaw();
        this.flushWord();
        if (!this.lineStart) this.endLine();
        this.bold = this.code = false;
    }

    /** The held rows end: a table is drawn, lines that do not form one are printed as they came. */
    private flushTable(): void {
        const rows = this.rows ?? [];
        this.rows = undefined;
        this.rowRaw = undefined;
        const indent = ' '.repeat(this.tableLead);
        const room = Math.max(20, this.width()) - this.gutterWidth - this.tableLead;
        const lines = drawTable(rows, room, { base: this.style.base });
        for (const l of lines ?? rows.map((r) => this.paint(r))) this.write(`${this.style.gutter}${indent}${l}\n`);
        this.tableLead = 0;
        this.col = 0;
        this.space = false;
        this.lineStart = true;
        this.lead = 0;
        this.heading = false;
        this.hang = 0;
    }

    private beginRaw(): void {
        this.raw = true;
        this.lineStart = false;
        this.startLine();
        const text = `${' '.repeat(this.lead)}${this.word}`;
        // Inside a ``` block (and on its fences) the text is code.
        this.rawCode = this.fence || this.word.startsWith('```');
        if (this.word.startsWith('```')) this.fence = !this.fence;
        this.word = '';
        this.write(this.paintRaw(text));
    }

    private paintRaw(s: string): string {
        if (!this.rawCode) return this.paint(s);
        const on = `\x1b[${[this.style.base, '36'].filter(Boolean).join(';')}m`;
        return `${on}${s}\x1b[0m`;
    }

    private endLine(): void {
        this.raw = false;
        if (this.lineStart) this.startLine(); // empty line: keep the gutter
        this.write('\n');
        this.col = 0;
        this.space = false;
        this.lineStart = true;
        this.lead = 0;
        this.heading = false;
        this.hang = 0;
    }

    private flushWord(): void {
        if (!this.word) return;
        const word = this.word;
        this.word = '';
        if (this.lineStart) {
            this.lineStart = false;
            this.startLine();
            if (/^#{1,6}$/.test(word)) {
                this.heading = true;
                this.noSpace = true;
                return;
            }
            const indent = ' '.repeat(this.lead);
            if (word === '-' || word === '*' || word === '+') {
                this.write(indent + this.paint('•'));
                this.col += this.lead + 1;
                this.hang = this.lead + 2;
                return;
            }
            if (/^\d+[.)]$/.test(word)) {
                this.write(indent + this.paint(word));
                this.col += this.lead + displayWidth(word);
                this.hang = this.lead + displayWidth(word) + 1;
                return;
            }
            this.write(indent);
            this.col += this.lead;
            this.hang = this.lead;
            this.space = false;
        }
        // Inline marks: ** toggles bold, ` toggles code; the marks themselves are not printed.
        let out = '';
        let run = '';
        const close = () => {
            if (run) out += this.paint(run);
            run = '';
        };
        for (let i = 0; i < word.length; i++) {
            if (!this.code && word.startsWith('**', i)) {
                close();
                this.bold = !this.bold;
                i++;
                continue;
            }
            if (word[i] === '`') {
                close();
                this.code = !this.code;
                continue;
            }
            run += word[i];
        }
        close();
        const visible = displayWidth(word.replace(/\*\*|`/g, ''));
        if (!visible) {
            this.write(out);
            return;
        }
        const lineWidth = Math.max(20, this.width());
        const need = (this.space ? 1 : 0) + visible;
        if (this.col + need > lineWidth && this.col > this.gutterWidth + this.hang) {
            this.write('\n');
            this.startLine();
            this.write(' '.repeat(this.hang));
            this.col += this.hang;
            this.space = false;
        }
        if (this.space && !this.noSpace) {
            this.write(' ');
            this.col++;
        }
        this.write(out);
        this.col += visible;
        this.space = this.noSpace = false;
    }
}

/**
 * Plain text broken into lines of at most `width` columns, between words (spaces inside a line are kept
 * as they are; a word wider than a line is cut where the line ends, as a terminal would). Line breaks in
 * the text stay, and so does the indentation of each line; the lines a long one is broken into get `hang`
 * more spaces. For showing a whole command that does not fit on one line.
 */
export function wrapText(text: string, width: number, hang = 0): string[] {
    const limit = Math.max(8, width);
    const out: string[] = [];
    for (const source of text.replace(/\r/g, '').replace(/\t/g, '    ').split('\n')) {
        const indent = ' '.repeat(Math.min(/^ */.exec(source)![0].length, Math.floor(limit / 2)));
        const more = ' '.repeat(Math.min(hang, Math.floor(limit / 4)));
        let line = indent;
        let used = indent.length;
        let filled = false;
        const flush = () => {
            out.push(line.trimEnd());
            line = indent + more;
            used = line.length;
            filled = false;
        };
        for (const token of source.trimStart().split(/( +)/)) {
            if (!token) continue;
            const w = displayWidth(token);
            if (token.startsWith(' ')) {
                if (!filled) continue;
                if (used + w <= limit) {
                    line += token;
                    used += w;
                } else flush();
                continue;
            }
            // Start a new line for a word that fits on one, so it is not split.
            if (filled && used + w > limit && w <= limit - indent.length - more.length) flush();
            for (const ch of token) {
                const cw = displayWidth(ch);
                if (used + cw > limit) flush();
                line += ch;
                used += cw;
                filled = true;
            }
        }
        if (filled || !source.trim()) flush();
    }
    return out;
}

/**
 * One line of light Markdown drawn for a terminal: `**bold**` and `` `code` `` lose their marks and get a look,
 * `#` headings are bold, `- ` and `* ` bullets become `•`. `base` is the SGR code of the whole line (for example
 * '2' for dim); with `color` false the marks go and no codes are written. Meant for short result lines (a sub-agent's report), not for streaming.
 */
export function styleInline(line: string, base = '', color = true): string {
    let text = line;
    let heading = false;
    const lead = /^(\s*)(#{1,6}\s+|[-*+]\s+)/.exec(text);
    if (lead) {
        heading = lead[2]!.startsWith('#');
        text = `${lead[1]}${heading ? '' : '• '}${text.slice(lead[0].length)}`;
    }
    let bold = heading;
    let code = false;
    let out = '';
    let run = '';
    const paint = (s: string) => {
        const codes = [base, bold ? '1' : '', code ? '36' : ''].filter(Boolean);
        return color && codes.length ? `\x1b[${codes.join(';')}m${s}\x1b[0m` : s;
    };
    const close = () => {
        if (run) out += paint(run);
        run = '';
    };
    for (let i = 0; i < text.length; i++) {
        if (!code && text.startsWith('**', i)) {
            close();
            bold = !bold;
            i++;
        } else if (text[i] === '`') {
            close();
            code = !code;
        } else run += text[i];
    }
    close();
    return out;
}
