/**
 * Hooks in Claude Code's format, so existing hooks and plugins work: commands run on agent events,
 * get a JSON description on stdin and answer with an exit code and optional JSON on stdout.
 *
 * Events: SessionStart, UserPromptSubmit, PreToolUse, PermissionRequest, PostToolUse, Stop.
 * Tool names are given (and matched) with Claude Code's names (Bash, Edit, Write, Read, ...), so
 * a matcher like "Edit|Write" works unchanged.
 *
 * Sources: ~/.config/lumo-cli/settings.json and <cwd>/.lumo/settings.json ({"hooks": {...}}),
 * plus hooks of loaded plugins (with CLAUDE_PLUGIN_ROOT set).
 */
import { spawn } from 'node:child_process';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

import { configDir } from '../config.js';

export const HOOK_EVENTS = ['SessionStart', 'UserPromptSubmit', 'PreToolUse', 'PermissionRequest', 'PostToolUse', 'PreCompact', 'Stop'] as const;
export type HookEvent = (typeof HOOK_EVENTS)[number];

interface HookCommand {
    type: 'command';
    command: string;
    timeout?: number;
}
interface HookMatcher {
    matcher?: string;
    hooks: HookCommand[];
}
interface HookEntry extends HookMatcher {
    /** Plugin folder, exposed as CLAUDE_PLUGIN_ROOT. */
    pluginRoot?: string;
    source: string;
}

/** lumo-cli tool name → Claude Code tool name, for matchers and hook input. */
export const CLAUDE_TOOL_NAMES: Record<string, string> = {
    run_shell_command: 'Bash',
    write_file: 'Write',
    edit: 'Edit',
    read_file: 'Read',
    list_directory: 'LS',
    glob: 'Glob',
    grep_search: 'Grep',
    delegate: 'Agent',
    ask_user_questions: 'AskUserQuestion',
    use_skill: 'Skill',
    web_search: 'WebSearch',
    web_extract: 'WebFetch',
    fetch_url: 'WebFetch',
    shell_output: 'BashOutput',
    shell_kill: 'KillShell',
    todo_write: 'TodoWrite',
};

export function claudeToolName(name: string): string {
    return CLAUDE_TOOL_NAMES[name] ?? name;
}

/** What the hooks of one event decided, merged. */
export interface HookOutcome {
    /** Block the prompt / tool / stop, with the reason for Lumo (or the user). */
    block?: string;
    /** Stop the whole turn (`continue: false`). */
    stop?: string;
    /** PreToolUse permissionDecision, or PermissionRequest behavior. */
    permission?: 'allow' | 'deny' | 'ask';
    permissionReason?: string;
    updatedInput?: Record<string, unknown>;
    /** Text for Lumo: SessionStart/UserPromptSubmit context, PostToolUse feedback. */
    context: string[];
    /** Messages for the user. */
    messages: string[];
}

export interface HookRunnerOptions {
    cwd: string;
    sessionId: string;
    transcriptPath?: string;
    permissionMode?: string;
}

function emptyOutcome(): HookOutcome {
    return { context: [], messages: [] };
}

function matches(matcher: string | undefined, tool: string | undefined): boolean {
    if (!matcher || matcher === '*' || tool === undefined) return true;
    try {
        return new RegExp(`^(?:${matcher})$`).test(tool);
    } catch {
        return matcher === tool;
    }
}

/**
 * ~/.config/lumo-cli/settings.json, then <cwd>/.lumo/settings.json and settings.local.json, parsed
 * (broken files skipped). `project` marks the project's own files, which need trust for hooks and
 * allow rules (trust.ts).
 */
