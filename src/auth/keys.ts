/**
 * Lumo API keys from the terminal (`lumo-cli keys`): Proton personal access tokens for the `lumo`
 * product, made as the web app's API keys panel and Lumo Code make them. Creating one sends 32 random
 * bytes encrypted to the account's primary key (only its public half is used, so no password is
 * needed); the server shows the key's secret once. Needs the plan sign-in.
 */
import { randomBytes } from 'node:crypto';
import { hostname } from 'node:os';

import { createMessage, encrypt, readKey } from 'openpgp';

import type { LumoApi } from './api.js';

const PAT = 'account/4/personal-access-token';
export const MAX_DAYS = 365;

export interface ApiKeyInfo {
    id: string;
    name: string;
    /** Unix seconds. */
    created: number;
    expires: number;
}

const fromApi = (v: Record<string, unknown>): ApiKeyInfo => ({
    id: String(v.PersonalAccessTokenID ?? ''),
    name: String(v.Name ?? ''),
    created: Number(v.CreateTime ?? 0),
    expires: Number(v.ExpireTime ?? 0),
});

function needPlan(api: LumoApi): void {
    if (api.mode !== 'plan') throw new Error('managing API keys needs the plan sign-in: lumo-cli login');
}

async function call(api: LumoApi, path: string, init: { method?: string; json?: unknown } = {}): Promise<Record<string, any>> {
    const res = await api.request(path, init);
    const text = await res.text();
    const data = text ? (JSON.parse(text) as Record<string, any>) : {};
    if (!res.ok || (typeof data.Code === 'number' && data.Code !== 1000)) {
        throw new Error(`${String(data.Error ?? `HTTP ${res.status}`)}${data.Code ? ` (code ${data.Code})` : ''}`);
    }
    return data;
}

export async function listKeys(api: LumoApi): Promise<ApiKeyInfo[]> {
    needPlan(api);
    const data = await call(api, PAT);
    const list = (data.PersonalAccessTokens?.PersonalAccessTokens ?? data.PersonalAccessTokens ?? []) as Record<string, unknown>[];
    return (Array.isArray(list) ? list : []).map(fromApi);
}

/** 32 random bytes encrypted to the primary user key: base64 of the binary OpenPGP message. */
export async function tokenKey(user: { Keys?: { Primary?: number; PrivateKey?: string }[] }): Promise<string> {
    const keys = user.Keys ?? [];
    const primary = (keys.find((k) => k.Primary === 1) ?? keys[0])?.PrivateKey;
    if (!primary) throw new Error('the account has no primary key');
    const publicKey = (await readKey({ armoredKey: primary })).toPublic();
    const message = await encrypt({ message: await createMessage({ binary: randomBytes(32) }), encryptionKeys: publicKey, format: 'binary' });
    return Buffer.from(message as Uint8Array).toString('base64');
}

export function defaultKeyName(): string {
    return `lumo-cli on ${hostname().replace(/\.local$/, '')}`.slice(0, 191);
}

export async function createKey(api: LumoApi, name: string, days: number, now = Math.floor(Date.now() / 1000)): Promise<{ key: ApiKeyInfo; secret: string }> {
    needPlan(api);
    const clean = name.trim();
    if (!clean) throw new Error('the key needs a name');
    if ([...clean].length > 191) throw new Error('the name must be 191 characters or fewer');
    if (!Number.isInteger(days) || days < 1 || days > MAX_DAYS) throw new Error(`keys can last 1 to ${MAX_DAYS} days`);
    const user = (await call(api, 'core/v4/users')).User as Parameters<typeof tokenKey>[0];
    const data = await call(api, PAT, {
        json: { Name: clean, Products: ['lumo'], PersonalAccessTokenKey: await tokenKey(user), ExpireTime: now + days * 86_400 },
    });
    const pat = data.PersonalAccessToken as Record<string, unknown> | undefined;
    if (!pat || typeof pat.Token !== 'string') throw new Error("the server didn't return the new key");
    return { key: fromApi(pat), secret: pat.Token };
}

/** Delete by id or by name (a name must match one key only). */
export async function deleteKey(api: LumoApi, idOrName: string): Promise<ApiKeyInfo> {
    const list = await listKeys(api);
    const byId = list.find((k) => k.id === idOrName);
    const byName = list.filter((k) => k.name === idOrName);
    if (!byId && byName.length > 1) throw new Error(`${byName.length} keys are named "${idOrName}": give the id (lumo-cli keys)`);
    const key = byId ?? byName[0];
    if (!key) throw new Error(`no key "${idOrName}" (lumo-cli keys)`);
    await call(api, `${PAT}/${key.id}`, { method: 'DELETE' });
    return key;
}
