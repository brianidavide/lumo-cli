import { mkdtemp } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import { afterEach, beforeEach, describe, expect, it } from 'vitest';

import { Agent, type AgentEvent } from '../src/agent/agent.js';
import { NotesFilter, splitNotes } from '../src/agent/notes-filter.js';
import { LumoApi } from '../src/auth/api.js';
import { saveSession } from '../src/auth/session.js';
import { sse, tempConfigHome } from './helpers/mock-lumo.js';

const LEAK = '[my working notes]\nDone. Answer briefly.\n[/my working notes]\n\nFatto: i test passano.';

describe('working notes written in the answer', () => {
    it('are taken out wherever the stream is cut, and nothing else is', () => {
        for (let size = 1; size <= LEAK.length; size++) {
            const f = new NotesFilter();
            let shown = '';
            for (let i = 0; i < LEAK.length; i += size) shown += f.push(LEAK.slice(i, i + size));
            expect(shown + f.end()).toBe('Fatto: i test passano.');
            expect(f.notes.trim()).toBe('Done. Answer briefly.');
        }
        for (const text of ['una lista: [a](b) e [my', '  \n[x] fatto [my working day]\n', '']) expect(splitNotes(text)).toEqual({ text, notes: '' });
        expect(splitNotes('prima\n\n[my working notes]x[/my working notes]\n\ndopo').text).toBe('prima\n\ndopo');
        expect(splitNotes('[my working notes]\nOne thing left')).toEqual({ text: '', notes: 'One thing left' });
    });

    describe('in a run', () => {
        const original = globalThis.fetch;
        let asked: string[] = [];
        const run = async (answers: string[]) => {
            asked = [];
            globalThis.fetch = (async (input: unknown, init?: RequestInit) => {
                if (String(input).endsWith('/chat/completions')) {
                    asked.push(String(init?.body));
                    const text = answers[asked.length - 1] ?? 'troppe richieste';
                    const parts = text.match(/[\s\S]{1,7}/g) ?? [];
                    return new Response(sse([...parts.map((content) => ({ choices: [{ delta: { content } }] })), { choices: [{ delta: {}, finish_reason: 'stop' }] }, '[DONE]']), { status: 200, headers: { 'content-type': 'text/event-stream' } });
                }
                if (String(input).endsWith('/ai/v1/limits')) return Response.json({ limits: { lite: 100, max: 40, images: 10 } });
                return new Response('not found', { status: 404 });
            }) as typeof fetch;
            const cwd = await mkdtemp(join(tmpdir(), 'lumo-notes-'));
            const a = new Agent({ api: await LumoApi.fromStoredSession(), cwd, model: 'lumo-max', reasoning: false, mode: 'yolo', webSearch: false, images: false, clientType: 'frontend' });
            const events: AgentEvent[] = [];
            const final = await a.run('fai i test', (e) => events.push(e));
            return { final, shown: events.map((e) => (e.type === 'text' ? e.text : '')).join('') };
        };
        beforeEach(async () => {
            await tempConfigHome();
            await saveSession({ uid: 'u', accessToken: 'at', refreshToken: 'rt', expiresAt: new Date(Date.now() + 3600_000).toISOString(), createdAt: new Date().toISOString() });
        });
        afterEach(() => {
            globalThis.fetch = original;
        });

        it('never reach the user', async () => {
            expect(await run([LEAK])).toEqual({ final: 'Fatto: i test passano.', shown: 'Fatto: i test passano.' });
            expect(asked).toHaveLength(1);
        });

        it('and when they swallow the whole answer, Lumo is asked to write it', async () => {
            expect(await run(['[my working notes]\nOne thing left.\n\nFatto.', 'Fatto: i test passano.'])).toEqual({ final: 'Fatto: i test passano.', shown: 'Fatto: i test passano.' });
            expect(asked).toHaveLength(2);
        });
    });
});
