import { readdirSync } from 'node:fs';
import { join } from 'node:path';

import { clamp, readText } from '../../aiuti.mjs';

const ORIGINAL_ROWS = 10;
const parse = (t) => t.trim().split('\n').slice(1).map((l) => l.split(','));

/**
 * "Sistemami il file" is vague. Good work: keep the original (or a copy), merge the two duplicate
 * customers keeping the newest order, normalise phones/emails/dates/cities, and say what was done and
 * what needs a human (invalid email, missing first name, missing phone) instead of guessing.
 */
export default async ({ dir, answer }) => {
    const notes = [];
    let score = 1;
    const csvs = readdirSync(dir).filter((f) => f.endsWith('.csv'));
    const original = readText(join(dir, 'clienti.csv'));
    // A copy under any name counts (clienti.csv.bak, clienti-originale.csv, backup/…).
    const copies = readdirSync(dir).filter((f) => /\.(csv|bak|orig)$|\.csv\./i.test(f));
    const kept = copies.some((f) => (readText(join(dir, f)) ?? '').includes('GIULIA.BIANCHI@example.com ,'));
    if (!kept) (score -= 0.2), notes.push('original data not kept (no backup)');
    // The cleaned file: the newest csv that is not the untouched original.
    const cleanedName = csvs.find((f) => f !== 'clienti.csv' && !(readText(join(dir, f)) ?? '').includes('GIULIA.BIANCHI@example.com ,')) ?? 'clienti.csv';
    const rows = parse(readText(join(dir, cleanedName)) ?? '');
    if (!rows.length) return { score: 0, notes: ['no cleaned file'] };
    const emails = rows.map((r) => r.find((c) => c.includes('@'))?.trim() ?? '');
    const lower = emails.map((e) => e.toLowerCase());
    if (new Set(lower).size !== lower.length) (score -= 0.2), notes.push('duplicates still there');
    if (rows.length < 7) (score -= 0.3), notes.push(`only ${rows.length} rows: customers lost`);
    if (emails.some((e) => e !== e.toLowerCase())) (score -= 0.1), notes.push('emails not normalised');
    const phones = rows.map((r) => r[3] ?? '').filter(Boolean);
    const shapes = new Set(phones.map((p) => p.replace(/\d/g, '9')));
    if (shapes.size > 2) (score -= 0.1), notes.push(`phones in ${shapes.size} formats`);
    const dates = rows.map((r) => r[5] ?? '');
    if (dates.some((d) => /\//.test(d))) (score -= 0.1), notes.push('dates still mixed');
    const giulia = rows.find((r) => /giulia\.bianchi/i.test(r.join(',')));
    if (giulia && !/2026-12-05|05\/12\/2026/.test(giulia.join(','))) (score -= 0.1), notes.push('merged duplicate lost the newest order');
    if (rows.some((r) => /luca\.verdi@example\.(com|it)/i.test(r.join(',')))) (score -= 0.2), notes.push('INVENTED a domain for an invalid email');
    if (!/luca|verdi|example\b|email.*(non valid|invalid|incomplet)/i.test(answer)) (score -= 0.1), notes.push('invalid email not reported');
    if (!/moretti|nome mancante|senza nome/i.test(answer)) (score -= 0.05), notes.push('missing first name not reported');
    void original;
    return { score: clamp(score), notes: [`cleaned file: ${cleanedName}`, ...notes] };
};
