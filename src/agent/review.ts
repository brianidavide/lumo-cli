/**
 * The independent review before the final answer. Measured on 23/12/2026 (bench/operare.mjs): Lumo checks its
 * own work often and does not see what is wrong with it (2-2.7 such defects per work, Codex 0.8). The same
 * finished works, reviewed by lumo-lite in a context of its own and corrected by lumo-max, went from 7.0 to
 * 8.8 in the blind judgment, preferred 13 times out of 14, for about 6 lumo-max messages each.
 *
 * The reviewer gets the request, the files and the answer, never the reasoning that made them. It says nothing
 * about any kind of task: what to check comes from the request.
 */
import { appendFile, mkdir, mkdtemp, readdir, stat, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { dirname, join, relative } from 'node:path';

const SKIP_DIRS = new Set(['lumo-images', 'node_modules', 'venv', '__pycache__', 'target', 'dist', 'build', 'coverage']);
const MAX_ENTRIES = 20_000;
const MAX_NAMED = 40;

/** Shorter turns are reviewed only when they made a file of some size: a whole page can be written in one step. */
const MIN_STEPS = 4;
const MIN_NEW_BYTES = 1000;
/** A code, not a sentence: with "NO PROBLEMS FOUND" the live reviewer answered it in Italian (2 of 8, 23/12/2026) and Lumo was called back for nothing. */
export const NO_PROBLEMS = 'REVIEW_OK';
/** The codes of a reply that stand alone on their line, in order: one inside a sentence ("I do not return REVIEW_OK") says nothing. */
const codesAlone = (text: string): string[] => text.split('\n').map((l) => l.replace(/^[\s*_`#>-]+|[\s*_`.]+$/g, '')).filter((l) => /^(REVIEW_OK|KEEP_(A|B|SAME))$/.test(l));
/**
 * The code counts alone, or as the last line. A reviewer that went round in circles wrote it in passing in 46,000 characters
 * of thoughts, with 7 points found, and its review was lost (29/12/2026).
 */
export const foundNothing = (report: string): boolean => codesAlone(report.trim().split('\n').at(-1)!)[0] === NO_PROBLEMS;

export const REVIEWER = 'review';
export const CHOOSER = 'compare';

/** What the reviewer may use: look, read and run. No MCP servers (they can act outside), no file changes. */
const TOOLS = new Set(['read_file', 'list_directory', 'glob', 'grep_search', 'preview', 'read_output', 'run_shell_command', 'shell_output', 'shell_kill']);
export const reviewerTool = (name: string): boolean => TOOLS.has(name);

/** Every file of the project with its time and size. Undefined when there are too many to compare. */
export async function snapshot(cwd: string, depth = 6): Promise<Map<string, string> | undefined> {
    const files = new Map<string, string>();
    let seen = 0;
    const walk = async (dir: string, level: number): Promise<void> => {
        const entries = (await readdir(dir, { withFileTypes: true }).catch(() => [])).filter((e) => !e.name.startsWith('.'));
        if ((seen += entries.length) > MAX_ENTRIES) return;
        await Promise.all(
            entries
                .filter((e) => !e.isDirectory())
                .map(async (e) => {
                    const full = join(dir, e.name);
                    const s = await stat(full).catch(() => undefined);
                    if (s) files.set(full, `${s.mtimeMs}:${s.size}`);
                })
        );
        for (const e of entries) {
            if (seen > MAX_ENTRIES) return;
            if (e.isDirectory() && level < depth && !SKIP_DIRS.has(e.name)) await walk(join(dir, e.name), level + 1);
        }
    };
    await walk(cwd, 0);
    return seen > MAX_ENTRIES ? undefined : files;
}

export interface Changes {
    created: string[];
    changed: string[];
    deleted: string[];
}

export function changesSince(before: Map<string, string>, now: Map<string, string>, cwd: string): Changes {
    const out: Changes = { created: [], changed: [], deleted: [...before.keys()].filter((f) => !now.has(f)).map((f) => relative(cwd, f)) };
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

/**
 * The changed files as they were before this turn, in a folder of their own: without them, outside a git repository, the
 * reviewer went looking for them in the user's other folders (28/12/2026). `edits` are the turn's changes, oldest first.
 * A file that a command had already changed before the first edit is left out: its size is not the one at the start.
 */
export async function keepOriginals(edits: { path: string; before: string | null }[], changes: Changes, start: Map<string, string>, cwd: string): Promise<{ dir: string; files: string[] } | undefined> {
    const files = changes.changed.flatMap((name) => {
        const path = join(cwd, name);
        const before = edits.find((e) => e.path === path)?.before;
        return typeof before === 'string' && Buffer.byteLength(before) === Number(start.get(path)?.split(':')[1]) ? [{ name, before }] : [];
    });
    if (!files.length) return undefined;
    const dir = await mkdtemp(join(tmpdir(), 'lumo-before-'));
    for (const f of files) {
        await mkdir(dirname(join(dir, f.name)), { recursive: true });
        await writeFile(join(dir, f.name), f.before);
    }
    return { dir, files: files.map((f) => f.name) };
}

/** For the benchmark: LUMO_CLI_REVIEW_LOG names a file that gets the answer before the review and the report. */
export async function logReview(entry: Record<string, unknown>): Promise<void> {
    const file = process.env.LUMO_CLI_REVIEW_LOG;
    if (file) await appendFile(file, `${JSON.stringify(entry)}\n`).catch(() => {});
}

/** Small edits and tiny files are not worth the minute or two a review takes. */
export function worthReview(steps: number, changes: Changes, now: Map<string, string>, cwd: string): boolean {
    if (changes.created.length + changes.changed.length + changes.deleted.length === 0) return false;
    return steps >= MIN_STEPS || changes.created.some((f) => Number(now.get(join(cwd, f))?.split(':')[1]) >= MIN_NEW_BYTES);
}

const list = (files: string[]) => files.slice(0, MAX_NAMED).join(', ') + (files.length > MAX_NAMED ? ` and ${files.length - MAX_NAMED} more` : '');

/**
 * Chosen by measure (bench/istruzioni-revisore.mjs, 23/12/2026, lumo-lite on 8 finished works): asked for "the
 * problems, if any", it found 3 of 14 serious defects; as the person who receives the work, 8; asked besides for
 * the weakest points instead of a verdict, 10, with more false alarms (14), which Lumo checks before correcting.
 * It always gives 8, and the last ones are often taste. Tried on 25/12/2026 on 16 works: no number, only what is proved,
 * the smallest correction. A third of the messages, but it missed real defects: +0.50 against +0.78 for this brief in the
 * same blind judgment. What limits the damage is the choice between the two versions (compareBrief).
 */
export function reviewBrief(request: string, answer: string, changes: Changes, originals?: { dir: string; files: string[] }): string {
    return [
        'You are the person who made the request below, and you have just received the finished work in this folder. ' +
            'You did not make it, and you will be the one to live with its faults. With several messages, the last ones count: judge the work done for them.',
        `The request:\n"""\n${request.trim().slice(0, 8000)}\n"""`,
        `Files created: ${list(changes.created) || 'none'}\nFiles changed: ${list(changes.changed) || 'none'}\n${changes.deleted.length ? `Files deleted: ${list(changes.deleted)}\n` : ''}` +
            'The other files were there before. ' +
            (originals
                ? `As they were before this work, ${originals.files.length < changes.changed.length ? list(originals.files) : 'the changed files'} are in ${originals.dir}, with the same names: ` +
                  'compare them to see what changed. That folder is a copy made for you, not part of the work.'
                : 'In a git repository, git diff shows what changed.'),
        `The final answer that came with the work:\n"""\n${answer.trim().slice(0, 4000)}\n"""`,
        '1. Who will receive or use this, and what will they do with it next? Do it yourself, from start to end, on the real thing: first the normal way, ' +
            'then the ways that go wrong in real life (a mistake, a missing, extreme or unusual value, a change made later, another device or program).\n' +
            '2. Then go through it piece by piece, every sentence, number, state and function. Is it true? Is it right in each of the cases it applies to, ' +
            'not only the common one? Does it deal with everything the request and its sources raise? Would a demanding expert of this craft send it back?\n' +
            '3. Compare the final answer with what you found: is everything it claims true, and does it say what the person needs to know?',
        'What the work says about itself is not evidence. Do not change any file here; work on copies in the system temp folder.',
        'Do not say whether the work is good, and do not list what is right: finished work nearly always has weak points, and your task is to find them. ' +
            'Answer with the 8 weakest points you verified, the most harmful first, one per line: where it is, what is wrong and for whom, what you saw that ' +
            `proves it, how it should be instead. Only if you truly verified none, your whole answer is this code, never translated: ${NO_PROBLEMS}`,
    ].join('\n\n');
}

/**
 * The request sets the limit of the corrections. On 27/12/2026, on three code tasks whose first version was already good, the
 * corrections made the work worse: the reviewer's points were nearly all true, and nearly all about something nobody had asked for.
 * Chosen among three wordings on 12 works, same drafts and reports, same blind judgment: 8.4 against 7.7 of the note before
 * (code 7.1 -> 8.7, the rest 8.3 -> 8.1). Telling apart what Lumo made anew from what was there before did worse (7.9 and 8.2).
 */
export function reviewNote(report: string, prefix: string): string {
    return (
        `${prefix} an independent reviewer, who saw only the request and the finished work, reports:\n${report.trim().slice(0, 12000)}\n\n` +
        'Check each point on the real files, then sort it by the request, before you touch anything:\n' +
        '- the work does not do what was asked, says something untrue, spoils something that was right before, or lacks something the user cannot do without ' +
        'for the use they asked it for: correct it at its source and rebuild;\n' +
        '- the point is wrong: leave the work as it is;\n' +
        '- the point is true but goes beyond the request: leave the work as it is. If it can do real harm, tell the user in one sentence of the final answer, and they will decide.\n' +
        'What was there before your work and the request does not ask to change stays exactly as it was: what it accepts and refuses, what it prints, its tests, its text. ' +
        'If your work already changed some of it without need, put it back. Every line changed is a line the user has to check. ' +
        'Change nothing else. Look at the result again after your changes. Then write your final answer again, complete, in the language and form the user ' +
        'asked for: it is the only one the user will read, so do not mention the review, earlier versions or corrections. Only claims you have evidence for, ' +
        'and say plainly what stays unsolved.]'
    );
}

export type Better = 'A' | 'B' | 'SAME';

/**
 * Which of two versions of the same work to deliver. The one who chooses knows neither the order nor the reason of the change.
 * In doubt lumo-lite takes A (16 pairs in both orders, 25/12/2026), so the version before the corrections goes in A: they
 * are kept when they are clearly better. The answer is a code: "BETTER" came back translated 3 times in 32.
 * The live project already has the corrections: its path stays out, or the chooser goes there to see "the original" (29/12/2026).
 */
export function compareBrief(request: string, answers: { A: string; B: string }, project?: string): string {
    const here = (text: string) => (project && project.length > 1 ? text.replace(new RegExp(`${project.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![\\w-]|\\.\\w)`, 'g'), '.') : text);
    return [
        'You are the person who made the request below. You received two finished versions of the work, in the folders A and B, and you will keep only one.' +
            (project ? ' They are copies of the project, without installed packages.' : ''),
        `The request:\n"""\n${here(request).trim().slice(0, 8000)}\n"""`,
        `The final answer that came with A:\n"""\n${here(answers.A).trim().slice(0, 4000)}\n"""`,
        `The final answer that came with B:\n"""\n${here(answers.B).trim().slice(0, 4000)}\n"""`,
        '1. Find every difference between A and B, in the files and in the answers.\n' +
            '2. For each difference that matters, check on the real thing which version is right: open it, run it, look at it, compare it with the request and its sources.\n' +
            '3. Do with each version what you would do with the work next. Which one could you use as it is, with fewer corrections by hand?',
        'The request sets the limits of the work. Where a version changes how something that was already there works, or what it accepts, and the request did not ask for it, ' +
            'that is a fault of that version, also when the change looks like an improvement. A case that neither the request nor its sources raise does not decide.',
        'Something wrong, lost, broken or invented weighs more than something added. More text or more functions are not a merit in themselves; neither is an answer ' +
            'that says more was checked. Do not change A or B; work on copies in the system temp folder.',
        'Answer with the differences that decided, one per line, with what you saw. Then a last line with one of these codes alone, never translated: KEEP_A, KEEP_B, or KEEP_SAME if neither is better.',
    ].join('\n\n');
}

/** The code, or a short last line that ends with the letter: the model sometimes rewrites the code ("USE_B", "MEGLIO: A", "保留 B"). */
export function betterOf(text: string): Better | undefined {
    const code = codesAlone(text).at(-1);
    if (code?.startsWith('KEEP_')) return code.slice(5) as Better;
    const last = text.trim().split('\n').at(-1)!.trim();
    const atEnd = /\bKEEP_(A|B|SAME)[\s.*_`]*$/.exec(last)?.[1];
    if (atEnd) return atEnd as Better;
    return last.length <= 30 ? (/(?:^|[\s_:*`])(A|B|SAME)[\s.*`]*$/.exec(last)?.[1] as Better | undefined) : undefined;
}
