import { describe, expect, it } from 'vitest';

import { compactLimit, parseCompactAt, parseTokens } from '../src/agent/context.js';
import { readOutputTool } from '../src/agent/tools/read-output.js';
import { truncate } from '../src/agent/tools/types.js';

describe('compact thresholds', () => {
    it('parses shares and token counts', () => {
        expect(parseCompactAt('70%')).toEqual({ share: 0.7 });
        expect(parseCompactAt('100k')).toEqual({ tokens: 100_000 });
        expect(parseCompactAt('120000')).toEqual({ tokens: 120_000 });
        expect(parseCompactAt('0%')).toBeUndefined();
        expect(parseCompactAt('150%')).toBeUndefined();
        expect(parseCompactAt('tanto')).toBeUndefined();
        expect(parseTokens('1.5m')).toBe(1_500_000);
    });

    it('turns them into a limit for the window', () => {
        expect(compactLimit({ share: 0.85 }, 256_000)).toBe(217_600);
        expect(compactLimit({ share: 0.85 }, undefined)).toBeUndefined();
        expect(compactLimit({ tokens: 100_000 }, 64_000)).toBe(64_000);
        expect(compactLimit({ tokens: 100_000 }, undefined)).toBe(100_000);
    });
});

describe('long tool output', () => {
    const ctx = { cwd: process.cwd() } as never;

    it('is cut for Lumo but kept whole, readable in pages and by grep', async () => {
        const lines = Array.from({ length: 5000 }, (_, i) => `line ${i + 1}${i === 4321 ? ' NEEDLE' : ''}`);
        const cut = truncate(lines.join('\n'), 10_000);
        const id = /full output: (out-\d+)/.exec(cut)?.[1];
        expect(id).toBeDefined();
        expect(cut).not.toContain('NEEDLE');

        const hit = await readOutputTool.run({ id, grep: 'needle' }, ctx);
        expect(hit.content).toBe('4322: line 4322 NEEDLE');
        const page = await readOutputTool.run({ id, offset: 0 }, ctx);
        expect(page.content).toMatch(/^line 1\n/);
        expect(page.content).toMatch(/next: offset 20000\]$/);
        const missing = await readOutputTool.run({ id: 'out-99999' }, ctx);
        expect(missing.isError).toBe(true);
    });

    it('short summaries are not kept', () => {
        expect(truncate('x'.repeat(500), 120)).not.toContain('full output');
    });
});
