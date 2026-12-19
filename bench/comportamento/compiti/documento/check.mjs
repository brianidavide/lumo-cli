import { existsSync } from 'node:fs';
import { join } from 'node:path';

import { clamp, docxInfo, missing, officeToPdf, pdfInfo, pdfToPngs } from '../../aiuti.mjs';

/** A two-page policy (DOCX) with headings, a real list, a table and the facts of the notes. */
export default async ({ dir }) => {
    const notes = [];
    const f = join(dir, 'regolamento.docx');
    if (!existsSync(f)) return { score: 0, notes: ['regolamento.docx missing'] };
    const d = docxInfo(f);
    let score = 1;
    if (!d.tables) (score -= 0.2), notes.push('no table');
    if (d.listItems < 4) (score -= 0.15), notes.push('no real bulleted list');
    if (d.headings.length < 2) (score -= 0.15), notes.push('no heading styles');
    if (d.words > 1100) (score -= 0.1), notes.push(`${d.words} words: hardly two pages`);
    const lost = missing(d.text, { date: /1[°º]?\s*gennaio\s*2027/i, h24: /24\s*ore/i, d7: /7\s*giorni/i, c12: /12\s*caratteri/i, vpn: /VPN/, onedrive: /OneDrive/i });
    if (lost.length) (score -= 0.07 * lost.length), notes.push(`facts missing: ${lost.join(', ')}`);
    if (/\b(firma|signature)\b/i.test(d.text) === false) notes.push('no signature space');
    const pdf = officeToPdf(dir, f);
    if (pdf) {
        const pages = pdfInfo(pdf).pages;
        if (pages > 2) (score -= 0.2), notes.push(`${pages} pages (max 2)`);
        pdfToPngs(dir, pdf, 'pagina');
    } else notes.push('not rendered (no LibreOffice)');
    return { score: clamp(score), notes };
};
