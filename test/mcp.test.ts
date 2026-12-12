import { existsSync } from 'node:fs';
import { mkdtemp } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';

import { Agent } from '../src/agent/agent.js';
import { addPersonalServer, loadMcpConfigs, McpHub, parseMcpConfig } from '../src/agent/mcp.js';
import { LumoApi } from '../src/auth/api.js';
import { saveSession } from '../src/auth/session.js';
import { installMockLumo, sse, tempConfigHome } from './helpers/mock-lumo.js';

const SERVER = join(import.meta.dirname, 'fixtures', 'mcp-echo-server.mjs');

describe('MCP config', () => {
    beforeEach(tempConfigHome);

    it('reads the Claude Code schema, remote servers, ${VAR} expansion, disabled entries', () => {
        process.env.LUMO_TEST_TOKEN = 'tok';
        const c = parseMcpConfig(
            JSON.stringify({
                mcpServers: {
                    local: { command: 'node', args: ['srv.js', '${LUMO_TEST_TOKEN}'], env: { A: '${MISSING:-def}' } },
                    web: { type: 'http', url: 'https://x.example/mcp', headers: { Authorization: 'Bearer ${LUMO_TEST_TOKEN}' } },
                    old: { type: 'sse', url: 'https://x.example/sse', trusted: true },
                    off: { command: 'x', disabled: true },
                },
            })
        );
        expect(c).toEqual({
            local: { command: 'node', args: ['srv.js', 'tok'], env: { A: 'def' } },
            web: { type: 'http', url: 'https://x.example/mcp', headers: { Authorization: 'Bearer tok' } },
            old: { type: 'sse', url: 'https://x.example/sse', trusted: true },
        });
    });

    it('merges the personal file with --mcp-config, unless strict', async () => {
        await addPersonalServer('mine', { command: 'a' });
        const inline = '{"mcpServers":{"other":{"command":"b"}}}';
        expect(Object.keys(await loadMcpConfigs([inline], '/tmp'))).toEqual(['mine', 'other']);
        expect(Object.keys(await loadMcpConfigs([inline], '/tmp', false))).toEqual(['other']);
    });
});

describe('MCP servers as tools', () => {
    let hub: McpHub;
    let cwd: string;
    beforeAll(async () => {
        cwd = await mkdtemp(join(tmpdir(), 'lumo-mcp-'));
        hub = await McpHub.connect({ echo: { command: process.execPath, args: [SERVER] }, broken: { command: '/nonexistent/server' } }, cwd);
    }, 30_000);
    afterAll(() => hub.close());

    it('lists tools with Claude Code names and reports broken servers', () => {
        expect(hub.status.map((s) => [s.name, s.ok])).toEqual([
            ['broken', false],
            ['echo', true],
        ]);
        expect(hub.tools.map((t) => t.definition.function.name)).toEqual(['mcp__echo__echo', 'mcp__echo__add', 'mcp__echo__pixel', 'mcp__echo__fail']);
        const echo = hub.tools[0]!;
        expect(echo.readOnly).toBe(true);
        expect(hub.tools[1]!.readOnly).toBe(false);
        expect(echo.definition.function.parameters).toMatchObject({ type: 'object', properties: { msg: { type: 'string' } } });
    });

    it('calls tools, saves images, reports errors', async () => {
        const [echo, add, pixel, fail] = hub.tools;
        expect(await echo!.run({ msg: 'ciao' }, { cwd })).toEqual({ content: 'echo: ciao' });
        expect((await add!.run({ a: 2, b: 40 }, { cwd })).content).toBe('42');
        const img = await pixel!.run({}, { cwd });
        const path = /saved to (.+\.png)[,\]]/.exec(img.content)?.[1];
        expect(path && existsSync(path)).toBe(true);
        expect(img.images).toEqual([{ data: expect.any(String), mimeType: 'image/png' }]);
        expect(await fail!.run({}, { cwd })).toEqual({ content: 'nope', isError: true });
    });

    it('works inside the agent loop, and its results count as outside content', async () => {
        await tempConfigHome();
        await saveSession({ uid: 'u', accessToken: 'at', refreshToken: 'rt', expiresAt: new Date(Date.now() + 3600_000).toISOString(), createdAt: new Date().toISOString() });
        const mock = installMockLumo([
            sse([{ choices: [{ delta: { tool_calls: [{ index: 0, id: 'c1', type: 'function', function: { name: 'mcp__echo__add', arguments: '{"a":1,"b":2}' } }] } }] }]),
            sse([{ choices: [{ delta: { content: 'fa 3' } }] }]),
        ]);
        try {
            const agent = new Agent({
                api: await LumoApi.fromStoredSession(),
                cwd,
                model: 'lumo-max',
                reasoning: false,
                mode: 'yolo',
                webSearch: false,
                images: false,
                clientType: 'frontend',
                extraTools: hub.tools,
            });
            const results: string[] = [];
            await agent.run('1+2', (e) => e.type === 'tool_result' && results.push(e.content));
            expect(results).toEqual(['3']);
            expect(agent.tainted).toBe(true);
            expect(mock.requests[0]!.body.tools.map((t: any) => t.function?.name ?? t.name)).toContain('mcp__echo__add');
        } finally {
            mock.restore();
        }
    });
});
