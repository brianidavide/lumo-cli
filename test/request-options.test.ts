import { mkdtemp } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import { afterEach, beforeEach, describe, expect, it } from 'vitest';

import { LumoApi } from '../src/auth/api.js';
import { saveSession } from '../src/auth/session.js';
import { buildBody } from '../src/lumo/body.js';
import { newJob, runCompletion, setResumeDelay } from '../src/lumo/client.js';
import { RequestEncryption } from '../src/lumo/crypto.js';
import { StreamParser } from '../src/lumo/stream.js';
import type { LumoEvent } from '../src/lumo/types.js';
import { sse, tempConfigHome } from './helpers/mock-lumo.js';

const base = { model: 'lumo-max' as const, reasoning: false, serverTools: [], clientTools: [], clientType: 'frontend' as const };

describe('request options in the body', () => {
    it('adds json schema, aspect ratio, answer-now, resumable job and title target', async () => {
        const job = newJob();
        const body = await buildBody(
            [{ role: 'user', content: 'x' }],
            { ...base, jsonSchema: { name: 'a', schema: { type: 'object' } }, imageAspectRatio: '16:9', answerNow: true, job },
            await RequestEncryption.create()
        );
        expect(body.response_format).toEqual({ type: 'json_schema', json_schema: { name: 'a', schema: { type: 'object' }, strict: true } });
        expect(body.lumo).toMatchObject({
            target: 'message',
            image_aspect_ratio: '16:9',
            answer_now: true,
            feature_flags: { LumoAnswerNow: 'true' },
            job_id: job.id,
            resumable: true,
        });
        expect(job.token).toMatch(/^[0-9a-f]{64}$/);
        const title = await buildBody([{ role: 'user', content: 'x' }], { ...base, target: 'title', answerNow: true }, await RequestEncryption.create());
        expect(title.lumo.target).toBe('title');
        expect(title.lumo).not.toHaveProperty('answer_now');
    });

    it('parses the answer-now prompt', () => {
        expect(new StreamParser().parseLine('data: {"object":"lumo.answer_now","job_id":"j1","wait":12000}')).toEqual([
            { kind: 'answer_now', jobId: 'j1', wait: 12000 },
        ]);
    });
});

describe('resumable streams', () => {
    let original: typeof fetch;
    beforeEach(async () => {
        original = globalThis.fetch;
        setResumeDelay(1);
        await tempConfigHome();
        await saveSession({
            uid: 'u',
            accessToken: 'at',
            refreshToken: 'rt',
            expiresAt: new Date(Date.now() + 3600_000).toISOString(),
            createdAt: new Date().toISOString(),
        });
    });
    afterEach(() => {
        globalThis.fetch = original;
    });

    it('reconnects after a dropped connection and skips what the replay repeats', async () => {
        const full = sse([
            { choices: [{ delta: { content: 'uno ' } }] },
            { choices: [{ delta: { content: 'due ' } }] },
            { choices: [{ delta: { content: 'tre' } }] },
            '[DONE]',
        ]);
        const calls: { url: string; token?: string }[] = [];
        globalThis.fetch = (async (input: any, init: any = {}) => {
            const url = String(input);
            calls.push({ url, token: init.headers?.['x-lumo-resume-token'] });
            const bytes = new TextEncoder().encode(full);
            if (url.endsWith('/chat/completions')) {
                // Deliver the first two events, then drop the connection.
                const cut = full.indexOf('tre') - 40;
                return new Response(
                    new ReadableStream({
                        start(c) {
                            c.enqueue(bytes.slice(0, cut));
                            c.error(new TypeError('network error'));
                        },
                    }),
                    { status: 200 }
                );
            }
            if (url.includes('/ai/v1/jobs/') && url.endsWith('/resume')) {
                return new Response(new ReadableStream({ start: (c) => (c.enqueue(bytes), c.close()) }), { status: 200 });
            }
            return new Response('nope', { status: 404 });
        }) as typeof fetch;

        const events: LumoEvent[] = [];
        const job = newJob();
        const result = await runCompletion(await LumoApi.fromStoredSession(), [{ role: 'user', content: 'conta' }], { ...base, job }, (e) => events.push(e));
        expect(result.text).toBe('uno due tre');
        expect(events.filter((e) => e.type === 'text').map((e) => (e as { text: string }).text)).toEqual(['uno ', 'due ', 'tre']);
        expect(events.some((e) => e.type === 'reconnecting')).toBe(true);
        expect(calls.map((c) => c.url.split('/ai/v1/')[1])).toEqual(['chat/completions', `jobs/${job.id}/resume`]);
        expect(calls.every((c) => c.token === job.token)).toBe(true);
    });

    it('without a job, a dropped connection is an error', async () => {
        globalThis.fetch = (async () =>
            new Response(new ReadableStream({ start: (c) => c.error(new TypeError('network error')) }), { status: 200 })) as typeof fetch;
        await expect(runCompletion(await LumoApi.fromStoredSession(), [{ role: 'user', content: 'x' }], base, () => {})).rejects.toThrow('network');
    });
});

describe('json schema answers', () => {
    it('are one round without tools', async () => {
        const { installMockLumo } = await import('./helpers/mock-lumo.js');
        const { Agent } = await import('../src/agent/agent.js');
        await tempConfigHome();
        await saveSession({ uid: 'u', accessToken: 'at', refreshToken: 'rt', expiresAt: new Date(Date.now() + 3600_000).toISOString(), createdAt: new Date().toISOString() });
        const mock = installMockLumo([sse([{ choices: [{ delta: { content: '{"a":1}' } }] }])]);
        try {
            const agent = new Agent({
                api: await LumoApi.fromStoredSession(),
                cwd: await mkdtemp(join(tmpdir(), 'lumo-schema-')), // not /tmp itself: Lumo looks through its folder,
                model: 'lumo-max',
                reasoning: false,
                mode: 'yolo',
                webSearch: true,
                images: true,
                clientType: 'frontend',
                jsonSchema: { name: 'a', schema: { type: 'object' } },
            });
            expect(await agent.run('x', () => {})).toBe('{"a":1}');
            const body = mock.requests[0]!.body;
            expect(body.tools).toBeUndefined();
            expect(body.response_format.type).toBe('json_schema');
        } finally {
            mock.restore();
        }
    });
});

describe('API-key requests', () => {
    it('bill as client_type api on the API host, without jobs or answer-now', async () => {
        const { Agent } = await import('../src/agent/agent.js');
        const { installMockLumo } = await import('./helpers/mock-lumo.js');
        const mock = installMockLumo([sse([{ choices: [{ delta: { content: 'ok' }, finish_reason: 'stop' }] }])]);
        try {
            const agent = new Agent({
                api: LumoApi.withKey('sk-x'),
                cwd: process.cwd(),
                model: 'lumo-lite',
                reasoning: false,
                mode: 'plan',
                webSearch: false,
                images: false,
                clientType: 'frontend',
                answerNow: 'auto',
            });
            await agent.run('ciao', () => undefined);
            const chat = mock.requests.find((r) => r.url.endsWith('/chat/completions'))!;
            expect(chat.url).toBe('https://lumo-api.proton.me/v1/chat/completions');
            expect(chat.headers.Authorization).toBe('Bearer sk-x');
            expect(chat.body.lumo.client_type).toBe('api');
            expect(chat.body.lumo).not.toHaveProperty('job_id');
            expect(chat.body.lumo).not.toHaveProperty('answer_now');
        } finally {
            mock.restore();
        }
    });
});
