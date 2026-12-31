import { mkdtempSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';

import { afterEach, beforeEach, describe, expect, it } from 'vitest';

import { Agent, type AgentEvent } from '../src/agent/agent.js';
import { formatAnswers, interpretReply, parseQuestions, type Question } from '../src/agent/tools/ask-user.js';
import { LumoApi } from '../src/auth/api.js';
import { saveSession } from '../src/auth/session.js';
import { installMockLumo, sse, tempConfigHome } from './helpers/mock-lumo.js';

const q: Question = {
    id: 'fmt',
    title: 'Che formato?',
    options: [
        { id: 'w', label: 'Word' },
        { id: 'p', label: 'PDF' },
        { id: 's', label: 'Slide' },
    ],
    allowMultiple: true,
    allowCustomAnswer: true,
};

describe('ask_user_questions parsing', () => {
    it('validates like the web client and explains what to fix', () => {
        expect(parseQuestions({ questions: [] })).toMatchObject({ ok: false });
        expect(parseQuestions({ questions: [{ id: 'a', title: 'x', options: [], allowMultiple: false }] })).toMatchObject({
            ok: false,
            error: expect.stringContaining('options'),
        });
        expect(
            parseQuestions({
                questions: [
                    { id: 'a', title: 'x', options: [{ id: '1', label: 'A' }], allowMultiple: false },
                    { id: 'a', title: 'y', options: [{ id: '1', label: 'A' }], allowMultiple: false },
                ],
            })
        ).toMatchObject({ ok: false, error: expect.stringContaining('duplicate') });
        expect(parseQuestions({ questions: [{ ...q, type: 'choice' }] })).toMatchObject({ ok: true });
    });

    it('reads numbers, several numbers, free text and skip', () => {
        expect(interpretReply(q, '2').answers).toEqual(['PDF']);
        expect(interpretReply(q, '1, 3').answers).toEqual(['Word', 'Slide']);
        expect(interpretReply({ ...q, allowMultiple: false }, '1 3').answers).toEqual(['Word']);
        expect(interpretReply(q, 'un file Excel').answers).toEqual(['un file Excel']);
        expect(interpretReply(q, '  ')).toMatchObject({ skipped: true });
        expect(formatAnswers([interpretReply(q, '2'), interpretReply(q, '')])).toBe(
            'Question: Che formato?\nUser answered: PDF\n\nQuestion: Che formato?\nThe user skipped this question.'
        );
    });
});

describe('ask_user_questions in the agent', () => {
    let mock: ReturnType<typeof installMockLumo> | undefined;
    beforeEach(async () => {
        await tempConfigHome();
        await saveSession({
            uid: 'u',
            accessToken: 'at',
            refreshToken: 'rt',
            expiresAt: new Date(Date.now() + 3600_000).toISOString(),
            createdAt: new Date().toISOString(),
        });
    });
    afterEach(() => mock?.restore());

    const call = JSON.stringify({ questions: [q] });
    const make = async (askUser?: (qs: Question[]) => Promise<any>) =>
        new Agent({
            api: await LumoApi.fromStoredSession(),
            cwd: mkdtempSync(join(tmpdir(), 'lumo-test-')), // an empty folder: lumo-cli looks through it before working
            model: 'lumo-max',
            reasoning: false,
            mode: 'ask',
            webSearch: false,
            images: false,
            clientType: 'frontend',
            ...(askUser ? { askUser } : {}),
        });

    it('asks on the spot and returns the answers as the tool result, without approval', async () => {
        mock = installMockLumo([
            sse([{ choices: [{ delta: { tool_calls: [{ index: 0, id: 'c1', type: 'function', function: { name: 'ask_user_questions', arguments: call } }] } }] }]),
            sse([{ choices: [{ delta: { content: 'Faccio il PDF.' } }] }]),
        ]);
        const seen: Question[][] = [];
        const a = await make(async (qs) => {
            seen.push(qs);
            return [{ title: qs[0]!.title, answers: ['PDF'], skipped: false }];
        });
        const events: AgentEvent[] = [];
        await a.run('fammi un documento', (e) => events.push(e));
        expect(seen[0]![0]!.options.map((o) => o.label)).toEqual(['Word', 'PDF', 'Slide']);
        expect(events.find((e) => e.type === 'tool_result')).toMatchObject({ content: 'Question: Che formato?\nUser answered: PDF' });
        const tools = mock.requests[0]!.body.tools.map((t: any) => t.function?.name ?? t.name);
        expect(tools).toContain('ask_user_questions');
    });

    it('is not offered when nobody can answer', async () => {
        mock = installMockLumo([sse([{ choices: [{ delta: { content: 'ok' } }] }])]);
        await (await make()).run('ciao', () => {});
        const tools = mock.requests[0]!.body.tools.map((t: any) => t.function?.name ?? t.name);
        expect(tools).not.toContain('ask_user_questions');
    });
});
