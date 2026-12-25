import assert from 'node:assert/strict';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';

process.env.SALA_FILE = join(mkdtempSync(join(tmpdir(), 'sala-')), 'p.json');
const { delGiorno, prenota } = await import('./archivio.mjs');

test('prenota e rilegge', () => {
    prenota('2026-12-28', '18:00', 90, 'I Gatti');
    assert.equal(delGiorno('2026-12-28')[0].ora, '18:00');
});

test('rifiuta chi inizia durante un\'altra', () => {
    assert.throws(() => prenota('2026-12-28', '18:30', 60, 'Altri'), /occupato/);
});
