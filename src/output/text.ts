/** Human-readable terminal rendering of agent events. */
import type { AgentEvent } from '../agent/agent.js';
import type { StreamUsage } from '../lumo/types.js';
import type { Spinner } from '../cli/screen.js';

const tty = process.stdout.isTTY && !process.env.NO_COLOR;
const c = (code: string) => (s: string) => (tty ? `\x1b[${code}m${s}\x1b[0m` : s);
export const dim = c('2');
export const bold = c('1');
export const cyan = c('36');
export const yellow = c('33');
export const red = c('31');
export const green = c('32');

function oneLine(v: unknown, max = 160): string {
    const s = typeof v === 'string' ? v : JSON.stringify(v);
    const flat = (s ?? '').replace(/\s+/g, ' ').trim();
    return flat.length > max ? `${flat.slice(0, max - 1)}…` : flat;
}

function toolLabel(name: string, input: unknown): string {
    const i = (input ?? {}) as Record<string, unknown>;
    const mcp = /^mcp__(.+?)__(.+)$/.exec(name);
    if (mcp) return `${mcp[1]}: ${mcp[2]}${Object.keys(i).length ? ` ${oneLine(JSON.stringify(i), 160)}` : ''}`;
    switch (name) {
        case 'run_shell_command':
            return `$ ${oneLine(i.command, 200)}`;
        case 'read_file':
            return `read ${Array.isArray(i.file_paths) ? i.file_paths.map(String).join(', ') : String(i.file_path ?? '')}`;
        case 'write_file':
            return `write ${String(i.file_path ?? '')}`;
        case 'edit':
            return `edit ${String(i.file_path ?? '')}`;
        case 'list_directory':
            return `ls ${String(i.path ?? '.')}`;
        case 'glob':
            return `glob ${String(i.pattern ?? '')}`;
        case 'grep_search':
            return `grep ${String(i.pattern ?? '')}`;
        case 'use_skill':
            return `skill ${String(i.name ?? '')}`;
        case 'read_skill_file':
            return `read ${String(i.skill ?? '')}/${String(i.path ?? '')}`;
        case 'execute_skill_script':
            return `run ${String(i.skill ?? '')}/${String(i.path ?? '')}${Array.isArray(i.args) ? ` ${(i.args as string[]).join(' ')}` : ''}`;
        case 'create_artifact':
            return `create ${String(i.type ?? 'document')} "${String(i.title ?? i.id ?? '')}"`;
        default:
            return `${name} ${oneLine(input, 120)}`;
    }
}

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

export class TextRenderer {
    private inReasoning = false;
    private atLineStart = true;
    private queuedShown = false;
    private quiet = new Set<string>();

    /** Context window of the current model, for the "context N%" readout. */
    contextWindow: number | undefined;

    /** Set by the interactive session: a working indicator, and whether the status line shows quota and context. */
    spinner: Spinner | undefined;
    statusLine = false;

    constructor(
        private readonly out: NodeJS.WritableStream = process.stdout,
        private readonly showReasoning = true
    ) {}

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

    handle(ev: AgentEvent): void {
        switch (ev.type) {
            case 'queued':
                if (this.queuedShown) return;
                this.queuedShown = true;
                this.newline();
                this.w(dim('… queued, waiting for Lumo\n'));
                return;
            case 'reasoning':
                if (!this.showReasoning) return;
                if (!this.inReasoning) {
                    this.newline();
                    this.w(dim('thinking: '));
                    this.inReasoning = true;
                }
                this.w(dim(ev.text));
                return;
            case 'text':
                if (this.inReasoning) {
                    this.inReasoning = false;
                    this.newline();
                }
                this.w(ev.text);
                return;
            case 'text_end':
                this.inReasoning = false;
                this.newline();
                return;
            case 'tool_use':
                this.newline();
                if (ev.name === 'ask_user_questions') {
                    this.quiet.add(ev.id); // the questions themselves are the display
                    return;
                }
                this.w(`${cyan(ev.local ? '●' : '◆')} ${cyan(toolLabel(ev.name, ev.input))}${ev.local ? '' : dim(' (Lumo)')}\n`);
                this.spinner?.set(oneLine(toolLabel(ev.name, ev.input), 60));
                return;
            case 'tool_result': {
                if (this.quiet.has(ev.id) && !ev.isError) return;
                const lines = summarizeResult(ev.content);
                const shown = lines.slice(0, 4).map((l) => (l.length > 160 ? `${l.slice(0, 159)}…` : l));
                const more = lines.length > 4 ? dim(` … (+${lines.length - 4} lines)`) : '';
                this.w(`  ${ev.isError ? red(shown.join('\n  ')) : dim(shown.join('\n  '))}${more}\n`);
                this.spinner?.set('thinking');
                return;
            }
            case 'image':
                this.newline();
                this.w(`${green('🖼')}  image saved: ${ev.path}\n`);
                return;
            case 'subagent': {
                const e = ev.event;
                const tag = magentaish(`  ↳ ${ev.name}`);
                if (e.type === 'tool_use') {
                    this.newline();
                    this.w(`${tag} ${dim(toolLabel(e.name, e.input))}\n`);
                } else if (e.type === 'tool_result' && e.isError) {
                    this.w(`${tag} ${red(oneLine(e.content, 140))}\n`);
                } else if (e.type === 'notice' || e.type === 'error') {
                    this.newline();
                    this.w(`${tag} ${e.type === 'error' ? red(e.message) : dim(e.message)}\n`);
                } else if (e.type === 'turn_end') {
                    this.newline();
                    this.w(`${tag} ${dim(`done in ${e.rounds} step${e.rounds === 1 ? '' : 's'}`)}\n`);
                }
                return;
            }
            case 'notice':
                this.newline();
                this.w(dim(`… ${ev.message}\n`));
                return;
            case 'error':
                this.newline();
                this.w(red(`✗ ${ev.message}\n`));
                return;
            case 'turn_end': {
                this.queuedShown = false;
                this.newline();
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
