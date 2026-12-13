/** Whole tool outputs kept in memory for `read_output` (see read-output.ts). No imports: tools use it. */
export const MAX_KEPT = 30;
const MAX_STORED = 5_000_000;

const store = new Map<string, string>();
let counter = 0;

/** Keep `text` and return its id. */
export function keepOutput(text: string): string {
    const id = `out-${++counter}`;
    store.set(id, text.length > MAX_STORED ? text.slice(0, MAX_STORED) : text);
    while (store.size > MAX_KEPT) store.delete(store.keys().next().value!);
    return id;
}

export function storedOutput(id: string): string | undefined {
    return store.get(id);
}

