/** Room in the context before a new message: the terminal and the window do the same. */
import type { Agent } from './agent.js';
import { CHARS_PER_TOKEN, KEEP_RECENT_TOKENS } from './context.js';

/**
 * When the conversation has reached `limit`, first the free step: clear old tool output. Summarize the
 * older part (one message) only if that is not enough. Returns whether anything was done.
 */
export async function makeRoomBefore(
    agent: Agent,
    o: { limit: number | undefined; usedTokens: number | undefined; window: number | undefined; signal: AbortSignal; save: () => Promise<void>; say: (text: string, failed?: boolean) => void }
): Promise<boolean> {
    // The last usage lags a step and leaves images out: take the larger of it and lumo-cli's own estimate.
    const used = Math.max(o.usedTokens ?? 0, agent.contextEstimate()) || undefined;
    if (!o.limit || !used || used < o.limit) return false;
    const full = `context ${Math.round((used / (o.window ?? used)) * 100)}% full`;
    const freed = Math.round(agent.pruneToolOutputs() / CHARS_PER_TOKEN);
    if (used - freed < o.limit * 0.8) {
        o.say(`${full}: cleared old tool output (about ${Math.round(freed / 1000)}k tokens)`);
        await o.save();
        return true;
    }
    o.say(`${full}: summarizing the older part of the conversation (one message)…`);
    try {
        await agent.compact('', o.signal, { trigger: 'auto', keepRecentChars: KEEP_RECENT_TOKENS * CHARS_PER_TOKEN });
        await o.save();
    } catch (error) {
        o.say(`compact failed: ${(error as Error).message}`, true);
    }
    return true;
}
