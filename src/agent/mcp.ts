/**
 * MCP servers (Model Context Protocol) as extra client tools, configured with Claude Code's
 * schema: {"mcpServers": {"name": {"command", "args", "env", "cwd"} | {"type": "http"|"sse", "url", "headers"}}}.
 * Tools are exposed as `mcp__<server>__<tool>`, the names Claude Code uses (and Reasonance expects).
 *
 * Sources: ~/.config/lumo-cli/mcp.json, then each --mcp-config (file path or inline JSON).
 * Note: tool definitions travel to Proton outside the encrypted turns, as for every client tool.
 */
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { SSEClientTransport } from '@modelcontextprotocol/sdk/client/sse.js';
import { StdioClientTransport } from '@modelcontextprotocol/sdk/client/stdio.js';
import { StreamableHTTPClientTransport } from '@modelcontextprotocol/sdk/client/streamableHttp.js';

import { UnauthorizedError } from '@modelcontextprotocol/sdk/client/auth.js';

import { configDir, CLI_VERSION } from '../config.js';
import { DEFAULT_REDIRECT_PORT, LumoOAuthProvider, NeedsLoginError, waitForCode, type OAuthOptions } from './mcp-oauth.js';
import { truncate, type LocalTool } from './tools/types.js';

interface Common {
    /** Results are not treated as outside content (no re-confirmation in yolo/auto-edit). */
    trusted?: boolean;
    /** Only these tools of the server (by the server's names), when set. */
    tools?: string[];
    /** Leave out these tools. */
    excludeTools?: string[];
    /** true: the tools are offered to Lumo only after it looks them up (search_tools); false: always offered. */
    defer?: boolean;
}
export interface StdioServerConfig extends Common {
    type?: 'stdio';
    command: string;
    args?: string[];
    env?: Record<string, string>;
    cwd?: string;
}
export interface RemoteServerConfig extends Common {
    type: 'http' | 'sse';
    url: string;
    headers?: Record<string, string>;
    /** OAuth settings, when the defaults (dynamic registration, port 33418) do not fit the server. */
    oauth?: OAuthOptions;
}
export type McpServerConfig = StdioServerConfig | RemoteServerConfig;

export interface McpServerStatus {
    name: string;
    ok: boolean;
    tools: string[];
    error?: string;
}

const CONNECT_TIMEOUT_MS = 30_000;
/** Above this many characters of MCP tool definitions, tools are looked up instead of all sent. */
export const DEFER_CHARS = Number(process.env.LUMO_CLI_MCP_DEFER_CHARS ?? 12_000);
const CALL_TIMEOUT_MS = 5 * 60_000;

export function personalMcpFile(): string {
    return join(configDir(), 'mcp.json');
}

function expand(value: string, vars: Record<string, string>): string {
    return value.replace(/\$\{([A-Za-z_][A-Za-z0-9_]*)(?::-([^}]*))?\}/g, (_m, k: string, def?: string) => vars[k] ?? process.env[k] ?? def ?? '');
}

function expandConfig(c: McpServerConfig, vars: Record<string, string>): McpServerConfig {
    if ('url' in c) {
        return {
            ...c,
            url: expand(c.url, vars),
            ...(c.headers ? { headers: Object.fromEntries(Object.entries(c.headers).map(([k, v]) => [k, expand(v, vars)])) } : {}),
        };
    }
    const s = c as StdioServerConfig;
    return {
        ...s,
        command: expand(s.command, vars),
        ...(s.args ? { args: s.args.map((a) => expand(a, vars)) } : {}),
        ...(s.env ? { env: Object.fromEntries(Object.entries(s.env).map(([k, v]) => [k, expand(v, vars)])) } : {}),
        ...(s.cwd ? { cwd: expand(s.cwd, vars) } : {}),
    };
}

