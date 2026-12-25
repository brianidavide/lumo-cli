import { existsSync, readFileSync, writeFileSync } from 'node:fs';

import { APERTURA, CHIUSURA, aRoma, inUtc, minuti } from './orari.mjs';

const FILE = process.env.SALA_FILE ?? 'prenotazioni.json';

export function leggi() {
    return existsSync(FILE) ? JSON.parse(readFileSync(FILE, 'utf8')) : [];
}

export function delGiorno(data) {
    return leggi()
        .map((p) => ({ ...p, ...aRoma(p.inizio) }))
        .filter((p) => p.data === data)
        .sort((a, b) => a.ora > b.ora);
}

export function prenota(data, ora, durata, nome) {
    const inizio = minuti(ora);
    const fine = inizio + durata;
    if (durata < 30) throw new Error('almeno 30 minuti');
    if (inizio < APERTURA || fine > CHIUSURA) throw new Error('fuori orario');
    for (const p of delGiorno(data)) {
        const da = minuti(p.ora);
        const a = da + p.durata;
        if ((inizio >= da && inizio < a) || (fine > da && fine < a)) throw new Error(`occupato da ${p.nome}`);
    }
    const tutte = leggi();
    tutte.push({ inizio: inUtc(data, ora), durata, nome });
    writeFileSync(FILE, JSON.stringify(tutte, null, 2));
}
