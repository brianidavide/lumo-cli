/** Network failures that are worth trying again, and their real cause in words. */
import { ApiError } from '../auth/api.js';

/** Codes Node and undici put on a connection that dropped, timed out or could not be made. */
const TRANSIENT_CODES = new Set([
    'ECONNRESET',
    'ECONNREFUSED',
    'ECONNABORTED',
    'ETIMEDOUT',
    'EPIPE',
    'ENOTFOUND',
    'EAI_AGAIN',
    'ENETUNREACH',
    'ENETDOWN',
    'EHOSTUNREACH',
    'EHOSTDOWN',
    'UND_ERR_SOCKET',
    'UND_ERR_CONNECT_TIMEOUT',
    'UND_ERR_HEADERS_TIMEOUT',
    'UND_ERR_BODY_TIMEOUT',
    'UND_ERR_CLOSED',
]);

/** HTTP answers from a server or gateway that is briefly unavailable. */
const TRANSIENT_STATUS = new Set([502, 503, 504]);

function chain(err: unknown): unknown[] {
    const out: unknown[] = [];
    for (let e: unknown = err; e && out.length < 5; e = (e as { cause?: unknown }).cause) out.push(e);
    return out;
}

/** The connection failed (no answer, dropped, DNS down), not Lumo refusing the request. */
export function isTransientNetworkError(err: unknown): boolean {
    if (err instanceof ApiError) return TRANSIENT_STATUS.has(err.status);
    return chain(err).some((e) => {
        const code = (e as { code?: unknown }).code;
        if (typeof code === 'string' && TRANSIENT_CODES.has(code)) return true;
        // undici: "fetch failed" when the request could not be made, "terminated" when the body broke off.
        return e instanceof TypeError && /^(fetch failed|terminated)$/.test(e.message);
    });
}

/** "fetch failed" says nothing: add the causes underneath (e.g. "getaddrinfo EAI_AGAIN lumo.proton.me"). */
export function describeError(err: unknown): string {
    const parts: string[] = [];
    for (const e of chain(err)) {
        const text = e instanceof Error ? e.message : String(e);
        if (text && !parts.some((p) => p.includes(text))) parts.push(text);
    }
    return parts.length > 1 ? `${parts[0]} (${parts.slice(1).join(': ')})` : (parts[0] ?? 'unknown error');
}

/**
 * Waits before each new try of a step whose connection failed; after the last, the last again, with no
 * end: lumo-cli waits for the network as long as it takes (it gave up after about two minutes before
 * 17/12/2026, and a DNS outage of a few minutes ended long tasks). Stopping the request ends the wait.
 */
export let NETWORK_RETRY_DELAYS_MS = [2000, 5000, 10_000, 20_000, 30_000, 60_000];

/** The wait before try number `n` (0-based). */
export function networkRetryDelay(n: number): number {
    return NETWORK_RETRY_DELAYS_MS[Math.min(n, NETWORK_RETRY_DELAYS_MS.length - 1)]!;
}

/**
 * Lumo no longer has the answer an interrupted stream was resuming ("No buffered generation", HTTP 404,
 * seen on 17/12/2026): the step is done again from the start instead of ending the task.
 */
export function isLostResume(err: unknown): boolean {
    return err instanceof ApiError && err.status === 404 && /\/jobs\/[^/]+\/resume/.test(err.path);
}

/** For tests. */
export function setNetworkRetryDelays(ms: number[]): void {
    NETWORK_RETRY_DELAYS_MS = ms;
}

/** Sleep that ends at once when the user stops the request. */
export function pause(ms: number, signal?: AbortSignal): Promise<void> {
    return new Promise((resolve) => {
        if (signal?.aborted) return resolve();
        const t = setTimeout(done, ms);
        function done() {
            clearTimeout(t);
            signal?.removeEventListener('abort', done);
            resolve();
        }
        signal?.addEventListener('abort', done, { once: true });
    });
}
