// The lines of a difference as unifiedDiff() writes them (src/output/diff.ts), turned into rows with their numbers.
import { el, lettori } from './comuni.js';
import { T } from './testi.js';

/** [sign, line number, text]; sign '@@' is the head of a part, '…' a note of lumo-cli (cut, too large). */
export function righe(diff) {
    let a = 1;
    let b = 1;
    const out = [];
    for (const linea of diff) {
        const tratto = /^@@ -(\d+)(?:,\d+)? \+(\d+)(?:,\d+)? @@/.exec(linea);
        if (tratto) {
            a = Number(tratto[1]);
            b = Number(tratto[2]);
            out.push(['@@', '', linea]);
        } else if (linea[0] === '+') out.push(['+', b++, linea.slice(1)]);
        else if (linea[0] === '-') out.push(['-', a++, linea.slice(1)]);
        else if (linea[0] === ' ') {
            out.push([' ', b++, linea.slice(1)]);
            a++;
        } else out.push(['…', '', linea]);
    }
    return out;
}

/** «+3 −1», or «+49» for a new file. */
export const conta = (f, nuovo) => (f.opaque && !f.last ? '' : f.removed || !nuovo ? `+${f.added} −${f.removed}` : `+${f.added}`);

/** In a change, «added» and «removed» are also heard; in a new file they would be noise. */
export function nodiRighe(diff, nuovo) {
    return righe(diff).map(([s, n, t]) => {
        if (s === '@@' || s === '…') return el('div', 'dif dif--tratto', t);
        const segnoVisto = el('span', 'dif__segno', s === '-' ? '−' : s);
        segnoVisto.setAttribute('aria-hidden', 'true');
        const numero = el('span', 'dif__numero', String(n));
        numero.setAttribute('aria-hidden', 'true');
        const testo = el('code', 'dif__testo', t || ' ');
        if (!nuovo && s !== ' ') testo.prepend(lettori(s === '+' ? T.aggiunta : T.rimozione));
        return el('div', `dif${s === '+' ? ' dif--piu' : s === '-' ? ' dif--meno' : ''}`, numero, segnoVisto, testo);
    });
}

/** Where to start showing a proposal: in a new page from the text one will read, in a change from the first changed line. */
export function daDove(diff, nuovo) {
    const r = righe(diff);
    return nuovo ? Math.max(0, r.findIndex(([, , t]) => /^\s*<body\b/i.test(t))) : Math.max(0, r.findIndex(([s]) => s === '-' || s === '+') - 1);
}
