import { createHash } from 'node:crypto';
import { mkdtempSync } from 'node:fs';
import { createServer, type IncomingMessage, type Server } from 'node:http';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StreamableHTTPServerTransport } from '@modelcontextprotocol/sdk/server/streamableHttp.js';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { z } from 'zod';

import { Agent, ENABLE_TOOLS_DEFINITION, SEARCH_TOOLS_DEFINITION } from '../src/agent/agent.js';
import { McpHub, mcpLogin, type McpServerConfig } from '../src/agent/mcp.js';
import { forgetAuth, hasTokens } from '../src/agent/mcp-oauth.js';
import type { LocalTool } from '../src/agent/tools/types.js';
import { LumoApi } from '../src/auth/api.js';
import { saveSession } from '../src/auth/session.js';
import { installMockLumo, sse, tempConfigHome } from './helpers/mock-lumo.js';

let server: Server;
let base: string;
const TOKEN = 'tok-123';
let verifier = '';

function body(req: IncomingMessage): Promise<string> {
    return new Promise((r) => {
        let b = '';
        req.on('data', (d) => (b += d));
        req.on('end', () => r(b));
    });
}

/** A small OAuth authorization server + an MCP server that needs its token. */
async function startServer(): Promise<void> {
    server = createServer(async (req, res) => {
        const url = new URL(req.url ?? '/', base);
        const json = (o: unknown, status = 200) => res.writeHead(status, { 'Content-Type': 'application/json' }).end(JSON.stringify(o));
        if (url.pathname.startsWith('/.well-known/oauth-protected-resource')) return json({ resource: `${base}/mcp`, authorization_servers: [base] });
        if (url.pathname.startsWith('/.well-known/oauth-authorization-server') || url.pathname.startsWith('/.well-known/openid-configuration'))
            return json({
                issuer: base,
                authorization_endpoint: `${base}/authorize`,
                token_endpoint: `${base}/token`,
                registration_endpoint: `${base}/register`,
                response_types_supported: ['code'],
                code_challenge_methods_supported: ['S256'],
                grant_types_supported: ['authorization_code', 'refresh_token'],
                token_endpoint_auth_methods_supported: ['none'],
            });
        if (url.pathname === '/register') {
            const meta = JSON.parse(await body(req));
            return json({ ...meta, client_id: 'client-1' }, 201);
        }
        if (url.pathname === '/authorize') {
            // The "browser": the user signs in and is sent back with a code.
            verifier = url.searchParams.get('code_challenge') ?? '';
            const back = new URL(url.searchParams.get('redirect_uri')!);
            back.searchParams.set('code', 'code-1');
            back.searchParams.set('state', url.searchParams.get('state') ?? '');
            return res.writeHead(302, { Location: back.href }).end();
        }
        if (url.pathname === '/token') {
            const form = new URLSearchParams(await body(req));
            const challenge = createHash('sha256').update(form.get('code_verifier') ?? '').digest('base64url');
            if (form.get('code') !== 'code-1' || challenge !== verifier) return json({ error: 'invalid_grant' }, 400);
            return json({ access_token: TOKEN, token_type: 'Bearer', expires_in: 3600, refresh_token: 'r-1' });
        }
        if (url.pathname === '/mcp') {
            if (req.headers.authorization !== `Bearer ${TOKEN}`) {
                return res.writeHead(401, { 'WWW-Authenticate': `Bearer resource_metadata="${base}/.well-known/oauth-protected-resource/mcp"` }).end();
            }
            const mcp = new McpServer({ name: 'fake', version: '1.0.0' });
            mcp.tool('list_issues', 'List the issues of a repository', { repo: z.string() }, async ({ repo }) => ({ content: [{ type: 'text', text: `issues of ${repo}: #1` }] }));
            const transport = new StreamableHTTPServerTransport({ sessionIdGenerator: undefined });
            await mcp.connect(transport);
            const parsed = req.method === 'POST' ? JSON.parse(await body(req)) : undefined;
            return transport.handleRequest(req, res, parsed);
        }
        res.writeHead(404).end();
    });
    await new Promise<void>((r) => server.listen(0, '127.0.0.1', r));
    base = `http://127.0.0.1:${(server.address() as { port: number }).port}`;
}

beforeEach(async () => {
    await tempConfigHome();
    process.env.LUMO_CLI_SESSION_STORE = 'file';
    await startServer();
});
afterEach(() => server.close());

