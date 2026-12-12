/**
 * Sign-in through Proton's session-fork SSO, the same rail the Lumo desktop app uses
 * (lumo-desktop `src-tauri/src/browser_login.rs`): reserve a fork, send the user to
 * account.proton.me in their own browser, then poll until the session is deposited.
 * The CLI never sees the password; 2FA, security keys and passkeys work as usual.
 *
 * Polling (instead of a redirect callback) follows lumo-tamer's port (GPL-3.0), so it
 * works over SSH and on headless machines.
 */
import { randomBytes } from 'node:crypto';

import { ACCOUNT_BASE, APP_VERSION_HEADER, CHILD_CLIENT_ID, LUMO_API } from '../config.js';
import type { StoredSession } from './session.js';

/** Fork payload version: 12-byte IV, `fork` as AES-GCM additional data. */
const PAYLOAD_VERSION = 3;

export interface ReservedFork {
    selector: string;
    userCode: string;
}

export interface PulledFork {
    Payload: string;
    UID: string;
    AccessToken: string;
    RefreshToken: string;
    ExpiresIn: number;
    Scopes?: string[];
}

/** Percent-encode everything outside the URL unreserved set (account parses with URLSearchParams). */
export function percentEncode(value: string): string {
    let out = '';
    for (const byte of Buffer.from(value, 'utf8')) {
        const unreserved =
            (byte >= 0x41 && byte <= 0x5a) ||
            (byte >= 0x61 && byte <= 0x7a) ||
            (byte >= 0x30 && byte <= 0x39) ||
            byte === 0x2d ||
            byte === 0x5f ||
            byte === 0x2e ||
            byte === 0x7e;
        out += unreserved ? String.fromCharCode(byte) : `%${byte.toString(16).toUpperCase().padStart(2, '0')}`;
    }
    return out;
}

export function buildLoginUrl(userCode: string, key: Uint8Array, childClientID = CHILD_CLIENT_ID): string {
    if (userCode.includes(':') || childClientID.includes(':')) {
        throw new Error("sign-in payload fields must not contain ':'");
    }
    const app = childClientID.split('-')[1];
    if (!app) {
        throw new Error(`child client id '${childClientID}' is not <platform>-<product>`);
    }
    const payload = `0:${userCode}:${Buffer.from(key).toString('base64')}:${childClientID}`;
    return `${ACCOUNT_BASE}/desktop/login?app=${app}&pv=${PAYLOAD_VERSION}#payload=${percentEncode(payload)}`;
}

export async function reserveFork(): Promise<ReservedFork> {
    const res = await fetch(`${LUMO_API}/auth/v4/sessions/forks`, {
        headers: { 'x-pm-appversion': APP_VERSION_HEADER },
    });
    if (!res.ok) {
        throw new Error(`Could not start sign-in: HTTP ${res.status} ${(await res.text()).slice(0, 200)}`);
    }
    const data = (await res.json()) as { Selector: string; UserCode: string };
    return { selector: data.Selector, userCode: data.UserCode };
}

/** Returns undefined while the user has not finished signing in yet. */
export async function pullFork(selector: string): Promise<PulledFork | undefined> {
    const res = await fetch(`${LUMO_API}/auth/v4/sessions/forks/${encodeURIComponent(selector)}`, {
        headers: { 'x-pm-appversion': APP_VERSION_HEADER },
    });
    if (res.status === 404 || res.status === 422) {
        return undefined;
    }
    if (!res.ok) {
        throw new Error(`Sign-in polling failed: HTTP ${res.status} ${(await res.text()).slice(0, 200)}`);
    }
    return (await res.json()) as PulledFork;
}

export interface LoginOptions {
    /** Called once with the URL the user must open. */
    onUrl: (url: string) => void;
    pollIntervalMs?: number;
    timeoutMs?: number;
    signal?: AbortSignal;
}

export async function loginWithBrowser(opts: LoginOptions): Promise<StoredSession> {
    const { selector, userCode } = await reserveFork();
    // The key encrypts the payload account deposits (it carries the mailbox key password).
    // Chat does not need that password, so the payload is not decrypted or stored.
    const key = randomBytes(32);
    opts.onUrl(buildLoginUrl(userCode, key));

    const interval = opts.pollIntervalMs ?? 3000;
    const deadline = Date.now() + (opts.timeoutMs ?? 10 * 60 * 1000);
    let failures = 0;

    while (Date.now() < deadline) {
        if (opts.signal?.aborted) {
            throw new Error('Sign-in cancelled');
        }
        try {
            const fork = await pullFork(selector);
            failures = 0;
            if (fork) {
                const now = Date.now();
                return {
                    uid: fork.UID,
                    accessToken: fork.AccessToken,
                    refreshToken: fork.RefreshToken,
                    expiresAt: new Date(now + fork.ExpiresIn * 1000).toISOString(),
                    createdAt: new Date(now).toISOString(),
                    ...(fork.Scopes ? { scopes: fork.Scopes } : {}),
                };
            }
        } catch (error) {
            failures++;
            if (failures >= 5) {
                throw error;
            }
        }
        await new Promise((resolve) => setTimeout(resolve, interval));
    }
    throw new Error('Sign-in timed out');
}