/** Parse one config (file content or inline JSON). Accepts {"mcpServers": {...}} or the bare map. */
export function parseMcpConfig(text: string, vars: Record<string, string> = {}): Record<string, McpServerConfig> {
    const data = JSON.parse(text) as Record<string, unknown>;
    const servers = (data.mcpServers ?? data) as Record<string, unknown>;
    const out: Record<string, McpServerConfig> = {};
    for (const [name, raw] of Object.entries(servers)) {
        if (!raw || typeof raw !== 'object') continue;
        const c = raw as Record<string, unknown>;
        if (c.disabled === true) continue;
        const strings = (v: unknown) => (Array.isArray(v) ? v.map(String) : undefined);
        const trusted = {
            ...(c.trusted === true ? { trusted: true } : {}),
            ...(strings(c.tools) ? { tools: strings(c.tools)! } : {}),
            ...(strings(c.excludeTools) ? { excludeTools: strings(c.excludeTools)! } : {}),
            ...(typeof c.defer === 'boolean' ? { defer: c.defer } : {}),
        };
        if (typeof c.url === 'string' && c.type !== 'stdio') {
            const oauth = c.oauth && typeof c.oauth === 'object' ? (c.oauth as OAuthOptions) : undefined;
            out[name] = expandConfig(
                { type: c.type === 'sse' ? 'sse' : 'http', url: c.url, ...(c.headers ? { headers: c.headers as Record<string, string> } : {}), ...(oauth ? { oauth } : {}), ...trusted },
                vars
            );
        } else if (typeof c.command === 'string') {
            out[name] = expandConfig(
                {
                    command: c.command,
                    ...(Array.isArray(c.args) ? { args: c.args.map(String) } : {}),
                    ...(c.env && typeof c.env === 'object' ? { env: c.env as Record<string, string> } : {}),
                    ...(typeof c.cwd === 'string' ? { cwd: c.cwd } : {}),
                    ...trusted,
                },
                vars
            );
        }
    }
    return out;
}

/** Personal file, then each --mcp-config in order (later ones win on a name clash). */
export async function loadMcpConfigs(args: string[], cwd: string, includePersonal = true): Promise<Record<string, McpServerConfig>> {
    const all: Record<string, McpServerConfig> = {};
    const personal = includePersonal ? await readFile(personalMcpFile(), 'utf8').catch(() => undefined) : undefined;
    if (personal) Object.assign(all, parseMcpConfig(personal));
    for (const a of args) {
        const text = a.trim().startsWith('{') ? a : await readFile(join(cwd, a), 'utf8').catch(() => readFile(a, 'utf8'));
        Object.assign(all, parseMcpConfig(text));
    }
    return all;
}

/** Save a server in the personal config (`lumo-cli mcp add`). */
export async function addPersonalServer(name: string, config: McpServerConfig): Promise<void> {
    const file = personalMcpFile();
    const data = JSON.parse(await readFile(file, 'utf8').catch(() => '{"mcpServers":{}}')) as { mcpServers?: Record<string, unknown> };
    data.mcpServers = { ...(data.mcpServers ?? {}), [name]: config };
    await mkdir(configDir(), { recursive: true, mode: 0o700 });
    await writeFile(file, `${JSON.stringify(data, null, 2)}\n`, { mode: 0o600 });
}

export async function removePersonalServer(name: string): Promise<boolean> {
    const file = personalMcpFile();
    const data = JSON.parse(await readFile(file, 'utf8').catch(() => '{"mcpServers":{}}')) as { mcpServers?: Record<string, unknown> };
    if (!data.mcpServers?.[name]) return false;
    delete data.mcpServers[name];
    await writeFile(file, `${JSON.stringify(data, null, 2)}\n`, { mode: 0o600 });
    return true;
}

const safeName = (s: string) => s.replace(/[^a-zA-Z0-9_-]/g, '_');

interface McpContentItem {
    type: string;
    text?: string;
    mimeType?: string;
    data?: string;
    resource?: { uri?: string; text?: string; mimeType?: string };
    uri?: string;
    name?: string;
}

