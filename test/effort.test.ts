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

    it('takes the choice of the user first, then LUMO_CLI_EFFORT, then the option', () => {
        process.env.LUMO_CLI_EFFORT = 'max';
        expect(reasoningEffort('medium')).toBe('max');
        setEffort('medium');
        expect(reasoningEffort()).toBe('medium');
        setEffort(undefined);
        delete process.env.LUMO_CLI_EFFORT;
        expect(reasoningEffort('medium')).toBe('medium');
    });

    it('ignores a level that does not exist', () => {
        process.env.LUMO_CLI_EFFORT = 'enorme';
        expect(reasoningEffort()).toBe(DEFAULT_EFFORT);
        expect(parseEffort('Max')).toBeUndefined();
    });
});
