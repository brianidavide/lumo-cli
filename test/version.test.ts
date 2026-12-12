import { readFileSync } from 'node:fs';

import { expect, it } from 'vitest';

import { CLI_VERSION } from '../src/config.js';

it('CLI_VERSION matches package.json', () => {
    expect(CLI_VERSION).toBe(JSON.parse(readFileSync('package.json', 'utf8')).version);
});
