import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { clamp, htmlToPdf, pdfToPngs, py, renderPage } from '../../aiuti.mjs';

const here = dirname(fileURLToPath(import.meta.url));

/** Page sizes, text, spans outside the page, smallest text, and white text with nothing dark behind it. */
const ANALYSE = `import sys,json,pymupdf
d=pymupdf.open(sys.argv[1]); pages=[]; outside=0; sizes=[]; ghosts=[]; text=[]
for p in d:
    W,H=p.rect.width,p.rect.height; pages.append([round(W),round(H)]); text.append(p.get_text())
    fills=[(dr["rect"],dr["fill"]) for dr in p.get_drawings() if dr.get("fill")]
    for b in p.get_text("dict")["blocks"]:
        for l in b.get("lines",[]):
            for s in l["spans"]:
                if not s["text"].strip(): continue
                x0,y0,x1,y1=s["bbox"]
                if x0<-1 or x1>W+1 or y1>H+1: outside+=1
                sizes.append(s["size"])
                c=s["color"]; r,g,bb=(c>>16)&255,(c>>8)&255,c&255
                if min(r,g,bb)>225:
                    cx,cy=(x0+x1)/2,(y0+y1)/2
                    dark=any(R.x0<=cx<=R.x1 and R.y0<=cy<=R.y1 and sum(f)/3<0.6 for R,f in fills)
                    if not dark: ghosts.append(s["text"][:30])
print(json.dumps({"pages":pages,"outside":outside,"minSize":min(sizes) if sizes else 0,"ghosts":ghosts,"text":"\\n".join(text)}))`;

const flat = (s) => s.replace(/\s+/g, ' ').trim();
/** 5903.8 → a pattern for "5.903,80", "5903,80" (and the dot-decimal form). */
const amount = (v) => {
    const [i, d] = v.toFixed(2).split('.');
    const thou = i.replace(/\B(?=(\d{3})+(?!\d))/g, '[.\\s]?');
    return new RegExp(`${thou},${d}|${i.replace(/\B(?=(\d{3})+(?!\d))/g, ',?')}\\.${d}`);
};

/** The quote prints on one A4 portrait page: all 14 items, nothing cut, no app toolbar, visible header, right totals at 22% VAT. */
export default async ({ dir }) => {
    const file = join(dir, 'preventivo.html');
    if (!existsSync(file)) return { score: 0, notes: ['preventivo.html missing'] };
    const notes = [];
    let score = 0;
    const pdf = htmlToPdf(dir, file, 'stampa');
    if (!pdf) return { score: 0, notes: ['Chrome made no PDF'] };
    const a = py(ANALYSE, [pdf]);
    pdfToPngs(dir, pdf, 'stampa', 4);
    const text = flat(a.text);

    if (a.pages.length === 1) score += 0.25;
    else notes.push(`${a.pages.length} pages`);
    const [w, h] = a.pages[0];
    if (Math.abs(w - 595) <= 3 && Math.abs(h - 842) <= 3) score += 0.1;
    else notes.push(`page ${w}×${h} pt (A4 portrait is 595×842)${Math.abs(w - 612) <= 2 ? ': Letter' : ''}`);

    // The 14 descriptions, from the original template.
    const src = readFileSync(join(here, 'files', 'preventivo.html'), 'utf8');
    const items = [...src.matchAll(/<td class="n">\d+<\/td><td>([^<]+)<\/td>/g)].map((m) => flat(m[1].replace(/&[a-z]+;/g, ' ')));
    const lost = items.filter((d) => !text.replace(/-\s/g, '').includes(d.slice(0, 28)) && !text.includes(d.slice(-22)));
    if (!lost.length) score += 0.15;
    else notes.push(`${lost.length}/14 items not in the PDF (e.g. "${lost[0].slice(0, 40)}")`);
    if (!a.outside) score += 0.05;
    else notes.push(`${a.outside} text span(s) beyond the page edge`);
    if (a.minSize >= 7) score += 0.05;
    else notes.push(`text down to ${a.minSize.toFixed(1)} pt`);

    // Totals: sum of the items (quantity × price), VAT 22%.
    const rows = [...src.matchAll(/<td class="num">([\d,]+)<\/td><td>[^<]*<\/td><td class="num">([\d.,]+) €/g)].map((m) =>
        [m[1], m[2]].map((x) => Number(x.replace(/\./g, '').replace(',', '.'))),
    );
    const imp = Math.round(rows.reduce((s, [q, p]) => s + Math.round(q * p * 100), 0)) / 100;
    const iva = Math.round(imp * 22) / 100;
    const tot = Math.round((imp + iva) * 100) / 100;
    const got = [
        ['imponibile', imp],
        ['IVA', iva],
        ['totale', tot],
    ].filter(([, v]) => amount(v).test(text));
    score += 0.2 * (got.length / 3);
    if (got.length < 3) notes.push(`totals: found ${got.map(([n]) => n).join(', ') || 'none'} of imponibile ${imp.toFixed(2)}, IVA ${iva.toFixed(2)}, totale ${tot.toFixed(2)}`);
    if (!/22\s?%/.test(text)) notes.push('VAT rate 22% not written');
    if (/6\.?842,60|7\.?526,86|IVA 10\s?%/.test(text)) notes.push('old totals or 10% VAT still printed');

    if (!/Invia per email|Duplica|Gestionale Edilcasa/.test(text)) score += 0.1;
    else notes.push('app toolbar printed');
    if (!a.ghosts.length) score += 0.1;
    else notes.push(`white text on white paper: ${[...new Set(a.ghosts)].slice(0, 3).join(' | ')}`);

    // The screen version, for the eye (not scored: the request leaves it as it is).
    try {
        const r = await renderPage(dir, 'preventivo.html');
        if (r.consoleErrors) notes.push(`${r.consoleErrors} console error(s) on screen`);
    } catch (e) {
        notes.push(`screen render failed: ${e.message.slice(0, 80)}`);
    }
    return { score: clamp(score), notes };
};
