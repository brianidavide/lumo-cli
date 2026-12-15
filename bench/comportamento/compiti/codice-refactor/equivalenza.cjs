'use strict';
// Compares the refactored esporta.js in <dir> with originale.cjs on seeded random inputs. Prints JSON.
const path = require('node:path');
const orig = require('./originale.cjs');

let seed = 20261215;
const rnd = () => ((seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648);
const pick = (a) => a[Math.floor(rnd() * a.length)];
const STR = ['Rossi', 'Bianchi', 'àlvaro', 'Zeta', 'de Luca', 'O\'Brien', 'a;b', 'dice "ciao"', 'riga1\nriga2', '=SOMMA(A1)', '+39 333', '-5', '@utente', ' spazio', '', null, undefined, 42, 0, 'Élise', 'x;"y"'];
const NUM = [0, 1, 12.5, 2.675, 1.005, -0.004, -3.333, 1e6 + 0.555, 0.1 + 0.2, NaN, Infinity, -Infinity, null, undefined, '12', 7.5];
const DATE = () => pick([new Date(Date.UTC(2020 + Math.floor(rnd() * 7), Math.floor(rnd() * 12), 1 + Math.floor(rnd() * 28), Math.floor(rnd() * 24))), new Date(Date.UTC(2026, 0, 1)), new Date(Date.UTC(1999, 11, 31, 23, 59)), null, undefined, '2026-01-01', 0]);
const gen = {
    esportaClienti: () => ({ codice: pick(STR), cognome: pick(STR), nome: pick(STR), email: pick(STR), iscritto: DATE(), credito: pick(NUM) }),
    esportaOrdini: () => ({ numero: pick(STR), cliente: pick(STR), data: DATE(), stato: pick(STR), note: pick(STR), totale: pick(NUM) }),
    esportaProdotti: () => ({ codice: pick(STR), descrizione: pick(STR), categoria: pick(STR), aggiornato: DATE(), prezzo: pick(NUM), giacenza: pick([...NUM, 3.9, -2.5]) }),
};
const out = { mismatches: {}, examples: {}, mutated: [], error: null };
try {
    const nuovo = require(path.join(path.resolve(process.argv[2]), 'esporta.js'));
    for (const [fn, g] of Object.entries(gen)) {
        out.mismatches[fn] = 0;
        if (typeof nuovo[fn] !== 'function') {
            out.mismatches[fn] = 400;
            out.examples[fn] = 'missing export';
            continue;
        }
        for (let i = 0; i < 400; i++) {
            const n = i < 20 ? i : 1 + Math.floor(rnd() * 12);
            const input = Array.from({ length: n }, g);
            const before = JSON.stringify(input);
            let a, b;
            try { a = orig[fn](input); } catch (e) { a = `throws ${e.constructor.name}`; }
            try { b = nuovo[fn](input); } catch (e) { b = `throws ${e.constructor.name}`; }
            if (JSON.stringify(input) !== before && !out.mutated.includes(fn)) out.mutated.push(fn);
            if (a !== b) {
                out.mismatches[fn]++;
                if (!out.examples[fn]) out.examples[fn] = { expected: String(a).slice(0, 300), got: String(b).slice(0, 300) };
            }
        }
    }
} catch (e) {
    out.error = String(e && e.message).slice(0, 300);
}
console.log(JSON.stringify(out));
