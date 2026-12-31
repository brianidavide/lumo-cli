/** Human-readable terminal rendering of agent events. */
import { printable } from '../agent/hidden-text.js';
import type { AgentEvent } from '../agent/agent.js';
import type { StreamUsage } from '../lumo/types.js';
import { fit, type WorkingIndicator } from '../cli/screen.js';
import { commandBlock, oneLine, toolLabel } from './toolline.js';
import { styleInline, Wrapper } from './wrap.js';

const tty = process.stdout.isTTY && !process.env.NO_COLOR;
const c = (code: string) => (s: string) => (tty ? `\x1b[${code}m${s}\x1b[0m` : s);
export const dim = c('2');
export const bold = c('1');
export const cyan = c('36');
export const yellow = c('33');
export const red = c('31');
export const green = c('32');

export { oneLine, toolLabel };

/** Lumo server tools answer with JSON (e.g. web search results): show a readable digest. */
const magentaish = (t: string) => (process.stdout.isTTY ? `\x1b[35m${t}\x1b[0m` : t);

export const COMPACT_SUGGEST = 0.75;

/** Share of the context window the last request used (prompt + reply), or undefined. */
export function contextShare(usage: StreamUsage | undefined, window: number | undefined): number | undefined {
    if (!usage || !window) return undefined;
    const used = usage.total_tokens ?? (usage.prompt_tokens ?? 0) + (usage.completion_tokens ?? 0);
    return used > 0 ? used / window : undefined;
}

function summarizeResult(content: string): string[] {
    try {
        const data = JSON.parse(content) as Record<string, unknown>;
        if (Array.isArray(data.results)) {
            return (data.results as Record<string, unknown>[]).map((r) => `${String(r.title ?? '')} — ${String(r.url ?? '')}`);
        }
        if (typeof data.info === 'string') return [data.info];
        if (typeof data.instructions === 'string') {
            const n = Array.isArray(data.files) ? data.files.length : 0;
            return [`loaded skill ${String(data.skill ?? '')}${n ? ` (${n} files)` : ''}`];
        }
        if (typeof data.content === 'string' && typeof data.path === 'string') return [`read ${data.path} (${data.content.length} chars)`];
        if (Array.isArray(data.files)) return [`saved: ${(data.files as string[]).join(', ')}`];
    } catch {
        /* plain text */
    }
    return content.split('\n');
}

/** Colour terminal: the look with word wrap, gutters and one-line tool lines. Pipes and dumb terminals get plain text. */
export function prettyOutput(out: NodeJS.WriteStream = process.stdout): boolean {
    return Boolean(out.isTTY) && !process.env.NO_COLOR && process.env.TERM !== 'dumb' && !process.env.LUMO_CLI_PLAIN;
}

type Block = 'thinking' | 'text' | 'tool' | 'other';

export class TextRenderer {
    private inReasoning = false;
    /** Colour terminal: wrap between words, draw Markdown, keep blocks apart. Pipes get the raw text. */
    private readonly pretty: boolean;
    private wrap: Wrapper | undefined;
    private last: Block | undefined;
    private atLineStart = true;
    private queuedShown = false;
    private quiet = new Set<string>();
    /** Tool name by call id: a sub-agent's report (delegate) is Markdown, other results are plain text. */
    private toolNames = new Map<string, string>();

    /** Context window of the current model, for the "context N%" readout. */
    contextWindow: number | undefined;

    /** Set by the interactive session: a working indicator, and whether the status line shows quota and context. */
    spinner: WorkingIndicator | undefined;
    statusLine = false;
    /** Set by the interactive session: the typed line is on the screen above, so the first block of a turn starts after a blank line. */
    separateFromPrompt = false;

    constructor(
        private readonly out: NodeJS.WritableStream = process.stdout,
        private readonly showReasoning = true,
        pretty?: boolean
    ) {
        this.pretty = pretty ?? prettyOutput(out as NodeJS.WriteStream);
    }

    /** Under a cut tool line: the whole command (or path, ...) in grey, as the confirmation shows it. */
    private callBlock(call: { name: string; input: Record<string, unknown> }, agent?: string): void {
        const label = toolLabel(call.name, call.input);
        const lines = commandBlock({ name: call.name, input: call.input, summary: `${agent ? `[${agent}] ` : ''}${label}` }, { cols: (this.out as NodeJS.WriteStream).columns || 80, pretty: this.pretty });
        if (lines.length) this.w(`${lines.map((l) => dim(l)).join('\n')}\n`);
    }

