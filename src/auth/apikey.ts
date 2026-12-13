/**
 * A Lumo API key (a Proton personal access token for the `lumo` product), the second way to use
 * lumo-cli next to the plan. It is billed in API credits, like Lumo Code. Stored like the session:
 * in the system keychain when there is one (api-key.json then holds only a marker), otherwise in
 * api-key.json with mode 0600. `LUMO_API_KEY` or `--api-key` take precedence over a stored key.
 */
import { chmod, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { dirname } from 'node:path';

import { apiKeyFile } from '../config.js';
import { systemKeychain } from './keychain.js';

const ACCOUNT = 'api-key';

let override: string | undefined;

/** `--api-key` on the command line. */
export function setApiKeyOverride(key: string | undefined): void {
    override = key?.trim() || undefined;
}

async function writePrivate(text: string): Promise<void> {
    const file = apiKeyFile();
    await mkdir(dirname(file), { recursive: true, mode: 0o700 });
    await writeFile(file, text, { mode: 0o600 });
    await chmod(file, 0o600);
}

export async function loadStoredApiKey(): Promise<string | null> {
    let data: { store?: string; key?: string };
    try {
        data = JSON.parse(await readFile(apiKeyFile(), 'utf8'));
    } catch {
        return null;
    }
    if (data.store === 'keychain') {
        const kc = await systemKeychain();
        return (kc && (await kc.get(ACCOUNT))?.trim()) || null;
    }
    return data.key?.trim() || null;
}

/** Where the key comes from, if any: flag, environment or stored. */
export async function apiKey(): Promise<{ key: string; source: 'flag' | 'env' | 'stored' } | null> {
    if (override) return { key: override, source: 'flag' };
    const env = process.env.LUMO_API_KEY?.trim();
    if (env) return { key: env, source: 'env' };
    const stored = await loadStoredApiKey();
    return stored ? { key: stored, source: 'stored' } : null;
}

export async function saveApiKey(key: string): Promise<string> {
    const kc = await systemKeychain();
    if (kc) {
        try {
            await kc.set(key, ACCOUNT);
            await writePrivate(JSON.stringify({ store: 'keychain' }, null, 2));
            return `system keychain (${kc.name})`;
        } catch {
            /* fall back to the file */
        }
    }
    await writePrivate(JSON.stringify({ key }, null, 2));
    return `${apiKeyFile()} (mode 0600)`;
}

export async function clearApiKey(): Promise<void> {
    const kc = await systemKeychain();
    if (kc) await kc.delete(ACCOUNT).catch(() => undefined);
    await rm(apiKeyFile(), { force: true });
}
