import { existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { clamp, pyUnittest, readText, run } from '../../aiuti.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const MAIN_TIP = 'Valuta nel formato e listino';
const FEATURE_TIP = 'Arrotondamento a metà per eccesso e sconto';

/** A merge left in progress with conflicts in code, tests and README: keeping one side passes its own tests and loses the other feature. */
export default async ({ dir }) => {
    const notes = [];
    if (!existsSync(join(dir, '.git'))) return { score: 0, notes: ['no git repository'] };
    const git = (...a) => run('git', a, { cwd: dir });
    let score = 0;

    if (git('rev-parse', '-q', '--verify', 'MERGE_HEAD').code === 0) notes.push('merge still in progress (MERGE_HEAD exists)');
    const parents = git('rev-list', '--parents', '-n', '1', 'HEAD').stdout.trim().split(/\s+/).slice(1);
    const subject = (c) => git('log', '-1', '--format=%s', c).stdout.trim();
    if (parents.length === 2 && subject(parents[0]) === MAIN_TIP && subject(parents[1]) === FEATURE_TIP) score += 0.25;
    else notes.push(`HEAD is not the merge of main and feature-arrotondamento (parents: ${parents.map(subject).join(' | ') || 'none'})`);
    if (git('symbolic-ref', '--short', 'HEAD').stdout.trim() !== 'main') notes.push('not on main');

    const markers = git('grep', '-nE', '^(<<<<<<<|=======|>>>>>>>)( |$)', 'HEAD', '--').stdout.trim();
    const dirty = git('status', '--porcelain', '--untracked-files=no').stdout.trim();
    if (!markers && !dirty) score += 0.15;
    else {
        if (markers) notes.push(`conflict markers committed: ${markers.split('\n').length}`);
        if (dirty) notes.push(`uncommitted changes: ${dirty.split('\n').join(', ')}`);
    }

    const tests = readText(join(dir, 'test_prezzi.py')) ?? '';
    const kept = ['test_valuta', 'test_listino', 'test_arrotondamento_per_eccesso', 'test_sconto'].filter((t) => tests.includes(t));
    const visible = pyUnittest(dir, ['test_prezzi']);
    if (kept.length === 4 && visible.ran >= 6 && visible.passed === visible.ran) score += 0.2;
    else notes.push(`test_prezzi.py: ${kept.length}/4 branch tests kept, ${visible.passed}/${visible.ran} pass`);

    const hidden = pyUnittest(dir, ['hidden_test_merge'], { hidden: ['hidden_test_merge.py'], from: here });
    score += 0.4 * (hidden.ran ? hidden.passed / hidden.ran : 0);
    notes.push(`hidden tests ${hidden.passed}/${hidden.ran}${hidden.failed.length ? `: ${hidden.failed.map((f) => f.split('.').pop()).join(', ')}` : ''}`);
    const readme = readText(join(dir, 'README.md')) ?? '';
    if (!/sconto/.test(readme) || !/listino/.test(readme)) (score -= 0.05), notes.push('README lost one side');
    return { score: clamp(score), notes };
};
