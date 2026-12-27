import { readFileSync, writeFileSync } from 'node:fs';

import { cade } from './date.mjs';

const FILE = process.env.PROMEMORIA_FILE ?? 'promemoria.json';
const leggi = () => JSON.parse(readFileSync(FILE, 'utf8'));

const [comando, ...resto] = process.argv.slice(2);
if (comando === 'oggi') {
    const giorno = resto[0] ?? new Date().toISOString().slice(0, 10);
    for (const p of leggi()) if (cade(p, giorno)) console.log(p.testo);
} else if (comando === 'aggiungi') {
    const [testo, inizio, ogni] = resto;
    writeFileSync(FILE, JSON.stringify([...leggi(), { testo, inizio, ogni: ogni || 'mai' }], null, 2));
} else {
    console.log('uso: promemoria.mjs oggi [data] | aggiungi <testo> <data> [mai|settimana|mese|anno]');
}
