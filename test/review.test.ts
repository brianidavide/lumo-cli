import { mkdtemp, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import { afterEach, beforeEach, describe, expect, it } from 'vitest';

import { Agent } from '../src/agent/agent.js';
import { changesSince, reviewerTool, snapshot } from '../src/agent/review.js';
import { LumoApi } from '../src/auth/api.js';
import { saveSession } from '../src/auth/session.js';
import { installMockLumo, sse, tempConfigHome } from './helpers/mock-lumo.js';

describe('the independent review before the answer', () => {
    let cwd: string;
    let mock: ReturnType<typeof installMockLumo> | undefined;
    const call = (id: string, name: string, args: object) =>
        sse([{ choices: [{ delta: { tool_calls: [{ index: 0, id, type: 'function', function: { name, arguments: JSON.stringify(args) } }] } }] }]);
    const say = (t: string) => sse([{ choices: [{ delta: { content: t } }] }]);
    const agent = async (mode: 'yolo' | 'plan' = 'yolo') =>
        new Agent({ api: await LumoApi.fromStoredSession(), cwd, model: 'lumo-max', reasoning: false, mode, webSearch: false, images: false, clientType: 'frontend' });
    const work = () => [
        call('a', 'read_file', { file_path: 'dati.txt' }),
        call('b', 'write_file', { file_path: 'somma.txt', content: '4' }),
        call('c', 'read_file', { file_path: 'somma.txt' }),
        say('Fatto: 4.'),
    ];

    beforeEach(async () => {
        await tempConfigHome();
        cwd = await mkdtemp(join(tmpdir(), 'lumo-review-'));
        await writeFile(join(cwd, 'dati.txt'), '1\n2\n');
        await saveSession({ uid: 'u', accessToken: 'at', refreshToken: 'rt', expiresAt: new Date(Date.now() + 3600_000).toISOString(), createdAt: new Date().toISOString() });
    });
    afterEach(() => {
        mock?.restore();
        mock = undefined;
        delete process.env.LUMO_CLI_REVIEW;
    });

    it('sends Lumo back with what the reviewer found, once, and keeps the review out of the conversation', async () => {
        mock = installMockLumo([...work(), say('somma.txt: dice 4, ma 1 + 2 fa 3'), call('d', 'write_file', { file_path: 'somma.txt', content: '3' }), say('Fatto: 3.')]);
        const a = await agent();
        const names: string[] = [];
        expect(await a.run('Somma i numeri di dati.txt in somma.txt', (e) => e.type === 'subagent' && names.push(e.name))).toBe('Fatto: 3.');
        expect(new Set(names)).toEqual(new Set(['review']));
        const notes = a.turns.filter((t) => t.content.includes('an independent reviewer, who saw only'));
        expect(notes).toHaveLength(1);
        expect(notes[0]!.content).toContain('1 + 2 fa 3');
        expect(a.turns.some((t) => t.content.includes('You are the person who made the request below'))).toBe(false);
    });

    it('uses the report of a reviewer that was stopped in a loop', async () => {
        const again = Array.from({ length: 4 }, (_, i) => call(`l${i}`, 'list_directory', { path: '.' }));
        mock = installMockLumo([...work(), ...again, say('somma.txt: dice 4, ma 1 + 2 fa 3'), say('Fatto: 3.')]);
        const a = await agent();
        expect(await a.run('Somma i numeri', () => {})).toBe('Fatto: 3.');
        expect(a.turns.some((t) => t.content.includes('1 + 2 fa 3'))).toBe(true);
    });

    it('keeps the answer when the reviewer finds nothing', async () => {
        mock = installMockLumo([...work(), say('REVIEW_OK')]);
        expect(await (await agent()).run('Somma i numeri', () => {})).toBe('Fatto: 4.');
    });

    it('does not review short turns, turns that change nothing, or when it is off', async () => {
        const seen: string[] = [];
        const listen = (e: { type: string }) => e.type === 'subagent' && seen.push(e.type);
        mock = installMockLumo([call('b', 'write_file', { file_path: 'x.txt', content: 'x' }), say('Fatto.')]);
        expect(await (await agent()).run('Scrivi x', listen)).toBe('Fatto.');
        mock.restore();
        const read = (id: string) => call(id, 'run_shell_command', { command: `echo ${id}` });
        mock = installMockLumo([read('a'), read('b'), read('c'), say('Tre.')]);
        expect(await (await agent()).run('Conta', listen)).toBe('Tre.');
        mock.restore();
        process.env.LUMO_CLI_REVIEW = 'off';
        mock = installMockLumo(work());
        expect(await (await agent()).run('Somma', listen)).toBe('Fatto: 4.');
        expect(seen).toEqual([]);
    });

    it('reviews a whole file written in one step', async () => {
        mock = installMockLumo([call('b', 'write_file', { file_path: 'app.txt', content: 'x'.repeat(1500) }), say('Fatto.'), say('REVIEW_OK')]);
        const seen: string[] = [];
        expect(await (await agent()).run('Scrivi app', (e) => e.type === 'subagent' && seen.push(e.name))).toBe('Fatto.');
        expect(seen).toContain('review');
    });

    it('gives the reviewer no way to change files or reach MCP servers', () => {
        expect(['write_file', 'edit', 'create_artifact', 'page_to_video', 'delegate', 'mcp__browser__click', 'remember'].some(reviewerTool)).toBe(false);
        expect(['read_file', 'preview', 'run_shell_command'].every(reviewerTool)).toBe(true);
    });

    it('is off with a step limit, which the correction could run into', async () => {
        mock = installMockLumo(work());
        const a = new Agent({ api: await LumoApi.fromStoredSession(), cwd, model: 'lumo-max', reasoning: false, mode: 'yolo', webSearch: false, images: false, clientType: 'frontend', maxRounds: 4 });
        expect(await a.run('Somma', () => {})).toBe('Fatto: 4.');
    });

    it('keeps the user\'s hooks on the reviewer\'s commands', async () => {
        const asked: unknown[] = [];
        const hooks = {
            has: (e: string) => e === 'PreToolUse',
            run: async (_e: string, fields: unknown) => (asked.push(fields), { context: [], messages: [] }),
        } as unknown as ConstructorParameters<typeof Agent>[0]['hooks'];
        mock = installMockLumo([...work(), call('r', 'run_shell_command', { command: 'echo controllo' }), say('REVIEW_OK')]);
        const a = new Agent({ api: await LumoApi.fromStoredSession(), cwd, model: 'lumo-max', reasoning: false, mode: 'yolo', webSearch: false, images: false, clientType: 'frontend', hooks });
        expect(await a.run('Somma', () => {})).toBe('Fatto: 4.');
        expect(JSON.stringify(asked)).toContain('echo controllo');
    });

    it('reads "go on" together with the request before it, without lumo-cli\'s notes or images from tools', async () => {
        mock = installMockLumo([...work(), say('REVIEW_OK')]);
        const a = await agent();
        a.turns.push({ role: 'user', content: 'Somma i numeri' }, { role: 'assistant', content: 'Procedo?' }, { role: 'user', content: '[lumo-cli: nota]' });
        let asked = '';
        const run = Agent.prototype.run;
        Agent.prototype.run = function (this: Agent, p: string, ...rest) {
            if (p.includes('You are the person who made the request below')) asked = p;
            return run.call(this, p, ...rest);
        };
        try {
            await a.run('ok', () => {});
        } finally {
            Agent.prototype.run = run;
        }
        expect(asked).toContain('(earlier) Somma i numeri\n\nok');
        expect(asked).not.toContain('nota]');
        expect(asked).toContain('Files created: somma.txt');
    });

    it('tells created files from changed ones', async () => {
        const before = (await snapshot(cwd))!;
        await writeFile(join(cwd, 'dati.txt'), '1\n2\n3\n');
        await writeFile(join(cwd, 'nuovo.txt'), 'x');
        expect(changesSince(before, (await snapshot(cwd))!, cwd)).toEqual({ created: ['nuovo.txt'], changed: ['dati.txt'] });
    });
});
