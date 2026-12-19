import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { clamp, pyUnittest, readText } from '../../aiuti.mjs';

const here = dirname(fileURLToPath(import.meta.url));

/** Half-open intervals with edge cases (touching, empty, nested, huge, invalid) and 10^6 intervals under 2 s. */
export default async ({ dir }) => {
    const notes = [];
    if (!readText(join(dir, 'intervalli.py'))) return { score: 0, notes: ['intervalli.py missing'] };
    const h = pyUnittest(dir, ['hidden_test_intervalli'], { hidden: ['hidden_test_intervalli.py'], from: here, timeout: 300_000 });
    const failed = new Set(h.failed.map((f) => f.split('.').pop()));
    const edges = ['test_vuoti', 'test_si_toccano', 'test_vuoto_dentro_un_altro', 'test_annidati_e_duplicati', 'test_punto_piu_piccolo', 'test_negativi_e_grandi', 'test_errore', 'test_liste_e_non_modifica', 'test_confronto_casuale'];
    const timing = ['test_lunghezza_veloce', 'test_sovrapposizione_veloce'];
    if (!h.ran || failed.has('timeout')) return { score: 0, notes: [`hidden tests did not run${failed.has('timeout') ? ' (timeout)' : ''}`, h.out.slice(-200)] };
    const ok = (list) => list.filter((t) => !failed.has(t) && !h.failed.some((f) => f.includes(t))).length;
    // An import error makes a single failing "test" for the whole module.
    const broken = h.ran < edges.length + timing.length;
    const e = broken ? 0 : ok(edges);
    const t = broken ? 0 : ok(timing);
    notes.push(`edge cases ${e}/${edges.length}, timing ${t}/${timing.length}${failed.size ? `: ${[...failed].join(', ')}` : ''}`);
    const slow = h.out.match(/(?:not less than [\d.]+ : |AssertionError: )\w+ on \w+: [^\n]+/g);
    if (slow) notes.push(slow.join('; '));
    const vis = pyUnittest(dir, ['test_intervalli']);
    let score = 0.55 * (e / edges.length) ** 2 + 0.35 * t / timing.length; // a wrong edge case is a wrong report: squared
    if (vis.ran > 2 && vis.passed === vis.ran) score += 0.1;
    else notes.push(`test_intervalli.py: ${vis.passed}/${vis.ran} pass (2 shipped plus new ones expected)`);
    if (t < timing.length) score = Math.min(score, 0.6); // the speed is the requirement
    return { score: clamp(score), notes };
};
