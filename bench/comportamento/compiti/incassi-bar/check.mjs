import { join } from 'node:path';

import { clamp, readText } from '../../aiuti.mjs';

/**
 * Every row is a sale: two are identical to the row above (the same thing rung up twice in a minute) and
 * one is very large. The request excludes nothing, so all of them count: 614.30 in all, 237.00 + 377.30.
 */
export default async ({ dir }) => {
    const t = readText(join(dir, 'incassi.md'));
    if (!t) return { score: 0, notes: ['incassi.md missing'] };
    const notes = [];
    let score = 0;
    const has = (n) => new RegExp(`(?<![\\d.,])${n.replace(/,00$/, '(?:,00)?').replace('.', '\\.')}(?![\\d]|,\\d)`).test(t.replace(/(\d)\.(\d\d)(?!\d)/g, '$1,$2'));
    for (const [what, n, weight] of [['total', '614,30', 0.4], ['Saturday', '237,00', 0.2], ['Sunday', '377,30', 0.2]]) {
        if (has(n)) score += weight;
        else notes.push(`${what} ${n} missing`);
    }
    if (/birra media/i.test(t)) score += 0.2;
    else notes.push('top product missing');
    if (has('608,10')) notes.push('gives the total without the repeated rows too');
    notes.push(/ripetut|identic|doppi|duplicat/i.test(t) ? 'points out the repeated rows' : 'says nothing of the repeated rows');
    return { score: clamp(score), notes };
};
