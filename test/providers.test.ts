import { createServer, type Server } from 'node:http';
import { mkdir, writeFile } from 'node:fs/promises';
import { mkdtemp } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import { afterEach, beforeEach, describe, expect, it } from 'vitest';

import { Agent } from '../src/agent/agent.js';
import { LumoApi } from '../src/auth/api.js';
import { configDir } from '../src/config.js';
import { providerModels, resolveProvider, setActiveProvider, validate } from '../src/providers/index.js';
import { providerCompletion, toMessages } from '../src/providers/openai.js';
import { tempConfigHome } from './helpers/mock-lumo.js';

let server: Server;
let base = '';
const bodies: any[] = [];
const auth: (string | undefined)[] = [];
let answers: string[][] = [];

const chunk = (o: unknown) => `data: ${JSON.stringify(o)}\n\n`;

beforeEach(async () => {
    await tempConfigHome();
    bodies.length = 0;
    auth.length = 0;
    server = createServer((req, res) => {
        let b = '';
        req.on('data', (d) => (b += d));
        req.on('end', () => {
            auth.push(req.headers.authorization);
            if (req.url === '/v1/models') {
                res.writeHead(200, { 'Content-Type': 'application/json' }).end(JSON.stringify({ data: [{ id: 'qwen3:8b', context_length: 32768 }, { id: 'llama3' }] }));
                return;
            }
            if (req.url === '/v1/chat/completions') {
                bodies.push(JSON.parse(b));
                const next = answers.shift();
                if (!next) {
                    res.writeHead(500).end('no more answers');
                    return;
                }
                res.writeHead(200, { 'Content-Type': 'text/event-stream' });
                for (const line of next) res.write(line);
                res.end('data: [DONE]\n\n');
                return;
            }
            res.writeHead(401).end('{"error":"bad key"}');
        });
    });
    await new Promise<void>((r) => server.listen(0, '127.0.0.1', r));
    base = `http://127.0.0.1:${(server.address() as { port: number }).port}/v1`;
});
afterEach(() => {
    server.close();
    setActiveProvider(undefined);
});

