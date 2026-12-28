import { totale } from './carrello.mjs';

/** La riga che finisce sullo scontrino del negozio. */
export function scontrino(righe, codice, oggi) {
    const r = totale(righe, codice, oggi);
    const riga = `TOTALE ${(r.totale / 100).toFixed(2)}`;
    return r.sconto ? `${riga} (buono ${r.codice}: -${(r.sconto / 100).toFixed(2)})` : riga;
}
