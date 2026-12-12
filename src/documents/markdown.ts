/** Markdown → a small block/inline model shared by the DOCX and PDF writers. */
import { marked, type Token, type Tokens } from 'marked';

export interface Run {
    text: string;
    bold?: boolean;
    italic?: boolean;
    code?: boolean;
    strike?: boolean;
    link?: string;
}

export type Block =
    | { kind: 'heading'; level: number; runs: Run[] }
    | { kind: 'paragraph'; runs: Run[] }
    | { kind: 'list-item'; ordered: boolean; number: number; depth: number; runs: Run[] }
    | { kind: 'code'; lang: string; text: string }
    | { kind: 'quote'; runs: Run[] }
    | { kind: 'table'; header: Run[][]; rows: Run[][][] }
    | { kind: 'rule' };

function inline(tokens: Token[] | undefined, style: Omit<Run, 'text'> = {}): Run[] {
    const out: Run[] = [];
    for (const t of tokens ?? []) {
        switch (t.type) {
            case 'strong':
                out.push(...inline((t as Tokens.Strong).tokens, { ...style, bold: true }));
                break;
            case 'em':
                out.push(...inline((t as Tokens.Em).tokens, { ...style, italic: true }));
                break;
            case 'del':
                out.push(...inline((t as Tokens.Del).tokens, { ...style, strike: true }));
                break;
            case 'codespan':
                out.push({ ...style, text: decode((t as Tokens.Codespan).text), code: true });
                break;
            case 'link':
                out.push(...inline((t as Tokens.Link).tokens, { ...style, link: (t as Tokens.Link).href }));
                break;
            case 'br':
                out.push({ ...style, text: '\n' });
                break;
            case 'text': {
                const tt = t as Tokens.Text;
                if (tt.tokens?.length) out.push(...inline(tt.tokens, style));
                else out.push({ ...style, text: decode(tt.text) });
                break;
            }
            case 'escape':
                out.push({ ...style, text: decode((t as Tokens.Escape).text) });
                break;
            case 'image':
                out.push({ ...style, text: `[${(t as Tokens.Image).text || 'image'}]` });
                break;
            default:
                if ('text' in t && typeof t.text === 'string') out.push({ ...style, text: decode(t.text) });
        }
    }
    return out;
}

function decode(s: string): string {
    return s
        .replace(/&amp;/g, '&')
        .replace(/&lt;/g, '<')
        .replace(/&gt;/g, '>')
        .replace(/&quot;/g, '"')
        .replace(/&#39;/g, "'");
}

function walk(tokens: Token[], out: Block[], depth = 0): void {
    for (const t of tokens) {
        switch (t.type) {
            case 'heading':
                out.push({ kind: 'heading', level: (t as Tokens.Heading).depth, runs: inline((t as Tokens.Heading).tokens) });
                break;
            case 'paragraph':
                out.push({ kind: 'paragraph', runs: inline((t as Tokens.Paragraph).tokens) });
                break;
            case 'text':
                out.push({ kind: 'paragraph', runs: inline((t as Tokens.Text).tokens ?? [t]) });
                break;
            case 'list': {
                const list = t as Tokens.List;
                let n = typeof list.start === 'number' ? list.start : 1;
                for (const item of list.items) {
                    const first = item.tokens.find((x) => x.type === 'text' || x.type === 'paragraph') as
                        | Tokens.Text
                        | Tokens.Paragraph
                        | undefined;
                    const runs = first ? inline(first.tokens ?? [first as Token]) : [];
                    if (item.task) runs.unshift({ text: item.checked ? '☑ ' : '☐ ' });
                    out.push({ kind: 'list-item', ordered: list.ordered, number: n++, depth, runs });
                    const rest = item.tokens.filter((x) => x !== first);
                    walk(rest, out, depth + 1);
                }
                break;
            }
            case 'code':
                out.push({ kind: 'code', lang: (t as Tokens.Code).lang ?? '', text: (t as Tokens.Code).text });
                break;
            case 'blockquote':
                for (const inner of (t as Tokens.Blockquote).tokens) {
                    if (inner.type === 'paragraph') out.push({ kind: 'quote', runs: inline((inner as Tokens.Paragraph).tokens) });
                    else walk([inner], out, depth);
                }
                break;
            case 'table': {
                const tb = t as Tokens.Table;
                out.push({
                    kind: 'table',
                    header: tb.header.map((c) => inline(c.tokens)),
                    rows: tb.rows.map((r) => r.map((c) => inline(c.tokens))),
                });
                break;
            }
            case 'hr':
                out.push({ kind: 'rule' });
                break;
            default:
                break; // space, html, def
        }
    }
}

export function parseMarkdown(md: string): Block[] {
    const out: Block[] = [];
    walk(marked.lexer(md), out);
    return out;
}

export function runsText(runs: Run[]): string {
    return runs.map((r) => r.text).join('');
}
