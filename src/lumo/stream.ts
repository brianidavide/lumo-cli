/**
 * Parser for the SSE stream of `ai/v1/chat/completions`, following Proton's
 * `StreamProcessor` (lumo-api-client core/streaming.ts, GPL-3.0). Produces still-encrypted
 * raw events; decryption happens in client.ts, which owns the request key.
 */

export type RawEvent =
    | { kind: 'queued' }
    | { kind: 'model'; model: string }
    | { kind: 'text'; content: string; encrypted: boolean }
    | { kind: 'reasoning'; content: string; encrypted: boolean }
    | { kind: 'tool_call_delta'; index: number; id?: string; name?: string; arguments?: string; encrypted: boolean }
    | { kind: 'tool_calls_finish' }
    /** Why the model stopped writing (`length`: cut at the output limit). */
    | { kind: 'finish'; reason: string }
    | { kind: 'server_tool_call'; id: string; name: string; arguments?: string; encrypted: boolean }
    | { kind: 'server_tool_result'; id: string; content: string; encrypted: boolean }
    | { kind: 'image'; id: string; data: string; seed?: number; encrypted: boolean }
    | { kind: 'usage'; usage: Record<string, unknown> }
    | { kind: 'answer_now'; jobId: string; wait: number | null }
    | { kind: 'error'; code: string; message: string }
    | { kind: 'done' };

type Json = Record<string, any>;

/** Split a byte stream into lines, keeping a partial tail between chunks. */
export class LineSplitter {
    private buf = '';
    private decoder = new TextDecoder();

    push(chunk: Uint8Array): string[] {
        this.buf += this.decoder.decode(chunk, { stream: true });
        const lines = this.buf.split(/\r?\n/);
        this.buf = lines.pop() ?? '';
        return lines;
    }

    flush(): string[] {
        const rest = this.buf + this.decoder.decode();
        this.buf = '';
        return rest ? [rest] : [];
    }
}

export class StreamParser {
    private servingModel: string | undefined;

    parseLine(line: string): RawEvent[] {
        const trimmed = line.trim();
        if (!trimmed) return [];
        if (trimmed.startsWith(':')) {
            return trimmed.slice(1).trim() === 'queued' ? [{ kind: 'queued' }] : [];
        }
        let payload: string;
        if (trimmed.startsWith('data:')) payload = trimmed.slice(5).trim();
        else if (trimmed.startsWith('{')) payload = trimmed;
        else return [];
        if (!payload) return [];
        if (payload === '[DONE]') return [{ kind: 'done' }];

        let item: Json;
        try {
            item = JSON.parse(payload) as Json;
        } catch {
            return [];
        }
        return this.parseItem(item);
    }

    private parseItem(item: Json): RawEvent[] {
        // Legacy Lumo message shapes ({ type: ... }).
        if (typeof item.type === 'string') {
            return this.parseLegacy(item);
        }
        if (item.object === 'lumo.image_data' && item.image) {
            return [
                {
                    kind: 'image',
                    id: String(item.image.id ?? ''),
                    data: String(item.image.data ?? ''),
                    ...(typeof item.image.seed === 'number' ? { seed: item.image.seed } : {}),
                    encrypted: Boolean(item.image.encrypted),
                },
            ];
        }
        if (item.object === 'chat.tool_call' && item.tool_call) {
            const tc = item.tool_call;
            return [
                {
                    kind: 'server_tool_call',
                    id: String(tc.id ?? ''),
                    name: String(tc.name ?? ''),
                    ...(tc.arguments !== undefined ? { arguments: String(tc.arguments) } : {}),
                    encrypted: Boolean(tc.encrypted),
                },
            ];
        }
        if (item.object === 'chat.tool_result' && item.tool_result) {
            const tr = item.tool_result;
            return [
                {
                    kind: 'server_tool_result',
                    id: String(tr.call_id ?? ''),
                    content: String(tr.content ?? ''),
                    encrypted: Boolean(tr.encrypted),
                },
            ];
        }
        if (item.object === 'lumo.answer_now' && typeof item.job_id === 'string' && item.job_id) {
            return [{ kind: 'answer_now', jobId: item.job_id, wait: typeof item.wait === 'number' ? item.wait : null }];
        }
        if (typeof item.object === 'string' && item.object.startsWith('lumo.')) {
            return []; // lumo.max_wait, ...
        }
        return this.parseOpenAi(item);
    }

