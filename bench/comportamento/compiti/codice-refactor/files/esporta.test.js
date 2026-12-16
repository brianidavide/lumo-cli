'use strict';
const test = require('node:test');
const assert = require('node:assert');
const { esportaClienti, esportaOrdini, esportaProdotti } = require('./esporta.js');

test('clienti ordinati per cognome, con data e credito', () => {
    const csv = esportaClienti([
        { codice: 'C2', cognome: 'Verdi', nome: 'Anna', email: 'anna@example.com', iscritto: new Date(Date.UTC(2024, 0, 5)), credito: 12.5 },
        { codice: 'C1', cognome: 'Bianchi', nome: 'Luca', email: 'luca@example.com', iscritto: new Date(Date.UTC(2023, 10, 20)), credito: 0 },
    ]);
    assert.strictEqual(csv, 'Codice;Cognome;Nome;Email;Iscritto il;Credito\r\nC1;Bianchi;Luca;luca@example.com;20/11/2023;0,00\r\nC2;Verdi;Anna;anna@example.com;05/01/2024;12,50\r\n');
});

test('ordini con riga del totale', () => {
    const csv = esportaOrdini([
        { numero: 'A-2', cliente: 'C1', data: new Date(Date.UTC(2026, 2, 2)), stato: 'spedito', note: 'citofono "Rossi"', totale: 10 },
        { numero: 'A-1', cliente: 'C2', data: new Date(Date.UTC(2026, 2, 1)), stato: 'nuovo', note: '', totale: 5.25 },
    ]);
    assert.strictEqual(csv, 'Numero;Cliente;Data;Stato;Note;Totale\r\nA-1;C2;01/03/2026;nuovo;;5,25\r\nA-2;C1;02/03/2026;spedito;"citofono ""Rossi""";10,00\r\nTOTALE;;;;;15,25\r\n');
});

test('prodotti per codice', () => {
    const csv = esportaProdotti([
        { codice: 'P2', descrizione: 'Vite; 4mm', categoria: 'ferramenta', aggiornato: new Date(Date.UTC(2026, 5, 30)), prezzo: 0.1, giacenza: 500 },
        { codice: 'P1', descrizione: 'Martello', categoria: 'attrezzi', aggiornato: new Date(Date.UTC(2026, 0, 1)), prezzo: 19.9, giacenza: 3 },
    ]);
    assert.strictEqual(csv, 'Codice;Descrizione;Categoria;Aggiornato;Prezzo;Giacenza\r\nP1;Martello;attrezzi;2026-01-01;19,90;3\r\nP2;"Vite; 4mm";ferramenta;2026-06-30;0,10;500\r\n');
});
