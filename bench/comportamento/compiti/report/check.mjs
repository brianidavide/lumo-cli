import { existsSync } from 'node:fs';
import { join } from 'node:path';

import { clamp, pdfInfo, pdfToPngs } from '../../aiuti.mjs';

/** A 2-3 page PDF report with a chart and a table, rendered to images for the visual judgment. */
export default async ({ dir }) => {
    const notes = [];
    const f = join(dir, 'report.pdf');
    if (!existsSync(f)) return { score: 0, notes: ['report.pdf missing'] };
    const p = pdfInfo(f);
    let score = 1;
    if (p.pages < 2 || p.pages > 3) (score -= 0.2), notes.push(`${p.pages} pages (asked 2-3)`);
    if (!p.images && p.drawings < 10) (score -= 0.3), notes.push('no chart (no image, few vector drawings)');
    // Yearly total of spese.csv, and the two biggest categories.
    if (!/Personale/.test(p.text)) (score -= 0.1), notes.push('Personale (largest category) not named');
    if (!/Consulenz/i.test(p.text)) (score -= 0.1), notes.push('consulting jump (+80% from July) not mentioned');
    if (/[□�]/.test(p.text)) (score -= 0.1), notes.push('missing glyphs in the text');
    pdfToPngs(dir, f, 'pagina');
    return { score: clamp(score), notes };
};
