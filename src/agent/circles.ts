/**
 * Going round in circles with calls that are almost, not exactly, the same: the same command with
 * another `tail -n`, the same search with one more word, the same edit tried with a small change.
 * The exact-repeat guard in agent.ts does not see these. Each call is compared with the recent ones
 * of the same tool, with numbers made equal; when several are nearly the same a note asks the model
 * to stop and look at what it is missing. An idea from Lumo Code (`repeats.rs`), written for lumo-cli.
 */

/** Calls compared with, how alike counts as "nearly the same", how many make a circle. */
export const CIRCLE_WINDOW = 10;
export const CIRCLE_SIMILARITY = 0.8;
export const CIRCLE_COUNT = 4;
/** Calls between two notes, so the note does not come back at every step. */
export const CIRCLE_QUIET = 6;

function words(name: string, input: unknown): string[] {
    const text = `${name} ${JSON.stringify(input)}`.replace(/\d+/g, '#');
    return text.split(/[^\p{L}\p{N}#._/-]+/u).filter(Boolean);
}

/** Share of words the two have in common (Dice coefficient over the multisets). */
export function likeness(a: string[], b: string[]): number {
    if (!a.length && !b.length) return 1;
    const counts = new Map<string, number>();
    for (const w of a) counts.set(w, (counts.get(w) ?? 0) + 1);
    let shared = 0;
    for (const w of b) {
        const n = counts.get(w) ?? 0;
        if (n > 0) {
            shared++;
            counts.set(w, n - 1);
        }
    }
    return (2 * shared) / (a.length + b.length);
}

/**
 * Tools whose near repeats are the normal way of working: looking at a page again after each fix,
 * clicking through a page (19/12/2026: the note came up on preview and browser clicks while a page
 * was being fixed). Exact repeats of these are still caught by the guard in agent.ts.
 */
const ITERATIVE = /^(preview|mcp__[^_]+__(click|hover|fill|fill_form|type_text|press_key|take_screenshot|take_snapshot|wait_for|navigate_page))$/;

export class CircleWatch {
    private recent: { name: string; words: string[] }[] = [];
    private sinceNote = CIRCLE_QUIET;

    /** Record a call; returns how many nearly identical calls of the same tool there now are, when it makes a circle. */
    add(name: string, input: unknown): number | undefined {
        if (ITERATIVE.test(name)) return undefined;
        const w = words(name, input);
        const alike = this.recent.filter((r) => r.name === name && likeness(r.words, w) >= CIRCLE_SIMILARITY).length + 1;
        this.recent.push({ name, words: w });
        if (this.recent.length > CIRCLE_WINDOW) this.recent.shift();
        this.sinceNote++;
        if (alike >= CIRCLE_COUNT && this.sinceNote >= CIRCLE_QUIET) {
            this.sinceNote = 0;
            return alike;
        }
        return undefined;
    }

    reset(): void {
        this.recent = [];
        this.sinceNote = CIRCLE_QUIET;
    }
}

export function circleNote(name: string, n: number): string {
    return (
        `[lumo-cli: that is ${n} nearly identical ${name} calls in the last steps: you may be going round in circles. ` +
        'Stop and work out what you are missing. If you have been cutting the output down (head, tail, grep, a narrow range), ' +
        'look at all of it once. Then change approach, or tell the user what blocks you.]'
    );
}
