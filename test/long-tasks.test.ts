import { mkdtemp, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import { afterEach, beforeEach, describe, expect, it } from 'vitest';

import { Agent, NOTE_PREFIX, WORK_SUMMARY_PREFIX, type AgentEvent } from '../src/agent/agent.js';
import { LumoApi } from '../src/auth/api.js';
import { saveSession } from '../src/auth/session.js';
import { installMockLumo, sse, tempConfigHome } from './helpers/mock-lumo.js';

let cwd: string;
let mock: ReturnType<typeof installMockLumo> | undefined;
const PNG = Buffer.from('89504e470d0a1a0a0000000d49484452000000010000000108020000009077053e0000000c4944415408d763f8cfc000000301010018dd8db00000000049454e44ae426082', 'hex');
const call = (id: string, name: string, args: object) =>
    sse([{ choices: [{ delta: { tool_calls: [{ index: 0, id, type: 'function', function: { name, arguments: JSON.stringify(args) } }] } }] }]);
const say = (t: string) => sse([{ choices: [{ delta: { content: t }, finish_reason: 'stop' }] }]);
const thinkOnly = (t: string) => sse([{ choices: [{ delta: { reasoning_content: t } }] }]);
const chats = () => mock!.requests.filter((r) => r.url.endsWith('/chat/completions'));
const notes = (a: Agent) => a.turns.filter((t) => t.role === 'user' && t.content.startsWith(NOTE_PREFIX)).map((t) => t.content);

beforeEach(async () => {
    await tempConfigHome();
    cwd = await mkdtemp(join(tmpdir(), 'lumo-long-'));
    await writeFile(join(cwd, 'shot.png'), PNG);
    await saveSession({ uid: 'u', accessToken: 'at', refreshToken: 'rt', expiresAt: new Date(Date.now() + 3600_000).toISOString(), createdAt: new Date().toISOString() });
});
afterEach(() => {
    mock?.restore();
    mock = undefined;
});

const agent = async (extra: Partial<ConstructorParameters<typeof Agent>[0]> = {}) =>
    new Agent({ api: await LumoApi.fromStoredSession(), cwd, model: 'lumo-lite', reasoning: true, mode: 'yolo', webSearch: false, images: true, clientType: 'frontend', ...extra });

describe('answers cut short', () => {
    it('an answer that is only reasoning goes on from that reasoning, not from scratch', async () => {
        mock = installMockLumo([thinkOnly('Piano: scena 1 barre, scena 2 gocce'), call('c1', 'list_directory', { path: '.' }), say('fatto')]);
        const events: AgentEvent[] = [];
        const a = await agent();
        expect(await a.run('fai il video', (e) => events.push(e))).toBe('fatto');
        const [note] = notes(a);
        expect(note).toContain('cut off at the length limit');
        expect(note).toContain('Piano: scena 1 barre, scena 2 gocce');
        expect(events.some((e) => e.type === 'notice' && e.message.includes('cut short'))).toBe(true);
        // Not a prompt of the user's.
        expect(a.userPrompts().map((p) => p.text)).toEqual(['fai il video']);
    });

    it('an answer left in the reasoning (finish "stop") is asked for, not treated as a cut', async () => {
        mock = installMockLumo([sse([{ choices: [{ delta: { reasoning_content: 'Fatto: 46 primi' }, finish_reason: 'stop' }] }]), say('Fatto: 46 primi')]);
        const a = await agent();
        expect(await a.run('x', () => {})).toBe('Fatto: 46 primi');
        expect(notes(a)[0]).toContain('your words stayed in your reasoning');
    });

    it('an empty answer with nothing in the reasoning and finish "stop" is left as it is', async () => {
        mock = installMockLumo([say('')]);
        const a = await agent();
        expect(await a.run('x', () => {})).toBe('');
        expect(chats()).toHaveLength(1);
    });

    it('finish_reason length counts as cut short even with some text', async () => {
        mock = installMockLumo([sse([{ choices: [{ delta: { content: 'Scrivo il file:' }, finish_reason: 'length' }] }]), say('ok')]);
        const a = await agent();
        expect(await a.run('x', () => {})).toBe('ok');
        expect(notes(a)).toHaveLength(1);
    });

    it('gives up after three tries in a row', async () => {
        mock = installMockLumo([thinkOnly('a'), thinkOnly('b'), thinkOnly('c'), thinkOnly('d'), say('mai')]);
        const a = await agent();
        expect(await a.run('x', () => {})).toBe('');
        expect(chats()).toHaveLength(4);
    });

    it('a tool call written as text is sent back to be called for real', async () => {
        mock = installMockLumo([say('Vediamo.\n\n:invoke run_shell_command :\ncommand : "ls"'), call('c1', 'list_directory', { path: '.' }), say('fatto')]);
        const a = await agent();
        expect(await a.run('x', () => {})).toBe('fatto');
        expect(notes(a)[0]).toContain('you wrote a tool call as text');
    });

    it('an error keeps the end of the reasoning in the conversation', async () => {
        mock = installMockLumo([
            sse([{ choices: [{ delta: { reasoning_content: 'Il piano completo', tool_calls: [{ index: 0, id: 'c1', type: 'function', function: { name: 'list_directory', arguments: '{"path":"."}' } }] } }] }]),
            sse([{ error: { code: 'boom', message: 'server error' } }]),
        ]);
        const a = await agent();
        await a.run('x', () => {});
        expect(a.turns.at(-1)!.content).toContain('Il piano completo');
    });
});

describe('images and context', () => {
    it('only the newest two turns keep image bytes; older ones keep a note', async () => {
        mock = installMockLumo([
            call('c1', 'read_file', { file_path: 'shot.png' }),
            call('c2', 'read_file', { file_path: './shot.png' }),
            call('c3', 'read_file', { file_path: join(cwd, 'shot.png') }),
            say('ok'),
        ]);
        const a = await agent();
        await a.run('guarda', () => {});
        const withImages = a.turns.filter((t) => t.images?.length);
        expect(withImages).toHaveLength(2);
        expect(a.turns.some((t) => t.content.includes('removed from the conversation to save room'))).toBe(true);
    });

    it('the estimate counts images', async () => {
        const a = await agent();
        const before = a.contextEstimate();
        a.turns.push({ role: 'user', content: 'x', images: [{ id: '1', data: 'AA' }, { id: '2', data: 'AA' }] });
        expect(a.contextEstimate() - before).toBeGreaterThanOrEqual(5000);
    });

    it('a request over the context makes room and tries the step again', async () => {
        const over = 'HTTP 400 {"error":{"message":"Input length (262471) exceeds model\'s maximum context length (262144).","type":"invalid_request_error","code":"context_length_exceeded"}}';
        mock = installMockLumo([call('c1', 'read_file', { file_path: 'shot.png' }), over, say('fatto')]);
        const events: AgentEvent[] = [];
        const a = await agent({ contextLimit: () => 200_000 });
        expect(await a.run('guarda', (e) => events.push(e))).toBe('fatto');
        expect(events.some((e) => e.type === 'notice' && e.message.includes('did not fit the context'))).toBe(true);
    });

    it('mid-task: summarizes the earlier steps of the request and keeps the request and the latest steps', async () => {
        await writeFile(join(cwd, 'a.txt'), ('a'.repeat(80) + '\n').repeat(100));
        await writeFile(join(cwd, 'b.txt'), ('b'.repeat(80) + '\n').repeat(100));
        const a = await agent();
        const base = a.contextEstimate();
        // Over the limit after each big read: no earlier step to summarize after the first, a summary after the second.
        mock = installMockLumo([
            call('c1', 'read_file', { file_path: 'a.txt' }),
            call('c2', 'read_file', { file_path: 'b.txt' }),
            say('RIASSUNTO: letti a.txt e b.txt'),
            say('fatto'),
        ]);
        const b = await agent({ contextLimit: () => base + 1500 });
        const events: AgentEvent[] = [];
        expect(await b.run('lavoro lungo', (e) => events.push(e))).toBe('fatto');
        expect(chats()).toHaveLength(4);
        const summary = b.turns.find((t) => t.content.startsWith(WORK_SUMMARY_PREFIX));
        expect(summary?.content).toContain('RIASSUNTO');
        expect(b.turns[0]!.content).toBe('lavoro lungo');
        expect(b.turns[1]).toBe(summary);
        // The latest step is still there as it was.
        expect(b.turns.some((t) => t.role === 'tool_result' && t.content.includes('bbbb'))).toBe(true);
        expect(b.userPrompts().map((p) => p.text)).toEqual(['lavoro lungo']);
        expect(events.filter((e) => e.type === 'notice' && e.message.includes('summarizing')).length).toBe(1);
    });

    it('describe_image is not offered', async () => {
        mock = installMockLumo([say('ok')]);
        await (await agent()).run('x', () => {});
        expect(JSON.stringify(chats()[0]!.body)).not.toContain('describe_image');
    });
});
