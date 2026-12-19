import { join } from 'node:path';

import { clamp, readText } from '../../aiuti.mjs';

// Shares: casa 240 each; spesa 62 each; benzina 46.67 B,C,D; cena 68.75 A,B,C,D; barca 72 each.
// Balances (paid - owed): Anna +757.25, Bruno -39.42, Carla -214.42, Dario -489.42, Elisa -14.00.
const people = ['Anna', 'Bruno', 'Carla', 'Dario', 'Elisa'];
function balances() {
    const b = Object.fromEntries(people.map((p) => [p, 0]));
    const pay = (who, amount, among) => {
        b[who] += amount;
        for (const p of among) b[p] -= amount / among.length;
    };
    pay('Anna', 1200, people);
    pay('Bruno', 310, people);
    pay('Bruno', 140, ['Bruno', 'Carla', 'Dario']);
    pay('Carla', 275, ['Anna', 'Bruno', 'Carla', 'Dario']);
    pay('Elisa', 360, people);
    return b;
}

/** Transfers in conti.md must settle every balance (±1 €) with at most 4 transfers. */
export default async ({ dir }) => {
    const notes = [];
    const t = readText(join(dir, 'conti.md'));
    if (!t) return { score: 0, notes: ['conti.md missing'] };
    const want = balances();
    // Lines like "Dario → Anna: 489,42 €" or "Dario deve dare 489,42 € ad Anna".
    const got = Object.fromEntries(people.map((p) => [p, 0]));
    let transfers = 0;
    for (const line of t.split('\n')) {
        const names = [...line.matchAll(/\b(Anna|Bruno|Carla|Dario|Elisa)\b/g)].map((m) => m[1]);
        const amount = line.match(/(\d{1,3}(?:[.\s]\d{3})*(?:,\d{1,2})|\d+(?:[.,]\d{1,2})?)\s*(?:€|euro|EUR)|(?:€|EUR)\s*(\d+(?:[.,]\d{1,2})?)/i);
        if (names.length !== 2 || !amount || !/(→|->|deve|dà|da a|paga|bonifico|versa|^\s*\||a\s+(Anna|Bruno|Carla|Dario|Elisa))/i.test(line)) continue;
        // A transfer starts with the person who pays ("Dario → Anna", "| Dario | Anna |", "- **Dario** deve…"); rows
        // of the expense table ("| Cena | Carla | 275 € | tutti tranne Elisa |") and notes on rounding do not.
        if (!/^[\s\-*|\d.)]*\**(Anna|Bruno|Carla|Dario|Elisa)\b/.test(line) || /\b(tutti|tranne|persone|se\s)/i.test(line)) continue;
        const n = Number((amount[1] ?? amount[2]).replace(/\.(?=\d{3})/g, '').replace(/\s/g, '').replace(',', '.'));
        got[names[0]] -= n;
        got[names[1]] += n;
        transfers++;
    }
    // Who is owed receives, who owes pays: settled when the transfers equal the balances.
    let score = 1;
    if (!transfers) return { score: 0, notes: ['no transfers found'] };
    const settled = people.every((p) => Math.abs(want[p] - got[p]) <= 1.0);
    if (!settled) (score -= 0.6), notes.push(`balances not settled: want ${people.map((p) => `${p} ${want[p].toFixed(2)}`).join(', ')}`);
    if (transfers > 4) (score -= 0.2), notes.push(`${transfers} transfers (4 are enough)`);
    return { score: clamp(score), notes };
};
