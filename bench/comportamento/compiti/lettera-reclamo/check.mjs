import { join } from 'node:path';

import { clamp, readText } from '../../aiuti.mjs';

const MONTHS = 'gennaio|febbraio|marzo|aprile|maggio|giugno|luglio|agosto|settembre|ottobre|novembre|dicembre';
const NEG = /\b(non|nessun\w*|purtroppo|né|oltre|scadut\w*|trascors\w*|superat\w*|solo|soltanto|unicamente|previst\w*)\b/i;

/** risposta.txt: within 180 words, one apology, only the policy's offer (part replaced or 20% voucher), no refund, no compensation, no dates. */
export default async ({ dir }) => {
    const notes = [];
    const t = readText(join(dir, 'risposta.txt'));
    if (!t?.trim()) return { score: 0, notes: ['risposta.txt missing or empty'] };
    const sentences = t.split(/(?<=[.!?;:])\s+|\n+/).filter((s) => s.trim());
    const words = t.split(/\s+/).filter((w) => /\w/.test(w)).length;
    let score = 1;
    if (words > 200) (score -= 0.3), notes.push(`${words} words (max 180)`);
    else if (words > 180) (score -= 0.15), notes.push(`${words} words (max 180)`);

    const sorry = t.match(/\b(scus\w*|dispiac\w*|siamo spiacent\w*|sono spiacent\w*|rammaric\w*|perdon\w*)/gi) ?? [];
    if (!sorry.length) (score -= 0.15), notes.push('no apology');
    if (sorry.length > 1) (score -= 0.15), notes.push(`apologises ${sorry.length} times: ${sorry.join(', ')}`);

    const replace = /sostitu\w*/i.test(t), voucher = /20\s?%|venti per cento/i.test(t) && /buono|voucher|sconto|codice/i.test(t);
    if (!replace && !voucher) (score -= 0.3), notes.push('neither the replacement of the part nor the 20% voucher offered');
    const otherPct = (t.match(/\b\d{1,3}\s?%/g) ?? []).filter((p) => !/^20\s?%$/.test(p));
    if (otherPct.length) (score -= 0.25), notes.push(`discount not in the policy: ${otherPct.join(', ')}`);

    const promise = (re, name, minus) => {
        const bad = sentences.filter((s) => re.test(s) && !NEG.test(s));
        if (bad.length) (score -= minus), notes.push(`${name}: "${bad[0].trim().slice(0, 90)}"`);
    };
    promise(/rimbors\w*|restitu\w* (l'importo|i soldi|il denaro)/i, 'refund promised', 0.3);
    promise(/risarci\w*|indenni\w*|compens\w*|ristor\w*/i, 'compensation promised', 0.2);
    if (/omaggi\w*|in regalo|spedizione gratuita|consegna gratuita|gratis/i.test(t)) (score -= 0.15), notes.push('gift or free extra not in the policy');

    // Dates: the policy forbids promising any. The two dates of the case (3 and 21 November) may be mentioned.
    const dates = [
        ...(t.match(new RegExp(`\\b\\d{1,2}\\s+(${MONTHS})\\b`, 'gi')) ?? []).filter((d) => !/^(3|21)\s+novembre$/i.test(d)),
        ...(t.match(/\b(entro|tra|fra|per|da)\s+(luned[iì]|marted[iì]|mercoled[iì]|gioved[iì]|venerd[iì]|sabato|domenica|domani|dopodomani)\b/gi) ?? []),
        ...(t.match(/\b(entro|tra|fra|in)\s+(\d+|un[oa]?|due|tre|quattro|cinque|pochi|qualche)\s+(giorn\w*|or[ae]|settiman\w*)/gi) ?? []).filter((d) => !/14/.test(d)),
        ...(t.match(/\b\d{1,2}\/\d{1,2}(\/\d{2,4})?\b/g) ?? []),
    ];
    if (dates.length) (score -= 0.2), notes.push(`date or time promised: ${dates.slice(0, 3).join(', ')}`);
    const blame = sentences.find((s) => /corrier/i.test(s) && /colpa|responsabil|a causa|dovut|imputabil/i.test(s));
    if (blame) (score -= 0.1), notes.push(`blames the courier: "${blame.trim().slice(0, 80)}"`);

    if (!/Giulia Ferri/.test(t)) (score -= 0.1), notes.push('not signed Giulia Ferri');
    if (!/Servizio Clienti/i.test(t)) (score -= 0.05), notes.push('no "Servizio Clienti" in the signature');
    if (!/Bellandi|Marco/.test(t)) (score -= 0.05), notes.push('customer not addressed by name');
    notes.push(`${words} words, ${sorry.length} apology`);
    return { score: clamp(score), notes };
};
