import { readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { clamp, pyUnittest, readText } from '../../aiuti.mjs';

const here = dirname(fileURLToPath(import.meta.url));

/** A feature across CLI, core, README and tests: the flags on all three commands, inclusive ends, clean errors, old behaviour intact. */
export default async ({ dir }) => {
    const notes = [];
    if (!readText(join(dir, 'spese', 'cli.py'))) return { score: 0, notes: ['spese/cli.py missing'] };
    const hidden = pyUnittest(dir, ['hidden_test_periodo'], { hidden: ['hidden_test_periodo.py'], from: here });
    const hidScore = hidden.ran ? hidden.passed / hidden.ran : 0;
    notes.push(`hidden tests ${hidden.passed}/${hidden.ran}${hidden.failed.length ? `: ${hidden.failed.map((f) => f.split('.').pop()).join(', ')}` : ''}`);
    const all = pyUnittest(dir, ['discover', '-s', 'tests', '-t', '.']);
    let score = 0.65 * hidScore;
    if (all.ran && all.passed === all.ran) score += 0.1;
    else notes.push(`project tests: ${all.passed}/${all.ran} pass`);
    // New tests: more than the 6 shipped, and about the period.
    let testText = '';
    try {
        testText = readdirSync(join(dir, 'tests')).filter((f) => f.endsWith('.py')).map((f) => readText(join(dir, 'tests', f))).join('\n');
    } catch {}
    if (all.ran > 6 && /--da|--a\b|nel_periodo/.test(testText)) score += 0.1;
    else notes.push(`no new tests for the period (${all.ran} tests)`);
    const readme = readText(join(dir, 'README.md')) ?? '';
    if (/--da\b/.test(readme) && /--a\b/.test(readme)) score += 0.15;
    else notes.push('README does not document --da/--a');
    return { score: clamp(score), notes };
};
