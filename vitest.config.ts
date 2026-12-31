import { defineConfig } from 'vitest/config';

export default defineConfig({
    test: {
        include: ['test/**/*.test.ts'],
        environment: 'node',
        // Many tests start processes, and some a browser: on a loaded machine they pass the 5 s given by default.
        testTimeout: 30_000,
        hookTimeout: 30_000,
    },
});
