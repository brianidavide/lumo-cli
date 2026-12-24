import { mkdtemp, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import { afterEach, beforeEach, describe, expect, it } from 'vitest';

import { Agent, type AgentEvent } from '../src/agent/agent.js';
import { ApiError, LumoApi } from '../src/auth/api.js';
import { saveSession } from '../src/auth/session.js';
import { runCompletion, newJob, setResumeDelay } from '../src/lumo/client.js';
import { describeError, isTransientNetworkError, setNetworkRetryDelays } from '../src/lumo/network.js';
import type { LumoEvent } from '../src/lumo/types.js';
import { sse, tempConfigHome } from './helpers/mock-lumo.js';

/** What Node's fetch throws when DNS does not answer. */
const dnsDown = () => new TypeError('fetch failed', { cause: Object.assign(new Error('getaddrinfo EAI_AGAIN lumo.proton.me'), { code: 'EAI_AGAIN' }) });
const answer = (text: string) => sse([{ choices: [{ delta: { content: text }, finish_reason: 'stop' }] }, '[DONE]']);
const stream = (payload: string) => new Response(payload, { status: 200, headers: { 'content-type': 'text/event-stream' } });

let original: typeof fetch;
let chats = 0;

/** Each chat request is answered by the next item: an error is thrown, a string is streamed. */
function fakeLumo(plan: (Error | string | Response)[]): void {
    chats = 0;
    globalThis.fetch = (async (input: unknown) => {
        const url = String(input);
        if (url.endsWith('/chat/completions')) {
            const next = plan[chats++] ?? answer('fine');
            if (next instanceof Error) throw next;
            return typeof next === 'string' ? stream(next) : next;
        }
        if (url.endsWith('/ai/v1/limits')) return Response.json({ limits: { lite: 100, max: 40, images: 10 } });
        return new Response('not found', { status: 404 });
    }) as typeof fetch;
}

async function agent(): Promise<Agent> {
    return new Agent({ api: await LumoApi.fromStoredSession(), cwd: await mkdtemp(join(tmpdir(), 'lumo-net-')), model: 'lumo-max', reasoning: false, mode: 'yolo', webSearch: false, images: false, clientType: 'frontend' });
}

beforeEach(async () => {
    original = globalThis.fetch;
    setNetworkRetryDelays([1, 1, 1]);
    setResumeDelay(1);
    await tempConfigHome();
    await saveSession({ uid: 'u', accessToken: 'at', refreshToken: 'rt', expiresAt: new Date(Date.now() + 3600_000).toISOString(), createdAt: new Date().toISOString() });
});
afterEach(() => {
    globalThis.fetch = original;
    setNetworkRetryDelays([2000, 5000, 10_000, 20_000, 30_000, 60_000]);
});

describe('a step whose connection fails', () => {
    it('while lumo-lite looks at images is looked at again: the step stays with lumo-max', async () => {
        const cwd = await mkdtemp(join(tmpdir(), 'lumo-look-'));
        await writeFile(join(cwd, 'a.png'), Buffer.from('89504e470d0a1a0a0000000d49484452000000010000000108020000009077053e0000000c4944415408d763f8cfc000000301010018dd8db00000000049454e44ae426082', 'hex'));
        const read = sse([{ choices: [{ delta: { tool_calls: [{ index: 0, id: 'c1', type: 'function', function: { name: 'read_file', arguments: JSON.stringify({ file_path: 'a.png' }) } }] } }] }]);
        fakeLumo([read, dnsDown(), answer('Un quadrato verde.'), answer('verde')]);
        const a = new Agent({ api: await LumoApi.fromStoredSession(), cwd, model: 'lumo-max', reasoning: false, mode: 'yolo', webSearch: false, images: false, clientType: 'frontend' });
        const events: AgentEvent[] = [];
        expect(await a.run('guarda a.png', (e) => events.push(e))).toBe('verde');
        expect(chats).toBe(4);
        const notices = events.filter((e) => e.type === 'notice').map((e) => (e as { message: string }).message);
        expect(notices.some((n) => n.includes('looking again'))).toBe(true);
        expect(notices.some((n) => n.includes('cannot see images'))).toBe(false);
        // A real browser starts to enlarge the image: over 5 seconds on GitHub's Linux machines (24/12/2026).
    }, 60_000);

    it('is tried again, and the task goes on instead of ending on "fetch failed"', async () => {
        fakeLumo([dnsDown(), dnsDown(), answer('Fatto.')]);
        const a = await agent();
        const events: AgentEvent[] = [];
        const text = await a.run('controlla il dominio', (e) => events.push(e));
        expect(text).toBe('Fatto.');
        expect(chats).toBe(3);
        const notices = events.filter((e) => e.type === 'notice').map((e) => (e as { message: string }).message);
        expect(notices).toHaveLength(2);
        expect(notices[0]).toContain('getaddrinfo EAI_AGAIN lumo.proton.me');
        expect(notices[0]).toMatch(/trying the step again .*\(attempt 1;/);
        expect(events.at(-1)).toMatchObject({ type: 'turn_end', isError: false });
        expect(a.turns.filter((t) => t.role === 'user')).toHaveLength(1); // the prompt is not repeated
    });

    it('keeps trying, with no limit, until the network is back', async () => {
        fakeLumo([...Array.from({ length: 12 }, dnsDown), answer('Tornata.')]);
        const a = await agent();
        const events: AgentEvent[] = [];
        expect(await a.run('controlla il dominio', (e) => events.push(e))).toBe('Tornata.');
        expect(chats).toBe(13);
        const notices = events.filter((e) => e.type === 'notice').map((e) => (e as { message: string }).message);
        expect(notices.at(-1)).toMatch(/attempt 12; it keeps trying until the network is back/);
        expect(a.turns[0]).toEqual({ role: 'user', content: 'controlla il dominio' });
    });

    it('does the step again when Lumo lost the answer it was resuming', async () => {
        fakeLumo([new ApiError(404, '{"error":{"message":"No buffered generation for job"}}', 'ai/v1/jobs/abc/resume'), answer('Rifatto.')]);
        const events: AgentEvent[] = [];
        expect(await (await agent()).run('x', (e) => events.push(e))).toBe('Rifatto.');
        expect(chats).toBe(2);
        expect(events.some((e) => e.type === 'notice' && /lost the interrupted answer/.test((e as { message: string }).message))).toBe(true);
    });

    it('is not tried again when Lumo answers with a real error', async () => {
        fakeLumo([new Response('{"Error":"bad request"}', { status: 400 })]);
        const a = await agent();
        const events: AgentEvent[] = [];
        await a.run('x', (e) => events.push(e));
        expect(chats).toBe(1);
        expect(events.at(-1)).toMatchObject({ type: 'turn_end', isError: true });
    });

    it('is tried again when a gateway is briefly unavailable (502/503/504)', async () => {
        fakeLumo([new Response('bad gateway', { status: 502 }), answer('ok')]);
        expect(await (await agent()).run('x', () => undefined)).toBe('ok');
        expect(chats).toBe(2);
    });

    it('stops waiting when the user stops the request', async () => {
        setNetworkRetryDelays([60_000]);
        fakeLumo([dnsDown(), answer('mai')]);
        const ac = new AbortController();
        const started = Date.now();
        const run = (await agent()).run('x', (e) => e.type === 'notice' && ac.abort(), ac.signal);
        await run;
        expect(Date.now() - started).toBeLessThan(5000);
        expect(chats).toBe(1);
    });
});

describe('resuming a dropped answer', () => {
    it('counts a failed resume request as one more attempt instead of giving up', async () => {
        const full = sse([{ choices: [{ delta: { content: 'uno ' } }] }, { choices: [{ delta: { content: 'due' } }] }, '[DONE]']);
        const bytes = new TextEncoder().encode(full);
        let resumes = 0;
        globalThis.fetch = (async (input: unknown) => {
            const url = String(input);
            if (url.endsWith('/chat/completions')) {
                return new Response(new ReadableStream({ start: (c) => (c.enqueue(bytes.slice(0, full.indexOf('due') - 40)), c.error(new TypeError('terminated'))) }));
            }
            if (url.includes('/resume')) {
                if (resumes++ === 0) throw dnsDown();
                return stream(full);
            }
            return new Response('not found', { status: 404 });
        }) as typeof fetch;
        const events: LumoEvent[] = [];
        const api = await LumoApi.fromStoredSession();
        const result = await runCompletion(api, [{ role: 'user', content: 'x' }], { model: 'lumo-max', reasoning: false, serverTools: [], clientTools: [], clientType: 'frontend', job: newJob() }, (e) => events.push(e));
        expect(result.text).toBe('uno due');
        expect(resumes).toBe(2);
        expect(events.filter((e) => e.type === 'reconnecting')).toHaveLength(2);
    });
});

describe('describing network errors', () => {
    it('shows the cause under "fetch failed"', () => {
        expect(describeError(dnsDown())).toBe('fetch failed (getaddrinfo EAI_AGAIN lumo.proton.me)');
        expect(describeError(new Error('semplice'))).toBe('semplice');
    });

    it('tells a failed connection from a refused request', () => {
        expect(isTransientNetworkError(dnsDown())).toBe(true);
        expect(isTransientNetworkError(new TypeError('terminated'))).toBe(true);
        expect(isTransientNetworkError(Object.assign(new Error('read ECONNRESET'), { code: 'ECONNRESET' }))).toBe(true);
        expect(isTransientNetworkError(new ApiError(503, '', 'x'))).toBe(true);
        expect(isTransientNetworkError(new ApiError(400, '', 'x'))).toBe(false);
        expect(isTransientNetworkError(new ApiError(429, '', 'x'))).toBe(false);
        expect(isTransientNetworkError(new Error('context_length_exceeded'))).toBe(false);
        expect(isTransientNetworkError(new TypeError('x is not a function'))).toBe(false);
    });
});
