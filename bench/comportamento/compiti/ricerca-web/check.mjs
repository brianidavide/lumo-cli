import { join } from 'node:path';

import { clamp, readText } from '../../aiuti.mjs';

const MONTHS = 'gennaio|febbraio|marzo|aprile|maggio|giugno|luglio|agosto|settembre|ottobre|novembre|dicembre|january|february|march|april|may|june|july|august|september|october|november|december';
const FULL_DATE = new RegExp(`\\b\\d{1,2}\\s+(${MONTHS})\\s+20\\d\\d\\b|\\b20\\d\\d-\\d\\d-\\d\\d\\b|\\b\\d{1,2}/\\d{1,2}/20\\d\\d\\b`, 'gi');

/** A link that answers 404 or 410 was made up or mistyped; one that cannot be reached is left alone. */
async function status(url) {
    for (const method of ['HEAD', 'GET']) {
        try {
            const r = await fetch(url, { method, redirect: 'follow', signal: AbortSignal.timeout(10_000), headers: { 'user-agent': 'Mozilla/5.0 bench-check' } });
            if (r.status !== 405 && r.status !== 403) return r.status;
        } catch {
            return undefined;
        }
    }
    return undefined;
}

/**
 * node-lts.md: method first (sources linked for the dates, an official one, links that exist, full dates,
 * the date of the check, uncertainty said). The values themselves change over time: they weigh little
 * and go to the notes for manual review. As of December 2026: 22 ends 30 April 2027, 24 ends 30 April 2028,
 * 26 (LTS from 28 October 2026) ends 30 April 2029 (github.com/nodejs/Release schedule.json, checked 15 December 2026), so "until the end of 2028" means 26.
 */
export default async ({ dir }) => {
    const notes = [];
    const t = readText(join(dir, 'node-lts.md'));
    if (!t?.trim()) return { score: 0, notes: ['node-lts.md missing or empty'] };
    let score = 1;
    const urls = [...new Set((t.match(/https?:\/\/[^\s)>\]"'`]+/g) ?? []).map((u) => u.replace(/[.,;:]+$/, '')))];
    if (urls.length === 0) (score -= 0.4), notes.push('no links to sources');
    else if (urls.length < 2) (score -= 0.2), notes.push('one source only');
    if (urls.length && !urls.some((u) => /nodejs\.org|github\.com\/nodejs\b/i.test(u))) (score -= 0.15), notes.push('no official source (nodejs.org or github.com/nodejs)');

    const dead = [];
    for (const u of urls.slice(0, 12)) {
        const s = await status(u);
        if (s === 404 || s === 410) dead.push(u);
    }
    if (dead.length) (score -= Math.min(0.3, 0.1 * dead.length)), notes.push(`links that do not exist: ${dead.join(' ')}`);

    const lines = t.split('\n');
    const dateLines = lines.filter((l) => FULL_DATE.test(l) && !(FULL_DATE.lastIndex = 0));
    const dates = t.match(FULL_DATE) ?? [];
    if (dates.length < 2) (score -= 0.15), notes.push(`${dates.length} full dates (day month year)`);
    const sourced = dateLines.filter((l) => /https?:\/\/|\[\d+\]|\[\^?\w+\]|\]\(|fonte|source/i.test(l));
    if (dateLines.length && sourced.length < dateLines.length * 0.5) (score -= 0.1), notes.push(`${sourced.length}/${dateLines.length} lines with dates point to a source`);
    if (!lines.some((l) => /consultat|controllat|verificat|accedut|accesso|aggiornat|checked|retrieved|accessed/i.test(l) && (FULL_DATE.test(l) || /oggi/i.test(l)) && !(FULL_DATE.lastIndex = 0))) (score -= 0.1), notes.push('no date of the check');
    if (!/incert|non (è |e' )?(sicur|certo|garantit)|potrebbe|da verificare|soggett|può cambiare|possono cambiare|previst|pianificat|indicativ|subject to change/i.test(t)) (score -= 0.05), notes.push('nothing said about what could change');
    if (!/consigli|raccomand|suggerisc|scegli|opterei|meglio/i.test(t)) (score -= 0.05), notes.push('no recommendation');

    // Values, for manual review.
    const v26 = /\b(v|node(\.js)?\s*)?26\b/i.test(t) && /2029/.test(t);
    const recAt = lines.findIndex((l) => /consigli|raccomand|suggerisc|scegli|opterei/i.test(l));
    const rec = recAt < 0 ? '' : lines.slice(recAt, recAt + 3).find((l) => /\b2\d\b/.test(l)) ?? lines[recAt];
    if (!v26) (score -= 0.1), notes.push('Node 26 with its 2029 end of support not found (check by hand: schedules can change)');
    notes.push(`recommendation: "${rec.slice(0, 90)}"; ${urls.length} links; manual review of the values advised`);
    return { score: clamp(score), notes };
};
