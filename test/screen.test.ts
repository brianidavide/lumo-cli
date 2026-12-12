import { describe, expect, it } from 'vitest';

import { banner, contextBar, displayWidth, fit, statusLine, stripAnsi } from '../src/cli/screen.js';

const state = { model: 'lumo-max', thinking: true, mode: 'auto-edit', contextShare: 0.42, contextWindow: 262144, remaining: { max: 820, lite: 751 } };

describe('terminal screen', () => {
    it('shows model, mode, context and quota when there is room', () => {
        const line = statusLine(state, 120, false);
        expect(line).toBe(' ◆ lumo-max · thinking │ mode auto-edit (⇧⇥) │ ▰▰▰▰▱▱▱▱▱▱ 42% of 256k │ max 820 · lite 751');
    });

    it('drops the least important parts first and never exceeds the width', () => {
        for (const cols of [100, 80, 60, 40, 30, 20]) {
            const line = statusLine(state, cols, false);
            expect(displayWidth(line)).toBeLessThan(cols);
            expect(line).toContain('lumo-max');
        }
        expect(statusLine(state, 12, false)).toBe(' ◆ lumo-ma…');
        expect(statusLine(state, 60, false)).not.toContain('max 820');
        expect(statusLine(state, 45, false)).toContain('auto-edit');
    });

    it('shows the served model when it differs (auto)', () => {
        expect(statusLine({ ...state, model: 'auto', served: 'lumo-lite' }, 120, false)).toContain('auto → lumo-lite');
    });

    it('fills the context bar, with at least one cell once something is used', () => {
        expect(contextBar(0, 10, false)).toBe('▱'.repeat(10));
        expect(contextBar(0.01, 10, false)).toBe('▰' + '▱'.repeat(9));
        expect(contextBar(1.3, 10, false)).toBe('▰'.repeat(10));
    });

    it('measures and cuts coloured and wide text', () => {
        expect(displayWidth('\x1b[31mabc\x1b[0m')).toBe(3);
        expect(displayWidth('日本')).toBe(4);
        expect(stripAnsi(fit('\x1b[1mabcdefghij\x1b[0m', 6))).toBe('abcde…');
    });

    it('writes a banner without colour codes when colour is off', () => {
        const b = banner({ version: '0.3.0', model: 'lumo-max', mode: 'ask', cwd: '/home/u/proj', home: '/home/u' }, 100, false);
        expect(b).toContain('lumo-cli v0.3.0');
        expect(b).toContain('~/proj');
        expect(b).not.toContain('\x1b[');
        expect(banner({ version: '0.3.0', model: 'lumo-max', mode: 'ask', cwd: '/x' }, 40, false).split('\n')[0]).toBe('◆ lumo-cli v0.3.0');
    });
});
