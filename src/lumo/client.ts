/**
 * One completion round against Lumo's chat endpoint: encrypt, POST, stream, decrypt.
 * The agent loop (agent/loop.ts) calls this repeatedly while Lumo asks for client tools.
 */
import type { LumoApi } from '../auth/api.js';
import { buildBody, CHAT_ENDPOINT, LIMITS_ENDPOINT, MODELS_ENDPOINT, type BodyOptions } from './body.js';
import { RequestEncryption } from './crypto.js';
import { LineSplitter, StreamParser, type RawEvent } from './stream.js';
import type { LumoEvent, RemainingLimits, StreamUsage, ToolCall, Turn } from './types.js';

export interface CompletionResult {
    text: string;
    reasoning: string;
    toolCalls: ToolCall[];
    usage?: StreamUsage;
    model?: string;
    error?: { code: string; message: string };
}

export class LumoError extends Error {
    constructor(
        public readonly code: string,
        message: string
    ) {
        super(message);
    }
}

export async function runCompletion(
    api: LumoApi,
    turns: Turn[],
    opts: BodyOptions,
    onEvent: (event: LumoEvent) => void,
    signal?: AbortSignal
): Promise<CompletionResult> {
    const encryption = await RequestEncryption.create();
    const body = await buildBody(turns, opts, encryption);

    if (process.env.LUMO_CLI_DEBUG_BODY) {
        const redacted = { ...body, messages: body.messages.map((m) => ({ role: m.role })) };
        process.stderr.write(`[lumo-cli] request ${JSON.stringify(redacted)}\n`);
    }

    const res = await api.request(CHAT_ENDPOINT, {
        json: body,
        headers: { Accept: 'text/event-stream' },
        ...(signal ? { signal } : {}),
    });
    if (!res.body) {
        throw new LumoError('no_body', 'Lumo returned an empty response');
    }

    const result: CompletionResult = { text: '', reasoning: '', toolCalls: [] };
    const parser = new StreamParser();
    const splitter = new LineSplitter();
    const pending = new Map<number, { id: string; name: string; arguments: string; encrypted: boolean }>();

    const decrypt = async (content: string, encrypted: boolean): Promise<string | null> => {
        if (!encrypted) return content;
        try {
            return await encryption.decryptChunk(content);
        } catch {
            return null; // like Proton's client: drop a chunk that does not decrypt, never show ciphertext
        }
    };

    const handle = async (ev: RawEvent): Promise<void> => {
        switch (ev.kind) {
            case 'queued':
                onEvent({ type: 'queued' });
                return;
            case 'model':
                result.model = ev.model;
                onEvent({ type: 'model', model: ev.model });
                return;
            case 'text': {
                const text = await decrypt(ev.content, ev.encrypted);
                if (text) {
                    result.text += text;
                    onEvent({ type: 'text', text });
                }
                return;
            }
            case 'reasoning': {
                const text = await decrypt(ev.content, ev.encrypted);
                if (text) {
                    result.reasoning += text;
                    onEvent({ type: 'reasoning', text });
                }
                return;
            }
            case 'tool_call_delta': {
                const cur = pending.get(ev.index) ?? { id: '', name: '', arguments: '', encrypted: false };
                if (ev.id) cur.id = ev.id;
                if (ev.name) cur.name = ev.name;
                if (ev.arguments) cur.arguments += ev.arguments;
                cur.encrypted ||= ev.encrypted;
                pending.set(ev.index, cur);
                return;
            }
            case 'server_tool_call': {
                const args = ev.arguments !== undefined ? await decrypt(ev.arguments, ev.encrypted) : undefined;
                if (args === null) return;
                onEvent({ type: 'server_tool_call', id: ev.id, name: ev.name, ...(args !== undefined ? { arguments: args } : {}) });
                return;
            }
            case 'server_tool_result': {
                const content = await decrypt(ev.content, ev.encrypted);
                if (content === null) return;
                onEvent({ type: 'server_tool_result', id: ev.id, content });
                return;
            }
            case 'image': {
                let data = ev.data;
                if (ev.encrypted) {
                    try {
                        data = Buffer.from(await encryption.decryptChunkBytes(ev.data)).toString('base64');
                    } catch {
                        return;
                    }
                }
                onEvent({ type: 'image', id: ev.id, data, ...(ev.seed !== undefined ? { seed: ev.seed } : {}) });
                return;
            }
            case 'usage':
                result.usage = ev.usage as StreamUsage;
                onEvent({ type: 'usage', usage: result.usage });
                return;
            case 'error':
                result.error = { code: ev.code, message: ev.message };
                onEvent({ type: 'error', code: ev.code, message: ev.message });
                return;
            case 'tool_calls_finish':
            case 'done':
                return;
        }
    };

    const reader = res.body.getReader();
    for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        for (const line of splitter.push(value)) {
            for (const ev of parser.parseLine(line)) await handle(ev);
        }
    }
    for (const line of splitter.flush()) {
        for (const ev of parser.parseLine(line)) await handle(ev);
    }

    // Finalize client tool calls. Arguments arrive as JSON, or (with U2L on) as one ciphertext string.
    for (const [index, call] of [...pending.entries()].sort(([a], [b]) => a - b)) {
        if (!call.name) continue;
        let args = call.arguments || '{}';
        if (!isJson(args)) {
            const plain = await decrypt(args, true);
            if (plain !== null && isJson(plain)) args = plain;
        }
        if (!isJson(args)) continue;
        result.toolCalls.push({ id: call.id || `call_${index}`, name: call.name, arguments: args });
    }

    return result;
}

function isJson(s: string): boolean {
    try {
        JSON.parse(s);
        return true;
    } catch {
        return false;
    }
}

export async function fetchLimits(api: LumoApi): Promise<RemainingLimits> {
    const data = await api.getJson<{ limits?: RemainingLimits }>(LIMITS_ENDPOINT);
    return data.limits ?? {};
}

export interface ModelInfo {
    id: string;
    context_window?: number;
    [k: string]: unknown;
}

export async function fetchModels(api: LumoApi): Promise<ModelInfo[]> {
    const data = await api.getJson<{ data?: ModelInfo[] }>(MODELS_ENDPOINT);
    return data.data ?? [];
}
