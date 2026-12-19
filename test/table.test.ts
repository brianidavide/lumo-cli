import { PassThrough } from 'node:stream';

import { describe, expect, it } from 'vitest';

import { displayWidth, stripAnsi } from '../src/cli/screen.js';
import { TextRenderer } from '../src/output/text.js';
import { Wrapper } from '../src/output/wrap.js';

function render(text: string, width = 80, opts: { chunk?: number; gutter?: string; base?: string; end?: boolean } = {}): string {
    let out = '';
    const w = new Wrapper((s) => (out += s), () => width, { base: opts.base ?? '', gutter: opts.gutter ?? '' });
    const chunk = opts.chunk ?? 3;
    for (let i = 0; i < text.length; i += chunk) w.push(text.slice(i, i + chunk));
    if (opts.end !== false) w.end();
    return out;
}
const plain = (text: string, width = 80, opts = {}) => stripAnsi(render(text, width, opts));
const lines = (s: string) => s.split('\n');
/** Display columns at which the column bars stand on a line. */
const bars = (line: string) => [...line].reduce<number[]>((acc, ch, i) => (ch === '│' ? [...acc, displayWidth(line.slice(0, i))] : acc), []);

const HOSTS = '| Host | Stato | Problema principale |\n|---|---|---|\n| `www.example.test` | 200 | Manca HSTS; CSP con `default-src *` |\n| `api.example.test` | **200** | CORS aperto a ogni origine, anche con credenziali |\n';

