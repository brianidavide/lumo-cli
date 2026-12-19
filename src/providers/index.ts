/**
 * Other OpenAI-compatible services, as in Lumo Code: presets (openai, anthropic, openrouter, ollama,
 * lmstudio) and your own in ~/.config/lumo-cli/providers.json with the same fields
 * (`base_url`, `api_key_env`, `api_key`, `model`, `context_window`, `headers`, `extra_body`).
 * `--provider <name>` or `--base-url <url>` switch to one: requests go in plain JSON to that service,
 * without Lumo's encryption, server tools or plan features; lumo-cli's own tools stay the same.
 * Keys: `api_key` in the file (discouraged), the variable named by `api_key_env`, or the keychain
 * (`lumo-cli providers set-key <name>`, account `provider-<name>`).
 */
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

import { systemKeychain } from '../auth/keychain.js';
import { configDir } from '../config.js';

export interface ProviderConfig {
    base_url: string;
    api_key_env?: string;
    api_key?: string;
    model?: string;
    context_window?: number;
    headers?: Record<string, string>;
    extra_body?: Record<string, unknown>;
}

export interface Provider extends ProviderConfig {
    name: string;
    /** Resolved key, if any. */
    key?: string;
}

export const PRESETS: Record<string, ProviderConfig> = {
    openai: { base_url: 'https://api.openai.com/v1', api_key_env: 'OPENAI_API_KEY' },
    // Anthropic's OpenAI-compatible endpoint.
    anthropic: { base_url: 'https://api.anthropic.com/v1', api_key_env: 'ANTHROPIC_API_KEY' },
    openrouter: { base_url: 'https://openrouter.ai/api/v1', api_key_env: 'OPENROUTER_API_KEY' },
    ollama: { base_url: 'http://localhost:11434/v1' },
    lmstudio: { base_url: 'http://localhost:1234/v1' },
};

/** Fields lumo-cli sets itself: extra_body may not override them. */
const OWN_FIELDS = new Set(['model', 'messages', 'tools', 'stream', 'stream_options', 'response_format']);

export const providersFile = () => join(configDir(), 'providers.json');

export async function customProviders(): Promise<Record<string, ProviderConfig>> {
    try {
        const data = JSON.parse(await readFile(providersFile(), 'utf8')) as Record<string, unknown>;
        const map = (data.providers ?? data) as Record<string, ProviderConfig>;
        return Object.fromEntries(Object.entries(map).filter(([, v]) => v && typeof v === 'object' && typeof v.base_url === 'string'));
    } catch {
        return {};
    }
}

export function validate(name: string, c: ProviderConfig): void {
    let url: URL;
    try {
        url = new URL(c.base_url);
    } catch {
        throw new Error(`provider ${name}: base_url "${c.base_url}" is not a URL`);
    }
    if (url.protocol !== 'https:' && url.protocol !== 'http:') throw new Error(`provider ${name}: base_url must be http or https`);
    const clash = Object.keys(c.extra_body ?? {}).filter((k) => OWN_FIELDS.has(k));
    if (clash.length) throw new Error(`provider ${name}: extra_body may not set ${clash.join(', ')} (lumo-cli sets them)`);
}

const keyAccount = (name: string) => `provider-${name.replace(/[^\w-]/g, '_')}`;

export async function saveProviderKey(name: string, key: string): Promise<string> {
    const kc = await systemKeychain();
    if (!kc) throw new Error('no system keychain here: put the key in an environment variable and name it with api_key_env in providers.json');
    await kc.set(key, keyAccount(name));
    return 'the system keychain';
}

export async function deleteProviderKey(name: string): Promise<void> {
    await (await systemKeychain())?.delete(keyAccount(name)).catch(() => undefined);
}

/** `--provider <name>` (custom wins over a preset) or `--base-url <url>`, with the key resolved. */
export async function resolveProvider(opts: { provider?: string; baseUrl?: string; model?: string }, env = process.env): Promise<Provider> {
    const custom = await customProviders();
    let name: string;
    let config: ProviderConfig;
    if (opts.provider) {
        name = opts.provider;
        const found = custom[name] ?? PRESETS[name];
        if (!found) throw new Error(`no provider "${name}": presets ${Object.keys(PRESETS).join(', ')}, or add it to ${providersFile()}`);
        config = { ...found, ...(opts.baseUrl ? { base_url: opts.baseUrl } : {}) };
    } else {
        name = 'custom';
        config = { base_url: opts.baseUrl! };
    }
    validate(name, config);
    const model = opts.model ?? config.model;
    let key = config.api_key || (config.api_key_env ? env[config.api_key_env] : undefined) || undefined;
    if (!key) {
        const kc = await systemKeychain();
        key = (kc ? await kc.get(keyAccount(name)).catch(() => null) : null) ?? undefined;
    }
    if (!key && config.api_key_env) {
        throw new Error(`no key for ${name}: set $${config.api_key_env}, or save it with: lumo-cli providers set-key ${name}`);
    }
    return { ...config, name, base_url: config.base_url.replace(/\/+$/, ''), ...(model ? { model } : {}), ...(key ? { key } : {}) };
}

export function providerHeaders(p: Provider): Record<string, string> {
    return { ...(p.key ? { Authorization: `Bearer ${p.key}` } : {}), ...(p.headers ?? {}) };
}

export interface ProviderModel {
    id: string;
    context_window?: number;
}

/** GET <base_url>/models (OpenAI's shape; a context length is read from the usual field names). */
export async function providerModels(p: Provider, signal?: AbortSignal): Promise<ProviderModel[]> {
    const res = await fetch(`${p.base_url}/models`, { headers: providerHeaders(p), ...(signal ? { signal } : {}) });
    if (!res.ok) throw new Error(`${p.name}: GET /models answered HTTP ${res.status}${res.status === 401 ? ' (check the key)' : ''}`);
    const data = (await res.json()) as { data?: Record<string, unknown>[]; models?: Record<string, unknown>[] };
    return (data.data ?? data.models ?? []).map((m) => {
        const cw = [m.context_window, m.context_length, m.max_context_length, (m.top_provider as { context_length?: number } | undefined)?.context_length].find(
            (v) => typeof v === 'number'
        ) as number | undefined;
        return { id: String(m.id ?? m.name ?? ''), ...(cw ? { context_window: cw } : {}) };
    });
}

let active: Provider | undefined;
export const setActiveProvider = (p: Provider | undefined) => (active = p);
export const activeProvider = () => active;
