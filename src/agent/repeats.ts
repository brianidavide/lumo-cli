/**
 * The same call again and again with the same result: Lumo is stuck, unless something changed in between.
 * Looking at a page again after an edit, or pressing the same button after filling in the form again, is
 * the normal way of working (25/12/2026: counted as loops, they ended two finished works in an error).
 *
 * So repeats are counted from the last step forward: a call that can change something, that worked, and that
 * is not itself a repeat. Two calls that alternate with the same results are no step forward.
 */
import { createHash } from 'node:crypto';

const WINDOW = 12;

const callId = (name: string, input: unknown): string => `${name}\u0000${JSON.stringify(input)}\u0000`;

export class RepeatWatch {
    private recent: { id: string; key: string; forward: boolean }[] = [];
    /** Calls refused since the last step forward. */
    private refused = new Set<string>();

    private sinceForward(): { id: string; key: string }[] {
        return this.recent.slice(Math.max(0, this.recent.findLastIndex((c) => c.forward)));
    }

    /** How many times this call already gave one same result since the last step forward (2 or more), else undefined. */
    repeated(name: string, input: unknown): number | undefined {
        const id = callId(name, input);
        const counts = new Map<string, number>();
        for (const c of this.sinceForward()) if (c.id === id) counts.set(c.key, (counts.get(c.key) ?? 0) + 1);
        const most = Math.max(0, ...counts.values());
        return most >= 2 ? most : undefined;
    }

    /** Record a call and its result; returns how many times it gave this result since the last step forward. */
    add(name: string, input: unknown, result: string, changes: boolean): number {
        const id = callId(name, input);
        const key = id + createHash('sha1').update(result).digest('hex');
        const forward = changes && !this.recent.some((c) => c.key === key);
        if (forward) this.refused.clear();
        this.recent.push({ id, key, forward });
        if (this.recent.length > WINDOW) this.recent.shift();
        return this.sinceForward().filter((c) => c.key === key).length;
    }

    /** Record a refusal; true when the same call had already been refused. */
    refuse(name: string, input: unknown): boolean {
        const id = callId(name, input);
        const again = this.refused.has(id);
        this.refused.add(id);
        return again;
    }

    reset(): void {
        this.recent = [];
        this.refused.clear();
    }
}
