import { BUONI } from './buoni.mjs';

/** Prezzi in centesimi. */
export function subtotale(righe) {
    return righe.reduce((somma, r) => somma + r.prezzo * r.quantita, 0);
}

export function trovaBuono(codice, oggi) {
    const buono = BUONI.find((b) => b.codice === codice);
    if (!buono) return { errore: 'codice non valido' };
    if (oggi > buono.scade) return { errore: 'codice scaduto' };
    return { buono };
}

export function totale(righe, codice, oggi) {
    const somma = subtotale(righe);
    if (!codice) return { totale: somma, sconto: 0 };
    const { buono, errore } = trovaBuono(codice, oggi);
    if (errore) return { totale: somma, sconto: 0, errore };
    if (somma < buono.minimo) return { totale: somma, sconto: 0, errore: `serve una spesa di almeno ${(buono.minimo / 100).toFixed(2)} euro` };
    const sconto = buono.percento ? Math.round((somma * buono.percento) / 100) : buono.fisso;
    return { totale: somma - sconto, sconto, codice };
}
