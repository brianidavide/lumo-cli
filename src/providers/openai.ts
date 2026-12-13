/**
 * One completion round against an OpenAI-compatible service, in plain JSON: the same contract as
 * runCompletion (lumo/client.ts), so the agent loop does not change. Lumo's extensions (U2L
 * encryption, server tools, jobs, Answer now, image generation) do not exist here and are ignored.
 */
import type { LumoApi } from '../auth/api.js';
import type { BodyOptions } from '../lumo/body.js';
import type { CompletionResult } from '../lumo/client.js';
import type { LumoEvent, StreamUsage, Turn } from '../lumo/types.js';
import { providerHeaders, type Provider } from './index.js';

type Message =
    | { role: 'system' | 'user'; content: string | ({ type: 'text'; text: string } | { type: 'image_url'; image_url: { url: string } })[] }
    | { role: 'assistant'; content: string | null; tool_calls?: { id: string; type: 'function'; function: { name: string; arguments: string } }[] }
    | { role: 'tool'; tool_call_id: string; content: string };

function imageMime(b64: string): string {
    if (b64.startsWith('/9j/')) return 'image/jpeg';
    if (b64.startsWith('R0lGOD')) return 'image/gif';
    if (b64.startsWith('UklGR')) return 'image/webp';
    return 'image/png';
}

/** lumo-cli's turns as OpenAI chat messages: a tool_call turn becomes an assistant tool call, its result a tool message. */
export function toMessages(turns: Turn[]): Message[] {
    const out: Message[] = [];
    let lastCallId = '';
    for (const t of turns) {
        switch (t.role) {
            case 'system':
                out.push({ role: 'system', content: t.content });
                break;
            case 'user':
                out.push(
                    t.images?.length
                        ? {
                              role: 'user',
                              content: [
                                  { type: 'text', text: t.content },
                                  ...t.images.map((i) => ({ type: 'image_url' as const, image_url: { url: `data:${imageMime(i.data)};base64,${i.data}` } })),
                              ],
                          }
                        : { role: 'user', content: t.content }
                );
                break;
            case 'assistant':
                if (t.content.trim()) out.push({ role: 'assistant', content: t.content });
                break;
            case 'tool_call': {
                let call: { id?: string; name?: string; arguments?: unknown } = {};
                try {
                    call = JSON.parse(t.content) as typeof call;
                } catch {
                    /* keep empty */
                }
                lastCallId = call.id || `call_${out.length}`;
                const args = typeof call.arguments === 'string' ? call.arguments : JSON.stringify(call.arguments ?? {});
                out.push({ role: 'assistant', content: null, tool_calls: [{ id: lastCallId, type: 'function', function: { name: String(call.name ?? ''), arguments: args } }] });
                break;
            }
            case 'tool_result':
                out.push({ role: 'tool', tool_call_id: lastCallId, content: t.content });
                break;
        }
    }
    return out;
}

export function requestBody(p: Provider, turns: Turn[], opts: BodyOptions): Record<string, unknown> {
    if (!p.model) throw new Error(`no model for ${p.name}: give -m <model> (lumo-cli models lists them) or "model" in providers.json`);
    return {
        ...(p.extra_body ?? {}),
        model: p.model,
        messages: toMessages(turns),
        stream: true,
        stream_options: { include_usage: true },
        ...(opts.clientTools.length ? { tools: opts.clientTools } : {}),
        ...(opts.jsonSchema ? { response_format: { type: 'json_schema', json_schema: { name: opts.jsonSchema.name, schema: opts.jsonSchema.schema, strict: false } } } : {}),
    };
}

export function providerCompletion(p: Provider) {
    return async function complete(
        _api: LumoApi,
        turns: Turn[],
        opts: BodyOptions,
        onEvent: (event: LumoEvent) => void,
        signal?: AbortSignal
    ): Promise<CompletionResult> {
        const res = await fetch(`${p.base_url}/chat/completions`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Accept: 'text/event-stream', ...providerHeaders(p) },
            body: JSON.stringify(requestBody(p, turns, opts)),
            ...(signal ? { signal } : {}),
        });
        if (!res.ok || !res.body) {
            const detail = (await res.text().catch(() => '')).slice(0, 400);
            const hint = res.status === 401 || res.status === 403 ? ` (check the key for ${p.name})` : '';
            throw new Error(`${p.name} answered HTTP ${res.status}${hint}${detail ? `: ${detail}` : ''}`);
        }
        const result: CompletionResult = { text: '', reasoning: '', toolCalls: [] };
        const pending = new Map<number, { id: string; name: string; arguments: string }>();
        let sawModel = false;
        const handle = (chunk: Record<string, any>) => {
            if (chunk.error) {
                const message = String(chunk.error.message ?? JSON.stringify(chunk.error));
                result.error = { code: 'provider', message };
                onEvent({ type: 'error', code: 'provider', message } as LumoEvent);
                return;
            }
            if (!sawModel && typeof chunk.model === 'string') {
                sawModel = true;
                result.model = chunk.model;
                onEvent({ type: 'model', model: chunk.model });
            }
            if (chunk.usage) {
                result.usage = chunk.usage as StreamUsage;
                onEvent({ type: 'usage', usage: result.usage });
            }
            const delta = chunk.choices?.[0]?.delta;
            if (!delta) return;
            const reasoning = delta.reasoning_content ?? delta.reasoning;
            if (typeof reasoning === 'string' && reasoning) {
                result.reasoning += reasoning;
                onEvent({ type: 'reasoning', text: reasoning });
            }
            if (typeof delta.content === 'string' && delta.content) {
                result.text += delta.content;
                onEvent({ type: 'text', text: delta.content });
            }
            for (const tc of Array.isArray(delta.tool_calls) ? delta.tool_calls : []) {
                const i = typeof tc.index === 'number' ? tc.index : 0;
                const cur = pending.get(i) ?? { id: '', name: '', arguments: '' };
                if (tc.id) cur.id = tc.id;
                if (tc.function?.name) cur.name += tc.function.name;
                if (tc.function?.arguments) cur.arguments += tc.function.arguments;
                pending.set(i, cur);
            }
        };
        const decoder = new TextDecoder();
        let buf = '';
        for await (const part of res.body as unknown as AsyncIterable<Uint8Array>) {
            buf += decoder.decode(part, { stream: true });
            let nl: number;
            while ((nl = buf.indexOf('\n')) >= 0) {
                const line = buf.slice(0, nl).replace(/\r$/, '');
                buf = buf.slice(nl + 1);
                if (!line.startsWith('data:')) continue;
                const data = line.slice(5).trim();
                if (!data || data === '[DONE]') continue;
                try {
                    handle(JSON.parse(data));
                } catch {
                    /* a line that is not JSON: skip */
                }
            }
        }
        for (const [i, call] of [...pending.entries()].sort((a, b) => a[0] - b[0])) {
            if (call.name) result.toolCalls.push({ id: call.id || `call_${i}`, name: call.name, arguments: call.arguments || '{}' });
        }
        return result;
    };
}
