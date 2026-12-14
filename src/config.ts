import { homedir } from 'node:os';
import { join } from 'node:path';

/** Proton production hosts. Overridable only for testing against a mock server. */
export const LUMO_BASE = process.env.LUMO_CLI_BASE_URL ?? 'https://lumo.proton.me';
export const LUMO_API = `${LUMO_BASE}/api`;
/** The paid Lumo API (personal access tokens, billed in API credits), OpenAI-compatible. */
export const LUMO_KEY_API = process.env.LUMO_CLI_KEY_API_URL ?? 'https://lumo-api.proton.me/v1';
export const ACCOUNT_BASE = process.env.LUMO_CLI_ACCOUNT_URL ?? 'https://account.proton.me';
export const ACCOUNT_API = `${ACCOUNT_BASE}/api`;

/**
 * Client identity sent as `x-pm-appversion` and used as the session-fork child client.
 * The web client identifies as `web-lumo@<version>`; the fork child must be the Lumo web app,
 * since that is the client the chat endpoint serves.
 */
export const APP_VERSION_HEADER = process.env.LUMO_CLI_APPVERSION ?? 'web-lumo@5.0.0';
export const CHILD_CLIENT_ID = process.env.LUMO_CLI_CHILD_CLIENT_ID ?? 'web-lumo';

export const CLI_VERSION = '0.13.0';

export function configDir(): string {
    const base = process.env.XDG_CONFIG_HOME ?? join(homedir(), '.config');
    return join(base, 'lumo-cli');
}

export function sessionFile(): string {
    return join(configDir(), 'session.json');
}

export function apiKeyFile(): string {
    return join(configDir(), 'api-key.json');
}

export function sessionsDir(): string {
    return join(configDir(), 'sessions');
}
