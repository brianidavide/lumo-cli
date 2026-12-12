/**
 * Feeds our stream-json output to Reasonance's real `claude-stream-json` parser, when the
 * Reasonance sources are available locally (REASONANCE_SRC, default /workspace/RSNNC/reasonance).
 */
import { existsSync } from 'node:fs';
import { join } from 'node:path';

import { describe, expect, it } from 'vitest';

import type { AgentEvent } from '../src/agent/agent.js';
import { StreamJsonEmitter } from '../src/output/stream-json.js';

const SRC = process.env.REASONANCE_SRC ?? '/workspace/RSNNC/reasonance';
const PARSER = join(SRC, 'packages/transport-contract/src/stream-json.ts');

describe.skipIf(!existsSync(PARSER))('Reasonance claude-stream-json compatibility', () => {
    it('produces text, thinking, tool_use, tool_result, usage and done events', async () => {
        const { StreamJsonParser } = (await import(PARSER)) as { StreamJsonParser: new (id: string) => { push(l: string): any[] } };

        const lines: string[] = [];
        const emitter = new StreamJsonEmitter((o) => lines.push(JSON.stringify(o)), 'sess-1234-abcd', 128000);
        emitter.init({ model: 'lumo-max', cwd: '/tmp', tools: ['read_file'], permissionMode: 'bypassPermissions' });

        const script: AgentEvent[] = [
            { type: 'round_start', round: 1 },
            { type: 'reasoning', text: 'penso' },
            { type: 'text', text: 'Leggo ' },
            { type: 'text', text: 'il file.' },
            { type: 'usage', usage: { prompt_tokens: 120, completion_tokens: 8 } },
            { type: 'text_end' },
            { type: 'tool_use', id: 'call_1', name: 'read_file', input: { file_path: 'a.txt' }, local: true },
            { type: 'tool_result', id: 'call_1', content: '1\tciao', isError: false },
            { type: 'round_start', round: 2 },
            { type: 'tool_use', id: 's1', name: 'web_search', input: { query: 'x' }, local: false },
            { type: 'tool_result', id: 's1', content: 'risultati', isError: false },
            { type: 'text', text: 'Il file dice ciao.' },
            { type: 'usage', usage: { prompt_tokens: 150, completion_tokens: 6 } },
            { type: 'text_end' },
            { type: 'turn_end', text: 'Il file dice ciao.', rounds: 2, isError: false },
        ];
        for (const e of script) emitter.handle(e);

        const parser = new StreamJsonParser('sess');
        const events = lines.flatMap((l) => parser.push(l));
        const types = events.map((e) => e.type);

        expect(types[0]).toBe('model');
        const text = events.filter((e) => e.type === 'text').map((e) => e.text).join('');
        expect(text).toBe('Leggo il file.Il file dice ciao.');
        expect(events.filter((e) => e.type === 'thinking').map((e) => e.text).join('')).toBe('penso');
        expect(events.filter((e) => e.type === 'tool_use').map((e) => [e.toolUseId, e.toolName, e.input])).toEqual([
            ['call_1', 'read_file', { file_path: 'a.txt' }],
            ['s1', 'web_search', { query: 'x' }],
        ]);
        expect(events.filter((e) => e.type === 'tool_result').map((e) => [e.toolUseId, e.output, e.isError])).toEqual([
            ['call_1', '1\tciao', false],
            ['s1', 'risultati', false],
        ]);
        const usage = events.find((e) => e.type === 'usage');
        expect(usage).toMatchObject({ inputTokens: 150, outputTokens: 6, contextTokens: 150, contextWindow: 128000 });
        expect(types.at(-1)).toBe('done');
        expect(events.at(-1)).toMatchObject({ status: 'ok' });
        // Every text block closes.
        expect(events.filter((e) => e.type === 'text' && e.done).length).toBeGreaterThanOrEqual(2);
    });

    it('reports a failed turn as error + done(error)', async () => {
        const { StreamJsonParser } = (await import(PARSER)) as { StreamJsonParser: new (id: string) => { push(l: string): any[] } };
        const lines: string[] = [];
        const emitter = new StreamJsonEmitter((o) => lines.push(JSON.stringify(o)), 'sess-x');
        emitter.handle({ type: 'round_start', round: 1 });
        emitter.handle({ type: 'error', code: 'rejected', message: 'limite' });
        emitter.handle({ type: 'turn_end', text: 'limite raggiunto', rounds: 1, isError: true });
        const parser = new StreamJsonParser('s');
        const events = lines.flatMap((l) => parser.push(l));
        expect(events.find((e) => e.type === 'error')).toMatchObject({ message: 'limite raggiunto' });
        expect(events.at(-1)).toMatchObject({ type: 'done', status: 'error' });
    });
});

describe.skipIf(!existsSync(PARSER))('Lumo quota → Reasonance status', () => {
    it('stays silent while quota is fine and warns when it runs low', async () => {
        const { StreamJsonParser } = (await import(PARSER)) as { StreamJsonParser: new (id: string) => { push(l: string): any[] } };
        const run = (max: number) => {
            const lines: string[] = [];
            const emitter = new StreamJsonEmitter((o) => lines.push(JSON.stringify(o)), 'sess-q');
            emitter.handle({ type: 'usage', usage: { applied_limit_category: 'max', remaining_limits: { max, lite: 1000 } } });
            const parser = new StreamJsonParser('q');
            return lines.flatMap((l) => parser.push(l)).filter((e) => e.type === 'status');
        };
        expect(run(986)).toEqual([]);
        expect(run(3)).toHaveLength(1);
    });
});