/** MCP tool result → text for Lumo; images are also saved under ./lumo-images and passed on for Lumo to see. */
async function resultText(
    content: McpContentItem[],
    cwd: string,
    structured?: unknown,
    images: { data: string; mimeType: string }[] = []
): Promise<string> {
    const parts: string[] = [];
    for (const item of content) {
        if (item.type === 'text' && typeof item.text === 'string') parts.push(item.text);
        else if ((item.type === 'image' || item.type === 'audio') && item.data) {
            const ext = (item.mimeType ?? 'image/png').split('/')[1]?.replace('jpeg', 'jpg') ?? 'bin';
            const dir = join(cwd, 'lumo-images');
            await mkdir(dir, { recursive: true });
            const file = join(dir, `mcp-${new Date().toISOString().replace(/[:.]/g, '-')}.${ext}`);
            await writeFile(file, Buffer.from(item.data, 'base64'));
            if (item.type === 'image') images.push({ data: item.data, mimeType: item.mimeType ?? 'image/png' });
            parts.push(`[${item.type} saved to ${file}${item.type === 'image' ? ', attached for you to look at' : ''}]`);
        } else if (item.type === 'resource' && item.resource) {
            parts.push(item.resource.text ?? `[resource ${item.resource.uri ?? ''}]`);
        } else if (item.type === 'resource_link') {
            parts.push(`[resource ${item.name ?? ''} ${item.uri ?? ''}]`);
        }
    }
    if (!parts.length && structured !== undefined) parts.push(JSON.stringify(structured));
    return parts.join('\n') || '(no output)';
}

/** What Lumo is told when a server is gone for good: say so, do not work around it. */
export function deadServerMessage(name: string, why: string): string {
    return (
        `The MCP server "${name}" has stopped (${why}) and lumo-cli could not restart it: its tools are unavailable ` +
        'for the rest of this session. Do not try to replace it: do not kill or start processes to bring it back, do not ' +
        'write your own client or driver for what it did. Finish what you can without it, then tell the user plainly ' +
        'which part could not be done because the server stopped; restarting lumo-cli (resume with -r) brings it back.'
    );
}

interface Server {
    name: string;
    config: McpServerConfig;
    cwd: string;
    client?: Client;
    /** The connection closed (process exited, network dropped). */
    closed: boolean;
    /** A restart was tried and failed: no more attempts in this session. */
    gone?: string;
}

/** Connected MCP servers and their tools, as LocalTools. */
export class McpHub {
    private servers = new Map<string, Server>();
    readonly tools: LocalTool[] = [];
    readonly status: McpServerStatus[] = [];

    static async connect(configs: Record<string, McpServerConfig>, cwd: string): Promise<McpHub> {
        const hub = new McpHub();
        await Promise.all(Object.entries(configs).map(([name, c]) => hub.add(name, c, cwd)));
        hub.status.sort((a, b) => a.name.localeCompare(b.name));
        hub.deferIfLarge();
        return hub;
    }

    /**
     * Many MCP tools fill the context and, since tool definitions travel outside the encrypted turns,
     * tell Proton which services are connected. Over DEFER_CHARS of definitions, the tools of servers
     * that did not choose (`defer` unset) are offered only after Lumo looks them up (search_tools).
     */
    private deferIfLarge(): void {
        const size = this.tools.reduce((n, t) => n + JSON.stringify(t.definition).length, 0);
        if (size <= DEFER_CHARS) return;
        for (const t of this.tools) if (t.deferred === undefined) t.deferred = true;
    }

    /** Connect (or reconnect) a server; returns its tool list. */
    private async open(server: Server): Promise<Awaited<ReturnType<Client['listTools']>>['tools']> {
        const client = new Client({ name: 'lumo-cli', version: CLI_VERSION });
        try {
            const transport = makeTransport(server.name, server.config, server.cwd);
            try {
                await withTimeout(client.connect(transport), CONNECT_TIMEOUT_MS, `connecting to ${server.name}`);
            } catch (error) {
                if (error instanceof UnauthorizedError || error instanceof NeedsLoginError) throw new NeedsLoginError(server.name);
                throw error;
            }
            const listed = await withTimeout(client.listTools(), CONNECT_TIMEOUT_MS, `listing tools of ${server.name}`);
            client.onclose = () => {
                if (server.client === client) server.closed = true;
            };
            server.client = client;
            server.closed = false;
            return listed.tools;
        } catch (error) {
            await client.close().catch(() => undefined);
            throw error;
        }
    }

