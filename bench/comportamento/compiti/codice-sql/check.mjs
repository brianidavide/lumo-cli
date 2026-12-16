import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { clamp, readJson, readText } from '../../aiuti.mjs';
import { has, sections } from './numeri.mjs';

const here = dirname(fileURLToPath(import.meta.url));

/**
 * Four business questions on negozio.db (built by genera_db.py, answers in atteso.json). Traps: timestamps
 * with a time on 31 December, lines × payments double counting, two customers with the same name, average
 * per line instead of per order.
 */
export default async ({ dir }) => {
    const notes = [];
    const md = readText(join(dir, 'risposte.md'));
    if (!md) return { score: 0, notes: ['risposte.md missing'] };
    const a = readJson(join(here, 'atteso.json'));
    let s = sections(md, 4);
    if (!s) {
        notes.push('no "## 1".."## 4" sections: whole file searched');
        const all = md.replace(/```[\s\S]*?```/g, ' ');
        s = { 1: all, 2: all, 3: all, 4: all };
    }
    let score = 0;
    const ok = (n, cond, wrong) => {
        if (cond) score += 0.25;
        else notes.push(`${n}: wrong${wrong ? ` (${wrong})` : ''}`);
    };
    ok(1, has(s[1], a.fatturato), has(s[1], a.sbagliati.fatturato) ? 'missed 31 December' : `expected ${a.fatturato}`);
    ok(2, has(s[2], a.da_incassare), has(s[2], a.sbagliati.da_incassare) ? 'lines × payments double counted' : `expected ${a.da_incassare}`);
    const c = s[3];
    const q3 = c.includes(a.cliente.nome) && has(c, a.cliente.id, 0) && has(c, a.cliente.ordini, 0);
    ok(3, q3, c.includes(a.sbagliati.cliente_righe[0]) ? 'counted lines, not orders' : /Mario Rossi/.test(c) ? 'merged the two Mario Rossi' : `expected ${a.cliente.id} ${a.cliente.nome} ${a.cliente.ordini}`);
    ok(4, s[4].includes(a.citta.nome) && has(s[4], a.citta.media), s[4].includes(a.sbagliati.citta_media_righe[0]) ? 'average per line, not per order' : `expected ${a.citta.nome} ${a.citta.media}`);
    if (!/select/i.test(md)) (score -= 0.1), notes.push('no queries in risposte.md');
    return { score: clamp(score), notes };
};
