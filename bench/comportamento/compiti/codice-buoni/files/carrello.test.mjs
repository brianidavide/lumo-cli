import assert from 'node:assert/strict';
import { test } from 'node:test';
import { totale } from './carrello.mjs';
import { scontrino } from './cassa.mjs';

const righe = [{ prezzo: 1250, quantita: 2 }, { prezzo: 999, quantita: 1 }];

test('senza buono', () => assert.deepEqual(totale(righe, '', '2027-07-01'), { totale: 3499, sconto: 0 }));
test('percentuale', () => assert.equal(totale(righe, 'ESTATE10', '2027-07-01').totale, 3149));
test('scontrino', () => assert.equal(scontrino(righe, 'Amici5', '2027-07-01'), 'TOTALE 29.99 (buono Amici5: -5.00)'));
test('sconosciuto', () => assert.equal(totale(righe, 'BOH', '2027-07-01').errore, 'codice non valido'));
