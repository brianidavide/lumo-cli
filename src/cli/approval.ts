/**
 * What the person sees when Lumo asks to run something: the question is one short line that points at the
 * tool line above it (`● $ command`), it does not repeat the command. When that tool line is cut (a long
 * command), the whole command is shown once, indented and broken between words, in grey, under it, so
 * whoever answers can read all of it before saying yes. A sub-agent's request (`[label] summary`) looks the same.
 * The choices (y / n / a / f / s) and the permission logic are not touched here.
 */
import type { ApprovalRequest } from '../agent/agent.js';
import { showHiddenText } from '../agent/hidden-text.js';
import { bold, dim, red, yellow } from '../output/text.js';
import { commandBlock, splitLabel, toolLabel, type LineLook } from '../output/toolline.js';
import { wrapText } from '../output/wrap.js';
import { displayWidth, fit } from './screen.js';

export { splitLabel };
export type ApprovalLook = LineLook;

/** The lines to print under the tool line (grey, indented, broken at `&&` `|` `;` then between words), or none when the line shows it all. */
export function approvalDetail(req: ApprovalRequest, look: ApprovalLook): string[] {
    // The tool line shortens long arguments and leaves out lists and objects: whoever answers must see them.
    if (req.name !== 'run_shell_command' && !req.change && /…|=\[\d+\]/.test(toolLabel(req.name, req.input)))
        return wrapText(showHiddenText(JSON.stringify(req.input, null, 2)), Math.max(20, look.cols - 5), 2).map((l) => dim(`    ${l}`));
    return commandBlock(req, look).map((l) => dim(l));
}

/** What the question calls the thing it asks about: a command is "this command"; a short summary stands for itself. */
function subject(req: ApprovalRequest, summary: string): string {
    if (req.name === 'run_shell_command') return 'this command';
    const flat = showHiddenText(summary.replace(/\s+/g, ' ').trim());
    return flat ? fit(flat, 44) : 'this call';
}

/** What "always" covers, in words. */
function scope(name: string): string {
    switch (name) {
        case 'run_shell_command':
            return 'commands';
        case 'write_file':
            return 'writes';
        case 'edit':
            return 'edits';
        default:
            return name;
    }
}

/**
 * The question: `? Allow this command (why it is risky)? [y/N]: `. With `always` (nothing forces the question)
 * the other choices are offered too. When the choices do not fit after the question they go on a line of their own.
 */
export function approvalQuestion(req: ApprovalRequest, always: boolean, look: ApprovalLook = { cols: 80, pretty: false }): string {
    const { label, summary } = splitLabel(req.summary);
    const from = label ? ` from ${label}` : '';
    const why = req.reason ? ` ${red(`(${req.reason})`)}` : '';
    const head = `${yellow('?')} Allow ${bold(subject(req, summary))}${from}${why}?`;
    if (!always) return `${head} ${dim('[y/N]')}: `;
    const items = ['[y]es', '[n]o', `[a]lways for ${scope(req.name)}`, ...(req.change ? ['[f] always this file'] : []), '[s]ave as rule'];
    const room = Math.max(40, look.cols - 1);
    if (displayWidth(`${head} ${items.join(' / ')}: `) <= room) return `${head} ${dim(items.join(' / '))}: `;
    // Not enough room after the question: the choices on their own line(s), whole items together.
    const lines: string[] = [];
    let cur = '';
    for (const item of items) {
        const next = cur ? `${cur} / ${item}` : item;
        if (cur && displayWidth(next) + 4 > room - 2) {
            lines.push(`${cur} /`);
            cur = item;
        } else cur = next;
    }
    lines.push(`${cur}: `);
    return `${head}\n${lines.map((l) => `  ${dim(l)}`).join('\n')}`;
}
