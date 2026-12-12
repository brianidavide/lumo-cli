import { mkdtemp, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { PassThrough } from 'node:stream';

import { describe, expect, it } from 'vitest';

import { memoryPrompt } from '../src/agent/memory.js';
import { contextShare, TextRenderer } from '../src/output/text.js';

describe('context window', () => {
    it('measures the share used by the last request', () => {
        expect(contextShare({ total_tokens: 131072 }, 262144)).toBe(0.5);
        expect(contextShare({ prompt_tokens: 100, completion_tokens: 28 }, 256)).toBe(0.5);
        expect(contextShare({ total_tokens: 10 }, undefined)).toBeUndefined();
        expect(contextShare(undefined, 100)).toBeUndefined();
    });

    it('shows the share after each reply and suggests /compact when it gets full', () => {
        const out = new PassThrough();
        let text = '';
        out.on('data', (d) => (text += String(d)));
        const r = new TextRenderer(out, false);
        r.contextWindow = 1000;
        r.handle({ type: 'turn_end', text: '', rounds: 1, isError: false, usage: { total_tokens: 300, remaining_limits: { max: 900 } } });
        expect(text).toContain('remaining: max 900 · context 30%');
        expect(text).not.toContain('/compact');
        r.handle({ type: 'turn_end', text: '', rounds: 1, isError: false, usage: { total_tokens: 800 } });
        expect(text).toContain('context 80% full: /compact');
    });
});

describe('AGENTS.md', () => {
    it('is read as project notes next to LUMO.md', async () => {
        const cwd = await mkdtemp(join(tmpdir(), 'lumo-agents-'));
        await writeFile(join(cwd, 'AGENTS.md'), 'Run tests with `make check`.');
        expect(memoryPrompt(cwd)).toContain('Run tests with `make check`.');
    });
});