export async function readSettings(cwd: string): Promise<{ file: string; data: Record<string, unknown>; project: boolean }[]> {
    const out: { file: string; data: Record<string, unknown>; project: boolean }[] = [];
    const files = [
        { file: join(configDir(), 'settings.json'), project: false },
        { file: join(cwd, '.lumo', 'settings.json'), project: true },
        { file: join(cwd, '.lumo', 'settings.local.json'), project: true },
    ];
    for (const { file, project } of files) {
        const text = await readFile(file, 'utf8').catch(() => undefined);
        if (!text) continue;
        try {
            out.push({ file, data: JSON.parse(text) as Record<string, unknown>, project });
        } catch {
            /* ignore a broken settings file */
        }
    }
    return out;
}

export class HookRunner {
    private entries: Partial<Record<HookEvent, HookEntry[]>> = {};

    constructor(private readonly opts: HookRunnerOptions) {}

    /** Add hooks from a settings-style object ({"hooks": {...}} or the bare map). */
    add(config: unknown, source: string, pluginRoot?: string): void {
        const root = (config && typeof config === 'object' && 'hooks' in config ? (config as { hooks: unknown }).hooks : config) as Record<
            string,
            unknown
        >;
        if (!root || typeof root !== 'object') return;
        for (const [event, list] of Object.entries(root)) {
            if (!(HOOK_EVENTS as readonly string[]).includes(event) || !Array.isArray(list)) continue;
            for (const m of list as HookMatcher[]) {
                const hooks = (m.hooks ?? []).filter((h) => h && h.type === 'command' && typeof h.command === 'string');
                if (!hooks.length) continue;
                (this.entries[event as HookEvent] ??= []).push({
                    ...(m.matcher !== undefined ? { matcher: m.matcher } : {}),
                    hooks,
                    source,
                    ...(pluginRoot ? { pluginRoot } : {}),
                });
            }
        }
    }

    /** Personal and project settings files. */
    /** Hooks from the settings files; the project's own only when the folder is trusted. */
    async loadSettings(projectTrusted = true): Promise<void> {
        for (const { file, data, project } of await readSettings(this.opts.cwd)) if (!project || projectTrusted) this.add(data, file);
    }

    has(event: HookEvent): boolean {
        return Boolean(this.entries[event]?.length);
    }

    count(): number {
        return Object.values(this.entries).reduce((n, l) => n + (l?.reduce((m, e) => m + e.hooks.length, 0) ?? 0), 0);
    }

    /** Run every hook of `event` whose matcher fits `tool` (Claude name), in order, and merge the answers. */
    async run(event: HookEvent, fields: Record<string, unknown> = {}, tool?: string): Promise<HookOutcome> {
        const out = emptyOutcome();
        const list = (this.entries[event] ?? []).filter((e) => matches(e.matcher, tool));
        if (!list.length) return out;
        const input = {
            session_id: this.opts.sessionId,
            transcript_path: this.opts.transcriptPath ?? '',
            cwd: this.opts.cwd,
            permission_mode: this.opts.permissionMode ?? 'default',
            hook_event_name: event,
            ...fields,
        };
        for (const entry of list) {
            for (const h of entry.hooks) {
                const res = await runCommand(h, JSON.stringify(input), this.opts.cwd, entry.pluginRoot);
                interpret(event, res, out);
                if (out.block || out.stop || out.permission === 'deny') return out;
            }
        }
        return out;
    }
}

interface CommandResult {
    code: number | null;
    stdout: string;
    stderr: string;
    timedOut: boolean;
}

