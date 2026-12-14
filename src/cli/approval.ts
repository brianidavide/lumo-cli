/**
 * What the person sees when Lumo asks to run something: the question is one short line that points at the
 * tool line above it (`● $ command`), it does not repeat the command. When that tool line is cut (a long
 * command), the whole command is shown once, indented and broken between words, in grey, under it, so
 * whoever answers can read all of it before saying yes. A sub-agent's request (`[label] summary`) looks the same.
 * The choices (y / n / a / f / s) and the permission logic are not touched here.
 */
import type { ApprovalRequest } from '../agent/agent.js';
import { bold, dim, red, toolLabel, yellow } from '../output/text.js';
import { wrapText } from '../output/wrap.js';
import { displayWidth, fit } from './screen.js';

export interface ApprovalLook {
    /** Terminal width in columns. */
    cols: number;
    /** The colour look (tool lines cut to one line); false for plain output, where lines run on and wrap by themselves. */
    pretty: boolean;
}

/** A sub-agent's request arrives as `[label] summary`. */
export function splitLabel(summary: string): { label?: string; summary: string } {
    const m = /^\[([^\]\n]+)\] ([\s\S]*)$/.exec(summary);
    return m ? { label: m[1]!, summary: m[2]! } : { summary };
}

const INDENT = '    ';

/** The text of the call as the person needs to read it: the whole command, or the tool's own summary. */
function fullText(req: ApprovalRequest, summary: string): string {
    if (req.name === 'run_shell_command' && typeof req.input.command === 'string') return req.input.command;
    return summary;
}

/** Did the tool line (the renderer's `● label` or `↳ agent label`) show the whole call? */
function lineShowsAll(req: ApprovalRequest, label: string | undefined, text: string, look: ApprovalLook): boolean {
    const shown = toolLabel(req.name, req.input);
    if (shown.endsWith('…')) return false; // cut to 200 characters (or 120 for other tools)
    if (req.name === 'run_shell_command' && /\n/.test(text.trim())) return false; // the line shows a script flattened
    if (!look.pretty) return true; // plain output is not cut: the terminal wraps it
    const lead = label ? 4 + displayWidth(label) + 1 : 2; // "● " or "  ↳ label "
    return lead + displayWidth(shown) <= Math.max(40, look.cols - 1);
}

/** The lines to print under the tool line (grey, indented, broken between words), or none when the line shows it all. */
export function approvalDetail(req: ApprovalRequest, look: ApprovalLook): string[] {
    const { label, summary } = splitLabel(req.summary);
    const text = fullText(req, req.name === 'run_shell_command' ? summary.replace(/^\$ /, '') : summary);
    if (lineShowsAll(req, label, text, look)) return [];
    return wrapText(text.trimEnd(), Math.max(20, look.cols - 1 - INDENT.length)).map((l) => dim(`${INDENT}${l}`));
}

/** What the question calls the thing it asks about: a command is "this command"; a short summary stands for itself. */
function subject(req: ApprovalRequest, summary: string): string {
    if (req.name === 'run_shell_command') return 'this command';
    const flat = summary.replace(/\s+/g, ' ').trim();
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
