/**
 * Permission rules in Claude Code's format, in settings.json:
 *   {"permissions": {"allow": ["Bash(npm test)", "Bash(git diff:*)", "Edit(src/**)"], "ask": ["Bash(git commit:*)"], "deny": ["Read(.env)"]}}
 * A rule is a tool name (Claude's or lumo-cli's), optionally with a pattern: for Bash the command
 * (exact, `prefix:*`, or with `*` wildcards); for Read/Edit/Write a path glob (relative to the project,
 * `~/` for home, `//` for an absolute path); MCP tools as `mcp__server` or `mcp__server__tool`.
 * deny wins over ask, ask over allow. Rules never skip the checks that always ask (guard.ts).
 */
import { homedir } from 'node:os';
import { isAbsolute, relative, resolve } from 'node:path';

import { claudeToolName } from './hooks.js';

export type RuleAction = 'allow' | 'ask' | 'deny';

interface Rule {
    text: string;
    tool: string;
    pattern?: string;
}

const PATH_TOOLS: Record<string, string[]> = {
    Read: ['read_file', 'list_directory', 'glob', 'grep_search'],
    Edit: ['edit', 'write_file'],
    Write: ['write_file'],
};

export function parseRule(text: string): Rule | undefined {
    const m = /^\s*([\w.-]+)\s*(?:\((.*)\))?\s*$/s.exec(text);
    if (!m) return undefined;
    return { text, tool: m[1]!, ...(m[2] !== undefined && m[2] !== '' && m[2] !== '*' ? { pattern: m[2] } : {}) };
}

function escape(s: string): string {
    return s.replace(/[.+^${}()|[\]\\]/g, '\\$&');
}

/** `prefix:*` → prefix match; `*` → any text; otherwise exact. */
function commandMatches(pattern: string, command: string): boolean {
    const cmd = command.trim();
    if (pattern.endsWith(':*')) {
        const prefix = pattern.slice(0, -2).trim();
        return cmd === prefix || cmd.startsWith(`${prefix} `);
    }
    if (pattern.includes('*')) return new RegExp(`^${pattern.split('*').map(escape).join('.*')}$`, 's').test(cmd);
    return cmd === pattern.trim();
}

/** A path glob: `**` any depth, `*` within one segment, `?` one character. */
export function globToRegExp(glob: string): RegExp {
    let re = '';
    for (let i = 0; i < glob.length; i++) {
        const c = glob[i]!;
        if (c === '*' && glob[i + 1] === '*') {
            re += '.*';
            i++;
            if (glob[i + 1] === '/') i++;
        } else if (c === '*') re += '[^/]*';
        else if (c === '?') re += '[^/]';
        else re += escape(c);
    }
    return new RegExp(`^${re}$`);
}

function pathMatches(pattern: string, path: string, cwd: string): boolean {
    const abs = resolve(cwd, path.replace(/^~(?=\/|$)/, homedir()));
    let base = cwd;
    let glob = pattern;
    if (pattern.startsWith('//')) {
        base = '/';
        glob = pattern.slice(2);
    } else if (pattern.startsWith('~/')) {
        base = homedir();
        glob = pattern.slice(2);
    } else if (isAbsolute(pattern)) {
        base = '/';
        glob = pattern.slice(1);
    }
    const rel = relative(base, abs);
    if (rel.startsWith('..') || isAbsolute(rel)) return false;
    const re = globToRegExp(glob);
    // A folder pattern covers what is inside it.
    return re.test(rel) || (!glob.includes('*') && (rel === glob.replace(/\/$/, '') || rel.startsWith(`${glob.replace(/\/$/, '')}/`)));
}

function ruleMatches(rule: Rule, name: string, input: Record<string, unknown>, cwd: string): boolean {
    const claude = claudeToolName(name);
    if (name.startsWith('mcp__') && rule.tool.startsWith('mcp__')) {
        return !rule.pattern && (name === rule.tool || name.startsWith(`${rule.tool}__`));
    }
    const pathTools = PATH_TOOLS[rule.tool];
    if (pathTools) {
        if (!pathTools.includes(name)) return false;
        if (!rule.pattern) return true;
        const path = input.file_path ?? input.path;
        return typeof path === 'string' && pathMatches(rule.pattern, path, cwd);
    }
    if (rule.tool !== claude && rule.tool !== name) return false;
    if (!rule.pattern) return true;
    if (claude === 'Bash') return typeof input.command === 'string' && commandMatches(rule.pattern, input.command);
    return false; // a pattern on a tool that has none to match
}

export class PermissionRules {
    private readonly rules: Record<RuleAction, Rule[]> = { allow: [], ask: [], deny: [] };
    readonly invalid: string[] = [];

    add(action: RuleAction, texts: unknown): void {
        if (!Array.isArray(texts)) return;
        for (const t of texts) {
            const rule = typeof t === 'string' ? parseRule(t) : undefined;
            if (rule) this.rules[action].push(rule);
            else this.invalid.push(String(t));
        }
    }

    count(): number {
        return this.rules.allow.length + this.rules.ask.length + this.rules.deny.length;
    }

    /** The strongest rule that covers this call, with its text. */
    match(name: string, input: Record<string, unknown>, cwd: string): { action: RuleAction; rule: string } | undefined {
        for (const action of ['deny', 'ask', 'allow'] as const) {
            const hit = this.rules[action].find((r) => ruleMatches(r, name, input, cwd));
            if (hit) return { action, rule: hit.text };
        }
        return undefined;
    }

    /** The rule "always" saves for this call: the exact command, the file, or the tool. */
    static suggest(name: string, input: Record<string, unknown>, cwd: string): string {
        const claude = claudeToolName(name);
        if (claude === 'Bash' && typeof input.command === 'string') return `Bash(${input.command.trim()})`;
        const path = input.file_path ?? input.path;
        if ((claude === 'Edit' || claude === 'Write') && typeof path === 'string') {
            const rel = relative(cwd, resolve(cwd, path));
            return `Edit(${rel.startsWith('..') || isAbsolute(rel) ? `/${resolve(cwd, path)}` : rel})`;
        }
        return claude;
    }
}

/** The rules of the settings files: the project's `allow` rules only when the folder is trusted. */
export function rulesFromSettings(settings: { data: Record<string, unknown>; project: boolean }[], projectTrusted: boolean): PermissionRules {
    const rules = new PermissionRules();
    for (const { data, project } of settings) {
        const p = data.permissions as Record<string, unknown> | undefined;
        if (!p || typeof p !== 'object') continue;
        rules.add('deny', p.deny);
        rules.add('ask', p.ask);
        if (!project || projectTrusted) rules.add('allow', p.allow);
    }
    return rules;
}

/** Add an allow rule to <cwd>/.lumo/settings.local.json (the user chose [s] at a prompt). Returns the file. */
export async function saveAllowRule(cwd: string, rule: string): Promise<string> {
    const { mkdir, readFile, writeFile } = await import('node:fs/promises');
    const { join } = await import('node:path');
    const file = join(cwd, '.lumo', 'settings.local.json');
    let data: { permissions?: { allow?: string[] } } & Record<string, unknown> = {};
    try {
        data = JSON.parse(await readFile(file, 'utf8'));
    } catch {
        /* new file */
    }
    const allow = Array.isArray(data.permissions?.allow) ? data.permissions.allow : [];
    if (!allow.includes(rule)) allow.push(rule);
    data.permissions = { ...(data.permissions ?? {}), allow };
    await mkdir(join(cwd, '.lumo'), { recursive: true });
    await writeFile(file, `${JSON.stringify(data, null, 2)}\n`);
    return file;
}
