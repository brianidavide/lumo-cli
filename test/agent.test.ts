import { mkdtempSync } from 'node:fs';
import { mkdtemp, readFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import { afterEach, beforeEach, describe, expect, it } from 'vitest';

import { Agent, type AgentEvent } from '../src/agent/agent.js';
import { LumoApi } from '../src/auth/api.js';
import { saveSession } from '../src/auth/session.js';
import { installMockLumo, sse, tempConfigHome } from './helpers/mock-lumo.js';

let mock: ReturnType<typeof installMockLumo> | undefined;

beforeEach(async () => {
    await tempConfigHome();
    await saveSession({
        uid: 'uid-123',
        accessToken: 'at',
        refreshToken: 'rt',
        expiresAt: new Date(Date.now() + 3600_000).toISOString(),
        createdAt: new Date().toISOString(),
    });
});

afterEach(() => mock?.restore());

describe('Agent loop', () => {
    it('runs a client tool Lumo asks for, sends the result back, and finishes', async () => {
        const work = await mkdtemp(join(tmpdir(), 'lumo-work-'));
        mock = installMockLumo([
            sse([
                ': queued',
                { model: 'lumo-max', choices: [{ delta: { content: 'Creo il file.' } }] },
                {
                    choices: [
                        {
                            delta: {
                                tool_calls: [
                                    {
                                        index: 0,
                                        id: 'call_1',
                                        function: { name: 'write_file', arguments: JSON.stringify({ file_path: 'hello.txt', content: 'ciao' }) },
                                    },
                                ],
                            },
                            finish_reason: 'tool_calls',
                        },
                    ],
                },
                { usage: { prompt_tokens: 50, completion_tokens: 10, remaining_limits: { max: 39 } } },
                '[DONE]',
            ]),
            sse([{ choices: [{ delta: { content: 'Fatto.' }, finish_reason: 'stop' }] }, '[DONE]']),
        ]);

        const api = await LumoApi.fromStoredSession();
        const agent = new Agent({
            api,
            cwd: work,
            model: 'lumo-max',
            reasoning: false,
            mode: 'yolo',
            webSearch: true,
            images: false,
            clientType: 'frontend',
        });
        const events: AgentEvent[] = [];
        const answer = await agent.run('scrivi hello.txt', (e) => events.push(e));

        expect(answer).toBe('Fatto.');
        expect(await readFile(join(work, 'hello.txt'), 'utf8')).toBe('ciao');

        const chats = mock.requests.filter((r) => r.url.endsWith('/ai/v1/chat/completions'));
        expect(chats).toHaveLength(2);

        const first = chats[0]!;
        expect(first.headers['x-pm-uid']).toBe('uid-123');
        expect(first.headers.Authorization).toBe('Bearer at');
        expect(first.body.model).toBe('lumo-max');
        expect(first.body.stream).toBe(true);
        expect(first.body.lumo.client_type).toBe('frontend');
        expect(typeof first.body.lumo.request_key).toBe('string');
        expect(typeof first.body.lumo.request_id).toBe('string');
        expect(first.body.messages.map((m: any) => m.role)).toEqual(['system', 'user']);
        expect(first.body.messages.every((m: any) => m.encrypted === true)).toBe(true);
        // Plaintext must never leave the machine.
        expect(JSON.stringify(first.body)).not.toContain('scrivi hello.txt');
        const toolNames = first.body.tools.map((t: any) => t.name ?? t.function?.name);
        expect(toolNames).toEqual(expect.arrayContaining(['web_search', 'read_file', 'write_file', 'run_shell_command']));
        expect(first.body.tool_choice).toBe('auto');

        // Second round carries the tool call and result in Lumo's own roles.
        expect(chats[1]!.body.messages.map((m: any) => m.role)).toEqual([
            'system',
            'user',
            'assistant',
            'lumo_tool_call',
            'tool',
            'assistant',
        ]);
        expect(chats[1]!.body.lumo.request_id).not.toBe(first.body.lumo.request_id);

        expect(events.some((e) => e.type === 'tool_use' && e.name === 'write_file' && e.local)).toBe(true);
        expect(events.at(-1)).toMatchObject({ type: 'turn_end', isError: false, rounds: 2 });
        expect(agent.turns.map((t) => t.role)).toEqual(['user', 'assistant', 'tool_call', 'tool_result', 'assistant']);
    });

    it('asks before acting in ask mode and reports a denial to Lumo', async () => {
        const work = await mkdtemp(join(tmpdir(), 'lumo-work-'));
        mock = installMockLumo([
            sse([
                {
                    choices: [
                        {
                            delta: {
                                tool_calls: [
                                    { index: 0, id: 'c', function: { name: 'run_shell_command', arguments: '{"command":"touch x"}' } },
                                ],
                            },
                        },
                    ],
                },
            ]),
            sse([{ choices: [{ delta: { content: 'Ok, non lo faccio.' } }] }]),
        ]);
        const asked: string[] = [];
        const agent = new Agent({
            api: await LumoApi.fromStoredSession(),
            cwd: work,
            model: 'auto',
            reasoning: false,
            mode: 'ask',
            webSearch: false,
            images: false,
            clientType: 'frontend',
            approve: async ({ summary }) => {
                asked.push(summary);
                return false;
            },
        });
        const events: AgentEvent[] = [];
        await agent.run('tocca x', (e) => events.push(e));
        expect(asked).toEqual(['$ touch x']);
        expect(events.find((e) => e.type === 'tool_result')).toMatchObject({ isError: true, content: 'The user denied this action.' });
    });

    it('surfaces a usage-limit rejection as an error turn', async () => {
        mock = installMockLumo([sse([{ type: 'rejected' }])]);
        const agent = new Agent({
            api: await LumoApi.fromStoredSession(),
            cwd: mkdtempSync(join(tmpdir(), 'lumo-test-')), // an empty folder: lumo-cli looks through it before working
            model: 'lumo-max',
            reasoning: false,
            mode: 'yolo',
            webSearch: false,
            images: false,
            clientType: 'frontend',
        });
        const events: AgentEvent[] = [];
        await agent.run('ciao', (e) => events.push(e));
        expect(events.at(-1)).toMatchObject({ type: 'turn_end', isError: true });
    });
});
