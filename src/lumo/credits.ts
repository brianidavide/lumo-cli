/**
 * API credits: what the turns made with a Lumo API key cost, and what is left.
 *
 * - The cost of each step is worked out here from its tokens, with Proton's price list (credits per
 *   million tokens, as in the web client's apiTokenPricing.ts). Checked live on 19/12/2026: 11,657
 *   input and 28 output tokens on lumo-max came to 17,625 micro-credits in Proton's own ledger, the
 *   same as this sum rounded down to a whole micro-credit. So the meter moves at every step, without
 *   waiting for the ledger.
 * - The month's spending comes from Proton's ledger (`ai/v1/usage/summary`, `CostMicros`).
 * - The balance comes from `payments/v5/products/lumo-credit`, which answers only on plans that
 *   carry Lumo credits. Both need the account session: an API key reaches only the chat endpoint.
 *
 * Credits have no currency: their price depends on the currency they were bought in.
 */
import type { LumoApi } from '../auth/api.js';
import type { StreamUsage } from './types.js';

/** Credits per million tokens. Models not listed (apertus-15) are not priced yet: they cost nothing. */
export const CREDITS_PER_MILLION: Record<string, { input: number; cachedInput: number; output: number }> = {
    'lumo-lite': { input: 0.25, cachedInput: 0.03, output: 1 },
    'lumo-max': { input: 1.5, cachedInput: 0.3, output: 5 },
};

const MICRO = 1_000_000;

/** Cached input tokens, if the stream reports them (OpenAI's shape, or a flat field). */
function cachedTokens(usage: StreamUsage): number {
    const u = usage as StreamUsage & { prompt_tokens_details?: { cached_tokens?: number }; cached_tokens?: number };
    return u.prompt_tokens_details?.cached_tokens ?? u.cached_tokens ?? 0;
}

/** The credits one step cost, or undefined when the model has no price. */
export function stepCost(model: string, usage: StreamUsage): number | undefined {
    const price = CREDITS_PER_MILLION[model];
    if (!price) return undefined;
    const prompt = usage.prompt_tokens ?? 0;
    const cached = Math.min(prompt, cachedTokens(usage));
    // Proton's ledger keeps whole micro-credits, rounded down (17,625.5 → 17,625 on 19/12/2026).
    const micro = ((prompt - cached) * price.input + cached * price.cachedInput + (usage.completion_tokens ?? 0) * price.output);
    return Math.floor(micro + 1e-6) / MICRO;
}

/** What this process spent in API credits, step by step. */
class Spending {
    total = 0;
    steps = 0;
    private listeners = new Set<() => void>();

    add(model: string, usage: StreamUsage): void {
        const cost = stepCost(model, usage);
        this.steps++;
        if (cost) this.total += cost;
        for (const l of this.listeners) l();
    }

    onChange(listener: () => void): () => void {
        this.listeners.add(listener);
        return () => this.listeners.delete(listener);
    }

    /** For tests. */
    reset(): void {
        this.total = 0;
        this.steps = 0;
    }
}

export const spending = new Spending();

/** "0.02 credits", "less than 0.01 credits": two decimals, like Lumo's settings page. */
export function formatCredits(credits: number): string {
    if (credits > 0 && credits < 0.005) return 'less than 0.01 credits';
    const n = (Math.round(credits * 100) / 100).toFixed(2);
    return `${n} ${n === '1.00' ? 'credit' : 'credits'}`;
}

/** Short form for the status line: "0.02 cr", "<0.01 cr". */
export function shortCredits(credits: number): string {
    if (credits > 0 && credits < 0.005) return '<0.01 cr';
    return `${(Math.round(credits * 100) / 100).toFixed(2)} cr`;
}

/** The balance left, or undefined when the plan does not carry Lumo credits (or it cannot be read). */
export async function fetchBalance(api: LumoApi): Promise<number | undefined> {
    try {
        const r = await api.getJson<{ Balance?: string | null }>('payments/v5/products/lumo-credit');
        const n = Number(r.Balance);
        return r.Balance != null && r.Balance !== '' && Number.isFinite(n) ? n : undefined;
    } catch {
        return undefined;
    }
}

/** Credits spent with API keys since the first day of this month (UTC), from Proton's ledger. */
export async function fetchMonthSpend(api: LumoApi, now = new Date()): Promise<number | undefined> {
    const d = (x: Date) => x.toISOString().slice(0, 10);
    const from = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 1));
    try {
        const r = await api.getJson<{ Totals?: { CostMicros?: number | null }[] }>(
            `ai/v1/usage/summary?From=${d(from)}&To=${d(now)}&ClientType=api`
        );
        return (r.Totals ?? []).reduce((sum, t) => sum + (t.CostMicros ?? 0), 0) / MICRO;
    } catch {
        return undefined;
    }
}

export interface CreditsView {
    /** Spent by this session (worked out locally, step by step). */
    session: number;
    balance?: number;
    /** Spent this month with API keys, from Proton's ledger. */
    month?: number;
}

/** Balance and month's spending with the account session, when there is one; nothing otherwise. */
export async function fetchCreditsView(session: LumoApi | undefined): Promise<Omit<CreditsView, 'session'>> {
    if (!session || session.mode !== 'plan') return {};
    const [balance, month] = await Promise.all([fetchBalance(session), fetchMonthSpend(session)]);
    return { ...(balance !== undefined ? { balance } : {}), ...(month !== undefined ? { month } : {}) };
}