describe('MCP OAuth', () => {
    it('a session without sign-in reports it; login signs in through the browser redirect; then the tools work', async () => {
        const redirectPort = 40000 + Math.floor(Math.random() * 20000);
        const config: McpServerConfig = { type: 'http', url: `${base}/mcp`, oauth: { redirectPort } };

        const before = await McpHub.connect({ gh: config }, process.cwd());
        expect(before.status[0]).toMatchObject({ ok: false, error: 'needs sign-in: lumo-cli mcp login gh' });

        let shown = '';
        const res = await mcpLogin('gh', config, process.cwd(), async (url) => {
            shown = url.href;
            await fetch(url); // the browser: follows the redirect to the loopback callback
        });
        expect(shown).toContain(`${base}/authorize?`);
        expect(shown).toContain('code_challenge_method=S256');
        expect(res).toEqual({ tools: 1, already: false });
        expect(await hasTokens('gh')).toBe(true);

        const hub = await McpHub.connect({ gh: config }, process.cwd());
        expect(hub.status[0]).toMatchObject({ ok: true, tools: ['list_issues'] });
        const out = await hub.tools[0]!.run({ repo: 'a/b' }, { cwd: process.cwd() });
        expect(out.content).toBe('issues of a/b: #1');
        await hub.close();

        expect(await mcpLogin('gh', config, process.cwd(), () => undefined)).toEqual({ tools: 1, already: true });
        await forgetAuth('gh');
        expect(await hasTokens('gh')).toBe(false);
    });
});

describe('deferred tools', () => {
    it('are not sent until Lumo searches and enables them', async () => {
        await saveSession({ uid: 'u', accessToken: 'a', refreshToken: 'r', expiresAt: new Date(Date.now() + 3600e3).toISOString(), createdAt: 'x' });
        const tool = (name: string, description: string): LocalTool => ({
            readOnly: true,
            deferred: true,
            definition: { type: 'function', function: { name, description, parameters: { type: 'object', properties: { q: { type: 'string' } } } } },
            describe: () => name,
            run: async () => ({ content: `${name} ran` }),
        });
        const mock = installMockLumo([
            sse([{ choices: [{ delta: { tool_calls: [{ index: 0, id: 'c1', type: 'function', function: { name: 'search_tools', arguments: '{"query":"slack message"}' } }] } }] }]),
            sse([{ choices: [{ delta: { tool_calls: [{ index: 0, id: 'c2', type: 'function', function: { name: 'enable_tools', arguments: '{"names":["mcp__slack__post"]}' } }] } }] }]),
            sse([{ choices: [{ delta: { tool_calls: [{ index: 0, id: 'c3', type: 'function', function: { name: 'mcp__slack__post', arguments: '{"q":"x"}' } }] } }] }]),
            sse([{ choices: [{ delta: { content: 'fatto' }, finish_reason: 'stop' }] }]),
        ]);
        try {
            const agent = new Agent({
                api: await LumoApi.fromStoredSession(),
                cwd: mkdtempSync(join(tmpdir(), 'lumo-test-')), // an empty folder: lumo-cli looks through it before working
                model: 'lumo-lite',
                reasoning: false,
                mode: 'yolo',
                webSearch: false,
                images: false,
                clientType: 'frontend',
                extraTools: [tool('mcp__slack__post', 'Post a message to a Slack channel'), tool('mcp__gh__list_issues', 'List GitHub issues')],
            });
            const results: string[] = [];
            await agent.run('scrivi su slack', (e) => {
                if (e.type === 'tool_result') results.push(e.content);
            });
            const names = (i: number) => (mock.requests.filter((r) => r.url.endsWith("/chat/completions"))[i]!.body.tools ?? []).map((t: any) => t.function?.name ?? t.name);
            expect(names(0)).toContain(SEARCH_TOOLS_DEFINITION.function.name);
            expect(names(0)).toContain(ENABLE_TOOLS_DEFINITION.function.name);
            expect(names(0)).not.toContain('mcp__slack__post');
            expect(results[0]).toMatch(/^mcp__slack__post: Post a message/);
            expect(results[0]).not.toContain('list_issues');
            expect(names(2)).toContain('mcp__slack__post');
            expect(names(2)).not.toContain('mcp__gh__list_issues');
            expect(results[2]).toBe('mcp__slack__post ran');
        } finally {
            mock.restore();
        }
    });
});
