import assert from 'node:assert/strict';
import { test } from 'node:test';

import { daRiordinare, giacenze } from './magazzino.mjs';

const movimenti = [
    { articolo: 'lampada', tipo: 'carico', quantita: 10 },
    { articolo: 'lampada', tipo: 'vendita', quantita: 4 },
    { articolo: 'tappeto', tipo: 'carico', quantita: 2 },
];

test('carichi e vendite', () => assert.deepEqual(giacenze(movimenti), { lampada: 6, tappeto: 2 }));
test('sotto scorta, dal più scoperto', () =>
    assert.deepEqual(daRiordinare(movimenti, { lampada: 7, tappeto: 5, vaso: 1 }), [
        { articolo: 'tappeto', mancano: 3 },
        { articolo: 'lampada', mancano: 1 },
        { articolo: 'vaso', mancano: 1 },
    ]));
