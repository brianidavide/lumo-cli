/**
 * When to make room in the context window. `--compact-at` (or `compactAt` in settings.json) is a share
 * of the window ("85%") or a number of tokens ("100k", "100000"); `--context-window` (`contextWindow`)
 * overrides the window the models list reports. Default: 85% (as Lumo Code).
 */
import type { StreamUsage } from '../lumo/types.js';

export type CompactAt = { share: number } | { tokens: number };

export const DEFAULT_COMPACT_AT: CompactAt = { share: 0.85 };
/** Exchanges kept as they are when the older part is summarized (about 24k tokens, as Lumo Code). */
export const KEEP_RECENT_TOKENS = 24_000;
/** Rough characters per token, for estimates only. */
export const CHARS_PER_TOKEN = 4;

export function parseTokens(text: string): number | undefined {
    const m = /^\s*(\d+(?:\.\d+)?)\s*([kKmM]?)\s*$/.exec(text);
    if (!m) return undefined;
    const n = Number(m[1]) * (m[2]?.toLowerCase() === 'k' ? 1000 : m[2]?.toLowerCase() === 'm' ? 1_000_000 : 1);
    return n > 0 ? Math.round(n) : undefined;
}

export function parseCompactAt(text: string): CompactAt | undefined {
    const pct = /^\s*(\d+(?:\.\d+)?)\s*%\s*$/.exec(text);
    if (pct) {
        const share = Number(pct[1]) / 100;
        return share > 0 && share <= 1 ? { share } : undefined;
    }
    const tokens = parseTokens(text);
    return tokens ? { tokens } : undefined;
}

/** The threshold in tokens for this window, or undefined when the window is unknown and the setting is a share. */
export function compactLimit(at: CompactAt, window: number | undefined): number | undefined {
    if ('tokens' in at) return window ? Math.min(at.tokens, window) : at.tokens;
    return window ? Math.floor(window * at.share) : undefined;
}

export function usedTokens(usage: StreamUsage | undefined): number | undefined {
    if (!usage) return undefined;
    const used = usage.total_tokens ?? (usage.prompt_tokens ?? 0) + (usage.completion_tokens ?? 0);
    return used > 0 ? used : undefined;
}
