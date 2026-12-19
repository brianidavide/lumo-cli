/**
 * Command output made shorter without losing what matters: progress bars redrawn with \r keep only
 * their last state, runs of the same line become one line with a count, long runs of progress lines
 * (percentages, "x/y", downloads) keep the first and the last, and when the output is still too long
 * the lines with errors or warnings from the part that is cut are listed after it. An idea from
 * Lumo Code (`compress.rs`, bash output compression), written for lumo-cli. The full output is kept
 * on this machine anyway (`truncate` → read_output).
 */
import { keepOutput } from './output-store.js';

const PROGRESS = /(\d{1,3}(\.\d+)?\s?%|\b\d+\s?\/\s?\d+\b|\bETA\b|\b\d+(\.\d+)?\s?(k|M|G)i?B\/s\b|[█▓▒░#=]{5,}|\[[=>\-\s.#]{5,}\])/;
const PROBLEM = /\b(error|errors|failed|failure|fatal|exception|traceback|warning|warn|panic|denied|not found|cannot|can't|undefined|segmentation fault|assert)/i;
const RUN = 5;

export function compressOutput(text: string): string {
    // \r redraws: only what is left on screen.
    const lines = text.split('\n').map((l) => (l.includes('\r') ? (l.split('\r').filter((p) => p.length).at(-1) ?? '') : l));
    const out: string[] = [];
    for (let i = 0; i < lines.length; ) {
        const line = lines[i]!;
        // The same line again and again.
        let j = i + 1;
        while (j < lines.length && lines[j] === line) j++;
        if (j - i >= 3 && line.trim()) {
            out.push(`${line}   [same line ×${j - i}]`);
            i = j;
            continue;
        }
        // A run of progress lines without problems: first, a count, last.
        j = i;
        while (j < lines.length && PROGRESS.test(lines[j]!) && !PROBLEM.test(lines[j]!)) j++;
        if (j - i >= RUN) {
            out.push(lines[i]!, `[… ${j - i - 2} progress lines …]`, lines[j - 1]!);
            i = j;
            continue;
        }
        out.push(line);
        i++;
    }
    return out.join('\n');
}

/**
 * compressOutput, then a cut like `truncate` (70% head, 25% tail) when still too long. The original,
 * uncompressed output is kept for read_output, and the error and warning lines of the cut part are
 * listed after it.
 */
export function shortenOutput(text: string, max: number): string {
    const short = compressOutput(text);
    if (short.length <= max) return short;
    const head = short.slice(0, max * 0.7);
    const tail = short.slice(-max * 0.25);
    const middle = short.slice(head.length, short.length - tail.length);
    const problems = middle
        .split('\n')
        .filter((l) => PROBLEM.test(l))
        .slice(0, 40)
        .map((l) => (l.length > 300 ? `${l.slice(0, 300)}…` : l));
    const listed = problems.length ? `\n[lines with errors or warnings in the omitted part:]\n${problems.join('\n')}\n` : '';
    return `${head}\n\n[... ${middle.length} characters omitted; full output: ${keepOutput(text)}, read it with read_output (offset or grep) ...]\n${listed}\n${tail}`;
}
