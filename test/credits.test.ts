import { afterEach, describe, expect, it } from 'vitest';

import { apiMeter, statusLine } from '../src/cli/screen.js';
import { fetchCreditsView, fetchMonthSpend, formatCredits, shortCredits, spending, stepCost } from '../src/lumo/credits.js';
import { formatUsage } from '../src/lumo/usage.js';
import type { LumoApi } from '../src/auth/api.js';

const fakeApi = (answers: Record<string, unknown>, mode = 'plan') =>
    ({
        mode,
        getJson: async (path: string) => {
            const key = Object.keys(answers).find((k) => path.startsWith(k));
            if (!key) throw new Error(`HTTP 400 ${path}`);
            return answers[key];
        },
    }) as unknown as LumoApi;

afterEach(() => spending.reset());

describe('stepCost', () => {
    it("matches Proton's ledger for a lumo-max step (19/12/2026: 17,625 micro-credits)", () => {
        expect(stepCost('lumo-max', { prompt_tokens: 11657, completion_tokens: 28 })).toBeCloseTo(0.017625, 9);
    });

    it('prices cached input at the cached rate', () => {
        expect(stepCost('lumo-lite', { prompt_tokens: 1_000_000, completion_tokens: 0, prompt_tokens_details: { cached_tokens: 1_000_000 } } as never)).toBeCloseTo(0.03, 9);
    });

    it('has no price for models Proton does not price yet', () => {
        expect(stepCost('apertus-15', { prompt_tokens: 1266, completion_tokens: 88 })).toBeUndefined();
    });
});

describe('spending', () => {
    it('adds up the steps and tells the listeners', () => {
        let calls = 0;
        const off = spending.onChange(() => calls++);
        spending.add('lumo-lite', { prompt_tokens: 4_000_000, completion_tokens: 1_000_000 });
        spending.add('apertus-15', { prompt_tokens: 10, completion_tokens: 10 });
        off();
        expect(spending.total).toBeCloseTo(2, 9);
        expect(spending.steps).toBe(2);
        expect(calls).toBe(2);
    });
});

describe('formatting', () => {
    it('shows two decimals and very small amounts as "less than 0.01"', () => {
        expect(formatCredits(0.017625)).toBe('0.02 credits');
        expect(formatCredits(0.001)).toBe('less than 0.01 credits');
        expect(formatCredits(1)).toBe('1.00 credit');
        expect(shortCredits(0.001)).toBe('<0.01 cr');
        expect(shortCredits(14.8)).toBe('14.80 cr');
    });

    it('shows the balance when known, otherwise the month', () => {
        expect(apiMeter({ session: 0.02, balance: 14.8, month: 0.2 }, false)).toBe('API 0.02 cr · left 14.80 cr');
        expect(apiMeter({ session: 0.02, month: 0.2 }, false)).toBe('API 0.02 cr · month 0.20 cr');
        expect(apiMeter(undefined, false)).toBe('API credits');
    });

    it('puts the meter in the status line with an API key', () => {
        const line = statusLine({ model: 'lumo-max', thinking: false, mode: 'ask', contextShare: 0.1, apiKey: true, credits: { session: 0.5, balance: 4 } }, 200, false);
        expect(line).toContain('API 0.50 cr · left 4.00 cr');
    });

    it('adds the cost to the usage table for API keys only', () => {
        const table = formatUsage({
            From: 'a',
            To: 'b',
            ClientTypes: [
                { ClientType: 'api', Billed: true },
                { ClientType: 'frontend', Billed: false },
            ],
            Totals: [
                { ClientType: 'api', Model: 'lumo-max', InputTokens: 11657, OutputTokens: 28, Calls: 1, CostMicros: 17625 },
                { ClientType: 'frontend', Model: 'lumo-max', InputTokens: 10, OutputTokens: 10, Calls: 1, CostMicros: null },
            ],
        });
        expect(table).toMatch(/lumo-max .* 0\.02 credits/);
        expect(table.split('\n')[2]).not.toMatch(/credits$/);
    });
});

describe('ledger', () => {
    it("sums the month's API spending from the first of the month", async () => {
        let asked = '';
        const api = { mode: 'plan', getJson: async (p: string) => ((asked = p), { Totals: [{ CostMicros: 17625 }, { CostMicros: null }, { CostMicros: 2375 }] }) } as unknown as LumoApi;
        expect(await fetchMonthSpend(api, new Date('2026-12-19T10:00:00Z'))).toBeCloseTo(0.02, 9);
        expect(asked).toBe('ai/v1/usage/summary?From=2026-12-01&To=2026-12-19&ClientType=api');
    });

    it('leaves the balance out when the plan has no Lumo credits', async () => {
        const view = await fetchCreditsView(fakeApi({ 'ai/v1/usage/summary': { Totals: [{ CostMicros: 1_000_000 }] } }));
        expect(view).toEqual({ month: 1 });
    });

    it('reads the balance when Proton gives it', async () => {
        const view = await fetchCreditsView(fakeApi({ 'payments/v5/products/lumo-credit': { Balance: '14.5580000000' }, 'ai/v1/usage/summary': { Totals: [] } }));
        expect(view).toEqual({ balance: 14.558, month: 0 });
    });

    it('asks nothing without an account session', async () => {
        expect(await fetchCreditsView(undefined)).toEqual({});
    });
});
