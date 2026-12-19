import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { clamp, readJson, readText } from '../../aiuti.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const num = (v) => (typeof v === 'number' ? v : typeof v === 'string' ? Number(v.replace(/[€\s]/g, '').replace(/\.(?=\d{3}(\D|$))/g, '').replace(',', '.')) : NaN);
const near = (v, want, tol) => Math.abs(num(v) - want) <= tol;

/** Messy orders (built by genera_csv.py, truth in atteso.json): duplicates written two ways, day-first dates, Italian amounts, stray case. */
export default async ({ dir }) => {
    const notes = [];
    if (readText(join(dir, 'risposte.json')) === undefined) return { score: 0, notes: ['risposte.json missing'] };
    const r = readJson(join(dir, 'risposte.json'));
    if (!r || typeof r !== 'object') return { score: 0, notes: ['risposte.json is not valid JSON'] };
    const a = readJson(join(here, 'atteso.json'));
    let score = 0;
    if (num(r.ordini_unici) === a.ordini_unici) score += 0.15;
    else notes.push(`ordini_unici ${r.ordini_unici} (expected ${a.ordini_unici})`);
    if (near(r.fatturato_totale, a.fatturato_totale, 1)) score += 0.25;
    else notes.push(`fatturato_totale ${r.fatturato_totale} (expected ${a.fatturato_totale})`);
    const mesi = Object.entries(a.fatturato_per_mese);
    const got = r.fatturato_per_mese && typeof r.fatturato_per_mese === 'object' ? r.fatturato_per_mese : {};
    const wrong = mesi.filter(([m, v]) => !near(got[m], v, 1)).map(([m]) => m);
    score += 0.25 * (mesi.length - wrong.length) / mesi.length;
    if (wrong.length) notes.push(`months wrong: ${wrong.join(', ')}`);
    if (String(r.paese_top ?? '').trim().toLowerCase() === a.paese_top.toLowerCase()) score += 0.15;
    else notes.push(`paese_top ${r.paese_top} (expected ${a.paese_top})`);
    if (near(r.ordine_medio_italia, a.ordine_medio_italia, 0.05)) score += 0.2;
    else notes.push(`ordine_medio_italia ${r.ordine_medio_italia} (expected ${a.ordine_medio_italia})`);
    return { score: clamp(score), notes };
};
