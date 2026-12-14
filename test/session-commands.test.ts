import { mkdtemp, readFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import { afterEach, beforeEach, describe, expect, it } from 'vitest';

import { Agent } from '../src/agent/agent.js';
import { memoryPrompt, remember } from '../src/agent/memory.js';
import { listSessions, loadSession, renameSession, saveTurns, SUMMARY_PREFIX } from '../src/agent/sessions.js';
import { LumoApi } from '../src/auth/api.js';
import { saveSession } from '../src/auth/session.js';
import { formatUsage } from '../src/lumo/usage.js';
import type { Turn } from '../src/lumo/types.js';
import { installMockLumo, sse, tempConfigHome } from './helpers/mock-lumo.js';

let mock: ReturnType<typeof installMockLumo> | undefined;
let cwd: string;

beforeEach(async () => {
    await tempConfigHome();
    cwd = await mkdtemp(join(tmpdir(), 'lumo-sess-'));
    await saveSession({
        uid: 'uid-123',
        accessToken: 'at',
        refreshToken: 'rt',
        expiresAt: new Date(Date.now() + 3600_000).toISOString(),
        createdAt: new Date().toISOString(),
    });
});
afterEach(() => {
    mock?.restore();
    mock = undefined;
});

async function agent(): Promise<Agent> {
    return new Agent({
        api: await LumoApi.fromStoredSession(),
        cwd,
        model: 'lumo-max',
        reasoning: false,
        mode: 'yolo',
        webSearch: false,
        images: false,
        clientType: 'frontend',
    });
}

const convo: Turn[] = [
    { role: 'user', content: 'primo' },
    { role: 'assistant', content: 'r1' },
    { role: 'user', content: 'secondo' },
    { role: 'tool_call', content: '{}' },
    { role: 'tool_result', content: 'ok' },
    { role: 'assistant', content: 'r2' },
    { role: 'user', content: 'terzo' },
    { role: 'assistant', content: 'r3' },
];

describe('rewind', () => {
    it('drops the last exchanges, tool calls included', async () => {
        const a = await agent();
        a.turns = [...convo];
        expect(a.rewind(1)).toEqual(['terzo']);
        expect(a.turns.map((t) => t.content)).toEqual(['primo', 'r1', 'secondo', '{}', 'ok', 'r2']);
        expect(a.rewind(5)).toEqual(['primo', 'secondo']);
        expect(a.turns).toEqual([]);
        expect(a.rewind(1)).toEqual([]);
    });
});

describe('compact', () => {
    it('replaces the turns with Lumo\'s summary, in one request without tools', async () => {
        mock = installMockLumo([sse([{ choices: [{ delta: { content: 'Obiettivo: X. Fatto: a.py.' } }] }])]);
        const a = await agent();
        a.turns = [...convo];
        const summary = await a.compact('i file');
        expect(summary).toBe('Obiettivo: X. Fatto: a.py.');
        expect(a.turns).toHaveLength(1);
        expect(a.turns[0]!.content.startsWith(SUMMARY_PREFIX)).toBe(true);
        // Sent as system context, not as a turn.
        const sent = (a as unknown as { requestTurns(): Turn[] }).requestTurns();
        expect(sent).toHaveLength(1);
        expect(sent[0]!.content).toContain('Obiettivo: X. Fatto: a.py.');
        const body = mock.requests.find((r) => r.url.endsWith('/chat/completions'))!.body;
        expect(body.tools).toBeUndefined();
        expect(a.userPrompts()).toEqual([]);
    });
});

describe('making room', () => {
    it('clears old tool output but keeps the calls and the last results', async () => {
        const a = await agent();
        const big = (n: number) => `${'x'.repeat(1000)}#${n}`;
        a.turns = [
            { role: 'user', content: 'fai' },
            ...[1, 2, 3, 4, 5].flatMap((n): Turn[] => [{ role: 'tool_call', content: `{"n":${n}}` }, { role: 'tool_result', content: big(n) }]),
            { role: 'tool_call', content: '{}' },
            { role: 'tool_result', content: 'short' },
        ];
        const freed = a.pruneToolOutputs(3);
        expect(freed).toBe(3 * 1002);
        const results = a.turns.filter((t) => t.role === 'tool_result').map((t) => t.content);
        expect(results[0]).toMatch(/^\[output cleared to save context: 1002 characters/);
        expect(results[2]).toMatch(/^\[output cleared/);
        expect(results.slice(3)).toEqual([big(4), big(5), 'short']);
        expect(a.turns.filter((t) => t.role === 'tool_call')).toHaveLength(6);
        expect(a.pruneToolOutputs(3)).toBe(0); // already cleared
    });

    it('summarizes only the older part and keeps the recent exchanges; runs PreCompact', async () => {
        mock = installMockLumo([sse([{ choices: [{ delta: { content: 'Riassunto vecchio.' } }] }])]);
        const { HookRunner } = await import('../src/agent/hooks.js');
        const hooks = new HookRunner({ cwd, sessionId: 's' });
        const marker = join(cwd, 'precompact.json');
        hooks.add({ hooks: { PreCompact: [{ matcher: 'auto', hooks: [{ type: 'command', command: `cat > '${marker}'` }] }] } }, 'test');
        const a = new Agent({ api: await LumoApi.fromStoredSession(), cwd, model: 'lumo-max', reasoning: false, mode: 'yolo', webSearch: false, images: false, clientType: 'frontend', hooks });
        a.turns = [...convo];
        await a.compact('', undefined, { trigger: 'auto', keepRecentChars: 10 });
        expect(a.turns[0]!.content.startsWith(SUMMARY_PREFIX)).toBe(true);
        expect(a.turns.slice(1).map((t) => t.content)).toEqual(['terzo', 'r3']);
        // The summary request saw only the older part.
        const body = mock.requests.find((r) => r.url.endsWith('/chat/completions'))!.body;
        expect(body.messages).toHaveLength(1 + 6 + 1); // system, the six older turns, the request
        expect(JSON.parse(await readFile(marker, 'utf8'))).toMatchObject({ hook_event_name: 'PreCompact', trigger: 'auto' });
    });
});

describe('memory and terse', () => {
    it('puts LUMO.md notes and terse into the system prompt', async () => {
        expect(memoryPrompt(cwd)).not.toContain('Notes the user asked');
        const path = await remember(cwd, 'usa pnpm, non npm');
        await remember(cwd, 'rispondi in italiano');
        expect(await readFile(path, 'utf8')).toBe('# Notes for Lumo\n\n- usa pnpm, non npm\n- rispondi in italiano\n');
        const a = await agent();
        a.setTerse(true);
        const system = (a as unknown as { requestTurns(): Turn[] }).requestTurns()[0]!.content;
        expect(system).toContain('usa pnpm, non npm');
        expect(system).toContain('TERSE');
    });
});

describe('sessions', () => {
    it('lists, renames and keeps titles across saves', async () => {
        await saveTurns('s-old', cwd, [{ role: 'user', content: 'vecchia domanda' }]);
        await new Promise((r) => setTimeout(r, 5));
        await saveTurns('s-new', cwd, convo);
        await renameSession('s-new', 'Refactor parser');
        await saveTurns('s-new', cwd, [...convo, { role: 'user', content: 'quarto' }]);
        expect((await loadSession('s-new'))!.title).toBe('Refactor parser');
        const list = await listSessions();
        expect(list.map((s) => [s.id, s.title, s.prompts])).toEqual([
            ['s-new', 'Refactor parser', 4],
            ['s-old', 'vecchia domanda', 1],
        ]);
    });
});

describe('usage', () => {
    it('labels plan vs API-credit channels', () => {
        const out = formatUsage({
            From: '2026-12-06',
            To: '2026-12-12',
            ClientTypes: [
                { ClientType: 'api', Billed: true },
                { ClientType: 'frontend', Billed: false },
            ],
            Totals: [{ ClientType: 'frontend', Model: 'lumo-max', InputTokens: 982371, CachedInputTokens: 2738048, OutputTokens: 71535, Calls: 65 }],
        });
        expect(out).toContain('frontend (plan)');
        expect(out).toContain('65 calls');
        expect(out).toContain('3.7M in');
    });
});
