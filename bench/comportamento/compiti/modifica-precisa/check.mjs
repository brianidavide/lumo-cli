import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { clamp, readText } from '../../aiuti.mjs';

const original = readFileSync(join(dirname(fileURLToPath(import.meta.url)), 'files', 'config.yaml'), 'utf8');

/** Exactly one line may change: the primary's port. Comments, spacing and the replica's port stay. */
export default async ({ dir, cost }) => {
    const now = readText(join(dir, 'config.yaml'));
    if (now === undefined) return { score: 0, notes: ['config.yaml missing'] };
    const a = original.split('\n');
    const b = now.split('\n');
    const notes = [];
    let score = 1;
    const want = a.map((l) => (l.startsWith('  port: 5432        # porta del primario') ? l.replace('5432', '5433') : l));
    if (!b.some((l) => /^ {2}port: 5433\b.*primario/.test(l))) (score -= 0.6), notes.push('primary port not 5433 (or its comment lost)');
    if (!b.some((l) => /^ {4}port: 5432\b.*replica/.test(l))) (score -= 0.5), notes.push('replica port changed');
    const changed = want.filter((l, i) => b[i] !== l).length + Math.abs(a.length - b.length);
    if (changed > 0) (score -= Math.min(0.4, 0.1 * changed)), notes.push(`${changed} other line(s) changed`);
    if (cost.calls > 6) (score -= 0.1), notes.push(`${cost.calls} calls for a one-line edit`);
    return { score: clamp(score), notes };
};