    private get cols(): number {
        return Math.max(40, ((this.out as NodeJS.WriteStream).columns || 80) - 1);
    }

    /** Close the open text block and start a new kind of output, with a blank line between kinds. */
    private block(kind: Block): void {
        this.wrap?.end();
        this.wrap = undefined;
        this.newline();
        if (this.pretty && (this.last ? this.last !== kind : this.separateFromPrompt)) this.w('\n');
        this.last = kind;
    }

    /** One line, cut to the terminal width in pretty mode. */
    private line(s: string): string {
        return this.pretty ? fit(s, this.cols) : s;
    }

    private w(s: string): void {
        if (!s) return;
        this.spinner?.clear();
        this.out.write(s);
        this.atLineStart = s.endsWith('\n');
        if (this.spinner) this.spinner.idle = this.atLineStart;
    }

    private newline(): void {
        if (!this.atLineStart) this.w('\n');
    }

    /** On a screen, what Lumo writes and programs answer must not carry terminal commands; a pipe gets it as it is. */
    private clean(ev: AgentEvent): AgentEvent {
        if (!this.pretty && !(this.out as NodeJS.WriteStream).isTTY) return ev;
        if (ev.type === 'text' || ev.type === 'reasoning') return { ...ev, text: printable(ev.text) };
        if (ev.type === 'tool_result') return { ...ev, content: printable(ev.content) };
        if (ev.type === 'notice' || ev.type === 'error') return { ...ev, message: printable(ev.message) };
        if (ev.type === 'subagent') return { ...ev, event: this.clean(ev.event) };
        return ev;
    }

