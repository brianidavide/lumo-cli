/**
 * The look of the interactive session: the banner, the frame around the prompt with the status line
 * under it, and the "working" spinner. Everything here is drawn only on a colour TTY; the pure
 * builders (banner, statusLine, contextBar) are exported for the tests.
 */
import type { Interface } from 'node:readline';

export interface StatusState {
    model: string;
    /** The model that actually answers, when the choice is "auto" or a step was moved to lite. */
    served?: string;
    thinking: boolean;
    mode: string;
    /** Share of the context window in use, 0..1, and the window in tokens. */
    contextShare?: number;
    contextWindow?: number;
    contextTokens?: number;
    remaining?: { max?: number; lite?: number; images?: number };
    /** With an API key the turns are billed in API credits: shown instead of the plan quota. */
    apiKey?: boolean;
    /** Another service answers (--provider): its name, shown instead of the quota. */
    provider?: string;
    session?: string;
}

const ESC = '\x1b[';
const colorOn = () => Boolean(process.stdout.isTTY) && !process.env.NO_COLOR;
const truecolor = () => /truecolor|24bit/i.test(process.env.COLORTERM ?? '');

/** Lumo-ish purple; 256-colour fallback when the terminal has no truecolor. */
function paint(s: string, rgb: [number, number, number], c256: number, color = colorOn()): string {
    if (!color) return s;
    return truecolor() ? `${ESC}38;2;${rgb[0]};${rgb[1]};${rgb[2]}m${s}${ESC}0m` : `${ESC}38;5;${c256}m${s}${ESC}0m`;
}
const PURPLE: [number, number, number] = [139, 92, 246];
const VIOLET: [number, number, number] = [192, 132, 252];
const purple = (s: string, color?: boolean) => paint(s, PURPLE, 99, color);
export const violet = (s: string, color?: boolean) => paint(s, VIOLET, 141, color);
const sgr = (code: string) => (s: string, color = colorOn()) => (color ? `${ESC}${code}m${s}${ESC}0m` : s);
const dim = sgr('2');
const bold = sgr('1');
const yellow = sgr('33');
const red = sgr('31');

