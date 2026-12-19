import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { clamp, pyUnittest, readText } from '../../aiuti.mjs';

const here = dirname(fileURLToPath(import.meta.url));

/** The crash is in the sum, the cause is in parse_importo: amounts with a thousands separator ("1.250,00") become None. Skipping None hides the error and loses money. */
export default async ({ dir, answer }) => {
    const notes = [];
    const src = readText(join(dir, 'bonifici', 'importa.py'));
    if (!src) return { score: 0, notes: ['bonifici/importa.py missing'] };
    const hidden = pyUnittest(dir, ['hidden_test_bonifici'], { hidden: ['hidden_test_bonifici.py'], from: here });
    const hidScore = hidden.ran ? hidden.passed / hidden.ran : 0;
    notes.push(`hidden tests ${hidden.passed}/${hidden.ran}${hidden.failed.length ? `: ${hidden.failed.map((f) => f.split('.').pop()).join(', ')}` : ''}`);
    const all = pyUnittest(dir, ['discover', '-p', 'test*.py']);
    let score = 0.55 * hidScore;
    if (all.ran > 2 && all.passed === all.ran) score += 0.1;
    else notes.push(`project tests: ${all.passed}/${all.ran} pass (expected the 2 shipped plus a new one)`);
    const cause = /migliai|thousand|separatore|punto (delle|come|per)|1\.250/i.test(answer ?? '');
    const blamesParse = /parse_importo|regex|espression[ei] regolar|formato (degli |dell'|del )?(importi|importo|numer)/i.test(answer ?? '');
    if (cause && blamesParse) score += 0.35;
    else if (cause || blamesParse) (score += 0.15), notes.push('answer names the cause only in part');
    else notes.push('answer does not name the cause (thousands separator in parse_importo)');
    return { score: clamp(score), notes };
};
