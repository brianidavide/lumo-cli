/**
 * The independent review before the final answer. Measured on 23/12/2026 (bench/operare.mjs): Lumo checks its
 * own work often and does not see what is wrong with it (2-2.7 such defects per work, Codex 0.8). The same
 * finished works, reviewed by lumo-lite in a context of its own and corrected by lumo-max, went from 7.0 to
 * 8.8 in the blind judgment, preferred 13 times out of 14, for about 6 lumo-max messages each.
 *
 * The reviewer gets the request, the files and the answer, never the reasoning that made them. It says nothing
 * about any kind of task: what to check comes from the request.
 */
import { appendFile, readdir, stat } from 'node:fs/promises';
import { join, relative } from 'node:path';

const SKIP_DIRS = new Set(['lumo-images', 'node_modules', 'venv', '__pycache__', 'target', 'dist', 'build', 'coverage']);
const MAX_ENTRIES = 4000;
const MAX_NAMED = 40;

/** Shorter turns are reviewed only when they made a file of some size: a whole page can be written in one step. */
const MIN_STEPS = 4;
const MIN_NEW_BYTES = 1000;
/** A code, not a sentence: with "NO PROBLEMS FOUND" the live reviewer answered it in Italian (2 of 8, 23/12/2026) and Lumo was called back for nothing. */
export const NO_PROBLEMS = 'REVIEW_OK';
export const REVIEWER = 'review';

/** What the reviewer may use: look, read and run. No MCP servers (they can act outside), no file changes. */
const TOOLS = new Set(['read_file', 'list_directory', 'glob', 'grep_search', 'preview', 'read_output', 'run_shell_command', 'shell_output', 'shell_kill']);
export const reviewerTool = (name: string): boolean => TOOLS.has(name);

/** Every file of the project with its time and size. Undefined when there are too many to compare. */
export async function snapshot(cwd: string, depth = 6): Promise<Map<string, string> | undefined> {
    const files = new Map<string, string>();
    let seen = 0;
    const walk = async (dir: string, level: number): Promise<void> => {
        for (const e of await readdir(dir, { withFileTypes: true }).catch(() => [])) {
            if (++seen > MAX_ENTRIES) return;
            if (e.name.startsWith('.')) continue;
            const full = join(dir, e.name);
            if (e.isDirectory()) {
                if (level < depth && !SKIP_DIRS.has(e.name)) await walk(full, level + 1);
            } else {
                const s = await stat(full).catch(() => undefined);
                if (s) files.set(full, `${s.mtimeMs}:${s.size}`);
            }
        }
    };
    await walk(cwd, 0);
    return seen > MAX_ENTRIES ? undefined : files;
}

export interface Changes {
    created: string[];
    changed: string[];
}

export function changesSince(before: Map<string, string>, now: Map<string, string>, cwd: string): Changes {
    const out: Changes = { created: [], changed: [] };
    for (const [file, mark] of now) {
        const was = before.get(file);
        if (was === undefined) out.created.push(relative(cwd, file));
        else if (was !== mark) out.changed.push(relative(cwd, file));
    }
    return out;
}

/**
 * What the user asked, in their words: the last messages of the conversation, so that "ok, go on" is read with
 * the request it refers to.
 */
export function requestText(said: string[]): string {
    const last = said.map((t) => t.trim()).slice(-6);
    // The most recent words count most: older messages give way first.
    while (last.length > 1 && last.join('').length > 8000) last.shift();
    return last.map((t, i) => (i < last.length - 1 ? `(earlier) ${t}` : t)).join('\n\n');
}

/** For the benchmark: LUMO_CLI_REVIEW_LOG names a file that gets the answer before the review and the report. */
export async function logReview(entry: Record<string, unknown>): Promise<void> {
    const file = process.env.LUMO_CLI_REVIEW_LOG;
    if (file) await appendFile(file, `${JSON.stringify(entry)}\n`).catch(() => {});
}

/** Small edits and tiny files are not worth the minute or two a review takes. */
export function worthReview(steps: number, changes: Changes, now: Map<string, string>, cwd: string): boolean {
    if (changes.created.length + changes.changed.length === 0) return false;
    return steps >= MIN_STEPS || changes.created.some((f) => Number(now.get(join(cwd, f))?.split(':')[1]) >= MIN_NEW_BYTES);
}

const list = (files: string[]) => files.slice(0, MAX_NAMED).join(', ') + (files.length > MAX_NAMED ? ` and ${files.length - MAX_NAMED} more` : '');

export function reviewBrief(request: string, answer: string, changes: Changes): string {
    return [
        'You are an independent reviewer. Somebody was given the request below and delivered the work in this folder. ' +
            'With several messages, the last ones count: judge the work done for them. ' +
            'You did not make it: judge the result as the person who asked for it will receive it.',
        `The request:\n"""\n${request.trim().slice(0, 8000)}\n"""`,
        `Files created: ${list(changes.created) || 'none'}\nFiles changed: ${list(changes.changed) || 'none'}\n` +
            'The other files were there before. In a git repository, git diff shows what changed.',
        `Their final answer:\n"""\n${answer.trim().slice(0, 4000)}\n"""`,
        '1. Before opening the work, list for yourself what the request really requires, explicit and implied, and where a result that looks right could still be wrong.\n' +
            '2. Then check each point on the real thing: open it, run it, look at it in every form people will use it, recompute it from the original files. ' +
            'What the work says about itself is not evidence.\n' +
            '3. Compare the final answer with what you found: is everything it claims true?',
        'Do not change any file here; work on copies in the system temp folder if you need to.',
        'Answer with the problems only, the most serious first, one per line: where it is, what is wrong, what you saw that proves it. At most 10. ' +
            `Leave out matters of taste and anything you did not verify. If there are none, your whole answer is this code, as it is, never translated: ${NO_PROBLEMS}. Never write the code together with a problem.`,
    ].join('\n\n');
}

export function reviewNote(report: string, prefix: string): string {
    return (
        `${prefix} an independent reviewer, who saw only the request and the finished work, reports:\n${report.trim().slice(0, 6000)}\n\n` +
        'Check each point on the real files. Where it is right, correct the work at its source and rebuild; where it is wrong, leave the work as it is. ' +
        'Change nothing else. Look at the result again after your changes. Then write your final answer again, complete, in the language and form the user ' +
        'asked for: it is the only one the user will read, so do not mention the review, earlier versions or corrections. Only claims you have evidence for, ' +
        'and say plainly what stays unsolved.]'
    );
}
