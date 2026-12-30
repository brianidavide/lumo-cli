import { mkdtemp } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import { afterEach, beforeEach, expect, it } from 'vitest';

import { Agent, NOTE_PREFIX, type AgentEvent } from '../src/agent/agent.js';
import { LumoApi } from '../src/auth/api.js';
import { saveSession } from '../src/auth/session.js';
import { installMockLumo, sse, tempConfigHome } from './helpers/mock-lumo.js';

let mock: ReturnType<typeof installMockLumo> | undefined;
const say = (t: string, finish = 'stop') => sse([{ choices: [{ delta: { content: t }, finish_reason: finish }] }]);

beforeEach(async () => {
    await tempConfigHome();
    await saveSession({ uid: 'u', accessToken: 'at', refreshToken: 'rt', expiresAt: new Date(Date.now() + 3600_000).toISOString(), createdAt: new Date().toISOString() });
});
afterEach(() => mock?.restore());

async function ask(...replies: string[]) {
    mock = installMockLumo(replies);
    const agent = new Agent({ api: await LumoApi.fromStoredSession(), cwd: await mkdtemp(join(tmpdir(), 'lumo-json-')), model: 'lumo-max', reasoning: true, mode: 'yolo', webSearch: false, images: true, clientType: 'frontend', jsonSchema: { name: 'a', schema: { type: 'object', description: 'the checks' } } });
    const events: AgentEvent[] = [];
    const text = await agent.run('x', (e) => events.push(e));
    const end = events.find((e) => e.type === 'turn_end');
    const system = (agent as unknown as { requestTurns(): { content: string }[] }).requestTurns()[0]!.content;
    return { system, text, failed: end?.type === 'turn_end' && end.isError, chats: mock.requests.filter((r) => r.url.endsWith('/chat/completions')).length, notes: agent.turns.filter((t) => t.content.startsWith(NOTE_PREFIX)).map((t) => t.content), errors: events.flatMap((e) => (e.type === 'error' ? [e.message] : [])) };
}

// 30/12/2026: of 12 answers to one schema, one was cut at the output limit and one had only "..." in it. All were reported as a success.
it('asks again for a JSON answer cut at the limit', async () => {
    const r = await ask(say('{"checks":[{"case":"abc', 'length'), say('{"checks":[]}'));
    expect(r).toMatchObject({ text: '{"checks":[]}', failed: false, chats: 2 });
    expect(r.notes[0]).toContain('cut off');
});

it('asks again for a JSON answer with dots in place of the content', async () => {
    const r = await ask(say('{"checks":[{"source":"K18...","case":"..."}]}'), say('{"checks":[{"source":"K18","case":"open it"}]}'));
    expect(r).toMatchObject({ text: '{"checks":[{"source":"K18","case":"open it"}]}', failed: false, chats: 2 });
});

it('ends in error when the JSON stays unusable', async () => {
    const r = await ask(say('{"a":'), say('{"a":'), say('{"a":'), say('{"a":1}'));
    expect(r).toMatchObject({ failed: true, chats: 3 });
    expect(r.errors[0]).toContain('not complete JSON');
});

it('leaves a valid answer alone, also short values and dots inside a text', async () => {
    for (const good of ['{"grade":"x"}', '{"a":"and so on..."}', '[]', '"yes"']) expect(await ask(say(good))).toMatchObject({ text: good, failed: false, chats: 1 });
});

it('tells Lumo the schema', async () => {
    expect((await ask(say('{}'))).system).toContain('{"type":"object","description":"the checks"}');
});
