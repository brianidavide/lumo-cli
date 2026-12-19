/** Whole tool outputs kept in memory for `read_output` (see read-output.ts). No imports: tools use it. */
export const MAX_KEPT = 300;
const MAX_STORED = 5_000_000;
/** All kept outputs together: the oldest go first past this. */
const MAX_TOTAL = 60_000_000;

const store = new Map<string, string>();
let counter = 0;
let total = 0;

/** Keep `text` and return its id. */
export function keepOutput(text: string): string {
    const id = `out-${++counter}`;
    const kept = text.length > MAX_STORED ? text.slice(0, MAX_STORED) : text;
    store.set(id, kept);
    total += kept.length;
    while (store.size > MAX_KEPT || (total > MAX_TOTAL && store.size > 1)) {
        const oldest = store.keys().next().value!;
        total -= store.get(oldest)!.length;
        store.delete(oldest);
    }
    return id;
}

export function storedOutput(id: string): string | undefined {
    return store.get(id);
}