function runCommand(h: HookCommand, stdin: string, cwd: string, pluginRoot?: string): Promise<CommandResult> {
    const command = pluginRoot ? h.command.replaceAll('${CLAUDE_PLUGIN_ROOT}', pluginRoot).replaceAll('${LUMO_PLUGIN_ROOT}', pluginRoot) : h.command;
    return new Promise((resolve) => {
        const shell = process.platform === 'win32' ? 'powershell.exe' : 'bash';
        const args = process.platform === 'win32' ? ['-NoProfile', '-Command', command] : ['-c', command];
        const child = spawn(shell, args, {
            windowsHide: true,
            cwd,
            env: {
                ...process.env,
                CLAUDE_PROJECT_DIR: cwd,
                LUMO_CLI: '1',
                ...(pluginRoot ? { CLAUDE_PLUGIN_ROOT: pluginRoot, LUMO_PLUGIN_ROOT: pluginRoot } : {}),
            },
            stdio: ['pipe', 'pipe', 'pipe'],
        });
        let stdout = '';
        let stderr = '';
        let timedOut = false;
        const timer = setTimeout(() => {
            timedOut = true;
            child.kill('SIGKILL');
        }, (h.timeout ?? 60) * 1000);
        child.stdout.on('data', (d) => (stdout += String(d)));
        child.stderr.on('data', (d) => (stderr += String(d)));
        child.on('error', (e) => {
            clearTimeout(timer);
            resolve({ code: 1, stdout, stderr: stderr || e.message, timedOut });
        });
        child.on('close', (code) => {
            clearTimeout(timer);
            resolve({ code, stdout, stderr, timedOut });
        });
        child.stdin.on('error', () => undefined);
        child.stdin.end(stdin);
    });
}

function interpret(event: HookEvent, res: CommandResult, out: HookOutcome): void {
    if (res.timedOut) {
        out.messages.push(`hook timed out (${event})`);
        return;
    }
    if (res.code === 2) {
        // Blocking error: stderr goes to Lumo (or to the user for UserPromptSubmit).
        const reason = res.stderr.trim() || 'blocked by a hook';
        if (event === 'PreToolUse' || event === 'PermissionRequest') {
            out.permission = 'deny';
            out.permissionReason = reason;
        } else out.block = reason;
        return;
    }
    if (res.code !== 0) {
        if (res.stderr.trim()) out.messages.push(`hook error (${event}): ${res.stderr.trim().split('\n')[0]}`);
        return;
    }
    const text = res.stdout.trim();
    if (!text) return;
    let data: Record<string, any> | undefined;
    if (text.startsWith('{')) {
        try {
            data = JSON.parse(text) as Record<string, any>;
        } catch {
            data = undefined;
        }
    }
    if (!data) {
        // Plain stdout is context for these two events (as in Claude Code); otherwise ignored.
        if (event === 'SessionStart' || event === 'UserPromptSubmit') out.context.push(text);
        return;
    }
    if (typeof data.systemMessage === 'string' && data.systemMessage) out.messages.push(data.systemMessage);
    if (data.continue === false) {
        out.stop = String(data.stopReason ?? 'stopped by a hook');
        return;
    }
    if (data.decision === 'block') out.block = String(data.reason ?? 'blocked by a hook');
    const hs = data.hookSpecificOutput as Record<string, any> | undefined;
    if (hs && typeof hs === 'object') {
        if (typeof hs.additionalContext === 'string' && hs.additionalContext) out.context.push(hs.additionalContext);
        if (event === 'PreToolUse') {
            const d = hs.permissionDecision;
            if (d === 'allow' || d === 'deny' || d === 'ask') {
                out.permission = d;
                if (hs.permissionDecisionReason) out.permissionReason = String(hs.permissionDecisionReason);
            }
            if (hs.updatedInput && typeof hs.updatedInput === 'object') out.updatedInput = hs.updatedInput as Record<string, unknown>;
        }
        if (event === 'PermissionRequest' && hs.decision && typeof hs.decision === 'object') {
            const b = hs.decision.behavior;
            if (b === 'allow' || b === 'deny') {
                out.permission = b;
                if (hs.decision.message) out.permissionReason = String(hs.decision.message);
            }
            if (hs.decision.updatedInput && typeof hs.decision.updatedInput === 'object') out.updatedInput = hs.decision.updatedInput;
        }
    }
    // Older PreToolUse form: {"decision": "approve" | "block"}.
    if (event === 'PreToolUse' && data.decision === 'approve') out.permission = 'allow';
    if (event === 'PreToolUse' && out.block) {
        out.permission = 'deny';
        out.permissionReason = out.block;
        delete out.block;
    }
}
