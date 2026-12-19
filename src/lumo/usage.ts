/** Token usage of the account (`ai/v1/usage/summary`), as shown in Lumo's settings. */
import type { LumoApi } from '../auth/api.js';

export interface UsageEntry {
    ClientType: string;
    Model: string;
    InputTokens: number;
    CachedInputTokens?: number;
    OutputTokens: number;
    Calls: number;
    /** What it cost in micro-credits (API keys only); null when the model has no price yet. */
    CostMicros?: number | null;
}

export interface UsageSummary {
    From: string;
    To: string;
    ClientTypes?: { ClientType: string; Billed: boolean }[];
    Totals?: UsageEntry[];
    Days?: { Date: string; Usage: UsageEntry[] }[];
}

export async function fetchUsage(api: LumoApi, days = 7): Promise<UsageSummary> {
    const to = new Date();
    const from = new Date(to.getTime() - (days - 1) * 86_400_000);
    const d = (x: Date) => x.toISOString().slice(0, 10);
    return api.getJson<UsageSummary>(`ai/v1/usage/summary?From=${d(from)}&To=${d(to)}`);
}

const fmt = (n: number) => (n >= 1e6 ? `${(n / 1e6).toFixed(1)}M` : n >= 1e3 ? `${(n / 1e3).toFixed(1)}k` : String(n));

/** Plain-text table, one row per channel and model. */
export function formatUsage(u: UsageSummary): string {
    const billed = new Map((u.ClientTypes ?? []).map((c) => [c.ClientType, c.Billed]));
    const rows = (u.Totals ?? []).map((t) => {
        const input = t.InputTokens + (t.CachedInputTokens ?? 0);
        const channel = `${t.ClientType}${billed.get(t.ClientType) ? ' (API credits)' : ' (plan)'}`;
        const cost = billed.get(t.ClientType) && typeof t.CostMicros === 'number' ? `  ${(t.CostMicros / 1e6).toFixed(2)} credits` : '';
        return `  ${channel.padEnd(22)} ${t.Model.padEnd(12)} ${String(t.Calls).padStart(5)} calls  ${fmt(input).padStart(7)} in  ${fmt(t.OutputTokens).padStart(7)} out${cost}`;
    });
    return [`Usage ${u.From} → ${u.To}:`, ...(rows.length ? rows : ['  (none)'])].join('\n');
}
