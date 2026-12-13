import { createServer, type Server } from 'node:http';
import { mkdtemp, readFile, stat, writeFile, mkdir } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';

let server: Server;
let seen: { url: string; auth: string; uid: string | undefined }[] = [];
let dir: string;

beforeAll(async () => {
    server = createServer((req, res) => {
        seen.push({ url: req.url ?? '', auth: String(req.headers.authorization), uid: req.headers['x-pm-uid'] as string | undefined });
        res.setHeader('Content-Type', 'application/json');
        res.end(JSON.stringify({ data: [{ id: 'lumo-lite' }] }));
    });
    await new Promise<void>((r) => server.listen(0, '127.0.0.1', r));
    const port = (server.address() as { port: number }).port;
    process.env.LUMO_CLI_KEY_API_URL = `http://127.0.0.1:${port}/v1`;
    process.env.LUMO_CLI_BASE_URL = `http://127.0.0.1:${port}`;
    process.env.LUMO_CLI_SESSION_STORE = 'file';
    dir = await mkdtemp(join(tmpdir(), 'lumo-key-'));
    process.env.XDG_CONFIG_HOME = dir;
});
afterAll(() => server.close());
beforeEach(async () => {
    seen = [];
    delete process.env.LUMO_API_KEY;
    delete process.env.LUMO_CLI_AUTH;
    const { setApiKeyOverride, clearApiKey } = await import('../src/auth/apikey.js');
    const { clearSession } = await import('../src/auth/session.js');
    const { setPreferredAuth } = await import('../src/auth/api.js');
    setApiKeyOverride(undefined);
    setPreferredAuth(undefined);
    await clearApiKey();
    await clearSession();
});

async function saveFakeSession(): Promise<void> {
    await mkdir(join(dir, 'lumo-cli'), { recursive: true });
    await writeFile(
        join(dir, 'lumo-cli', 'session.json'),
        JSON.stringify({ uid: 'uid-1', accessToken: 'at', refreshToken: 'rt', expiresAt: new Date(Date.now() + 3600e3).toISOString(), createdAt: 'x' })
    );
}

describe('API-key mode', () => {
    it('sends chat and models to the API host with the key, and refuses plan-only paths', async () => {
        const { LumoApi, NotInKeyModeError } = await import('../src/auth/api.js');
        const api = LumoApi.withKey('sk-test');
        expect(api.mode).toBe('api-key');
        await api.request('ai/v1/models');
        await api.request('ai/v1/chat/completions', { json: {} });
        expect(seen.map((s) => s.url)).toEqual(['/v1/models', '/v1/chat/completions']);
        expect(seen.every((s) => s.auth === 'Bearer sk-test' && s.uid === undefined)).toBe(true);
        await expect(api.request('ai/v1/limits')).rejects.toBeInstanceOf(NotInKeyModeError);
        await expect(api.request('ai/v1/jobs/x/resume')).rejects.toBeInstanceOf(NotInKeyModeError);
    });

    it('prefers the plan over a stored key, unless asked; an explicit key always wins', async () => {
        const { LumoApi, setPreferredAuth } = await import('../src/auth/api.js');
        const { saveApiKey, setApiKeyOverride } = await import('../src/auth/apikey.js');
        await expect(LumoApi.fromStoredSession()).rejects.toThrow(/Not signed in/);

        await saveApiKey('sk-stored');
        expect((await LumoApi.fromStoredSession()).mode).toBe('api-key'); // no session: the stored key
        await saveFakeSession();
        expect((await LumoApi.fromStoredSession()).mode).toBe('plan'); // session and stored key: the plan
        setPreferredAuth('api-key');
        expect((await LumoApi.fromStoredSession()).mode).toBe('api-key');
        setPreferredAuth(undefined);

        process.env.LUMO_API_KEY = 'sk-env';
        const env = await LumoApi.fromStoredSession();
        expect(env.mode).toBe('api-key');
        await env.request('ai/v1/models');
        expect(seen.at(-1)?.auth).toBe('Bearer sk-env');

        setApiKeyOverride('sk-flag');
        await (await LumoApi.fromStoredSession()).request('ai/v1/models');
        expect(seen.at(-1)?.auth).toBe('Bearer sk-flag');
    });

    it('stores the key in a 0600 file when there is no keychain, and clears it', async () => {
        const { saveApiKey, loadStoredApiKey, clearApiKey } = await import('../src/auth/apikey.js');
        await saveApiKey('sk-file');
        const file = join(dir, 'lumo-cli', 'api-key.json');
        expect((await stat(file)).mode & 0o777).toBe(0o600);
        expect(JSON.parse(await readFile(file, 'utf8')).key).toBe('sk-file');
        expect(await loadStoredApiKey()).toBe('sk-file');
        await clearApiKey();
        expect(await loadStoredApiKey()).toBeNull();
    });
});
