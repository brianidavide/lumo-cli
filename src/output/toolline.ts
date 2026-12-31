/**
 * The tool line (`● $ command`, `● read file`, `● delegate · what`) and the block that shows a whole command when
 * that line was cut. Shared by the renderer (yolo: the call goes ahead, but what ran is shown) and by the
 * confirmation (ask: the person reads it before answering). Plain strings; callers add colours.
 */
import { showHiddenText } from '../agent/hidden-text.js';
import { displayWidth } from '../cli/screen.js';
import { wrapText } from './wrap.js';

export function oneLine(v: unknown, max = 160): string {
    const s = typeof v === 'string' ? v : JSON.stringify(v);
    const flat = (s ?? '').replace(/\s+/g, ' ').trim();
    return flat.length > max ? `${flat.slice(0, max - 1)}…` : flat;
}

/** A scalar argument as short text, or undefined (objects and arrays are not shown whole). */
function scalar(v: unknown, max: number): string | undefined {
    if (typeof v === 'string') return v.trim() ? oneLine(v, max) : undefined;
    if (typeof v === 'number' || v === true) return String(v);
    return undefined;
}

const MAIN_KEYS = ['description', 'title', 'query', 'pattern', 'url', 'id', 'name', 'path', 'file_path', 'command', 'prompt', 'text', 'message', 'content'];

/** `key=value` for each argument, the main one first and without its key: what a tool was asked, not JSON. */
function argsText(input: Record<string, unknown>, mainFirst: boolean): string {
    const keys = Object.keys(input);
    const parts: string[] = [];
    let main: string | undefined;
    if (mainFirst) {
        main = MAIN_KEYS.find((k) => scalar(input[k], 80) !== undefined) ?? keys.find((k) => typeof input[k] === 'string' && scalar(input[k], 80) !== undefined);
        if (main) parts.push(scalar(input[main], 80)!);
    }
    for (const k of keys) {
        if (k === main) continue;
        const v = input[k];
        const text = scalar(v, 40);
        if (text !== undefined) parts.push(`${k}=${text}`);
        else if (Array.isArray(v) && v.length) parts.push(`${k}=[${v.length}]`);
        else if (v && typeof v === 'object' && Object.keys(v).length) parts.push(`${k}={…}`);
    }
    return oneLine(parts.join(' '), 160);
}

/** What the tool line says about a call (after the bullet): the command, the file, what was asked. */
export function toolLabel(name: string, input: unknown): string {
    return showHiddenText(rawLabel(name, input).replace(/[\r\n]+/g, ' '));
}

function rawLabel(name: string, input: unknown): string {
    const i = (input ?? {}) as Record<string, unknown>;
    const mcp = /^mcp__(.+?)__(.+)$/.exec(name);
    if (mcp) {
        const args = argsText(i, false);
        return `${mcp[1]}: ${mcp[2]}${args ? ` ${args}` : ''}`;
    }
    switch (name) {
        case 'run_shell_command':
            return `$ ${oneLine(i.command, 200)}`;
        case 'read_file':
            return `read ${Array.isArray(i.file_paths) ? i.file_paths.map(String).join(', ') : String(i.file_path ?? '')}`;
        case 'write_file':
            return `write ${String(i.file_path ?? '')}`;
        case 'edit':
            return `edit ${String(i.file_path ?? '')}`;
        case 'list_directory':
            return `ls ${String(i.path ?? '.')}`;
        case 'glob':
            return `glob ${String(i.pattern ?? '')}`;
        case 'grep_search':
            return `grep ${String(i.pattern ?? '')}`;
        case 'use_skill':
            return `skill ${String(i.name ?? '')}`;
        case 'read_skill_file':
            return `read ${String(i.skill ?? '')}/${String(i.path ?? '')}`;
        case 'execute_skill_script':
            return `run ${String(i.skill ?? '')}/${String(i.path ?? '')}${Array.isArray(i.args) ? ` ${(i.args as string[]).join(' ')}` : ''}`;
        case 'create_artifact':
            return `create ${String(i.type ?? 'document')} "${String(i.title ?? i.id ?? '')}"`;
        case 'delegate': {
            // What is handed over, in a few words (the full task is long and stays in the sub-agent).
            const what = scalar(i.description, 100) ?? scalar(i.subagent_type, 60) ?? scalar(i.prompt, 80);
            return what ? `delegate · ${what}` : 'delegate';
        }
        default: {
            const args = argsText(i, true);
            return args ? `${name} ${args}` : name;
        }
    }
}

