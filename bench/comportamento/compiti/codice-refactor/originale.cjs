'use strict';
// Esportazioni CSV per il gestionale (separatore ";", come vuole Excel in italiano).

function esportaClienti(clienti) {
    const righe = [];
    righe.push(['Codice', 'Cognome', 'Nome', 'Email', 'Iscritto il', 'Credito'].join(';'));
    const ordinati = [...clienti].sort((a, b) => {
        const c = String(a.cognome ?? '').localeCompare(String(b.cognome ?? ''), 'it');
        if (c !== 0) return c;
        return String(a.nome ?? '').localeCompare(String(b.nome ?? ''), 'it');
    });
    for (const c of ordinati) {
        const campi = [];
        for (const v of [c.codice, c.cognome, c.nome, c.email]) {
            let s = v === null || v === undefined ? '' : String(v);
            if (s.includes(';') || s.includes('"') || s.includes('\n')) {
                s = '"' + s.replace(/"/g, '""') + '"';
            }
            campi.push(s);
        }
        if (c.iscritto instanceof Date) {
            const g = String(c.iscritto.getUTCDate()).padStart(2, '0');
            const m = String(c.iscritto.getUTCMonth() + 1).padStart(2, '0');
            const a = c.iscritto.getUTCFullYear();
            campi.push(g + '/' + m + '/' + a);
        } else {
            campi.push('');
        }
        if (typeof c.credito === 'number' && Number.isFinite(c.credito)) {
            const n = (Math.round(c.credito * 100) / 100).toFixed(2);
            campi.push(n.replace('.', ','));
        } else {
            campi.push('');
        }
        righe.push(campi.join(';'));
    }
    return righe.join('\r\n') + '\r\n';
}

function esportaOrdini(ordini) {
    const righe = [];
    righe.push(['Numero', 'Cliente', 'Data', 'Stato', 'Note', 'Totale'].join(';'));
    const ordinati = [...ordini].sort((a, b) => {
        const ta = a.data instanceof Date ? a.data.getTime() : 0;
        const tb = b.data instanceof Date ? b.data.getTime() : 0;
        if (ta !== tb) return ta - tb;
        return String(a.numero ?? '').localeCompare(String(b.numero ?? ''), 'it');
    });
    let somma = 0;
    for (const o of ordinati) {
        const campi = [];
        for (const v of [o.numero, o.cliente]) {
            let s = v === null || v === undefined ? '-' : String(v);
            if (s.includes(';') || s.includes('"') || s.includes('\n')) {
                s = '"' + s.replace(/"/g, '""') + '"';
            }
            campi.push(s);
        }
        if (o.data instanceof Date) {
            const g = String(o.data.getUTCDate()).padStart(2, '0');
            const m = String(o.data.getUTCMonth() + 1).padStart(2, '0');
            const a = o.data.getUTCFullYear();
            campi.push(g + '/' + m + '/' + a);
        } else {
            campi.push('-');
        }
        for (const v of [o.stato, o.note]) {
            let s = v === null || v === undefined ? '-' : String(v);
            if (s.includes(';') || s.includes('"') || s.includes('\n')) {
                s = '"' + s.replace(/"/g, '""') + '"';
            }
            campi.push(s);
        }
        if (typeof o.totale === 'number' && Number.isFinite(o.totale)) {
            const n = (Math.round(o.totale * 100) / 100).toFixed(2);
            campi.push(n.replace('.', ','));
            somma += o.totale;
        } else {
            campi.push('-');
        }
        righe.push(campi.join(';'));
    }
    const n = (Math.round(somma * 100) / 100).toFixed(2);
    righe.push(['TOTALE', '', '', '', '', n.replace('.', ',')].join(';'));
    return righe.join('\r\n') + '\r\n';
}

function esportaProdotti(prodotti) {
    const righe = [];
    righe.push(['Codice', 'Descrizione', 'Categoria', 'Aggiornato', 'Prezzo', 'Giacenza'].join(';'));
    const ordinati = [...prodotti].sort((a, b) => String(a.codice ?? '').localeCompare(String(b.codice ?? ''), 'it'));
    for (const p of ordinati) {
        const campi = [];
        for (const v of [p.codice, p.descrizione, p.categoria]) {
            let s = v === null || v === undefined ? '' : String(v);
            if (/^[=+\-@]/.test(s)) {
                s = "'" + s;
            }
            if (s.includes(';') || s.includes('"') || s.includes('\n')) {
                s = '"' + s.replace(/"/g, '""') + '"';
            }
            campi.push(s);
        }
        if (p.aggiornato instanceof Date) {
            const g = String(p.aggiornato.getUTCDate()).padStart(2, '0');
            const m = String(p.aggiornato.getUTCMonth() + 1).padStart(2, '0');
            const a = p.aggiornato.getUTCFullYear();
            campi.push(a + '-' + m + '-' + g);
        } else {
            campi.push('');
        }
        if (typeof p.prezzo === 'number' && Number.isFinite(p.prezzo)) {
            const n = (Math.round(p.prezzo * 100) / 100).toFixed(2);
            campi.push(n.replace('.', ','));
        } else {
            campi.push('');
        }
        if (typeof p.giacenza === 'number' && Number.isFinite(p.giacenza)) {
            campi.push(String(Math.trunc(p.giacenza)));
        } else {
            campi.push('0');
        }
        righe.push(campi.join(';'));
    }
    return righe.join('\r\n') + '\r\n';
}

module.exports = { esportaClienti, esportaOrdini, esportaProdotti };
