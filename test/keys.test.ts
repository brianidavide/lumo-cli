import { decrypt, generateKey, readMessage, readPrivateKey } from 'openpgp';
import { describe, expect, it } from 'vitest';

import type { LumoApi } from '../src/auth/api.js';
import { createKey, deleteKey, listKeys, tokenKey } from '../src/auth/keys.js';

function fakeApi(handler: (path: string, init: { method?: string; json?: any }) => unknown, mode = 'plan'): LumoApi {
    return {
        mode,
        request: async (path: string, init: { method?: string; json?: unknown } = {}) => new Response(JSON.stringify(handler(path, init)), { status: 200 }),
    } as unknown as LumoApi;
}

describe('Lumo API keys', () => {
    it('the token key is 32 random bytes only the account can decrypt', async () => {
        const { privateKey } = await generateKey({ userIDs: [{ email: 'a@example.org' }], passphrase: 'pw', format: 'armored' });
        const b64 = await tokenKey({ Keys: [{ Primary: 1, PrivateKey: privateKey }] });
        const key = await readPrivateKey({ armoredKey: privateKey });
        const { decryptKey } = await import('openpgp');
        const unlocked = await decryptKey({ privateKey: key, passphrase: 'pw' });
        const out = await decrypt({ message: await readMessage({ binaryMessage: Buffer.from(b64, 'base64') }), decryptionKeys: unlocked, format: 'binary' });
        expect((out.data as Uint8Array).length).toBe(32);
        await expect(tokenKey({ Keys: [] })).rejects.toThrow('the account has no primary key');
    });

    it('create, list and delete as the web app does', async () => {
        const { privateKey } = await generateKey({ userIDs: [{ email: 'a@example.org' }], format: 'armored' });
        const calls: [string, string, any][] = [];
        const api = fakeApi((path, init) => {
            calls.push([init.method ?? (init.json ? 'POST' : 'GET'), path, init.json]);
            if (path === 'core/v4/users') return { Code: 1000, User: { Keys: [{ Primary: 1, PrivateKey: privateKey }] } };
            if (path === 'account/4/personal-access-token' && init.json)
                return { Code: 1000, PersonalAccessToken: { PersonalAccessTokenID: 'id9', Name: init.json.Name, CreateTime: 1, ExpireTime: init.json.ExpireTime, Token: 'lumo_secret' } };
            if (path === 'account/4/personal-access-token') return { Code: 1000, PersonalAccessTokens: { PersonalAccessTokens: [{ PersonalAccessTokenID: 'id9', Name: 'cli', CreateTime: 1, ExpireTime: 2 }] } };
            return { Code: 1000 };
        });
        const made = await createKey(api, '  cli  ', 30, 1000);
        expect(made).toEqual({ key: { id: 'id9', name: 'cli', created: 1, expires: 1000 + 30 * 86400 }, secret: 'lumo_secret' });
        const post = calls.find((c) => c[0] === 'POST')!;
        expect(post[2]).toMatchObject({ Name: 'cli', Products: ['lumo'], ExpireTime: 1000 + 30 * 86400 });
        expect(typeof post[2].PersonalAccessTokenKey).toBe('string');
        expect(await listKeys(api)).toEqual([{ id: 'id9', name: 'cli', created: 1, expires: 2 }]);
        expect((await deleteKey(api, 'cli')).id).toBe('id9');
        expect(calls.at(-1)!.slice(0, 2)).toEqual(['DELETE', 'account/4/personal-access-token/id9']);
        await expect(createKey(api, 'x', 400)).rejects.toThrow('keys can last 1 to 365 days');
        await expect(listKeys(fakeApi(() => ({}), 'api-key'))).rejects.toThrow(/needs the plan sign-in/);
        await expect(listKeys(fakeApi(() => ({ Code: 9100, Error: 'Scope missing' })))).rejects.toThrow('Scope missing (code 9100)');
    });
});
