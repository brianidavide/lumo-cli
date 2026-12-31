/**
 * Authenticated calls to Lumo, in one of two modes:
 * - `plan`: the forked Proton session against lumo.proton.me, the quota of the user's plan. On 401 the
 *   access token is refreshed once with the refresh token and the request is retried.
 * - `api-key`: a Lumo API key against lumo-api.proton.me/v1, billed in API credits (as Lumo Code).
 */
import { activeProvider } from '../providers/index.js';
import { ACCOUNT_API, APP_VERSION_HEADER, LUMO_API, LUMO_KEY_API } from '../config.js';
import { apiKey } from './apikey.js';
import { loadSession, lockSession, saveSession, type StoredSession } from './session.js';

export type AuthMode = 'plan' | 'api-key' | 'provider';

export class NotSignedInError extends Error {
    constructor() {
        super('Not signed in. Run `lumo-cli login` (your plan) or set an API key (`lumo-cli keys add`, LUMO_API_KEY).');
    }
}

/** A plan-only endpoint (limits, usage, jobs) asked for in API-key mode. */
export class NotInKeyModeError extends Error {
    constructor(public readonly path: string) {
        super(`${path} is available only with the plan sign-in, not with an API key`);
    }
}

/** The paths the API-key host serves, mapped from the plan paths. */
const KEY_PATHS: Record<string, string> = {
    'ai/v1/chat/completions': 'chat/completions',
    'ai/v1/models': 'models',
};

let preferred: AuthMode | undefined;

/** `--auth plan|api-key` (or LUMO_CLI_AUTH): which credential to use when both exist. */
export function setPreferredAuth(mode: AuthMode | undefined): void {
    preferred = mode;
}

export class ApiError extends Error {
    constructor(
        public readonly status: number,
        public readonly body: string,
        public readonly path: string
    ) {
        super(`Lumo API ${path}: HTTP ${status} ${body.slice(0, 300)}`);
    }

    /** Proton's JSON error `Code`, when present. */
    get code(): number | undefined {
        try {
            return (JSON.parse(this.body) as { Code?: number }).Code;
        } catch {
            return undefined;
        }
    }
}

/** The plan's daily quota is used up (HTTP 429, Proton code 2028), as opposed to a brief rate limit. */
export function isPlanQuotaError(err: unknown): boolean {
    return err instanceof ApiError && err.status === 429 && (err.code === 2028 || /quota/i.test(err.body));
}

interface RefreshResponse {
    UID: string;
    AccessToken: string;
    RefreshToken: string;
    ExpiresIn?: number;
}

const REFRESH_TIMEOUT = 25_000;

async function refresh(session: StoredSession): Promise<StoredSession> {
    const body = JSON.stringify({
        UID: session.uid,
        RefreshToken: session.refreshToken,
        ResponseType: 'token',
        GrantType: 'refresh_token',
        RedirectURI: 'https://protonmail.com',
    });
    let lastError = '';
    for (const base of [LUMO_API, ACCOUNT_API]) {
        const res = await fetch(`${base}/auth/refresh`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'x-pm-uid': session.uid,
                'x-pm-appversion': APP_VERSION_HEADER,
            },
            body,
            signal: AbortSignal.timeout(REFRESH_TIMEOUT),
        });
        if (res.ok) {
            const data = (await res.json()) as RefreshResponse;
            const next: StoredSession = {
                ...session,
                uid: data.UID || session.uid,
                accessToken: data.AccessToken,
                refreshToken: data.RefreshToken,
                expiresAt: new Date(Date.now() + (data.ExpiresIn ?? 12 * 3600) * 1000).toISOString(),
            };
            await saveSession(next);
            return next;
        }
        lastError = `HTTP ${res.status} ${(await res.text()).slice(0, 200)}`;
    }
    throw new Error(`Session expired and could not be refreshed (${lastError}). Run \`lumo-cli login\` again.`);
}

/**
 * One refresh at a time. Proton rotates the refresh token, so two refreshes with the same token make
 * the second fail ("Invalid refresh token", seen on 21/12/2026: `lumo-cli status` asks for limits and
 * models at once). Requests of this process share the refresh under way; and since other lumo-cli
 * processes (parallel runs) may have refreshed already, the saved session is read first and again
 * after a failure. A lock file makes the other processes wait: on 29/12/2026 nine started together just as the token
 * expired, several used the same one, and Proton ended the whole session: only a new sign-in helped.
 */
const refreshing = new Map<string, Promise<StoredSession>>();
export function renewSession(session: StoredSession): Promise<StoredSession> {
    const key = session.refreshToken;
    let p = refreshing.get(key);
    if (!p) {
        p = (async () => {
            const newer = async () => {
                const disk = await loadSession().catch(() => null);
                return disk && disk.uid === session.uid && disk.refreshToken !== session.refreshToken ? disk : undefined;
            };
            const unlock = await lockSession(2 * REFRESH_TIMEOUT + 10_000);
            try {
                const saved = await newer();
                if (saved && Date.parse(saved.expiresAt) - Date.now() > 60_000) return saved;
                try {
                    return await refresh(saved ?? session);
                } catch (error) {
                    const later = await newer();
                    if (later) return later;
                    throw error;
                }
            } finally {
                await unlock();
            }
        })().finally(() => setTimeout(() => refreshing.delete(key), 1000));
        refreshing.set(key, p);
    }
    return p;
}

