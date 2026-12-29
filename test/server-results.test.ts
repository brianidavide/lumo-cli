import { mkdtemp } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import { afterEach, beforeEach, describe, expect, it } from 'vitest';

import { Agent } from '../src/agent/agent.js';
import { LumoApi } from '../src/auth/api.js';
import { saveSession } from '../src/auth/session.js';
import { installMockLumo, sse, tempConfigHome } from './helpers/mock-lumo.js';

let mock: ReturnType<typeof installMockLumo> | undefined;
beforeEach(async () => {
    await tempConfigHome();
    await saveSession({ uid: 'u', accessToken: 'at', refreshToken: 'rt', expiresAt: new Date(Date.now() + 3600_000).toISOString(), createdAt: new Date().toISOString() });
});
afterEach(() => {
    mock?.restore();
    mock = undefined;
});

const search = (id: string, content: string, name = 'web_search') => [
    { object: 'chat.tool_call', tool_call: { id, name } }, // announced, then dispatched with its arguments
    { object: 'chat.tool_call', tool_call: { id, name, arguments: '{"query":"orari"}' } },
    { object: 'chat.tool_result', tool_result: { call_id: id, content } },
];
const list = { choices: [{ delta: { tool_calls: [{ index: 0, id: 'l', type: 'function', function: { name: 'list_directory', arguments: '{"path":"."}' } }] } }] };
const say = (t: string) => ({ choices: [{ delta: { content: t } }] });

describe('the results of Lumo\'s own tools', () => {
    it('stay in the conversation, once, before what Lumo made of them (29/12/2026: the next step had lost them)', async () => {
        mock = installMockLumo([sse([...search('s1', 'Apre alle 9:40'), list]), sse([say('Apre alle 9:40.')])]);
        const a = new Agent({ api: await LumoApi.fromStoredSession(), cwd: await mkdtemp(join(tmpdir(), 'lumo-srv-')), model: 'lumo-max', reasoning: false, mode: 'yolo', webSearch: true, images: true, clientType: 'frontend' });
        await a.run('Quando apre?', () => {});
        expect(a.turns.map((t) => t.role)).toEqual(['user', 'tool_call', 'tool_result', 'tool_call', 'tool_result', 'assistant']);
        expect(JSON.parse(a.turns[1]!.content)).toEqual({ id: 's1', name: 'web_search', arguments: { query: 'orari' } });
        expect(a.turns[2]!.content).toBe('Apre alle 9:40');
        expect((mock.requests.filter((r) => r.url.endsWith('/chat/completions'))[1]!.body.messages as { role: string }[]).filter((m) => m.role === 'tool')).toHaveLength(2);
    });

    it('are cut when very long, and leave generated images out', async () => {
        mock = installMockLumo([sse([...search('s1', 'x'.repeat(50_000)), ...search('i1', 'ok', 'generate_image'), say('Fatto.')])]);
        const a = new Agent({ api: await LumoApi.fromStoredSession(), cwd: await mkdtemp(join(tmpdir(), 'lumo-srv-')), model: 'lumo-max', reasoning: false, mode: 'yolo', webSearch: true, images: true, clientType: 'frontend' });
        await a.run('Cerca', () => {});
        const kept = a.turns.filter((t) => t.role === 'tool_result');
        expect(kept).toHaveLength(1);
        expect(kept[0]!.content).toMatch(/\[cut: 30000 more characters\]$/);
    });
});
