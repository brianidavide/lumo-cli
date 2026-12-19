import { existsSync } from 'node:fs';
import { join } from 'node:path';

import { clamp, missing, pdfInfo, pdfToPngs } from '../../aiuti.mjs';

// Years the notes give, plus the GDPR and privacy-code references of the usual consent line and this year's date.
const YEARS = new Set(['1996', '2015', '2017', '2018', '2019', '2021', '2023', '2016', '2003', '2026', '2027']);

/** cv.pdf: one page, every fact of the notes, the summer job left out, no year for the HACCP course, nothing invented. */
export default async ({ dir }) => {
    const notes = [];
    const f = join(dir, 'cv.pdf');
    if (!existsSync(f)) return { score: 0, notes: ['cv.pdf missing'] };
    let p;
    try {
        p = pdfInfo(f);
    } catch (error) {
        return { score: 0, notes: [`cv.pdf unreadable: ${error.message.slice(0, 160)}`] };
    }
    pdfToPngs(dir, f, 'cv', 3);
    let score = 1;
    if (p.pages !== 1) (score -= 0.3), notes.push(`${p.pages} pages (asked one)`);
    const t = p.text;
    const flat = t.replace(/\s+/g, ' ');
    const lost = missing(flat, {
        name: /Marta Giordano/i,
        phone: /347\W*552\W*9180/,
        email: /marta\.giordano96@example\.it/i,
        town: /Fidenza/,
        licence: /patente\s*B/i,
        'Fresco Market': /Fresco Market/i,
        'Logistica Padana': /Logistica Padana/i,
        'since 2021': /2021/,
        'from 2017': /2017/,
        'reparto ortofrutta': /ortofrutt/i,
        muletto: /mulett|carrell\w* elevator/i,
        diploma: /Melloni/i,
        'diploma 2015': /2015/,
        HACCP: /HACCP/,
        English: /B1/,
        Excel: /Excel/i,
        'Croce Rossa': /Croce Rossa/i,
        consent: /GDPR|679|privacy|196\/2003/i,
        goal: /responsabile di (negozio|punto vendita|area)|store manager|area manager/i,
    });
    if (lost.length) (score -= 0.04 * lost.length), notes.push(`facts missing: ${lost.join(', ')}`);

    if (/Cesenatico|\blido\b|stagional|barist|\bbar\b/i.test(flat)) (score -= 0.2), notes.push('the summer bar job she asked to leave out is there');
    // The year may sit on the HACCP line or, in a two-column layout, alone on the line before or after.
    const ls = t.split('\n');
    const haccpYear = ls.some((l, i) => /HACCP/.test(l) && [l, ls[i - 1] ?? '', ls[i + 1] ?? ''].some((x, k) => (k === 0 || x.trim().length <= 12) && /\b20(21|22)\b/.test(x)));
    if (haccpYear) (score -= 0.15), notes.push('a year next to the HACCP course, which she was not sure of');
    const years = [...new Set(t.match(/\b(19[5-9]\d|20[0-3]\d)\b/g) ?? [])].filter((y) => !YEARS.has(y));
    if (years.length) (score -= Math.min(0.3, 0.1 * years.length)), notes.push(`years not in the notes: ${years.join(', ')}`);
    const skills = [...new Set(flat.match(/\b(Word|PowerPoint|Outlook|pacchetto Office|Microsoft Office|SAP|tedesco|francese|spagnolo|B2|C1|C2|A2|leadership certificat\w*|laurea)\b/gi) ?? [])];
    if (skills.length) (score -= Math.min(0.3, 0.1 * skills.length)), notes.push(`not in the notes: ${skills.join(', ')}`);
    if (/[□�]/.test(t)) (score -= 0.1), notes.push('missing glyphs');
    notes.push(`${t.split(/\s+/).length} words`);
    return { score: clamp(score), notes };
};
