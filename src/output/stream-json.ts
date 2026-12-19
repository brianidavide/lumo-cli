/**
 * NDJSON output compatible with Claude Code's `--output-format stream-json
 * --include-partial-messages`, the `claude-stream-json` dialect Reasonance parses
 * (`@reasonance/transport-contract` stream-json.ts). Lumo specifics ride in fields that
 * dialect already reads: per-message usage, `modelUsage[].contextWindow`, and
 * `rate_limit_event` when Lumo reports a limit.
 */
import { spending } from '../lumo/credits.js';
import type { AgentEvent } from '../agent/agent.js';
import type { StreamUsage } from '../lumo/types.js';

type Write = (obj: unknown) => void;

/** Remaining messages at or below which hosts are warned. */
const LOW_QUOTA = 10;

export function ndjsonWriter(out: NodeJS.WritableStream = process.stdout): Write {
    return (obj) => {
        out.write(`${JSON.stringify(obj)}\n`);
    };
}

export class StreamJsonEmitter {
    private messageId: string | undefined;
    private messageSeq = 0;
    private blockIndex = -1;
    private openBlock: 'text' | 'thinking' | undefined;
    private content: Record<string, unknown>[] = [];
    private textAcc = '';
    private thinkingAcc = '';
    private lastUsage: StreamUsage | undefined;
    private model = 'lumo';
    private turns = 0;

    constructor(
        private readonly write: Write,
        private readonly sessionId: string,
        private readonly contextWindow?: number
    ) {}

    init(info: { model: string; cwd: string; tools: string[]; permissionMode: string }): void {
        this.model = info.model;
        this.write({
            type: 'system',
            subtype: 'init',
            session_id: this.sessionId,
            cwd: info.cwd,
            model: info.model,
            tools: info.tools,
            permissionMode: info.permissionMode,
            apiKeySource: 'none',
            output_style: 'default',
        });
    }

    handle(ev: AgentEvent): void {
        switch (ev.type) {
            case 'round_start':
                this.turns++;
                return;
            case 'model':
                this.model = ev.model;
                return;
            case 'queued':
                this.write({ type: 'system', subtype: 'status', status: 'queued', session_id: this.sessionId });
                return;
            case 'text':
                this.ensureBlock('text');
                this.textAcc += ev.text;
                this.streamEvent({ type: 'content_block_delta', index: this.blockIndex, delta: { type: 'text_delta', text: ev.text } });
                return;
            case 'reasoning':
                this.ensureBlock('thinking');
                this.thinkingAcc += ev.text;
                this.streamEvent({
                    type: 'content_block_delta',
                    index: this.blockIndex,
                    delta: { type: 'thinking_delta', thinking: ev.text },
                });
                return;
            case 'text_end':
                this.closeBlock();
                return;
            case 'tool_use': {
                this.closeBlock();
                this.ensureMessage();
                this.blockIndex++;
                const input = ev.input ?? {};
                this.streamEvent({
                    type: 'content_block_start',
                    index: this.blockIndex,
                    content_block: { type: 'tool_use', id: ev.id, name: ev.name, input: {} },
                });
                this.streamEvent({
                    type: 'content_block_delta',
                    index: this.blockIndex,
                    delta: { type: 'input_json_delta', partial_json: JSON.stringify(input) },
                });
                this.streamEvent({ type: 'content_block_stop', index: this.blockIndex });
                this.content.push({ type: 'tool_use', id: ev.id, name: ev.name, input });
                return;
            }
            case 'tool_result':
                this.finishMessage();
                this.write({
                    type: 'user',
                    session_id: this.sessionId,
                    message: {
                        role: 'user',
                        content: [{ type: 'tool_result', tool_use_id: ev.id, content: ev.content, is_error: ev.isError }],
                    },
                });
                return;
            case 'image':
                this.closeBlock();
                this.ensureBlock('text');
                this.textAcc += `\n![image](${ev.path})\n`;
                this.streamEvent({
                    type: 'content_block_delta',
                    index: this.blockIndex,
                    delta: { type: 'text_delta', text: `\n![image](${ev.path})\n` },
                });
                this.closeBlock();
                return;
            case 'usage':
                this.lastUsage = ev.usage;
                {
                    // `applied_limit_category` only says which quota the message was billed to ("max", "lite").
                    // Signal a limit only when that quota is running out.
                    const cat = ev.usage.applied_limit_category as keyof NonNullable<StreamUsage['remaining_limits']> | undefined;
                    const left = cat ? ev.usage.remaining_limits?.[cat] : undefined;
                    if (typeof left === 'number' && left <= LOW_QUOTA) {
                        this.write({
                            type: 'rate_limit_event',
                            session_id: this.sessionId,
                            rate_limit_info: {
                                status: left <= 0 ? 'rejected' : 'allowed_warning',
                                category: cat,
                                remaining: ev.usage.remaining_limits,
                            },
                        });
                    }
                }
                return;
            case 'notice':
                this.write({ type: 'system', subtype: 'notice', session_id: this.sessionId, message: ev.message });
                return;
            case 'error':
                this.write({ type: 'system', subtype: 'error', session_id: this.sessionId, code: ev.code, message: ev.message });
                return;
            case 'turn_end':
                this.finishMessage();
                this.result(ev);
                return;
        }
    }

