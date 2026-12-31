import { mkdtemp, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import { afterEach, beforeEach, describe, expect, it } from 'vitest';

import { Agent } from '../src/agent/agent.js';
import { betterOf, changesSince, compareBrief, foundNothing, keepOriginals, reviewBrief, reviewerTool, reviewNote, snapshot } from '../src/agent/review.js';
import { Versions } from '../src/agent/versions.js';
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
        expect(new Set(names)).toEqual(new Set(['review', 'compare']));
        const notes = a.turns.filter((t) => t.content.includes('an independent reviewer, who saw only'));
        expect(notes).toHaveLength(1);
        expect(notes[0]!.content).toContain('1 + 2 fa 3');
        expect(a.turns.some((t) => t.content.includes('You are the person who made the request below'))).toBe(false);
    });

    const corrected = () => [...work(), say('somma.txt: manca il totale'), call('d', 'write_file', { file_path: 'somma.txt', content: '99' }), call('e', 'write_file', { file_path: 'extra.txt', content: 'x' }), say('Fatto: 99.')];

    it('puts files and answer back when the corrections made the work worse', async () => {
        mock = installMockLumo([...corrected(), say('B ha un numero sbagliato.\nKEEP_A')]);
        const a = await agent();
        const said: string[] = [];
        expect(await a.run('Somma i numeri di dati.txt in somma.txt', (e) => e.type === 'notice' && said.push(e.message))).toBe('Fatto: 4.');
        expect(await readFile(join(cwd, 'somma.txt'), 'utf8')).toBe('4');
        expect((await readdir(cwd)).sort()).toEqual(['dati.txt', 'somma.txt']);
        expect(a.turns.at(-1)).toMatchObject({ role: 'assistant', content: 'Fatto: 4.' });
        const kept = /other version is in (.*)\)$/.exec(said.find((m) => m.includes('other version'))!)![1]!;
        expect(await readFile(join(kept, 'B', 'somma.txt'), 'utf8')).toBe('99');
        await rm(kept, { recursive: true });
    });

    it('keeps the corrections when they are better, equal, or the choice is unreadable', async () => {
        for (const choice of ['KEEP_B', 'KEEP_SAME', 'non so']) {
            await rm(join(cwd, 'somma.txt'), { force: true });
            mock = installMockLumo([...corrected(), say(choice)]);
            expect(await (await agent()).run('Somma i numeri', () => {})).toBe('Fatto: 99.');
            expect(await readFile(join(cwd, 'somma.txt'), 'utf8')).toBe('99');
            mock.restore();
        }
    });

    it('does not put back anything when a file changed during the comparison', async () => {
        const versions = (await Versions.keep(cwd, (await snapshot(cwd))!))!;
        await writeFile(join(cwd, 'dati.txt'), 'corretto');
        expect(await versions.addCorrected()).toBe(true);
        await writeFile(join(cwd, 'dati.txt'), 'scritto dalla persona');
        expect(await versions.restore()).toBe(false);
        expect(await readFile(join(cwd, 'dati.txt'), 'utf8')).toBe('scritto dalla persona');
        await versions.discard();
    });

    it('uses the report of a reviewer that was stopped in a loop', async () => {
        const again = Array.from({ length: 4 }, (_, i) => call(`l${i}`, 'list_directory', { path: '.' }));
        mock = installMockLumo([...work(), ...again, say('somma.txt: dice 4, ma 1 + 2 fa 3'), say('Fatto: 3.')]);
        const a = await agent();
        expect(await a.run('Somma i numeri', () => {})).toBe('Fatto: 3.');
        expect(a.turns.some((t) => t.content.includes('1 + 2 fa 3'))).toBe(true);
    });

    it('asks the person nothing: a reviewer or a chooser in a loop would leave finished work waiting (31/12/2026)', async () => {
        const again = (id: string) => Array.from({ length: 4 }, (_, i) => call(`${id}${i}`, 'list_directory', { path: '.' }));
        const correction = call('d', 'write_file', { file_path: 'somma.txt', content: '3' });
        mock = installMockLumo([...work(), ...again('r'), say('somma.txt: dice 4, ma 1 + 2 fa 3'), correction, say('Fatto: 3.'), ...again('s'), say('KEEP_B')]);
        const asked: string[] = [];
        const a = new Agent({ api: await LumoApi.fromStoredSession(), cwd, model: 'lumo-max', reasoning: false, mode: 'yolo', webSearch: false, images: false, clientType: 'frontend', confirmContinue: async (why) => (asked.push(why), true) });
        const names: string[] = [];
        expect(await a.run('Somma i numeri', (e) => e.type === 'subagent' && names.push(e.name))).toBe('Fatto: 3.');
        expect(new Set(names)).toEqual(new Set(['review', 'compare']));
        expect(asked).toEqual([]);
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

    it('holds the corrections and the choice to what the request asks (27/12/2026: true points nobody had asked for spoiled good work)', () => {
        const note = reviewNote('1. A dict is accepted too.', '[lumo-cli:');
        expect(note).toContain('1. A dict is accepted too.');
        expect(note).toMatch(/true but goes beyond the request: leave the work as it is/);
        expect(note).toMatch(/there before your work .* stays exactly as it was/);
        expect(compareBrief('fix it', { A: 'a', B: 'b' })).toMatch(/the request did not ask for it, that is a fault of that version/);
    });

    it('does not show the chooser where the live project is: it already has the corrections (29/12/2026: B was taken for the original)', () => {
        const brief = compareBrief('fix it', { A: 'see /home/u/shop/a.md and /home/u/shop.', B: 'see /home/u/shop/b.md, not /home/u/shopping' }, '/home/u/shop');
        expect(brief).toContain('see ./a.md and ..');
        expect(brief).toContain('see ./b.md, not /home/u/shopping');
        expect(brief).toContain('without installed packages');
        expect(brief.replace('/home/u/shopping', '')).not.toContain('/home/u/shop');
    });

    it('reads the choice also when the model rewrites the code', () => {
        expect(['x\nKEEP_A', 'x\n**KEEP_B**', 'x\nKEEP_SAME', 'x\nUSE_B', 'x\nMEGLIO: A', 'x\n保留 B'].map(betterOf)).toEqual(['A', 'B', 'SAME', 'B', 'A', 'B']);
        expect(['non so', '', 'Nothing I checked on the real thing is more correct in A'].map(betterOf)).toEqual([undefined, undefined, undefined]);
    });

    it('takes the "nothing found" code only alone or as the last line (29/12/2026: written in passing, it threw 7 points away)', () => {
        expect(['REVIEW_OK', '**REVIEW_OK**', `${'Checked. '.repeat(60)}\n\nREVIEW_OK`].map(foundNothing)).toEqual([true, true, true]);
        expect(foundNothing(`${'only if none, REVIEW_OK. I have 7. '.repeat(20)}\n1. A wrong total.`)).toBe(false);
    });

    it('gives the reviewer the changed files as they were, and removes them afterwards', async () => {
        mock = installMockLumo([
            call('a', 'read_file', { file_path: 'dati.txt' }),
            call('b', 'edit', { file_path: 'dati.txt', old_string: '1', new_string: '5' }),
            call('c', 'edit', { file_path: 'dati.txt', old_string: '2', new_string: '6' }),
            say('Fatto.'),
            say('REVIEW_OK'),
        ]);
        let dir = '';
        let was = '';
        const run = Agent.prototype.run;
        Agent.prototype.run = async function (this: Agent, p: string, ...rest) {
            dir ||= /are in (\S+), with the same names/.exec(p)?.[1] ?? '';
            if (dir && !was) was = await readFile(join(dir, 'dati.txt'), 'utf8');
            return run.call(this, p, ...rest);
        };
        try {
            expect(await (await agent()).run('Cambia i numeri', () => {})).toBe('Fatto.');
        } finally {
            Agent.prototype.run = run;
        }
        expect(was).toBe('1\n2\n');
        await expect(readdir(dir)).rejects.toThrow();
    });

    it('leaves out an original that a command had already changed, and says which ones are there', async () => {
        const start = (await snapshot(cwd))!;
        const path = join(cwd, 'dati.txt');
        const changes = { created: [], changed: ['dati.txt', 'altro.txt'], deleted: [] };
        expect(await keepOriginals([{ path, before: 'cambiato da un comando' }], changes, start, cwd)).toBeUndefined();
        const kept = (await keepOriginals([{ path, before: '1\n2\n' }, { path, before: '5\n2\n' }], changes, start, cwd))!;
        expect(kept.files).toEqual(['dati.txt']);
        expect(reviewBrief('x', 'y', changes, kept)).toContain(`As they were before this work, dati.txt are in ${kept.dir}`);
        await rm(kept.dir, { recursive: true });
    });

    it('has the reviewer and the choice think as hard as the user chose', async () => {
        const effort = process.env.LUMO_CLI_EFFORT;
        process.env.LUMO_CLI_EFFORT = 'max';
        try {
            mock = installMockLumo([...corrected(), say('KEEP_B')]);
            const a = new Agent({ api: await LumoApi.fromStoredSession(), cwd, model: 'lumo-max', reasoning: true, mode: 'yolo', webSearch: false, images: false, clientType: 'frontend' });
            await a.run('Somma', () => {});
            const sent = mock.requests.filter((r) => r.url.endsWith('/chat/completions')).map((r) => `${r.body.model} ${r.body.reasoning_effort}`);
            expect(sent).toEqual([...Array(4).fill('lumo-max max'), 'lumo-lite max', ...Array(3).fill('lumo-max max'), 'lumo-lite max']);
        } finally {
            if (effort === undefined) delete process.env.LUMO_CLI_EFFORT;
            else process.env.LUMO_CLI_EFFORT = effort;
        }
    });

    it('asks for the review again when it fails, and says so when it fails twice', async () => {
        const broken = () => sse([{ error: { message: 'An error occurred during generation.' } }]);
        const said: string[] = [];
        const listen = (e: { type: string; message?: string }) => e.type === 'notice' && said.push(e.message!);
        mock = installMockLumo([...work(), broken(), say('somma.txt: 1 + 2 fa 3'), say('Fatto: 3.')]);
        expect(await (await agent()).run('Somma', listen)).toBe('Fatto: 3.');
        expect(said.some((m) => m.includes('was not reviewed'))).toBe(false);
        mock.restore();
        await rm(join(cwd, 'somma.txt'));
        mock = installMockLumo([...work(), broken(), broken()]);
        expect(await (await agent()).run('Somma', listen)).toBe('Fatto: 4.');
        expect(said.some((m) => m.includes('was not reviewed'))).toBe(true);
    });

    it('sees deleted files, and reviews a turn that only deletes', async () => {
        const before = (await snapshot(cwd))!;
        await rm(join(cwd, 'dati.txt'));
        const changes = changesSince(before, (await snapshot(cwd))!, cwd);
        expect(changes).toEqual({ created: [], changed: [], deleted: ['dati.txt'] });
        expect(reviewBrief('x', 'y', changes)).toContain('Files deleted: dati.txt');
        await writeFile(join(cwd, 'dati.txt'), '1');
        const echo = (id: string) => call(id, 'run_shell_command', { command: `echo ${id}` });
        mock = installMockLumo([echo('a'), echo('b'), call('c', 'run_shell_command', { command: 'rm dati.txt' }), say('Tolto.'), say('REVIEW_OK')]);
        const seen: string[] = [];
        expect(await (await agent()).run('Togli dati.txt', (e) => e.type === 'subagent' && seen.push(e.name))).toBe('Tolto.');
        expect(seen).toContain('review');
    });

    it('does not read a code inside a sentence as an answer (29/12/2026)', () => {
        expect(['Il totale è errato. Non restituisco REVIEW_OK.', 'REVIEW_OK\n1. Il totale è errato.'].map(foundNothing)).toEqual([false, false]);
        expect(betterOf('A contiene la nota KEEP_A.\nScelta indecidibile.')).toBeUndefined();
        expect(betterOf('KEEP_A\n\nLa A non perde dati.')).toBe('A');
        expect(betterOf('Starting from B I would correct one sentence. KEEP_B.')).toBe('B');
    });

    it('tells created files from changed ones', async () => {
        const before = (await snapshot(cwd))!;
        await writeFile(join(cwd, 'dati.txt'), '1\n2\n3\n');
        await writeFile(join(cwd, 'nuovo.txt'), 'x');
        expect(changesSince(before, (await snapshot(cwd))!, cwd)).toEqual({ created: ['nuovo.txt'], changed: ['dati.txt'], deleted: [] });
    });
});