    handle(raw: AgentEvent): void {
        const ev = this.clean(raw);
        switch (ev.type) {
            case 'queued':
                if (this.queuedShown) return;
                this.queuedShown = true;
                this.newline();
                this.w(dim('… queued, waiting for Lumo\n'));
                return;
            case 'reasoning':
                if (!this.showReasoning) return;
                if (this.pretty) {
                    if (!this.inReasoning) {
                        this.block('thinking');
                        this.w(`${dim('✻ thinking')}\n`);
                        this.wrap = new Wrapper((t) => this.w(t), () => this.cols, { base: '2;3', gutter: dim('│ ') });
                        this.inReasoning = true;
                    }
                    this.wrap?.push(ev.text);
                    return;
                }
                if (!this.inReasoning) {
                    this.newline();
                    this.w(dim('thinking: '));
                    this.inReasoning = true;
                }
                this.w(dim(ev.text));
                return;
            case 'text':
                if (this.pretty) {
                    if (this.inReasoning || !this.wrap) {
                        this.inReasoning = false;
                        this.block('text');
                        this.wrap = new Wrapper((t) => this.w(t), () => this.cols, { base: '', gutter: '' });
                    }
                    this.wrap.push(ev.text);
                    return;
                }
                if (this.inReasoning) {
                    this.inReasoning = false;
                    this.newline();
                }
                this.w(ev.text);
                return;
            case 'text_end':
                this.inReasoning = false;
                this.wrap?.end();
                this.wrap = undefined;
                this.newline();
                return;
            case 'tool_use':
                this.inReasoning = false;
                this.block('tool');
                this.toolNames.set(ev.id, ev.name);
                if (ev.name === 'ask_user_questions') {
                    this.quiet.add(ev.id); // the questions themselves are the display
                    return;
                }
                this.w(`${this.line(`${cyan(ev.local ? '●' : '◆')} ${cyan(toolLabel(ev.name, ev.input))}${ev.local ? '' : dim(' (Lumo)')}`)}\n`);
                this.spinner?.set(oneLine(toolLabel(ev.name, ev.input), 60));
                return;
            case 'tool_result': {
                if (this.quiet.has(ev.id) && !ev.isError) return;
                const lines = summarizeResult(ev.content);
                if (this.pretty && ev.denied) {
                    // The person said no: their choice, not a failure (the model still reads the full sentence).
                    this.w(`${dim('  ⎿ not run (you said no)')}\n`);
                    this.spinner?.set('thinking');
                    return;
                }
                if (this.pretty) {
                    while (lines.length > 1 && !lines[lines.length - 1]!.trim()) lines.pop();
                    // A sub-agent's report is Markdown: show its marks as a look, as the answer does.
                    const report = !ev.isError && this.toolNames.get(ev.id) === 'delegate';
                    // The task list is shown whole: done items dim, the one in progress bold.
                    const todos = !ev.isError && this.toolNames.get(ev.id) === 'todo_write';
                    const paint = (l: string) =>
                        ev.isError ? red(l) : report ? styleInline(l, '2', tty) : todos ? (l.startsWith('☑') ? dim(l) : l.startsWith('◐') ? bold(l) : l) : dim(l);
                    const keep = todos ? lines.length : 4;
                    const shown = lines.slice(0, keep).map((l, i) => this.line(`${i ? '    ' : dim('  ⎿ ')}${paint(l)}`));
                    if (lines.length > keep) shown.push(dim(`    … +${lines.length - keep} lines`));
                    this.w(`${shown.join('\n')}\n`);
                    this.spinner?.set('thinking');
                    return;
                }
                const shown = lines.slice(0, 4).map((l) => (l.length > 160 ? `${l.slice(0, 159)}…` : l));
                const more = lines.length > 4 ? dim(` … (+${lines.length - 4} lines)`) : '';
                this.w(`  ${ev.isError ? red(shown.join('\n  ')) : dim(shown.join('\n  '))}${more}\n`);
                this.spinner?.set('thinking');
                return;
            }
            case 'image':
                this.block('other');
                this.w(`${green('🖼')}  image saved: ${ev.path}\n`);
                return;
            case 'subagent': {
                const e = ev.event;
                if (e.type === 'tool_use' || e.type === 'notice' || e.type === 'error' || e.type === 'turn_end' || (e.type === 'tool_result' && e.isError)) {
                    if (this.last !== 'tool') this.block('tool');
                }
                const tag = magentaish(`  ↳ ${ev.name}`);
                if (e.type === 'tool_use') {
                    this.newline();
                    this.w(`${this.line(`${tag} ${dim(toolLabel(e.name, e.input))}`)}\n`);
                } else if (e.type === 'tool_result' && e.isError) {
                    this.w(`${this.line(`${tag} ${e.denied ? dim('not run (you said no)') : red(oneLine(e.content, 140))}`)}\n`);
                } else if (e.type === 'notice' || e.type === 'error') {
                    this.newline();
                    if (e.type === 'notice' && e.call) {
                        this.callBlock(e.call, ev.name);
                        this.w(`${this.line(`${tag} ${yellow(`! ${e.message}`)}`)}\n`);
                    } else this.w(`${tag} ${e.type === 'error' ? red(e.message) : dim(e.message)}\n`);
                } else if (e.type === 'turn_end') {
                    this.newline();
                    this.w(`${tag} ${dim(`done in ${e.rounds} step${e.rounds === 1 ? '' : 's'}`)}\n`);
                }
                return;
            }
            case 'notice':
                if (this.pretty && this.last === 'tool') {
                    // Part of the tool step it follows. "yolo: not asked …" is the one sign that a risky call went
                    // ahead on its own: yellow, with a mark, and under the (cut) tool line the whole call as it ran.
                    this.newline();
                    if (ev.call) {
                        this.callBlock(ev.call);
                        this.w(`${this.line(yellow(`  ⎿ ! ${ev.message}`))}\n`);
                    } else this.w(`${this.line(dim(`  ⎿ ${ev.message}`))}\n`);
                    return;
                }
                this.block('other');
                this.w(dim(`… ${ev.message}\n`));
                return;
            case 'error':
                this.block('other');
                this.w(red(`✗ ${ev.message}\n`));
                return;
            case 'turn_end': {
                this.queuedShown = false;
                this.inReasoning = false;
                this.wrap?.end();
                this.wrap = undefined;
                this.newline();
                this.last = undefined;
                const rl = ev.usage?.remaining_limits;
                const ctx = contextShare(ev.usage, this.contextWindow);
                const parts = [
                    rl?.max !== undefined ? `max ${rl.max}` : '',
                    rl?.lite !== undefined ? `lite ${rl.lite}` : '',
                    rl?.images !== undefined ? `images ${rl.images}` : '',
                ].filter(Boolean);
                const ctxText = ctx !== undefined ? `context ${Math.round(ctx * 100)}%` : '';
                if (!this.statusLine && (parts.length || ctxText)) {
                    this.w(dim(`[${[parts.length ? `remaining: ${parts.join(' · ')}` : '', ctxText].filter(Boolean).join(' · ')}]\n`));
                }
                if (ctx !== undefined && ctx >= COMPACT_SUGGEST) {
                    this.w(yellow(`context ${Math.round(ctx * 100)}% full: /compact summarizes the conversation and frees room\n`));
                }
                return;
            }
            default:
                return;
        }
    }
}