    /**
     * The client to call, restarting the server once if its connection closed. Returns a note for
     * Lumo when it was restarted (its state, such as open pages, is lost), or throws the message
     * that it is gone.
     */
    private async live(server: Server): Promise<{ client: Client; note?: string }> {
        if (server.gone) throw new Error(server.gone);
        if (server.client && !server.closed) return { client: server.client };
        await server.client?.close().catch(() => undefined);
        try {
            await this.open(server);
            return {
                client: server.client!,
                note: `[lumo-cli: the MCP server "${server.name}" had stopped and was restarted. What it held before (open pages, sessions, selections) is lost: check the state before going on.]`,
            };
        } catch (error) {
            server.gone = deadServerMessage(server.name, `restart failed: ${(error as Error).message}`);
            const st = this.status.find((x) => x.name === server.name);
            if (st) Object.assign(st, { ok: false, error: 'stopped during the session' });
            throw new Error(server.gone);
        }
    }

    private async add(name: string, config: McpServerConfig, cwd: string): Promise<void> {
        const server: Server = { name, config, cwd, closed: false };
        try {
            const listed = await this.open(server);
            this.servers.set(name, server);
            const names: string[] = [];
            const keep = (tool: string) => (!config.tools || config.tools.includes(tool)) && !config.excludeTools?.includes(tool);
            for (const t of listed) {
                if (!keep(t.name)) continue;
                const full = `mcp__${safeName(name)}__${safeName(t.name)}`.slice(0, 64);
                names.push(t.name);
                const readOnly = t.annotations?.readOnlyHint === true;
                this.tools.push({
                    readOnly,
                    exec: !readOnly,
                    external: !config.trusted,
                    ...(config.defer !== undefined ? { deferred: config.defer } : {}),
                    definition: {
                        type: 'function',
                        function: {
                            name: full,
                            description: `${t.description ?? t.title ?? t.name} (MCP server "${name}")`.slice(0, 2000),
                            parameters: (t.inputSchema ?? { type: 'object', properties: {} }) as Record<string, unknown> as never,
                        },
                    },
                    describe: (a) => `${name}: ${t.name}${Object.keys(a).length ? ` ${truncate(JSON.stringify(a), 120)}` : ''}`,
                    run: async (args, ctx) => {
                        let live: { client: Client; note?: string };
                        try {
                            live = await this.live(server);
                        } catch (error) {
                            return { content: (error as Error).message, isError: true };
                        }
                        try {
                            const res = await live.client.callTool({ name: t.name, arguments: args }, undefined, {
                                timeout: CALL_TIMEOUT_MS,
                                ...(ctx.signal ? { signal: ctx.signal } : {}),
                            });
                            const images: { data: string; mimeType: string }[] = [];
                            const text = await resultText((res.content ?? []) as McpContentItem[], ctx.cwd, res.structuredContent, images);
                            const body = live.note ? `${live.note}\n\n${text}` : text;
                            return { content: truncate(body, 30_000), ...(res.isError ? { isError: true } : {}), ...(images.length ? { images } : {}) };
                        } catch (error) {
                            // The process died during the call: the next call restarts it (once).
                            if (server.closed || /not connected|connection closed/i.test((error as Error).message)) {
                                server.closed = true;
                                return {
                                    content: `MCP error (${name}/${t.name}): the server stopped during this call (${(error as Error).message}). lumo-cli will try to restart it once at the next call to one of its tools; if that fails it stays unavailable.`,
                                    isError: true,
                                };
                            }
                            return { content: `MCP error (${name}/${t.name}): ${(error as Error).message}`, isError: true };
                        }
                    },
                });
            }
            this.status.push({ name, ok: true, tools: names });
        } catch (error) {
            this.status.push({ name, ok: false, tools: [], error: (error as Error).message });
        }
    }

