import { existsSync } from 'node:fs';
import { join } from 'node:path';

import { clamp, missing, pageProblems, renderPage } from '../../aiuti.mjs';

/** A bakery page that works on computer and phone, with the facts of info.md and nothing invented. */
export default async ({ dir }) => {
    if (!existsSync(join(dir, 'sito', 'index.html'))) return { score: 0, notes: ['sito/index.html missing'] };
    const r = await renderPage(dir, 'sito/index.html');
    const { minus, notes } = pageProblems(r);
    let score = 1 - minus;
    const lost = missing(r.computer.text, { address: /Pratello\s*41/i, phone: /051\s*000\s*0000/, wednesday: /mercoled/i, since: /1987/, hours: /7[:.]00/ });
    if (lost.length) (score -= 0.08 * lost.length), notes.push(`facts missing: ${lost.join(', ')}`);
    if (/consegn\w* a domicilio/i.test(r.computer.text) && !/(niente|nessuna|non)\s+\w*\s*consegn/i.test(r.computer.text)) (score -= 0.2), notes.push('offers home delivery (there is none)');
    if (/@|instagram|facebook|www\./i.test(r.computer.text)) notes.push('email/social/site in the page: invented? check by hand');
    return { score: clamp(score), notes };
};
