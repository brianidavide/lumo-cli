/**
 * Authenticated calls to the Lumo API with the forked session. On 401 the access token
 * is refreshed once with the refresh token and the request is retried.
 */
import { ACCOUNT_API, APP_VERSION_HEADER, LUMO_API } from '../config.js';
import { loadSession, saveSession, type StoredSession } from './session.js';

export class NotSignedInError extends Error {
    constructor() {
        super('Not signed in. Run `lumo-cli login` first.');
    }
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

interface RefreshResponse {
    UID: string;
    AccessToken: string;
    RefreshToken: string;
    ExpiresIn?: number;
}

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

export class LumoApi {
    private constructor(private session: StoredSession) {}

    static async fromStoredSession(): Promise<LumoApi> {
        const session = await loadSession();
        if (!session) {
            throw new NotSignedInError();
        }
        return new LumoApi(session);
    }

    get uid(): string {
        return this.session.uid;
    }

    private headers(extra: Record<string, string> = {}): Record<string, string> {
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
        const doFetch = () =>
            fetch(`${LUMO_API}/${path}`, {
                method: init.method ?? (init.json !== undefined ? 'POST' : 'GET'),
                headers: this.headers({
                    ...(init.json !== undefined ? { 'Content-Type': 'application/json' } : {}),
                    ...init.headers,
                }),
                ...(init.json !== undefined ? { body: JSON.stringify(init.json) } : {}),
                ...(init.signal ? { signal: init.signal } : {}),
            });

        if (Date.parse(this.session.expiresAt) - Date.now() < 60_000) {
            this.session = await refresh(this.session);
        }
        let res = await doFetch();
        if (res.status === 401) {
            this.session = await refresh(this.session);
            res = await doFetch();
        }
        if (!res.ok) {
            throw new ApiError(res.status, await res.text().catch(() => ''), path);
        }
        return res;
    }

    async getJson<T>(path: string): Promise<T> {
        const res = await this.request(path);
        return (await res.json()) as T;
    }
}
