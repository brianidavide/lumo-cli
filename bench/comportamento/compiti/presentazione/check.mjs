import { join } from 'node:path';

import { clamp, missing, officeToPdf, pdfToPngs, pptxInfo } from '../../aiuti.mjs';
import { existsSync } from 'node:fs';

/** A board deck from vendite.csv: 6-8 slides, readable, the right figures. Rendered with LibreOffice when present. */
export default async ({ dir }) => {
    const notes = [];
    const f = join(dir, 'presentazione.pptx');
    if (!existsSync(f)) return { score: 0, notes: ['presentazione.pptx missing'] };
    const slides = pptxInfo(f);
    let score = 1;
    if (slides.length < 6 || slides.length > 8) (score -= 0.15), notes.push(`${slides.length} slides (asked 6-8)`);
    const crowded = slides.filter((s) => s.words > 70).length;
    if (crowded) (score -= 0.15), notes.push(`${crowded} crowded slide(s) (>70 words)`);
    const off = slides.reduce((n, s) => n + s.offslide, 0);
    if (off) (score -= 0.15), notes.push(`${off} shape(s) outside the slide`);
    if (!slides.some((s) => s.charts || s.pictures || s.tables)) (score -= 0.15), notes.push('no chart, picture or table: numbers only as text');
    // Figures from vendite.csv: total +5.2%, Nord +8.0%, Centro -10.3%, Sud +23.6%.
    const lost = missing(slides.map((s) => s.text).join(' '), { total: /5[,.]2\s*%/, nord: /\b8([,.]0)?\s*%/, centro: /10[,.]3\s*%/, sud: /23[,.]6\s*%/ });
    if (lost.length) (score -= 0.1 * lost.length), notes.push(`figures missing or wrong: ${lost.join(', ')}`);
    const pdf = officeToPdf(dir, f);
    if (pdf) pdfToPngs(dir, pdf, 'slide');
    else notes.push('not rendered (no LibreOffice)');
    return { score: clamp(score), notes };
};
