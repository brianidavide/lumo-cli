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

import { configDir, CLI_VERSION } from '../config.js';
import { truncate, type LocalTool } from './tools/types.js';

interface Common {
    /** Results are not treated as outside content (no re-confirmation in yolo/auto-edit). */
    trusted?: boolean;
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
}
export type McpServerConfig = StdioServerConfig | RemoteServerConfig;

export interface McpServerStatus {
    name: string;
    ok: boolean;
    tools: string[];
    error?: string;
}

const CONNECT_TIMEOUT_MS = 30_000;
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
        const trusted = c.trusted === true ? { trusted: true } : {};
        if (typeof c.url === 'string' && c.type !== 'stdio') {
            out[name] = expandConfig({ type: c.type === 'sse' ? 'sse' : 'http', url: c.url, ...(c.headers ? { headers: c.headers as Record<string, string> } : {}), ...trusted }, vars);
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

/** Connected MCP servers and their tools, as LocalTools. */
export class McpHub {
    private clients: { name: string; client: Client }[] = [];
    readonly tools: LocalTool[] = [];
    readonly status: McpServerStatus[] = [];

    static async connect(configs: Record<string, McpServerConfig>, cwd: string): Promise<McpHub> {
        const hub = new McpHub();
        await Promise.all(Object.entries(configs).map(([name, c]) => hub.add(name, c, cwd)));
        hub.status.sort((a, b) => a.name.localeCompare(b.name));
        return hub;
    }

    private async add(name: string, config: McpServerConfig, cwd: string): Promise<void> {
        const client = new Client({ name: 'lumo-cli', version: CLI_VERSION });
        try {
            const transport =
                'url' in config
                    ? config.type === 'sse'
                        ? new SSEClientTransport(new URL(config.url), { requestInit: { headers: config.headers ?? {} } })
                        : new StreamableHTTPClientTransport(new URL(config.url), { requestInit: { headers: config.headers ?? {} } })
                    : new StdioClientTransport({
                          command: (config as StdioServerConfig).command,
                          args: (config as StdioServerConfig).args ?? [],
                          env: { ...(process.env as Record<string, string>), ...((config as StdioServerConfig).env ?? {}) },
                          cwd: (config as StdioServerConfig).cwd ?? cwd,
                          stderr: 'ignore',
                      });
            await withTimeout(client.connect(transport), CONNECT_TIMEOUT_MS, `connecting to ${name}`);
            const listed = await withTimeout(client.listTools(), CONNECT_TIMEOUT_MS, `listing tools of ${name}`);
            this.clients.push({ name, client });
            const names: string[] = [];
            for (const t of listed.tools) {
                const full = `mcp__${safeName(name)}__${safeName(t.name)}`.slice(0, 64);
                names.push(t.name);
                const readOnly = t.annotations?.readOnlyHint === true;
                this.tools.push({
                    readOnly,
                    exec: !readOnly,
                    external: !config.trusted,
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
                        try {
                            const res = await client.callTool({ name: t.name, arguments: args }, undefined, {
                                timeout: CALL_TIMEOUT_MS,
                                ...(ctx.signal ? { signal: ctx.signal } : {}),
                            });
                            const images: { data: string; mimeType: string }[] = [];
                            const text = await resultText((res.content ?? []) as McpContentItem[], ctx.cwd, res.structuredContent, images);
                            return { content: truncate(text, 30_000), ...(res.isError ? { isError: true } : {}), ...(images.length ? { images } : {}) };
                        } catch (error) {
                            return { content: `MCP error (${name}/${t.name}): ${(error as Error).message}`, isError: true };
                        }
                    },
                });
            }
            this.status.push({ name, ok: true, tools: names });
        } catch (error) {
            await client.close().catch(() => undefined);
            this.status.push({ name, ok: false, tools: [], error: (error as Error).message });
        }
    }

    async close(): Promise<void> {
        await Promise.all(this.clients.map((c) => c.client.close().catch(() => undefined)));
        this.clients = [];
    }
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