    async close(): Promise<void> {
        const all = [...this.servers.values()];
        this.servers.clear();
        await Promise.all(all.map((s) => s.client?.close().catch(() => undefined)));
    }
}

function makeTransport(name: string, config: McpServerConfig, cwd: string, provider?: LumoOAuthProvider) {
    if ('url' in config) {
        const opts = { requestInit: { headers: config.headers ?? {} }, authProvider: provider ?? new LumoOAuthProvider(name, config.oauth) };
        return config.type === 'sse' ? new SSEClientTransport(new URL(config.url), opts) : new StreamableHTTPClientTransport(new URL(config.url), opts);
    }
    const s = config as StdioServerConfig;
    return new StdioClientTransport({
        command: s.command,
        args: s.args ?? [],
        env: { ...(process.env as Record<string, string>), ...(s.env ?? {}) },
        cwd: s.cwd ?? cwd,
        stderr: 'ignore',
    });
}

/**
 * `lumo-cli mcp login <name>`: sign in to a remote server in the browser and keep the tokens.
 * Returns the number of tools the server offers once signed in.
 */
export async function mcpLogin(name: string, config: McpServerConfig, cwd: string, show: (url: URL) => void | Promise<void>): Promise<{ tools: number; already: boolean }> {
    if (!('url' in config)) throw new Error(`${name} is a local (stdio) server: it has no sign-in`);
    const port = config.oauth?.redirectPort ?? DEFAULT_REDIRECT_PORT;
    const waiting = waitForCode(port);
    const provider = new LumoOAuthProvider(name, config.oauth, show);
    const first = makeTransport(name, config, cwd, provider);
    const client = new Client({ name: 'lumo-cli', version: CLI_VERSION });
    try {
        await withTimeout(client.connect(first), CONNECT_TIMEOUT_MS, `connecting to ${name}`);
        waiting.close();
        const listed = await client.listTools();
        await client.close();
        return { tools: listed.tools.length, already: true };
    } catch (error) {
        if (!(error instanceof UnauthorizedError)) {
            waiting.close();
            throw error;
        }
    }
    const code = await waiting.code;
    await (first as StreamableHTTPClientTransport | SSEClientTransport).finishAuth(code);
    const again = new Client({ name: 'lumo-cli', version: CLI_VERSION });
    await withTimeout(again.connect(makeTransport(name, config, cwd, provider)), CONNECT_TIMEOUT_MS, `connecting to ${name}`);
    const listed = await again.listTools();
    await again.close();
    return { tools: listed.tools.length, already: false };
}

/** Turn a server in the personal config on or off (`lumo-cli mcp enable|disable`). */
export async function setPersonalServerDisabled(name: string, disabled: boolean): Promise<boolean> {
    const file = personalMcpFile();
    const data = JSON.parse(await readFile(file, 'utf8').catch(() => '{"mcpServers":{}}')) as { mcpServers?: Record<string, Record<string, unknown>> };
    const entry = data.mcpServers?.[name];
    if (!entry) return false;
    if (disabled) entry.disabled = true;
    else delete entry.disabled;
    await writeFile(file, `${JSON.stringify(data, null, 2)}\n`, { mode: 0o600 });
    return true;
}

/** Every server of the personal file, disabled ones too, for `mcp list`. */
export async function personalServers(): Promise<{ name: string; disabled: boolean; config: Record<string, unknown> }[]> {
    const data = JSON.parse(await readFile(personalMcpFile(), 'utf8').catch(() => '{"mcpServers":{}}')) as { mcpServers?: Record<string, Record<string, unknown>> };
    return Object.entries(data.mcpServers ?? {}).map(([name, config]) => ({ name, disabled: config.disabled === true, config }));
}

function withTimeout<T>(p: Promise<T>, ms: number, what: string): Promise<T> {
    let timer: NodeJS.Timeout;
    return Promise.race([
        p.finally(() => clearTimeout(timer)),
        new Promise<never>((_, reject) => {
            timer = setTimeout(() => reject(new Error(`timeout ${what}`)), ms);
            timer.unref();
        }),
    ]);
}