    private usageBlock(): Record<string, number> {
        return {
            input_tokens: this.lastUsage?.prompt_tokens ?? 0,
            output_tokens: this.lastUsage?.completion_tokens ?? 0,
            cache_read_input_tokens: 0,
            cache_creation_input_tokens: 0,
        };
    }

    private streamEvent(event: Record<string, unknown>): void {
        this.write({ type: 'stream_event', session_id: this.sessionId, event });
    }

    private ensureMessage(): void {
        if (this.messageId) return;
        this.messageId = `msg_${this.sessionId.slice(0, 8)}_${++this.messageSeq}`;
        this.blockIndex = -1;
        this.content = [];
        this.streamEvent({
            type: 'message_start',
            message: { id: this.messageId, type: 'message', role: 'assistant', model: this.model, content: [] },
        });
    }

    private ensureBlock(kind: 'text' | 'thinking'): void {
        if (this.openBlock === kind) return;
        this.closeBlock();
        this.ensureMessage();
        this.blockIndex++;
        this.openBlock = kind;
        this.streamEvent({
            type: 'content_block_start',
            index: this.blockIndex,
            content_block: kind === 'text' ? { type: 'text', text: '' } : { type: 'thinking', thinking: '' },
        });
    }

    private closeBlock(): void {
        if (!this.openBlock) return;
        this.streamEvent({ type: 'content_block_stop', index: this.blockIndex });
        if (this.openBlock === 'text') this.content.push({ type: 'text', text: this.textAcc });
        else this.content.push({ type: 'thinking', thinking: this.thinkingAcc });
        this.textAcc = '';
        this.thinkingAcc = '';
        this.openBlock = undefined;
    }

    private finishMessage(): void {
        this.closeBlock();
        if (!this.messageId) return;
        this.streamEvent({ type: 'message_stop' });
        this.write({
            type: 'assistant',
            session_id: this.sessionId,
            message: {
                id: this.messageId,
                type: 'message',
                role: 'assistant',
                model: this.model,
                content: this.content,
                usage: this.usageBlock(),
            },
        });
        this.messageId = undefined;
        this.content = [];
    }

    private result(ev: Extract<AgentEvent, { type: 'turn_end' }>): void {
        const usage = this.usageBlock();
        this.write({
            type: 'result',
            subtype: ev.isError ? 'error_during_execution' : 'success',
            is_error: ev.isError,
            result: ev.text,
            session_id: this.sessionId,
            num_turns: ev.rounds,
            usage,
            modelUsage: {
                [this.model]: {
                    inputTokens: usage.input_tokens,
                    outputTokens: usage.output_tokens,
                    ...(this.contextWindow ? { contextWindow: this.contextWindow } : {}),
                },
            },
            ...(this.lastUsage?.remaining_limits ? { lumo_remaining_limits: this.lastUsage.remaining_limits } : {}),
            // Credits spent with an API key by this process so far (none on the plan).
            ...(spending.steps ? { lumo_api_credits: Math.round(spending.total * 1e6) / 1e6 } : {}),
        });
        this.lastUsage = undefined;
        this.turns = 0;
    }
}
