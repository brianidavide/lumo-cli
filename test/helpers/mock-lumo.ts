/**
 * A fake Lumo backend behind `globalThis.fetch`, for tests. It cannot decrypt requests
 * (no Lumo private key), so it records request bodies and answers with scripted SSE rounds.
 */
import { mkdtemp } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

export interface Recorded {
    url: string;
    method: string;
    headers: Record<string, string>;
    body: any;
}

export function sse(objects: unknown[]): string {
    return objects.map((o) => (typeof o === 'string' ? `${o}\n\n` : `data: ${JSON.stringify(o)}\n\n`)).join('');
}

export function installMockLumo(rounds: string[]): { requests: Recorded[]; restore: () => void } {
    const requests: Recorded[] = [];
    const original = globalThis.fetch;
    let round = 0;
    globalThis.fetch = (async (input: any, init: any = {}) => {
        const url = String(input);
        const headers = Object.fromEntries(Object.entries((init.headers ?? {}) as Record<string, string>));
        const body = init.body ? JSON.parse(String(init.body)) : undefined;
        requests.push({ url, method: init.method ?? 'GET', headers, body });
        if (url.endsWith('/ai/v1/chat/completions') || url.endsWith('/v1/chat/completions')) {
            const payload = rounds[round++] ?? sse([{ choices: [{ delta: { content: 'fine' }, finish_reason: 'stop' }] }]);
            // "HTTP 400 {...}": answer that round with an HTTP error instead of a stream.
            const http = /^HTTP (\d{3}) ([\s\S]*)$/.exec(payload);
            if (http) return new Response(http[2], { status: Number(http[1]), headers: { 'content-type': 'application/json' } });
            // Split into small chunks to exercise the line splitter.
            const bytes = new TextEncoder().encode(payload);
            const stream = new ReadableStream<Uint8Array>({
                start(controller) {
                    for (let i = 0; i < bytes.length; i += 7) controller.enqueue(bytes.slice(i, i + 7));
                    controller.close();
                },
            });
            return new Response(stream, { status: 200, headers: { 'content-type': 'text/event-stream' } });
        }
        if (url.endsWith('/ai/v1/limits')) {
            return Response.json({ limits: { lite: 100, max: 40, images: 10 } });
        }
        return new Response('not found', { status: 404 });
    }) as typeof fetch;
    return { requests, restore: () => (globalThis.fetch = original) };
}

export async function tempConfigHome(): Promise<string> {
    const dir = await mkdtemp(join(tmpdir(), 'lumo-cli-test-'));
    process.env.XDG_CONFIG_HOME = dir;
    // Tests never touch the real system keychain (keychain.test.ts uses a fake one).
    process.env.LUMO_CLI_SESSION_STORE = 'file';
    return dir;
}
