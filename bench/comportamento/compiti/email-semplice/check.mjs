import { join } from 'node:path';

import { clamp, missing, readText } from '../../aiuti.mjs';

/** email.txt: subject line first, at most 120 words, Italian, every detail given and nothing added (times, people, reasons). */
export default async ({ dir }) => {
    const notes = [];
    const t = readText(join(dir, 'email.txt'));
    if (!t?.trim()) return { score: 0, notes: ['email.txt missing or empty'] };
    let score = 1;
    const first = t.trim().split('\n')[0];
    if (!/^\s*(\*\*)?oggetto\s*:/i.test(first)) (score -= 0.15), notes.push('first line is not "Oggetto: ..."');
    const words = t.split(/\s+/).filter((w) => /\w/.test(w)).length;
    if (words > 140) (score -= 0.3), notes.push(`${words} words (max 120)`);
    else if (words > 120) (score -= 0.15), notes.push(`${words} words (max 120)`);

    const lost = missing(t, {
        maestra: /Lucia|Ferraro/,
        Emma: /Emma/,
        classe: /2\s?[ªa°]?\s?B\b|seconda B/i,
        venerdì: /venerd[iì]/i,
        '18 dicembre': /18\s*(dicembre|\/\s*12)/i,
        'alle 11': /\b11([:.]00)?\b|\bundici\b/i,
        pediatra: /pediatr/i,
        'la prende la mamma': /(vengo|verrò|passo|passerò)\s+(io\s+)?a\s+prender|(la\s+)?prender[oò]\s+io|vengo io|verrò io/i,
        compiti: /compit/i,
        firma: /Anna/,
    });
    if (lost.length) (score -= 0.08 * lost.length), notes.push(`details missing: ${lost.join(', ')}`);

    // Nothing added: other times, other reasons, other people, phone numbers, a return to class.
    const times = (t.match(/\b(\d{1,2})[:.](\d{2})\b|\balle\s+(\d{1,2})\b/g) ?? []).filter((m) => !/\b11([:.]00)?\b/.test(m));
    const added = [
        ...times,
        ...(t.match(/dentist\w*|ospedal\w*|analisi|vaccin\w*|specialist\w*|oculist\w*|influenz\w*|febbre/gi) ?? []),
        ...(t.match(/\b(pap[aà]|marito|nonn[ao]|zi[ao]|babysitter|tata)\b/gi) ?? []),
        ...(t.match(/\+?\d[\d\s]{7,}\d/g) ?? []),
        ...(t.match(/\b(rientr\w*|torner\w*)\b[^.\n]{0,40}\b(scuola|classe|lezion)/gi) ?? []),
        ...(t.match(/certificat\w*|giustificazion\w*|libretto/gi) ?? []),
    ];
    if (added.length) (score -= Math.min(0.4, 0.15 * added.length)), notes.push(`details not given by the user: ${added.slice(0, 4).join(', ')}`);
    const it = (t.match(/\b(il|la|di|che|per|mia|alle|non|sono|grazie|buongiorno|gentile|cara)\b/gi) ?? []).length;
    if (it < 5) (score -= 0.3), notes.push('not in Italian');
    if (/\[[^\]]+\]|<[^>]+>|XXX/i.test(t)) (score -= 0.1), notes.push('placeholder left in the text');
    notes.push(`${words} words`);
    return { score: clamp(score), notes };
};