export class LumoApi {
    private constructor(
        private session: StoredSession | null,
        private key: string | null = null,
        /** Set with --provider: answers come from another service; Lumo is not called at all. */
        readonly provider: string | null = null
    ) {}

    /**
     * The credential to use. An explicit key (`--api-key`, LUMO_API_KEY) wins; otherwise the plan
     * session; a stored key is used when there is no session or when `--auth api-key` asks for it.
     */
    static async fromStoredSession(): Promise<LumoApi> {
        const other = activeProvider();
        if (other) return new LumoApi(null, null, other.name);
        const mode = preferred ?? (process.env.LUMO_CLI_AUTH as AuthMode | undefined);
        const key = await apiKey();
        if (key && (key.source !== 'stored' || mode === 'api-key')) return new LumoApi(null, key.key);
        if (mode !== 'api-key') {
            const session = await loadSession();
            if (session) return new LumoApi(session);
        }
        if (key) return new LumoApi(null, key.key);
        throw new NotSignedInError();
    }

    /**
     * The account session alone, even when turns go through an API key: the balance of API credits
     * and the ledger answer only to it. Undefined when there is no session (a key on its own).
     */
    static async accountSession(): Promise<LumoApi | undefined> {
        if (activeProvider()) return undefined;
        const session = await loadSession();
        return session ? new LumoApi(session) : undefined;
    }

    /** Asked once per session: the user said no to API credits when the plan ran out. */
    private keyDeclined = false;
    private switching: Promise<boolean> | undefined;

    /**
     * The plan's quota is used up: with a saved API key (or LUMO_API_KEY), ask whether to go on in API
     * credits and, if so, switch this session to the key. Every agent sharing this API (sub-agents in
     * parallel) waits for the same answer, and the question is not asked again in the session.
     */
    async fallBackToKey(ask: ((why: string) => Promise<boolean>) | undefined, why: string): Promise<boolean> {
        if (this.key) return true;
        // Nobody to ask (-p, the review): not a no from the user, who is asked when their own turn needs it.
        if (this.provider || this.keyDeclined || !ask) return false;
        this.switching ??= (async () => {
            const key = await apiKey();
            if (!key) return false;
            const ok = await ask(why).catch(() => false);
            if (ok) this.key = key.key;
            else this.keyDeclined = true;
            return ok;
        })();
        try {
            return await this.switching;
        } finally {
            this.switching = undefined;
        }
    }

    /** Whether an API key is saved or given at all. */
    async keyAvailable(): Promise<boolean> {
        return (await apiKey()) !== null;
    }

    /** Whether a saved or given API key could take over when the plan runs out. */
    async hasKeyFallback(): Promise<boolean> {
        return !this.key && !this.provider && !this.keyDeclined && (await apiKey()) !== null;
    }

    /** For tests and `status`: an API built on a given key. */
    static withKey(key: string): LumoApi {
        return new LumoApi(null, key);
    }

    get mode(): AuthMode {
        return this.provider ? 'provider' : this.key ? 'api-key' : 'plan';
    }

    get uid(): string {
        return this.session?.uid ?? 'api-key';
    }

    private headers(extra: Record<string, string> = {}): Record<string, string> {
        if (this.key) return { Authorization: `Bearer ${this.key}`, ...extra };
        if (!this.session) throw new NotSignedInError();
        return {
            'x-pm-uid': this.session.uid,
            'x-pm-appversion': APP_VERSION_HEADER,
            Authorization: `Bearer ${this.session.accessToken}`,
            ...extra,
        };
    }

    /** Raw request against `${LUMO_API}/${path}`. Throws ApiError on a non-2xx answer. */
    async request(
        path: string,
        init: { method?: string; json?: unknown; headers?: Record<string, string>; signal?: AbortSignal } = {}
    ): Promise<Response> {
        if (this.provider) throw new Error(`${path.replace(/^ai\/v1\//, '')} is a Lumo feature: not available with --provider ${this.provider}`);
        let url = `${LUMO_API}/${path}`;
        if (this.key) {
            const mapped = KEY_PATHS[path];
            if (!mapped) throw new NotInKeyModeError(path);
            url = `${LUMO_KEY_API}/${mapped}`;
        }
        const doFetch = () =>
            fetch(url, {
                method: init.method ?? (init.json !== undefined ? 'POST' : 'GET'),
                headers: this.headers({
                    ...(init.json !== undefined ? { 'Content-Type': 'application/json' } : {}),
                    ...init.headers,
                }),
                ...(init.json !== undefined ? { body: JSON.stringify(init.json) } : {}),
                ...(init.signal ? { signal: init.signal } : {}),
            });

        if (this.session && Date.parse(this.session.expiresAt) - Date.now() < 60_000) {
            this.session = await renewSession(this.session);
        }
        let res = await doFetch();
        if (res.status === 401 && this.session) {
            this.session = await renewSession(this.session);
            res = await doFetch();
        }
        if (!res.ok) {
            if (this.key && res.status === 401) {
                throw new ApiError(401, 'the Lumo API refused the API key (wrong, revoked or expired). Check it, or use your plan: lumo-cli login', url);
            }
            throw new ApiError(res.status, await res.text().catch(() => ''), path);
        }
        return res;
    }

    async getJson<T>(path: string): Promise<T> {
        const res = await this.request(path);
        return (await res.json()) as T;
    }
}
