/** Small unified line diff for approval previews (LCS; large files fall back to a summary). */

const MAX_CELLS = 4_000_000;

type Op = { kind: ' ' | '-' | '+'; line: string };

function lcsOps(a: string[], b: string[]): Op[] | undefined {
    // Trim the common head and tail first: edits are usually small.
    let start = 0;
    while (start < a.length && start < b.length && a[start] === b[start]) start++;
    let endA = a.length;
    let endB = b.length;
    while (endA > start && endB > start && a[endA - 1] === b[endB - 1]) {
        endA--;
        endB--;
    }
    const ma = a.slice(start, endA);
    const mb = b.slice(start, endB);
    if (ma.length * mb.length > MAX_CELLS) return undefined;
    const n = ma.length;
    const m = mb.length;
    const dp: Uint32Array[] = Array.from({ length: n + 1 }, () => new Uint32Array(m + 1));
    for (let i = n - 1; i >= 0; i--) {
        for (let j = m - 1; j >= 0; j--) {
            dp[i]![j] = ma[i] === mb[j] ? dp[i + 1]![j + 1]! + 1 : Math.max(dp[i + 1]![j]!, dp[i]![j + 1]!);
        }
    }
    const mid: Op[] = [];
    let i = 0;
    let j = 0;
    while (i < n && j < m) {
        if (ma[i] === mb[j]) {
            mid.push({ kind: ' ', line: ma[i]! });
            i++;
            j++;
        } else if (dp[i + 1]![j]! >= dp[i]![j + 1]!) mid.push({ kind: '-', line: ma[i++]! });
        else mid.push({ kind: '+', line: mb[j++]! });
    }
    while (i < n) mid.push({ kind: '-', line: ma[i++]! });
    while (j < m) mid.push({ kind: '+', line: mb[j++]! });
    return [
        ...a.slice(0, start).map((line) => ({ kind: ' ' as const, line })),
        ...mid,
        ...a.slice(endA).map((line) => ({ kind: ' ' as const, line })),
    ];
}

const split = (s: string) => (s === '' ? [] : s.replace(/\n$/, '').split('\n'));

/**
 * Unified diff body (`@@` hunks, `-`/`+`/` ` lines) between two texts; `before` null means a new file.
 * At most `maxLines` lines are returned, with a note on what was cut.
 */
export function unifiedDiff(before: string | null, after: string, context = 3, maxLines = 80): string[] {
    const a = split(before ?? '');
    const b = split(after);
    if (before === null) {
        const head = b.slice(0, maxLines).map((l) => `+${l}`);
        return b.length > maxLines ? [...head, `… (+${b.length - maxLines} more lines)`] : head;
    }
    const ops = lcsOps(a, b);
    if (!ops) return [`(${a.length} lines → ${b.length} lines; too large to diff)`];
    const changed = ops.map((o, k) => (o.kind !== ' ' ? k : -1)).filter((k) => k >= 0);
    if (!changed.length) return ['(no changes)'];
    // Group changes into hunks with `context` lines around them.
    const out: string[] = [];
    let k = 0;
    while (k < changed.length) {
        const from = Math.max(0, changed[k]! - context);
        let to = Math.min(ops.length - 1, changed[k]! + context);
        while (k + 1 < changed.length && changed[k + 1]! - context <= to + 1) {
            k++;
            to = Math.min(ops.length - 1, changed[k]! + context);
        }
        let la = 1;
        let lb = 1;
        for (let x = 0; x < from; x++) {
            if (ops[x]!.kind !== '+') la++;
            if (ops[x]!.kind !== '-') lb++;
        }
        const slice = ops.slice(from, to + 1);
        const na = slice.filter((o) => o.kind !== '+').length;
        const nb = slice.filter((o) => o.kind !== '-').length;
        out.push(`@@ -${la},${na} +${lb},${nb} @@`);
        for (const o of slice) out.push(`${o.kind}${o.line}`);
        k++;
    }
    return out.length > maxLines ? [...out.slice(0, maxLines), `… (+${out.length - maxLines} more lines)`] : out;
}
