import { mkdtemp } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import { afterEach, beforeEach, describe, expect, it } from 'vitest';

import { Agent, type AgentEvent } from '../src/agent/agent.js';
import { isPlanQuotaError, ApiError, LumoApi } from '../src/auth/api.js';
import { setApiKeyOverride } from '../src/auth/apikey.js';
import { saveSession } from '../src/auth/session.js';
import { sse, tempConfigHome } from './helpers/mock-lumo.js';

const answer = (text: string) =>
    new Response(sse([{ choices: [{ delta: { content: text }, finish_reason: 'stop' }] }, '[DONE]']), { status: 200, headers: { 'content-type': 'text/event-stream' } });
const quotaUsedUp = () => new Response('{"Code":2028,"Error":"You have reached your daily quota","Details":{}}', { status: 429 });

let original: typeof fetch;
/** Who answered each chat request: the plan or the key. */
let calls: ('plan' | 'key')[] = [];

function fakeLumo(): void {
    calls = [];
    globalThis.fetch = (async (input: unknown, init?: RequestInit) => {
        const url = String(input);
        const auth = String((init?.headers as Record<string, string> | undefined)?.Authorization ?? '');
        if (url.endsWith('/chat/completions')) {
            const who = auth === 'Bearer sk-test' ? 'key' : 'plan';
            calls.push(who);
            return who === 'plan' ? quotaUsedUp() : answer('Fatto con la chiave.');
        }
        return new Response('not found', { status: 404 });
    }) as typeof fetch;
}

async function agent(confirm?: (why: string) => Promise<boolean>): Promise<Agent> {
    return new Agent({
        api: await LumoApi.fromStoredSession(),
        // Not the project itself: the scans of the turn would read all of it.
        cwd: await mkdtemp(join(tmpdir(), 'lumo-key-')),
        model: 'lumo-max',
        reasoning: false,
        mode: 'yolo',
        webSearch: false,
        images: false,
        clientType: 'frontend',
        ...(confirm ? { confirmContinue: confirm } : {}),
    });
}

beforeEach(async () => {
    original = globalThis.fetch;
    await tempConfigHome();
    await saveSession({ uid: 'u', accessToken: 'at', refreshToken: 'rt', expiresAt: new Date(Date.now() + 3600_000).toISOString(), createdAt: new Date().toISOString() });
    delete process.env.LUMO_API_KEY;
    delete process.env.LUMO_CLI_AUTH;
    setApiKeyOverride(undefined);
    fakeLumo();
});
afterEach(() => {
    globalThis.fetch = original;
    delete process.env.LUMO_API_KEY;
});

describe('plan first, then the API key', () => {
    it('tells the daily quota apart from other errors', () => {
        expect(isPlanQuotaError(new ApiError(429, '{"Code":2028,"Error":"You have reached your daily quota"}', 'ai/v1/chat/completions'))).toBe(true);
        expect(isPlanQuotaError(new ApiError(429, '{"Code":2501,"Error":"Too many requests"}', 'ai/v1/chat/completions'))).toBe(false);
        expect(isPlanQuotaError(new ApiError(500, 'quota', 'x'))).toBe(false);
    });

    it('uses the plan while there is a key, and asks before going on in API credits', async () => {
        // A saved key does not take the plan's place (an explicit --api-key or LUMO_API_KEY would).
        await (await import('../src/auth/apikey.js')).saveApiKey('sk-test');
        const asked: string[] = [];
        const a = await agent(async (why) => (asked.push(why), true));
        expect(a.onPlan).toBe(true);
        const events: AgentEvent[] = [];
        expect(await a.run('fai una cosa', (e) => events.push(e))).toBe('Fatto con la chiave.');
        expect(calls).toEqual(['plan', 'key']);
        expect(asked).toHaveLength(1);
        expect(asked[0]).toMatch(/quota is used up.*API credits/);
        expect(a.onPlan).toBe(false);
        // The session stays on the key: no new question, no new plan request.
        expect(await a.run('ancora', () => undefined)).toBe('Fatto con la chiave.');
        expect(calls).toEqual(['plan', 'key', 'key']);
        expect(asked).toHaveLength(1);
        expect(events.at(-1)).toMatchObject({ type: 'turn_end', isError: false });
    });

    it('stops, and does not spend credits, when the answer is no', async () => {
        await (await import('../src/auth/apikey.js')).saveApiKey('sk-test');
        let asked = 0;
        const a = await agent(async () => (asked++, false));
        expect(await a.run('fai una cosa', () => undefined)).toMatch(/quota is used up, and API credits were not used.*--auth api-key/);
        expect(calls).toEqual(['plan']);
        // Not asked again in the session.
        await a.run('ancora', () => undefined);
        expect(asked).toBe(1);
        expect(calls).toEqual(['plan', 'plan']);
    });

    it('with nobody to ask (-p), stops and says how to go on', async () => {
        await (await import('../src/auth/apikey.js')).saveApiKey('sk-test');
        expect(await (await agent()).run('x', () => undefined)).toMatch(/--auth api-key/);
        expect(calls).toEqual(['plan']);
    });

    it('an agent with nobody to ask does not answer no for the session, and follows a yes already given', async () => {
        await (await import('../src/auth/apikey.js')).saveApiKey('sk-test');
        const api = await LumoApi.fromStoredSession();
        expect(await api.fallBackToKey(undefined, 'why')).toBe(false);
        expect(await api.hasKeyFallback()).toBe(true);
        expect(await api.fallBackToKey(async () => true, 'why')).toBe(true);
        expect(await api.fallBackToKey(undefined, 'why')).toBe(true);
    });

    it('without a key, says how to add one', async () => {
        expect(await (await agent(async () => true)).run('x', () => undefined)).toMatch(/lumo-cli keys add/);
        expect(calls).toEqual(['plan']);
    });
});
