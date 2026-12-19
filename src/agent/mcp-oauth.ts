/**
 * OAuth for remote MCP servers (Slack, GitHub, Linear, Notion… most hosted servers ask for it), with
 * the MCP SDK's client flow: dynamic client registration, PKCE, a loopback redirect on 127.0.0.1, token
 * refresh. `lumo-cli mcp login <name>` signs in once in the browser; sessions then use the saved tokens
 * and never open a browser on their own. Tokens and the registered client are kept like the Proton
 * session: in the system keychain when there is one (account `mcp-<name>`), otherwise in
 * ~/.config/lumo-cli/mcp-auth/<name>.json with mode 0600.
 */
import { createServer, type Server } from 'node:http';
import { chmod, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

import type { OAuthClientProvider } from '@modelcontextprotocol/sdk/client/auth.js';
import type { OAuthClientInformationMixed, OAuthClientMetadata, OAuthTokens } from '@modelcontextprotocol/sdk/shared/auth.js';

import { systemKeychain } from '../auth/keychain.js';
import { configDir } from '../config.js';

export const DEFAULT_REDIRECT_PORT = 33418;

export interface OAuthOptions {
    redirectPort?: number;
    clientId?: string;
    clientSecret?: string;
    scopes?: string[];
}

interface Stored {
    tokens?: OAuthTokens;
    client?: OAuthClientInformationMixed;
    verifier?: string;
    redirect?: string;
}

const safe = (name: string) => name.replace(/[^\w-]/g, '_');
const authFile = (name: string) => join(configDir(), 'mcp-auth', `${safe(name)}.json`);

async function load(name: string): Promise<Stored> {
    const kc = await systemKeychain();
    if (kc) {
        const s = await kc.get(`mcp-${safe(name)}`).catch(() => null);
        if (s) return JSON.parse(s) as Stored;
    }
    try {
        return JSON.parse(await readFile(authFile(name), 'utf8')) as Stored;
    } catch {
        return {};
    }
}

async function save(name: string, data: Stored): Promise<void> {
    const kc = await systemKeychain();
    if (kc) {
        try {
            await kc.set(JSON.stringify(data), `mcp-${safe(name)}`);
            return;
        } catch {
            /* fall back to the file */
        }
    }
    await mkdir(join(configDir(), 'mcp-auth'), { recursive: true, mode: 0o700 });
    await writeFile(authFile(name), JSON.stringify(data), { mode: 0o600 });
    await chmod(authFile(name), 0o600);
}

export async function forgetAuth(name: string): Promise<void> {
    const kc = await systemKeychain();
    if (kc) await kc.delete(`mcp-${safe(name)}`).catch(() => undefined);
    await rm(authFile(name), { force: true });
}

export async function hasTokens(name: string): Promise<boolean> {
    return Boolean((await load(name)).tokens);
}

/** Thrown in a session when a server needs a browser sign-in first. */
export class NeedsLoginError extends Error {
    constructor(public readonly server: string) {
        super(`needs sign-in: lumo-cli mcp login ${server}`);
    }
}

export class LumoOAuthProvider implements OAuthClientProvider {
    private cache: Stored | undefined;

    /** `onAuthorize`: show the sign-in URL (login command). Without it the provider never opens a browser. */
    constructor(
        private readonly server: string,
        private readonly opts: OAuthOptions = {},
        private readonly onAuthorize?: (url: URL) => void | Promise<void>
    ) {}

    get redirectUrl(): string {
        return `http://127.0.0.1:${this.opts.redirectPort ?? DEFAULT_REDIRECT_PORT}/callback`;
    }

    get clientMetadata(): OAuthClientMetadata {
        return {
            client_name: 'lumo-cli',
            redirect_uris: [this.redirectUrl],
            grant_types: ['authorization_code', 'refresh_token'],
            response_types: ['code'],
            token_endpoint_auth_method: this.opts.clientSecret ? 'client_secret_post' : 'none',
            ...(this.opts.scopes?.length ? { scope: this.opts.scopes.join(' ') } : {}),
        };
    }

    private async data(): Promise<Stored> {
        this.cache ??= await load(this.server);
        return this.cache;
    }

    private async update(patch: Partial<Stored>): Promise<void> {
        this.cache = { ...(await this.data()), ...patch };
        await save(this.server, this.cache);
    }

    async clientInformation(): Promise<OAuthClientInformationMixed | undefined> {
        if (this.opts.clientId) return { client_id: this.opts.clientId, ...(this.opts.clientSecret ? { client_secret: this.opts.clientSecret } : {}) };
        const d = await this.data();
        // A client registered for another redirect (the port changed) is registered again.
        return d.redirect === this.redirectUrl ? d.client : undefined;
    }

    async saveClientInformation(info: OAuthClientInformationMixed): Promise<void> {
        await this.update({ client: info, redirect: this.redirectUrl });
    }

    async tokens(): Promise<OAuthTokens | undefined> {
        return (await this.data()).tokens;
    }

    async saveTokens(tokens: OAuthTokens): Promise<void> {
        await this.update({ tokens });
    }

    async redirectToAuthorization(url: URL): Promise<void> {
        if (!this.onAuthorize) throw new NeedsLoginError(this.server);
        await this.onAuthorize(url);
    }

    async saveCodeVerifier(verifier: string): Promise<void> {
        await this.update({ verifier });
    }

    async codeVerifier(): Promise<string> {
        const v = (await this.data()).verifier;
        if (!v) throw new Error('no PKCE verifier saved: start the sign-in again');
        return v;
    }
}

/** Wait for the browser to come back to the loopback redirect; resolves with the code. */
export function waitForCode(port: number, timeoutMs = 5 * 60_000): { code: Promise<string>; close: () => void } {
    let server: Server | undefined;
    const code = new Promise<string>((resolve, reject) => {
        const timer = setTimeout(() => {
            server?.close();
            reject(new Error('sign-in not finished within 5 minutes'));
        }, timeoutMs);
        timer.unref();
        server = createServer((req, res) => {
            const url = new URL(req.url ?? '/', `http://127.0.0.1:${port}`);
            if (url.pathname !== '/callback') {
                res.writeHead(404).end();
                return;
            }
            const error = url.searchParams.get('error');
            const got = url.searchParams.get('code');
            res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
            res.end(
                `<!doctype html><meta charset="utf-8"><title>lumo-cli</title><body style="font:16px system-ui;margin:3rem">${
                    got ? 'Signed in. You can close this tab and go back to the terminal.' : `Sign-in failed: ${String(error ?? 'no code').replace(/[<&]/g, '')}`
                }</body>`
            );
            clearTimeout(timer);
            server?.close();
            if (got) resolve(got);
            else reject(new Error(`sign-in failed: ${error ?? 'no code returned'}`));
        });
        server.on('error', (e) => {
            clearTimeout(timer);
            reject(new Error(`cannot listen on 127.0.0.1:${port} for the sign-in (${(e as Error).message}); set "oauth": {"redirectPort": N} for this server`));
        });
        server.listen(port, '127.0.0.1');
    });
    return { code, close: () => server?.close() };
}
