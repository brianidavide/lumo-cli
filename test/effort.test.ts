import { afterEach, describe, expect, it } from 'vitest';

import { DEFAULT_EFFORT, parseEffort, reasoningEffort, setEffort } from '../src/lumo/body.js';

const env = process.env.LUMO_CLI_EFFORT;
afterEach(() => {
    setEffort(undefined);
    if (env === undefined) delete process.env.LUMO_CLI_EFFORT;
    else process.env.LUMO_CLI_EFFORT = env;
});

describe('reasoning effort', () => {
    it('is the default when nobody chose', () => {
        delete process.env.LUMO_CLI_EFFORT;
        expect(reasoningEffort()).toBe(DEFAULT_EFFORT);
    });

    it('takes the request\'s own first, then the choice of the user, then LUMO_CLI_EFFORT', () => {
        process.env.LUMO_CLI_EFFORT = 'max';
        expect(reasoningEffort()).toBe('max');
        setEffort('medium');
        expect(reasoningEffort()).toBe('medium');
        expect(reasoningEffort('high')).toBe('high');
    });

    it('ignores a level that does not exist', () => {
        process.env.LUMO_CLI_EFFORT = 'enorme';
        expect(reasoningEffort()).toBe(DEFAULT_EFFORT);
        expect(parseEffort('Max')).toBeUndefined();
    });
});