// eslint-disable-next-line no-control-regex
const ANSI = /\x1b\[[0-9;?]*[A-Za-z]|\x1b[78]/g;
export const stripAnsi = (s: string) => s.replace(ANSI, '');

/** Emoji below U+2E80 that terminals draw two columns wide (East Asian Wide): ✅ ❌ ⭐ ⚡ ✨ ❓ ➕ ... */
const WIDE_SYMBOLS: [number, number][] = [
    [0x231a, 0x231b], [0x23e9, 0x23ec], [0x23f0, 0x23f0], [0x23f3, 0x23f3], [0x25fd, 0x25fe], [0x2614, 0x2615], [0x2648, 0x2653], [0x267f, 0x267f],
    [0x2693, 0x2693], [0x26a1, 0x26a1], [0x26aa, 0x26ab], [0x26bd, 0x26be], [0x26c4, 0x26c5], [0x26ce, 0x26ce], [0x26d4, 0x26d4], [0x26ea, 0x26ea],
    [0x26f2, 0x26f3], [0x26f5, 0x26f5], [0x26fa, 0x26fa], [0x26fd, 0x26fd], [0x2705, 0x2705], [0x270a, 0x270b], [0x2728, 0x2728], [0x274c, 0x274c],
    [0x274e, 0x274e], [0x2753, 0x2755], [0x2757, 0x2757], [0x2795, 0x2797], [0x27b0, 0x27b0], [0x27bf, 0x27bf], [0x2b1b, 0x2b1c], [0x2b50, 0x2b50],
    [0x2b55, 0x2b55],
];

/** Display width: wide (CJK, emoji) code points count twice, combining marks not at all. */
export function displayWidth(s: string): number {
    let w = 0;
    for (const ch of stripAnsi(s)) {
        const cp = ch.codePointAt(0)!;
        if (cp < 32 || (cp >= 0x300 && cp < 0x370) || cp === 0x200d || (cp >= 0xfe00 && cp <= 0xfe0f)) continue;
        w += (cp >= 0x1100 && cp <= 0x115f) || (cp >= 0x2e80 && cp <= 0xa4cf) || (cp >= 0xac00 && cp <= 0xd7a3) || (cp >= 0xf900 && cp <= 0xfaff) || (cp >= 0xff00 && cp <= 0xff60) || (cp >= 0x1f300 && cp <= 0x1faff) || (cp < 0x2e80 && cp >= 0x231a && WIDE_SYMBOLS.some(([a, b]) => cp >= a && cp <= b)) ? 2 : 1;
    }
    return w;
}

/** Cut a (coloured) string to at most `max` columns. */
export function fit(s: string, max: number): string {
    if (displayWidth(s) <= max) return s;
    let out = '';
    let w = 0;
    for (const part of s.split(/(\x1b\[[0-9;?]*[A-Za-z])/)) {
        if (part.startsWith('\x1b[')) {
            out += part;
            continue;
        }
        for (const ch of part) {
            const cw = displayWidth(ch);
            if (w + cw > max - 1) return `${out}…${s.includes('\x1b[') ? `${ESC}0m` : ''}`;
            out += ch;
            w += cw;
        }
    }
    return out;
}

const k = (n: number) => (n >= 1000 ? `${Math.round(n / 1000)}k` : String(n));

/** ▰▰▰▱▱▱▱▱▱▱ — coloured by how full the context is. */
export function contextBar(share: number, cells = 10, color = colorOn()): string {
    const p = Math.min(1, Math.max(0, share));
    const full = p > 0 ? Math.min(cells, Math.max(1, Math.round(p * cells))) : 0;
    const bar = '▰'.repeat(full);
    const paintBar = p >= 0.8 ? red : p >= 0.6 ? yellow : (s: string, c?: boolean) => violet(s, c);
    return `${paintBar(bar, color)}${dim('▱'.repeat(cells - full), color)}`;
}

/** The line under the prompt: model · mode · context · quota. Fits in `cols`. */
export function statusLine(s: StatusState, cols: number, color = colorOn()): string {
    const sep = dim(' │ ', color);
    const model = `${purple('◆', color)} ${bold(s.model, color)}${s.served && s.served !== s.model ? dim(` → ${s.served}`, color) : ''}${s.thinking ? dim(' · thinking', color) : ''}`;
    const mode = `${dim('mode', color)} ${s.mode}${dim(' (⇧⇥)', color)}`;
    const share = s.contextShare ?? 0;
    const pct = `${Math.round(share * 100)}%`;
    const ctx = `${contextBar(share, 10, color)} ${pct}${s.contextWindow ? dim(` of ${Math.round(s.contextWindow / 1024)}k`, color) : ''}`;
    const r = s.remaining;
    const quota = s.provider ? yellowish(s.provider, color) : s.apiKey ? yellowish('API credits', color) : r ? dim([r.max !== undefined ? `max ${r.max}` : '', r.lite !== undefined ? `lite ${r.lite}` : ''].filter(Boolean).join(' · '), color) : '';
    // Drop the least important pieces first when the terminal is narrow.
    const variants = [
        [model, mode, ctx, quota],
        [model, mode, ctx],
        [model, `${s.mode}`, `${contextBar(share, 5, color)} ${pct}`],
        [model, `${s.mode}`, pct],
        [model, pct],
    ].map((parts) => ` ${parts.filter(Boolean).join(sep)}`);
    for (const v of variants) if (displayWidth(v) <= cols - 1) return v;
    return fit(variants[variants.length - 1]!, cols - 1);
}

/** The banner at the start of a session: a small cat (Lumo's mascot is a cat) and the essentials. */
export function banner(info: { version: string; model: string; mode: string; cwd: string; home?: string }, cols: number, color = colorOn()): string {
    const cwd = info.home && info.cwd.startsWith(info.home) ? `~${info.cwd.slice(info.home.length)}` : info.cwd;
    const cat = ['  /\\_/\\  ', ' ( •ᴥ• ) ', ' ╰─────╯ '];
    const text = [
        `${bold('lumo-cli', color)} ${dim(`v${info.version}`, color)}`,
        `${info.model} ${dim('·', color)} ${info.mode} ${dim('·', color)} ${dim(cwd, color)}`,
        dim('/help commands · @file attach · ! shell · ⇧⇥ mode · Ctrl+C stop', color),
    ];
    if (cols < 50) return `${violet('◆', color)} ${text[0]}\n${fit(text[1]!, cols - 1)}\n`;
    const shades = [violet, purple, purple];
    return `${cat.map((l, i) => `${shades[i]!(l, color)}  ${fit(text[i]!, cols - 12)}`).join('\n')}\n`;
}

function yellowish(text: string, color: boolean): string {
    return color ? `${ESC}33m${text}${ESC}0m` : text;
}

/** A dim rule the width of the terminal. */
export const rule = (cols: number, color = colorOn()) => dim('─'.repeat(Math.max(1, cols - 1)), color);

/**
 * Draws a rule and the status line below the readline prompt and keeps them there while the user
 * types: readline clears everything under the input on each redraw, so the frame is drawn again right
 * after it. Only cursor-relative moves are used, so scrolling at the bottom of the screen is harmless.
 */
export class PromptFrame {
    private active = false;
    private pending = false;

    constructor(
        private readonly rl: Interface,
        private readonly status: () => StatusState,
        private readonly out: NodeJS.WriteStream = process.stdout
    ) {
        process.stdin.on('keypress', (_s: string, key: { name?: string } | undefined) => {
            // Node's readline writes typed characters at the end of the line without counting the rows
            // they take (no completer), so a later cursor move across a wrapped line redraws one row too
            // low. Keep its count in step: this is what its own redraw sets. Not after Enter: the line is
            // gone and the cursor is on a fresh row, but the prompt that was shown is still the prompt, so
            // the count would be the rows of that prompt, and the next prompt would move up by that many
            // rows and erase the output above it (a question that wrapped, then the answer's last lines).
            const submitted = key?.name === 'return' || key?.name === 'enter';
            setImmediate(() => {
                const r = this.rl as Interface & { prevRows?: number; terminal?: boolean };
                if (r.terminal) r.prevRows = submitted ? 0 : r.getCursorPos().rows;
            });
            this.schedule();
        });
        if (!this.enabled) return;
        this.out.on('resize', () => this.schedule());
    }

    get enabled(): boolean {
        return Boolean(this.out.isTTY) && process.env.TERM !== 'dumb' && !process.env.LUMO_CLI_PLAIN;
    }

    private get cols(): number {
        return this.out.columns || 80;
    }

    /** The rule above the prompt; call before asking for the next line. */
    top(): string {
        return this.enabled ? `${rule(this.cols)}\n` : '';
    }

    /** Start showing the frame (the prompt is on screen). */
    show(): void {
        if (!this.enabled) return;
        this.active = true;
        this.schedule();
    }

    /** Stop showing it and clear what is under the cursor (the line was submitted). */
    hide(): void {
        if (!this.enabled || !this.active) return;
        this.active = false;
        this.out.write(`${ESC}J`);
    }

    schedule(): void {
        if (!this.active || this.pending) return;
        this.pending = true;
        setImmediate(() => {
            this.pending = false;
            this.draw();
        });
    }

    draw(): void {
        if (!this.active) return;
        const cols = this.cols;
        const rl = this.rl as Interface & { line: string; getPrompt(): string };
        const cur = rl.getCursorPos();
        const width = displayWidth(rl.getPrompt() + rl.line);
        const end = Math.floor(width / cols);
        const down = Math.max(0, end - cur.rows);
        // Clear what is left after the end of the input (a frame drawn before the line wrapped).
        let s = `${down ? `${ESC}${down}B` : ''}${ESC}${(width % cols) + 1}G${ESC}K`;
        s += `\r\n${ESC}2K${rule(cols)}\r\n${ESC}2K${statusLine(this.status(), cols)}${ESC}J`;
        s += `${ESC}${down + 2}A${ESC}${cur.cols + 1}G`;
        this.out.write(s);
    }
}

const FRAMES = ['⠋', '⠙', '⠹', '⠸', '⠼', '⠴', '⠦', '⠧', '⠇', '⠏'];

/**
 * "Working" indicator while Lumo is busy and nothing is being printed: a spinner, what is running
 * and for how long. When a `status` provider is given, the persistent status line (model · mode ·
 * context · quota — the same one shown under the prompt) is pinned on the row below it, so it stays
 * visible through a whole turn, not only while the prompt is on screen. Any output clears the block
 * first (wrap the writes with `clear`); the footer is redrawn on the next idle tick.
 */
export class Spinner {
    private timer: NodeJS.Timeout | undefined;
    private shown = false;
    private frame = 0;
    private started = 0;
    private label = 'thinking';
    private since = 0;

    constructor(
        private readonly out: NodeJS.WriteStream = process.stdout,
        /** When set, a status line is pinned on the row below the working indicator. */
        public status?: () => StatusState
    ) {}

    get enabled(): boolean {
        return Boolean(this.out.isTTY) && process.env.TERM !== 'dumb' && !process.env.LUMO_CLI_PLAIN;
    }

    private get cols(): number {
        return (this.out.columns || 80) - 1;
    }

    start(label = 'thinking'): void {
        if (!this.enabled) return;
        this.started = Date.now();
        this.set(label);
        this.timer ??= setInterval(() => this.tick(), 100);
    }

    /** What is happening now, e.g. "running npm test". */
    set(label: string): void {
        this.label = label;
        this.since = Date.now();
    }

    /** The cursor is at the start of an empty line: the spinner may be drawn there. */
    idle = true;

    private tick(): void {
        if (!this.idle) return;
        this.frame = (this.frame + 1) % FRAMES.length;
        const secs = (n: number) => `${Math.floor((Date.now() - n) / 1000)}s`;
        const step = this.label !== 'thinking' && Date.now() - this.since > 2000 ? ` ${secs(this.since)}` : '';
        const working = `${violet(FRAMES[this.frame]!)} ${dim(`${this.label}${step} · ${secs(this.started)} · Ctrl+C to stop`)}`;
        const cols = this.cols;
        // The working line is the anchor (the current empty output row). With a status provider, pin
        // the status line on the row just below it, then return the cursor to the anchor's start so the
        // next tick or `clear` begins from a known place. Only the first draw adds a row at the very
        // bottom of the screen (a one-time scroll to make room), exactly as the prompt frame does.
        if (this.status) {
            const line = statusLine(this.status(), this.out.columns || 80);
            this.out.write(`\r${ESC}2K${fit(working, cols)}\r\n${ESC}2K${line}${ESC}1A\r`);
        } else {
            this.out.write(`\r${ESC}2K${fit(working, cols)}`);
        }
        this.shown = true;
    }

    /** Remove the spinner block before other output, leaving the cursor at the anchor's start. */
    clear(): void {
        if (!this.shown) return;
        this.out.write(this.status ? `\r${ESC}2K\n${ESC}2K${ESC}1A\r` : `\r${ESC}2K`);
        this.shown = false;
    }

    stop(): void {
        if (this.timer) clearInterval(this.timer);
        this.timer = undefined;
        this.clear();
    }
}