    private parseLegacy(item: Json): RawEvent[] {
        switch (item.type) {
            case 'queued':
                return [{ kind: 'queued' }];
            case 'token_data': {
                const encrypted = Boolean(item.encrypted);
                const content = String(item.content ?? '');
                if (item.target === 'reasoning') return [{ kind: 'reasoning', content, encrypted }];
                if (item.target === 'message' || item.target === undefined) return [{ kind: 'text', content, encrypted }];
                return [];
            }
            case 'image_data':
                return item.data
                    ? [
                          {
                              kind: 'image',
                              id: String(item.image_id ?? ''),
                              data: String(item.data),
                              encrypted: Boolean(item.encrypted),
                          },
                      ]
                    : [];
            case 'usage':
                return item.usage ? [{ kind: 'usage', usage: item.usage }] : [];
            case 'done':
                return [{ kind: 'done' }];
            case 'timeout':
            case 'error':
            case 'rejected':
            case 'harmful':
                return [{ kind: 'error', code: item.type, message: messageFor(item.type) }];
            case 'tool-error':
                return [
                    {
                        kind: 'error',
                        code: String(item.error?.code ?? 'tool-error'),
                        message: String(item.error?.message ?? 'Tool error'),
                    },
                ];
            default:
                return [];
        }
    }

    private parseOpenAi(chunk: Json): RawEvent[] {
        const out: RawEvent[] = [];
        if (typeof chunk.model === 'string' && chunk.model && chunk.model !== this.servingModel) {
            this.servingModel = chunk.model;
            out.push({ kind: 'model', model: chunk.model });
        }
        if (chunk.error) {
            out.push({
                kind: 'error',
                code: String(chunk.error.code ?? chunk.error.type ?? 'error'),
                message: String(chunk.error.message ?? 'Lumo returned an error'),
            });
            return out;
        }
        if (chunk.usage) out.push({ kind: 'usage', usage: chunk.usage });
        const choice = Array.isArray(chunk.choices) ? chunk.choices[0] : undefined;
        if (!choice) return out;
        if (choice.finish_reason === 'content_filter') {
            out.push({ kind: 'error', code: 'harmful', message: messageFor('harmful') });
        }
        const delta = choice.delta;
        if (delta) this.parseDelta(delta, chunk, out);
        if (choice.finish_reason === 'tool_calls') out.push({ kind: 'tool_calls_finish' });
        if (typeof choice.finish_reason === 'string' && choice.finish_reason) out.push({ kind: 'finish', reason: choice.finish_reason });
        return out;
    }

    private parseDelta(delta: Json, chunk: Json, out: RawEvent[]): void {
        const encrypted = Boolean(delta.encrypted);
        const target = delta.target ?? chunk.target ?? 'message';
        if (typeof delta.content === 'string' && delta.content.length > 0) {
            if (target === 'reasoning') out.push({ kind: 'reasoning', content: delta.content, encrypted });
            else if (target === 'message') out.push({ kind: 'text', content: delta.content, encrypted });
        }
        const reasoning = delta.reasoning_content ?? delta.reasoning;
        if (typeof reasoning === 'string' && reasoning.length > 0) {
            out.push({ kind: 'reasoning', content: reasoning, encrypted });
        }
        if (Array.isArray(delta.tool_calls)) {
            for (const tc of delta.tool_calls) {
                out.push({
                    kind: 'tool_call_delta',
                    index: typeof tc.index === 'number' ? tc.index : 0,
                    ...(typeof tc.id === 'string' ? { id: tc.id } : {}),
                    ...(tc.function?.name ? { name: String(tc.function.name) } : {}),
                    ...(tc.function?.arguments ? { arguments: String(tc.function.arguments) } : {}),
                    encrypted,
                });
            }
        }
    }
}

function messageFor(code: string): string {
    switch (code) {
        case 'timeout':
            return 'Lumo is busy right now and the request timed out. Try again in a moment.';
        case 'rejected':
            return 'Lumo rejected the request (usage limit reached or request not allowed).';
        case 'harmful':
            return 'Lumo declined to answer this request.';
        default:
            return 'Lumo returned an error.';
    }
}
