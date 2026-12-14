import { afterEach, describe, expect, it, vi } from 'vitest';

import { banner, contextBar, displayWidth, fit, PromptFrame, Spinner, statusLine, stripAnsi } from '../src/cli/screen.js';
import type { Interface } from 'node:readline';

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

describe('live prompt frame (type while Lumo answers)', () => {
    afterEach(() => vi.useRealTimers());

    const fakeTty = () => {
        const buf: string[] = [];
        return {
            isTTY: true,
            columns: 100,
            write: (s: string) => (buf.push(s), true),
            on: () => undefined,
            buf,
        } as unknown as NodeJS.WriteStream & { buf: string[] };
    };
    const fakeRl = (line = '') =>
        ({
            line,
            getPrompt: () => '› ',
            getCursorPos: () => ({ rows: 0, cols: 2 + line.length }),
            prompt: () => undefined,
        }) as unknown as Interface;

    it('adds a working line under the status line while a turn runs, then drops it', () => {
        vi.useFakeTimers();
        const out = fakeTty();
        const frame = new PromptFrame(fakeRl(), () => state, out);
        frame.show();
        frame.startActivity('running curl');
        out.buf.length = 0;
        frame.draw();
        const drawn = out.buf.join('');
        expect(drawn).toContain('lumo-max'); // the status line is still there
        expect(drawn).toContain('running curl'); // and the working line is added
        expect(drawn).toContain('type to queue a message');
        frame.stopActivity();
        out.buf.length = 0;
        frame.draw();
        expect(out.buf.join('')).not.toContain('running curl');
    });

    it('prints model output above the input and redraws it', () => {
        const out = fakeTty();
        const frame = new PromptFrame(fakeRl('my next message'), () => state, out);
        frame.show();
        out.buf.length = 0;
        frame.printAbove('Lumo is answering\n');
        const written = out.buf.join('');
        expect(written).toContain('Lumo is answering'); // the output went out…
        expect(written).toContain('\x1b[0J'); // …after clearing the old input/footer
    });

    it('finishTurn stops the working line and leaves the readline buffer untouched', () => {
        vi.useFakeTimers();
        const out = fakeTty();
        const rl = fakeRl('half-typed');
        const frame = new PromptFrame(rl, () => state, out);
        frame.show();
        frame.startActivity();
        frame.finishTurn();
        expect(frame.working).toBe(false);
        expect(frame.live).toBe(false);
        expect(rl.line).toBe('half-typed'); // the unsent line is still there for the next prompt
    });
});

describe('working spinner', () => {
    afterEach(() => vi.useRealTimers());

    const fakeTty = () => {
        const buf: string[] = [];
        return { isTTY: true, columns: 120, write: (s: string) => (buf.push(s), true), buf } as unknown as NodeJS.WriteStream & { buf: string[] };
    };

    it('pins the status line on the row below the working indicator', () => {
        vi.useFakeTimers();
        const out = fakeTty();
        const spinner = new Spinner(out, () => state);
        spinner.start('running curl');
        vi.advanceTimersByTime(100);
        const drawn = out.buf.join('');
        // The working label and the full status line (model, mode, context) are both drawn.
        expect(drawn).toContain('running curl');
        expect(drawn).toContain('Ctrl+C to stop');
        expect(drawn).toContain('lumo-max');
        expect(drawn).toContain('mode auto-edit');
        // The block is two rows: it moves the cursor down exactly once and back up once, so no
        // content above it is ever pushed away once the bottom row has been reserved.
        const down = (drawn.match(/\r\n/g) ?? []).length;
        const up = (drawn.match(/\x1b\[1A/g) ?? []).length;
        expect(down).toBe(1);
        expect(up).toBe(1);
        spinner.stop();
    });

    it('clear leaves the cursor back on the anchor row (down and up balance)', () => {
        vi.useFakeTimers();
        const out = fakeTty();
        const spinner = new Spinner(out, () => state);
        spinner.start('working');
        vi.advanceTimersByTime(100);
        out.buf.length = 0;
        spinner.clear();
        const cleared = out.buf.join('');
        expect((cleared.match(/\n/g) ?? []).length).toBe(1);
        expect((cleared.match(/\x1b\[1A/g) ?? []).length).toBe(1);
        spinner.stop();
    });

    it('stays a single line when no status provider is given', () => {
        vi.useFakeTimers();
        const out = fakeTty();
        const spinner = new Spinner(out);
        spinner.start('working');
        vi.advanceTimersByTime(100);
        const drawn = out.buf.join('');
        expect(drawn).not.toContain('\r\n');
        expect(drawn).toContain('working');
        spinner.stop();
    });
});