describe('a Markdown table in the text', () => {
    it('is drawn: header, a rule under it instead of the |---| row, aligned columns', () => {
        expect(plain('| Host | Stato |\n|---|---|\n| www.example.test | 200 |\n| api | 301 |\n')).toBe(
            ['Host             │ Stato', '─────────────────┼──────', 'www.example.test │ 200', 'api              │ 301', ''].join('\n')
        );
        const out = plain(HOSTS);
        expect(out).not.toMatch(/\|/);
        expect(out).not.toContain('---');
    });

    it('draws the Markdown inside the cells and the header in bold', () => {
        const raw = render(HOSTS);
        const text = stripAnsi(raw);
        expect(text).not.toMatch(/\*\*|`/);
        expect(text).toContain('www.example.test');
        expect(text).toContain('default-src *');
        expect(raw).toContain('\x1b[1mHost'); // header
        expect(raw).toContain('\x1b[1m200'); // **200**
        expect(raw).toContain('\x1b[36mwww.example.test'); // code
        expect(raw).toMatch(/\x1b\[2m │ \x1b\[0m/); // quiet column separators
    });

    it('follows :---:, ---: and :--- in the separator row', () => {
        expect(plain('| N | Voto |\n|:---:|---:|\n| a | 5 |\n| bbbbb | 10 |\n')).toBe(['  N   │ Voto', '──────┼─────', '  a   │    5', 'bbbbb │   10', ''].join('\n'));
        expect(plain('| a | b |\n|:--|--|\n| xx | y |\n')).toBe(['a  │ b', '───┼──', 'xx │ y', ''].join('\n'));
    });

    it('aligns by visible width: CJK and wide emoji count twice', () => {
        expect(displayWidth('日本語')).toBe(6);
        for (const symbol of ['✅', '❌', '⭐', '⚡', '🚀']) expect(displayWidth(symbol)).toBe(2);
        expect(displayWidth('✻')).toBe(1);
        const out = lines(plain('| a | b |\n|---|---|\n| ✅ | 日本語 |\n| x | y |')).filter(Boolean);
        expect(out[0]).toBe('a  │ b');
        for (const l of out.filter((x) => x.includes('│'))) expect(bars(l)).toEqual([3]);
    });

    it('unescapes \\| in a cell and breaks a cell at <br>', () => {
        const out = plain('| a | b |\n|---|---|\n| x \\| y | uno<br>due |\n');
        expect(out).toContain('x | y │ uno');
        expect(out).toContain('│ due');
    });

    it('fits the width: at 80 and at 60 no line is wider, the columns stay aligned, the words stay whole', () => {
        const wide =
            '| Controllo | Esito | Dettaglio | Azione consigliata |\n|---|---|---|---|\n' +
            '| Intestazioni di sicurezza | Da sistemare | Manca Strict-Transport-Security sull\'host principale | Aggiungere l\'intestazione con max-age di un anno |\n' +
            '| Reindirizzamenti | Parziale | Due salti da http a https | Un solo salto con codice 301 |\n';
        for (const width of [80, 60]) {
            const out = lines(plain(wide, width)).filter(Boolean);
            for (const l of out) expect(displayWidth(l)).toBeLessThanOrEqual(width);
            const cols = out.filter((l) => l.includes('│')).map(bars);
            for (const b of cols) expect(b).toEqual(cols[0]);
            // Wrapped inside the cells, between words: every word of the text is still whole somewhere.
            for (const word of ['Strict-Transport-Security', 'Intestazioni', 'consigliata', 'max-age', 'codice']) expect(out.join('\n')).toContain(word);
        }
        // A cell that wraps makes its row several lines.
        expect(lines(plain(wide, 80)).filter(Boolean).length).toBeGreaterThan(5);
    });

    it('falls back to cards when the columns cannot be narrowed enough', () => {
        const table = HOSTS;
        // 40 columns still holds this one as a grid (16 + 5 + 10 for the longest words); 30 does not.
        expect(plain(table, 40)).toContain('│');
        for (const width of [30, 24]) {
            const out = lines(plain(table, width)).filter(Boolean);
            for (const l of out) expect(displayWidth(l)).toBeLessThanOrEqual(width);
            expect(out[0]).toBe('• www.example.test');
            expect(out).toContain('  Stato: 200');
            expect(out.join(' ').replace(/\s+/g, ' ')).toContain('Problema principale: Manca HSTS;');
            expect(out.filter((l) => l.startsWith('• '))).toHaveLength(2);
            expect(out.join('\n')).not.toMatch(/│|─|\*\*|`/);
        }
        // The header is not repeated as a row, and an empty cell has no line.
        const sparse = plain('| Nome | Colonna1 | Colonna2 |\n|---|---|---|\n| uno | x |  |\n', 20);
        expect(lines(sparse).filter(Boolean)).toEqual(['• uno', '  Colonna1: x']);
        // and in a grid, an empty cell at the end of a row leaves no trailing blanks
        expect(plain('| a | b |\n|---|---|\n| 1 |  |\n')).toBe(['a │ b', '──┼──', '1', ''].join('\n'));
        for (const l of lines(plain('| Nome | Altro |\n|---|---|\n| lungolungo |  |\n| x | y |\n'))) expect(l).toBe(l.trimEnd());
    });

    it('tells a row that wraps apart with a line of column bars, and leaves one-line rows tight', () => {
        const t = '| Host | Nota |\n|---|---|\n| a | breve |\n| b | breve |\n| c | una nota che deve andare a capo perché è molto lunga |\n| d | breve |\n';
        const out = lines(plain(t, 30)).filter((l, i, all) => i < all.length - 1);
        const gaps = out.map((l, i) => (/^ +│$/.test(l) ? i : -1)).filter((i) => i >= 0);
        const row = (name: string) => out.findIndex((l) => l.startsWith(`${name} `));
        expect(gaps).toHaveLength(2);
        expect(row('b') - row('a')).toBe(1); // tight
        expect(gaps[0]).toBe(row('c') - 1); // before the row that wraps
        expect(gaps[1]).toBe(row('d') - 1); // and after it
        for (const l of out) expect(displayWidth(l)).toBeLessThanOrEqual(30);
    });

    it('keeps the gutter on every line (thinking block) and the base style', () => {
        const raw = render(HOSTS, 60, { gutter: '│ ', base: '2;3' });
        const out = lines(stripAnsi(raw)).filter(Boolean);
        expect(out.length).toBeGreaterThan(3);
        for (const l of out) expect(l.startsWith('│ ')).toBe(true);
        expect(raw).toContain('\x1b[2;3;1m');
    });

    it('a table at the very end, with no final line break, is drawn when the block ends', () => {
        expect(plain('| a | b |\n|---|---|\n| 1 | 2 |')).toBe(['a │ b', '──┼──', '1 │ 2', ''].join('\n'));
        // Held back while it can still grow: nothing is printed before the block ends.
        expect(render('| a | b |\n|---|---|\n| 1 | 2 |', 80, { end: false })).toBe('');
        expect(render('| a | b |\n|---|---|\n| 1 | 2 |\n', 80, { end: false })).toBe('');
    });

    it('ends at the first line that is not a row; text goes on normally before and after', () => {
        const out = plain('Prima il testo.\n\n| a | b |\n|---|---|\n| 1 | 2 |\n\nDopo la tabella, che **conta**.\n', 40, { chunk: 1 });
        expect(out).toBe(['Prima il testo.', '', 'a │ b', '──┼──', '1 │ 2', '', 'Dopo la tabella, che conta.', ''].join('\n'));
        expect(plain('| a | b |\n|---|---|\n| 1 | 2 |\nsubito dopo\n')).toBe(['a │ b', '──┼──', '1 │ 2', 'subito dopo', ''].join('\n'));
    });

    it('draws a table that is indented, and one split into 1-character chunks', () => {
        const text = '- voce:\n  | a | b |\n  |---|---|\n  | 1 | 2 |\n';
        expect(plain(text, 40, { chunk: 1 })).toBe(['• voce:', '  a │ b', '  ──┼──', '  1 │ 2', ''].join('\n'));
        expect(plain(HOSTS, 70, { chunk: 1 })).toBe(plain(HOSTS, 70, { chunk: 1000 }));
    });

    it('lines that start with | but do not form a table print as before', () => {
        expect(plain('| a | b |\nsolo testo\n')).toBe('| a | b |\nsolo testo\n');
        expect(plain('| a | b |\n| c | d |\n')).toBe('| a | b |\n| c | d |\n');
        expect(plain('| solo una riga')).toBe('| solo una riga\n');
        // not even when the second row looks almost like a separator
        expect(plain('| a | b |\n| - x | - |\n| 1 | 2 |\n')).toBe('| a | b |\n| - x | - |\n| 1 | 2 |\n');
        // inside a fenced block a table is code
        expect(plain('```\n| a | b |\n|---|---|\n```\n')).toBe('```\n| a | b |\n|---|---|\n```\n');
    });

    it('is only for the colour terminal: plain output keeps the text as the model wrote it', () => {
        const out = new PassThrough();
        let printed = '';
        out.on('data', (d) => (printed += String(d)));
        (out as unknown as { columns: number }).columns = 80;
        const r = new TextRenderer(out, true, false);
        r.handle({ type: 'text', text: '| a | b |\n|---|---|\n| 1 | 2 |\n' });
        r.handle({ type: 'text_end' });
        expect(printed).toBe('| a | b |\n|---|---|\n| 1 | 2 |\n');
    });

    it('is what the renderer prints on the colour terminal, and only once complete', () => {
        const out = new PassThrough();
        let printed = '';
        out.on('data', (d) => (printed += String(d)));
        (out as unknown as { columns: number }).columns = 60;
        const r = new TextRenderer(out, true, true);
        r.handle({ type: 'text', text: 'Ecco:\n\n| a | b |\n|---|---|\n' });
        expect(stripAnsi(printed)).toBe('Ecco:\n\n'); // the table is held back while it can grow
        r.handle({ type: 'text', text: '| `x` | **y** |\n' });
        r.handle({ type: 'text_end' });
        expect(stripAnsi(printed)).toBe('Ecco:\n\na │ b\n──┼──\nx │ y\n');
    });
});