// ---- a whole command, read before it runs or after it ran ------------------------------------------

/**
 * A one-line shell command cut into the lines a person reads it in: a new line before `&&`, `||` and `|`
 * (indented under the start of the statement) and after `;`, never inside quotes, `$( )` or `( )`. The
 * words of `do ... done` / `then ... fi` bodies are indented. Only spaces at a cut become line breaks: nothing
 * else of the command changes. A command that already has several lines keeps its own.
 */
export function splitCommand(command: string): string[] {
    if (/\n/.test(command.trim())) return command.trimEnd().split('\n');
    const text = command.trim();
    const cuts: { at: number; statement: boolean }[] = [];
    let single = false;
    let double = false;
    let tick = false;
    let depth = 0;
    for (let i = 0; i < text.length; i++) {
        const ch = text[i]!;
        if (ch === '\\' && !single) {
            i++;
            continue;
        }
        if (single) {
            if (ch === "'") single = false;
            continue;
        }
        if (double) {
            if (ch === '"') double = false;
            continue;
        }
        if (ch === "'") single = true;
        else if (ch === '"') double = true;
        else if (ch === '`') tick = !tick;
        else if (tick) continue;
        else if (ch === '(') depth++;
        else if (ch === ')') depth = Math.max(0, depth - 1);
        else if (depth > 0) continue;
        else if ((ch === '&' || ch === '|') && text[i + 1] === ch) {
            cuts.push({ at: i, statement: false });
            i++;
        } else if (ch === '|' && text[i - 1] !== '>') cuts.push({ at: i, statement: false });
        else if (ch === ';') {
            if (text[i + 1] === ';') i++;
            cuts.push({ at: i + 1, statement: true });
        }
    }
    const lines: string[] = [];
    let depthIndent = 0;
    let stmtIndent = 0;
    let start = 0;
    let startsStatement = true;
    const emit = (piece: string) => {
        if (!piece) return;
        if (startsStatement) {
            const word = /^\w+/.exec(piece)?.[0] ?? '';
            if (word === 'done' || word === 'fi' || word === 'esac' || word === 'else' || word === 'elif') depthIndent = Math.max(0, depthIndent - 1);
            stmtIndent = depthIndent * 2;
            lines.push(' '.repeat(stmtIndent) + piece);
            if (word === 'do' || word === 'then' || word === 'else') depthIndent++;
        } else lines.push(' '.repeat(stmtIndent + 2) + piece);
    };
    for (const cut of cuts) {
        emit(text.slice(start, cut.at).trim());
        start = cut.at;
        startsStatement = cut.statement;
    }
    emit(text.slice(start).trim());
    return lines.length ? lines : [text];
}

export interface CallLike {
    name: string;
    input: Record<string, unknown>;
    /** `describe()` of the call, with `[label] ` in front when a sub-agent makes it. */
    summary: string;
}

export interface LineLook {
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
function fullText(call: CallLike, summary: string): string {
    if (call.name === 'run_shell_command' && typeof call.input.command === 'string') return call.input.command;
    return summary;
}

/** Did the tool line (the renderer's `● label` or `↳ agent label`) show the whole call? */
function lineShowsAll(call: CallLike, label: string | undefined, text: string, look: LineLook): boolean {
    const shown = toolLabel(call.name, call.input);
    if (shown.endsWith('…')) return false; // cut to 200 characters (or 160 for other tools)
    if (call.name === 'run_shell_command' && /\n/.test(text.trim())) return false; // the line shows a script flattened
    if (!look.pretty) return true; // plain output is not cut: the terminal wraps it
    const lead = label ? 4 + displayWidth(label) + 1 : 2; // "● " or "  ↳ label "
    return lead + displayWidth(shown) <= Math.max(40, look.cols - 1);
}

/**
 * The lines that show the whole call under its tool line (indented, broken at `&&`, `|` and `;`, then between
 * words), or none when the tool line shows it all.
 */
export function commandBlock(call: CallLike, look: LineLook): string[] {
    const { label, summary } = splitLabel(call.summary);
    const text = fullText(call, call.name === 'run_shell_command' ? summary.replace(/^\$ /, '') : summary);
    if (lineShowsAll(call, label, text, look)) return [];
    const source = showHiddenText(call.name === 'run_shell_command' ? splitCommand(text).join('\n') : text.trimEnd());
    return wrapText(source, Math.max(20, look.cols - 1 - INDENT.length), 2).map((l) => `${INDENT}${l}`);
}
