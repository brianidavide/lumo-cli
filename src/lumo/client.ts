/**
 * One completion round against Lumo's chat endpoint: encrypt, POST, stream, decrypt.
 * The agent loop (agent/loop.ts) calls this repeatedly while Lumo asks for client tools.
 */
import { randomBytes, randomUUID } from 'node:crypto';

import type { LumoApi } from '../auth/api.js';
import { buildBody, CHAT_ENDPOINT, LIMITS_ENDPOINT, MODELS_ENDPOINT, type BodyOptions } from './body.js';
import { CREDITS_PER_MILLION, spending } from './credits.js';
import { RequestEncryption } from './crypto.js';
import { LineSplitter, StreamParser, type RawEvent } from './stream.js';
import { isTransientNetworkError } from './network.js';
import type { LumoEvent, RemainingLimits, StreamUsage, ToolCall, Turn } from './types.js';

export interface CompletionResult {
    text: string;
    reasoning: string;
    toolCalls: ToolCall[];
    usage?: StreamUsage;
    model?: string;
    error?: { code: string; message: string };
    /** The model's own reason for stopping, when the stream says it (`stop`, `tool_calls`, `length`). */
    finishReason?: string;
}

export class LumoError extends Error {
    constructor(
        public readonly code: string,
        message: string
    ) {
        super(message);
    }
}

const MAX_RESUMES = 3;
export let RESUME_DELAY_MS = 1000;
/** For tests. */
export function setResumeDelay(ms: number): void {
    RESUME_DELAY_MS = ms;
}

/** A new resumable job: id and secret token (same shape as the web client's). */
export function newJob(): { id: string; token: string } {
    return { id: randomUUID(), token: randomBytes(32).toString('hex') };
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
        headers: { Accept: 'text/event-stream', ...(opts.job ? { 'x-lumo-resume-token': opts.job.token } : {}) },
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
            case 'answer_now':
                onEvent({ type: 'answer_now', jobId: ev.jobId, wait: ev.wait });
                return;
            case 'model':
                result.model = ev.model;
                onEvent({ type: 'model', model: ev.model });
                return;
            case 'text': {
                const text = await decrypt(ev.content, ev.encrypted);
                if (process.env.LUMO_CLI_DEBUG_STREAM) process.stderr.write(`[lumo-cli] text ${JSON.stringify(text)}\n`);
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
            case 'finish':
                result.finishReason = ev.reason;
                return;
            case 'tool_calls_finish':
            case 'done':
                return;
        }
    };

    // A resumed job replays its stream from the start (verified live), so on reconnect the events
    // already handled are skipped by position.
    let handled = 0;
    const consume = async (stream: ReadableStream<Uint8Array>, lines: LineSplitter, events: StreamParser) => {
        let index = 0;
        const feed = async (batch: string[]) => {
            for (const line of batch) {
                if (process.env.LUMO_CLI_DEBUG_STREAM && line.trim()) process.stderr.write(`[lumo-cli] sse ${line.slice(0, 400)}\n`);
                for (const ev of events.parseLine(line)) {
                    index++;
                    if (index <= handled) continue;
                    handled = index;
                    await handle(ev);
                }
            }
        };
        const reader = stream.getReader();
        for (;;) {
            const { done, value } = await reader.read();
            if (done) break;
            await feed(lines.push(value));
        }
        await feed(lines.flush());
    };

    let stream: ReadableStream<Uint8Array> = res.body;
    let lines = splitter;
    let events = parser;
    for (let attempt = 0; ; attempt++) {
        let failure: unknown;
        try {
            await consume(stream, lines, events);
        } catch (error) {
            failure = error;
        }
        // Only a broken connection is resumed; a stream that closes cleanly is taken as complete.
        if (failure === undefined) break;
        if (signal?.aborted || !opts.job || attempt >= MAX_RESUMES) throw failure;
        // The resume request can fail too while the network is down: that is one more attempt, not the end.
        let again: Response;
        for (;;) {
            onEvent({ type: 'reconnecting', attempt: attempt + 1 });
            await new Promise((r) => setTimeout(r, RESUME_DELAY_MS * (attempt + 1)));
            try {
                again = await api.request(`ai/v1/jobs/${encodeURIComponent(opts.job.id)}/resume`, {
                    method: 'GET',
                    headers: { Accept: 'text/event-stream', 'x-lumo-resume-token': opts.job.token },
                    ...(signal ? { signal } : {}),
                });
                break;
            } catch (error) {
                if (signal?.aborted || !isTransientNetworkError(error) || ++attempt >= MAX_RESUMES) throw error;
            }
        }
        if (!again.body) throw new LumoError('no_body', 'Lumo returned an empty response on resume');
        stream = again.body;
        lines = new LineSplitter();
        events = new StreamParser();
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
    // A step made with an API key costs credits: count it for the meter.
    if (api.mode === 'api-key' && result.usage) {
        // Priced by the model that answered when it has a price, else by the one asked for.
        spending.add(result.model && CREDITS_PER_MILLION[result.model] ? result.model : String(body.model), result.usage);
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
    /** Context window in tokens (`max_context_length` in Lumo's list). */
    max_context_length?: number;
    context_window?: number;
    [k: string]: unknown;
}

export async function fetchModels(api: LumoApi): Promise<ModelInfo[]> {
    const data = await api.getJson<{ data?: ModelInfo[] }>(MODELS_ENDPOINT);
    return data.data ?? [];
}

/** Ask the backend to answer a queued Max request with Lite now (the web app's "Answer now"). */
export async function answerNow(api: LumoApi, jobId: string): Promise<void> {
    await api.request(`ai/v1/jobs/${encodeURIComponent(jobId)}/answer-now`, { method: 'POST' });
}

/** Context windows by model id; an empty map when the list can't be read. */
export async function contextWindows(api: LumoApi): Promise<Map<string, number>> {
    try {
        const models = await fetchModels(api);
        return new Map(
            models.flatMap((m) => {
                const w = m.max_context_length ?? m.context_window;
                return typeof w === 'number' ? [[m.id, w] as [string, number]] : [];
            })
        );
    } catch {
        return new Map();
    }
}

/** The model a choice is served by, for context-window lookups. */
export function servedModel(choice: string): string {
    return choice === 'auto' ? 'lumo-lite' : choice;
}