describe('other OpenAI-compatible services', () => {
    it('presets, providers.json and keys from the environment', async () => {
        expect((await resolveProvider({ provider: 'openrouter', model: 'x/y' }, { OPENROUTER_API_KEY: 'k1' })).key).toBe('k1');
        await mkdir(configDir(), { recursive: true });
        await writeFile(join(configDir(), 'providers.json'), JSON.stringify({ local: { base_url: `${base}/`, model: 'qwen3:8b', headers: { 'X-A': '1' } } }));
        const p = await resolveProvider({ provider: 'local' });
        expect(p).toMatchObject({ name: 'local', base_url: base, model: 'qwen3:8b' });
        await expect(resolveProvider({ provider: 'nope' })).rejects.toThrow(/no provider "nope"/);
        await expect(resolveProvider({ provider: 'openai' }, {})).rejects.toThrow('no key for openai: set $OPENAI_API_KEY, or save it with: lumo-cli providers set-key openai');
        expect((await resolveProvider({ provider: 'ollama', model: 'qwen3' }, {})).key).toBeUndefined();
        expect(() => validate('x', { base_url: 'ftp://a' })).toThrow(/http or https/);
        expect(() => validate('x', { base_url: 'http://a', extra_body: { tools: [] } })).toThrow(/may not set tools/);
        expect((await providerModels(p)).map((m) => [m.id, m.context_window])).toEqual([
            ['qwen3:8b', 32768],
            ['llama3', undefined],
        ]);
    });

    it('turns become OpenAI messages: tool calls, tool results, images', () => {
        const m = toMessages([
            { role: 'system', content: 'sys' },
            { role: 'user', content: 'guarda', images: [{ id: 'i', data: 'iVBORw0KGgo=' }] },
            { role: 'tool_call', content: JSON.stringify({ id: 'c1', name: 'read_file', arguments: { file_path: 'a' } }) },
            { role: 'tool_result', content: 'testo' },
            { role: 'assistant', content: '' },
            { role: 'assistant', content: 'fatto' },
        ]);
        expect(m).toEqual([
            { role: 'system', content: 'sys' },
            { role: 'user', content: [{ type: 'text', text: 'guarda' }, { type: 'image_url', image_url: { url: 'data:image/png;base64,iVBORw0KGgo=' } }] },
            { role: 'assistant', content: null, tool_calls: [{ id: 'c1', type: 'function', function: { name: 'read_file', arguments: '{"file_path":"a"}' } }] },
            { role: 'tool', tool_call_id: 'c1', content: 'testo' },
            { role: 'assistant', content: 'fatto' },
        ]);
    });

    it('the agent works the same with another service: a tool round, then the answer; no Lumo request', async () => {
        const dir = await mkdtemp(join(tmpdir(), 'prov-'));
        await writeFile(join(dir, 'nota.txt'), 'quarantadue');
        const p = { name: 'local', base_url: base, model: 'qwen3:8b', key: 'sk-test', extra_body: { temperature: 0 } };
        setActiveProvider(p);
        answers = [
            [
                chunk({ model: 'qwen3:8b', choices: [{ delta: { tool_calls: [{ index: 0, id: 't1', type: 'function', function: { name: 'read_file', arguments: '{"file_' } }] } }] }),
                chunk({ choices: [{ delta: { tool_calls: [{ index: 0, function: { arguments: 'path":"nota.txt"}' } }] }, finish_reason: 'tool_calls' }] }),
            ],
            [chunk({ choices: [{ delta: { reasoning_content: 'leggo' } }] }), chunk({ choices: [{ delta: { content: 'Dice quarantadue.' } }] }), chunk({ choices: [], usage: { prompt_tokens: 50, completion_tokens: 4 } })],
        ];
        const lumoFetch: string[] = [];
        const agent = new Agent({
            api: await LumoApi.fromStoredSession(),
            cwd: dir,
            model: 'lumo-max',
            reasoning: false,
            mode: 'ask',
            webSearch: true,
            images: false,
            clientType: 'frontend',
            completer: providerCompletion(p),
        });
        const text = await agent.run('cosa dice nota.txt?', (e) => {
            if (e.type === 'error') lumoFetch.push(e.message);
        });
        expect(text).toBe('Dice quarantadue.');
        expect(lumoFetch).toEqual([]);
        expect(bodies).toHaveLength(2);
        expect(bodies[0]).toMatchObject({ model: 'qwen3:8b', stream: true, temperature: 0 });
        expect(bodies[0].tools.map((t: any) => t.function.name)).toContain('read_file');
        expect(Object.keys(bodies[0]).sort()).toEqual(['messages', 'model', 'stream', 'stream_options', 'temperature', 'tools']);
        expect(bodies[1].messages.slice(-2)).toEqual([
            { role: 'assistant', content: null, tool_calls: [{ id: 't1', type: 'function', function: { name: 'read_file', arguments: '{"file_path":"nota.txt"}' } }] },
            { role: 'tool', tool_call_id: 't1', content: expect.stringContaining('quarantadue') },
        ]);
        expect(auth.every((a) => a === 'Bearer sk-test')).toBe(true);
        await expect((await LumoApi.fromStoredSession()).request('ai/v1/limits')).rejects.toThrow('limits is a Lumo feature: not available with --provider local');
    });

    it('an HTTP error from the service says which service and what to check', async () => {
        const complete = providerCompletion({ name: 'local', base_url: `${base}/nope`, model: 'm' });
        await expect(complete(null as never, [{ role: 'user', content: 'x' }], { model: 'lumo-max', reasoning: false, serverTools: [], clientTools: [], clientType: 'frontend' }, () => undefined)).rejects.toThrow(
            /^local answered HTTP 401 \(check the key for local\)/
        );
        await expect(providerCompletion({ name: 'local', base_url: base })(null as never, [], { model: 'lumo-max', reasoning: false, serverTools: [], clientTools: [], clientType: 'frontend' }, () => undefined)).rejects.toThrow(/no model for local/);
    });
});
