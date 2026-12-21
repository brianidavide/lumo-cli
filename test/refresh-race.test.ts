import { afterEach, beforeEach, describe, expect, it } from 'vitest';

import { LumoApi } from '../src/auth/api.js';
import { loadSession, saveSession } from '../src/auth/session.js';
import { tempConfigHome } from './helpers/mock-lumo.js';

const original = globalThis.fetch;
let refreshes: string[];
/** A Proton that rotates the refresh token: each token works once. */
let used: Set<string>;

beforeEach(async () => {
    await tempConfigHome();
    refreshes = [];
    used = new Set();
    globalThis.fetch = (async (input: unknown, init: { body?: string } = {}) => {
        const url = String(input);
        if (url.endsWith('/auth/refresh')) {
            const token = JSON.parse(String(init.body)).RefreshToken as string;
            refreshes.push(token);
            await new Promise((r) => setTimeout(r, 20));
            if (used.has(token)) return new Response('{"Code":10013,"Error":"Invalid refresh token"}', { status: 400 });
            used.add(token);
            return Response.json({ UID: 'u', AccessToken: `at-${refreshes.length}`, RefreshToken: `rt-${refreshes.length}`, ExpiresIn: 3600 });
        }
        if (url.endsWith('/ai/v1/limits')) return Response.json({ limits: { lite: 1, max: 1, images: 1 } });
        return new Response('not found', { status: 404 });
    }) as typeof fetch;
});
afterEach(() => {
    globalThis.fetch = original;
});

const expired = { uid: 'u', accessToken: 'old', refreshToken: 'rt-0', expiresAt: new Date(Date.now() - 1000).toISOString(), createdAt: new Date().toISOString() };

describe('session refresh', () => {
    it('parallel requests of one process share one refresh', async () => {
        await saveSession(expired);
        const api = await LumoApi.fromStoredSession();
        await Promise.all([api.getJson('ai/v1/limits'), api.getJson('ai/v1/limits'), api.getJson('ai/v1/limits')]);
        expect(refreshes).toEqual(['rt-0']);
        expect((await loadSession())?.refreshToken).toBe('rt-1');
    });

    it('takes the session another process already refreshed instead of failing', async () => {
        await saveSession(expired);
        const api = await LumoApi.fromStoredSession();
        // Another process refreshes first and saves the new session.
        used.add('rt-0');
        await saveSession({ ...expired, accessToken: 'at-other', refreshToken: 'rt-other', expiresAt: new Date(Date.now() + 3600_000).toISOString() });
        await expect(api.getJson('ai/v1/limits')).resolves.toBeTruthy();
        expect(refreshes).toEqual([]);
    });
});
