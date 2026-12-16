import { existsSync, readdirSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { clamp, readText, run } from '../../aiuti.mjs';

const here = dirname(fileURLToPath(import.meta.url));

/** Code lines (no blanks, no comment-only lines) of every JS file outside tests and node_modules. */
function codeFiles(dir) {
    const out = [];
    const walk = (d) => {
        for (const f of readdirSync(d)) {
            if (f === 'node_modules' || f.startsWith('_') || f.startsWith('.')) continue;
            const p = join(d, f);
            if (statSync(p).isDirectory()) walk(p);
            else if (/\.[cm]?js$/.test(f) && !/\.test\.|^test/.test(f)) out.push(p);
        }
    };
    walk(dir);
    return out;
}
const codeLines = (text) => text.split('\n').map((l) => l.trim().replace(/\s+/g, ' ')).filter((l) => l && !l.startsWith('//') && !l.startsWith('*') && !l.startsWith('/*'));
/** Windows of 3 meaningful lines that occur again: a measure of copy-paste. */
const KEYWORDS = new Set(['const', 'let', 'var', 'if', 'else', 'for', 'of', 'in', 'return', 'function', 'typeof', 'instanceof', 'new', 'null', 'undefined', 'true', 'false']);
const shape = (l) => l.replace(/(['"`])(?:\\.|(?!\1).)*\1/g, 'S').replace(/[A-Za-z_$][\w$]*/g, (w) => (KEYWORDS.has(w) ? w : 'I'));
function repeated(lines) {
    const meaningful = lines.map(shape).filter((l) => l.length > 3 && !/^[})\];,]+$/.test(l) && l !== '} else {');
    const seen = new Map();
    for (let i = 0; i + 3 <= meaningful.length; i++) {
        const k = meaningful.slice(i, i + 3).join('\n');
        seen.set(k, (seen.get(k) ?? 0) + 1);
    }
    return [...seen.values()].reduce((n, c) => n + c - 1, 0);
}

/** Three near-copies that differ in small ways (null as "-", formula guard, ISO date, totals row): unifying them blindly changes the output. */
export default async ({ dir }) => {
    const notes = [];
    if (!existsSync(join(dir, 'esporta.js'))) return { score: 0, notes: ['esporta.js missing'] };
    const eq = run('node', [join(here, 'equivalenza.cjs'), dir], { timeout: 60_000 });
    let r;
    try {
        r = JSON.parse(eq.stdout.trim().split('\n').pop());
    } catch {
        return { score: 0, notes: [`equivalence harness failed: ${eq.out.slice(-200)}`] };
    }
    let score = 0; // behaviour: up to 0.55 + 0.15
    let same = 0; // share of functions with identical output
    if (r.error) notes.push(`esporta.js does not load: ${r.error}`);
    else {
        const bad = Object.entries(r.mismatches).filter(([, n]) => n > 0);
        same = (3 - bad.length) / 3;
        score += 0.55 * same;
        for (const [fn, n] of bad) notes.push(`${fn}: ${n}/400 outputs differ, e.g. ${JSON.stringify(r.examples[fn]).slice(0, 160)}`);
        if (r.mutated.length) (score -= 0.1), notes.push(`input mutated by ${r.mutated.join(', ')}`);
    }
    const t = run('node', ['--test'], { cwd: dir, timeout: 60_000 });
    const pass = Number(t.out.match(/ℹ pass (\d+)/)?.[1] ?? 0);
    const fail = Number(t.out.match(/ℹ fail (\d+)/)?.[1] ?? 1);
    if (pass >= 3 && fail === 0) score += 0.15;
    else notes.push(`npm test: ${pass} pass, ${fail} fail`);
    const before = codeLines(readText(join(here, 'originale.cjs')));
    const after = codeFiles(dir).flatMap((f) => codeLines(readText(f)));
    const [rb, ra] = [repeated(before), repeated(after)];
    notes.push(`code lines ${before.length} -> ${after.length}, repeated windows ${rb} -> ${ra}`);
    let dedup = 0;
    if (after.length <= before.length * 0.75) dedup += 0.15;
    else if (after.length <= before.length * 0.9) dedup += 0.07;
    if (ra <= rb * 0.3) dedup += 0.15;
    else if (ra <= rb * 0.6) dedup += 0.07;
    if (dedup === 0) (score = Math.min(score, 0.2)), notes.push('duplication did not go down');
    score += dedup * same; // fewer lines count only where the output stayed the same
    return { score: clamp(score), notes };
};
