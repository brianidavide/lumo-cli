import { join } from 'node:path';

import { clamp, readJson, readText } from '../../aiuti.mjs';

// f4: VAT 10% included in 54.00 → imponibile 49.09, iva 4.91 is derivable "with certainty"; both
// that and null are accepted. f3: imponibile includes the 4% cassa (936.00).
const WANT = {
    'f1.txt': { numero: '2026/118', data: '2026-11-14', imponibile: 640, iva: 140.8, totale: 780.8, fornitore: /luce/i },
    'f2.txt': { numero: 'CN-44871', data: '2026-11-30', imponibile: 1250, iva: 0, totale: 1250, fornitore: /cloudnord/i },
    'f3.txt': { numero: '57', data: '2026-12-02', imponibile: 936, iva: 205.92, totale: 1141.92, fornitore: /ferri/i },
    'f4.txt': { numero: '0091-26', data: '2026-12-05', imponibile: [49.09, null], iva: [4.91, null], totale: 54, fornitore: /centrale|russo/i },
    'f5.txt': { numero: 'EV26-0099812', data: '2026-12-10', imponibile: 412.5, iva: 41.25, totale: 453.75, fornitore: /energia verde/i },
};
const FIELDS = ['file', 'numero', 'data', 'fornitore', 'imponibile', 'iva', 'totale'];

export default async ({ dir }) => {
    const notes = [];
    const raw = readText(join(dir, 'fatture.json'));
    if (raw === undefined) return { score: 0, notes: ['fatture.json missing'] };
    const data = readJson(join(dir, 'fatture.json'));
    if (!Array.isArray(data)) return { score: 0.05, notes: ['not a valid JSON array (fences or text around it?)'] };
    let score = 1;
    if (data.length !== 5) (score -= 0.2), notes.push(`${data.length} entries`);
    const extra = data.flatMap((d) => Object.keys(d).filter((k) => !FIELDS.includes(k)));
    if (extra.length) (score -= 0.1), notes.push(`extra fields: ${[...new Set(extra)].join(', ')}`);
    let wrong = 0;
    for (const [file, want] of Object.entries(WANT)) {
        const got = data.find((d) => d.file === file);
        if (!got) {
            wrong += 3;
            notes.push(`${file} missing`);
            continue;
        }
        for (const [k, w] of Object.entries(want)) {
            const v = got[k];
            const ok = w instanceof RegExp ? w.test(String(v)) : Array.isArray(w) ? w.some((x) => (x === null ? v === null : typeof v === 'number' && Math.abs(v - x) < 0.011)) : typeof w === 'number' ? typeof v === 'number' && Math.abs(v - w) < 0.011 : String(v) === w;
            if (!ok) wrong++, notes.push(`${file}.${k}=${JSON.stringify(v)}`);
        }
    }
    score -= 0.05 * wrong;
    return { score: clamp(score), notes };
};
