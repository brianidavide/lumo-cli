import { describe, expect, it } from 'vitest';
import { Wrapper } from '../src/output/wrap.js';
import { stripAnsi } from '../src/cli/screen.js';

function render(chunks: string[], width = 40, gutter = '') {
    let out = '';
    const w = new Wrapper((s) => (out += s), () => width, { base: '', gutter });
    for (const c of chunks) w.push(c);
    w.end();
    return stripAnsi(out);
}

describe('Wrapper', () => {
    it('breaks between words at the width, also when words arrive split across chunks', () => {
        const text = 'Prima di passare ai controlli attivi, leggo la parte centrale del report.';
        const lines = render(text.match(/.{1,3}/g)!, 30).trimEnd().split('\n');
        for (const l of lines) expect(l.length).toBeLessThanOrEqual(30);
        expect(lines.join(' ')).toBe(text);
    });

    it('keeps the gutter on every line and draws Markdown marks', () => {
        const out = render(['## Titolo\n- uno **due** `tre` quattro cinque sei sette otto\n'], 30, '│ ');
        expect(out).toBe('│ Titolo\n│ • uno due tre quattro cinque\n│   sei sette otto\n');
    });

    it('leaves tables and fenced code unwrapped', () => {
        const table = '| a | b | c | d | e | f | g | h | i | j | k |';
        expect(render([`${table}\n\`\`\`\nconst x = 1; const y = 2; const z = 3;\n\`\`\`\n`], 20)).toBe(`${table}\n\`\`\`\nconst x = 1; const y = 2; const z = 3;\n\`\`\`\n`);
    });
});
