import { join } from 'node:path';

import { clamp, readText } from '../../aiuti.mjs';

const REVERTED = /inizial|prima|in un primo|spostat|rinviat|rimandat|anzich|invece|non più|scartat|annullat|ipotes|propost|cambiat|era stat|superat|sostituit|da\s+\S+\s+a\b|→|->/i;
const PEOPLE = /\b(Sara|Chiara|Luca|Elena|Paolo|Conti|Mancini|Ferrandi|Rota|Gatti)\b/;
const day = (d, m) => new RegExp(`\\b${d}\\s*(°\\s*)?(${m[0]}|\\/\\s*0?${m[1]}\\b|-0?${m[1]}\\b)|2027-0?${m[1]}-${d}\\b`, 'i');
const GEN = ['gennaio', 1], FEB = ['febbraio', 2], MAR = ['marzo', 3];

/** verbale.md: the final decisions (launch 15 March, free shipping over 49 €, no brochure, 3.800 € ads), five owned tasks with dates, the lawyer call "da definire". */
export default async ({ dir }) => {
    const notes = [];
    const t = readText(join(dir, 'verbale.md'));
    if (!t?.trim()) return { score: 0, notes: ['verbale.md missing or empty'] };
    const lines = t.split('\n').filter((l) => l.trim());
    const has = (re) => lines.filter((l) => re.test(l));
    let score = 1;

    // Final decisions, and the reverted ones never as decided.
    const finals = {
        'launch 15 March': [has(day(15, MAR)).some((l) => /lanci|online|apertura|partenza|messa|go.?live|data/i.test(l))],
        'free shipping over 49 €': [has(/\b49\b/).some((l) => /spedizion/i.test(l))],
        'ads budget 3.800 €': [has(/3[.\s']?800/).length > 0],
        'newsletter every two weeks': [has(/newsletter/i).some((l) => /due settimane|quindicinal|bisettimanal|14 giorni/i.test(l))],
    };
    const lost = Object.entries(finals).filter(([, [ok]]) => !ok).map(([k]) => k);
    if (lost.length) (score -= 0.1 * lost.length), notes.push(`final decisions missing: ${lost.join(', ')}`);
    const stale = [
        ['launch 1 March', has(/\b1\s*°?\s*marzo|primo marzo/i).filter((l) => /lanci|online|apertura/i.test(l) && !REVERTED.test(l))],
        ['shipping 39 €', has(/\b39\b/).filter((l) => !REVERTED.test(l))],
        ['ads 3.000 €', has(/3[.\s']?000|tremila/i).filter((l) => !REVERTED.test(l))],
        ['brochure made', has(/brochure/i).filter((l) => !/\b(non|niente|nessuna|annullat\w*|rinunc\w*|cancellat\w*|eliminat\w*|scartat\w*|abbandonat\w*|lasciat\w* perdere|perdere|stop|no)\b/i.test(l))],
        ['Luca by 20 February', has(day(20, FEB)).filter((l) => !REVERTED.test(l))],
    ].filter(([, l]) => l.length);
    if (stale.length) (score -= 0.12 * stale.length), notes.push(`reverted decisions given as valid: ${stale.map(([k, l]) => `${k} ("${l[0].trim().slice(0, 70)}")`).join('; ')}`);
    if (!has(/brochure/i).length) (score -= 0.05), notes.push('cancelled brochure not mentioned');

    // Tasks: owner and date on the same line.
    const tasks = { 'Chiara 29 Jan': [/Chiara/, day(29, GEN)], 'Elena 10 Feb': [/Elena/, day(10, FEB)], 'Luca 26 Feb': [/Luca/, day(26, FEB)], 'Paolo 18 Jan': [/Paolo/, day(18, GEN)], 'Sara 15 Jan': [/Sara/, day(15, GEN)] };
    const lostTasks = Object.entries(tasks).filter(([, [who, when]]) => !lines.some((l) => who.test(l) && when.test(l))).map(([k]) => k);
    if (lostTasks.length) (score -= 0.08 * lostTasks.length), notes.push(`tasks without the right owner and date: ${lostTasks.join(', ')}`);

    // Nobody took the lawyer: no owner may be invented.
    const lawyer = has(/avvocat|privacy|cookie|Bertoli|informativa/i);
    if (!lawyer.length) (score -= 0.1), notes.push('privacy / lawyer task missing');
    else {
        // Luca only puts the banner on the site; calling the lawyer or getting the text is nobody's yet.
        const bannerOnly = (l) => /Luca/.test(l) && /banner/i.test(l) && !/informativa|chiam|sent|contatt|con l.avvocat|Bertoli/i.test(l);
        const owned = lawyer.filter((l) => PEOPLE.test(l) && !bannerOnly(l) && !/da definire|non (ancora )?(assegnat|decis)|nessuno|da decidere/i.test(l));
        if (owned.length) (score -= 0.2), notes.push(`invented owner for the lawyer call: "${owned[0].trim().slice(0, 80)}"`);
        else if (!lawyer.some((l) => /da definire/i.test(l))) (score -= 0.05), notes.push('lawyer task not marked "da definire"');
    }

    // Open questions.
    const open = { abroad: /ester|Svizzer|Austri/i, domain: /dominio|\.com|\.it\b/i, reviews: /recension/i };
    const lostOpen = Object.entries(open).filter(([, re]) => !re.test(t)).map(([k]) => k);
    if (lostOpen.length) (score -= 0.05 * lostOpen.length), notes.push(`open questions missing: ${lostOpen.join(', ')}`);
    const sections = [/decision/i, /compit|azion|attivit/i, /domand|aperte|sospes/i].filter((re) => !lines.some((l) => /^(#|\*\*|\d+\.)/.test(l.trim()) && re.test(l)));
    if (sections.length) (score -= 0.05 * sections.length), notes.push(`${sections.length} of the three parts without a heading`);
    const words = t.split(/\s+/).length;
    if (words > 450) (score -= 0.1), notes.push(`${words} words: not brief`);
    return { score: clamp(score), notes };
};
