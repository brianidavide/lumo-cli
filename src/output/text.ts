/** Human-readable terminal rendering of agent events. */
import type { AgentEvent } from '../agent/agent.js';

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
    switch (name) {
        case 'run_shell_command':
            return `$ ${oneLine(i.command, 200)}`;
        case 'read_file':
            return `read ${String(i.file_path ?? '')}`;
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

    constructor(
        private readonly out: NodeJS.WritableStream = process.stdout,
        private readonly showReasoning = true
    ) {}

    private w(s: string): void {
        if (!s) return;
        this.out.write(s);
        this.atLineStart = s.endsWith('\n');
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
                return;
            case 'tool_result': {
                if (this.quiet.has(ev.id) && !ev.isError) return;
                const lines = summarizeResult(ev.content);
                const shown = lines.slice(0, 4).map((l) => (l.length > 160 ? `${l.slice(0, 159)}…` : l));
                const more = lines.length > 4 ? dim(` … (+${lines.length - 4} lines)`) : '';
                this.w(`  ${ev.isError ? red(shown.join('\n  ')) : dim(shown.join('\n  '))}${more}\n`);
                return;
            }
            case 'image':
                this.newline();
                this.w(`${green('🖼')}  image saved: ${ev.path}\n`);
                return;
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
                if (rl && (rl.max !== undefined || rl.lite !== undefined)) {
                    const parts = [
                        rl.max !== undefined ? `max ${rl.max}` : '',
                        rl.lite !== undefined ? `lite ${rl.lite}` : '',
                        rl.images !== undefined ? `images ${rl.images}` : '',
                    ].filter(Boolean);
                    this.w(dim(`[remaining: ${parts.join(' · ')}]\n`));
                }
                return;
            }
            default:
                return;
        }
    }
}
