import assert from 'node:assert/strict';
import test from 'node:test';

import { cade } from './date.mjs';

test('ogni settimana', () => {
    assert.equal(cade({ inizio: '2026-11-04', ogni: 'settimana' }, '2026-11-11'), true);
    assert.equal(cade({ inizio: '2026-11-04', ogni: 'settimana' }, '2026-11-12'), false);
});
