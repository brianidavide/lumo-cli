/**
 * What the person allowed for the rest of a session when Lumo asked: every call of a kind, one file, or
 * a rule saved in the project. The terminal and the window ask in their own way and share this.
 * Calls that must be confirmed whatever the mode (`reason` set) are never covered.
 */
import type { ApprovalRequest } from './agent.js';
import { PermissionRules, saveAllowRule } from './rules.js';
import { isTrusted, projectNeedsTrust, trustFolder } from './trust.js';

/** y: this once, a: always this kind, f: always this file, s: save as a rule, n: no. */
export type ApprovalAnswer = 'y' | 'n' | 'a' | 'f' | 's';

/** The answers a request can take. */
export function approvalChoices(req: ApprovalRequest): ApprovalAnswer[] {
    if (req.reason) return ['y', 'n'];
    return ['y', 'n', 'a', ...(req.change ? (['f'] as const) : []), 's'];
}

export class Allowances {
    private readonly kinds = new Set<string>();
    private readonly files = new Set<string>();
    /** Rules saved during this session (they are also in the project's settings.local.json). */
    private readonly rules = new PermissionRules();
    private saved = 0;

    constructor(private readonly cwd: string) {}

    covers(req: ApprovalRequest): boolean {
        if (req.reason) return false;
        return (
            this.kinds.has(req.name) ||
            this.rules.match(req.name, req.input, this.cwd)?.action === 'allow' ||
            Boolean(req.change && this.files.has(req.change.path))
        );
    }

    /** Take an answer: whether the call may run, and for a saved rule where it went. An answer the request does not offer is a no. */
    async answer(req: ApprovalRequest, answer: ApprovalAnswer): Promise<{ ok: boolean; rule?: string; file?: string; untrusted?: boolean }> {
        if (answer === 'n' || !approvalChoices(req).includes(answer)) return { ok: false };
        if (answer === 'a') this.kinds.add(req.name);
        if (answer === 'f') this.files.add(req.change!.path);
        if (answer !== 's') return { ok: true };
        const rule = PermissionRules.suggest(req.name, req.input, this.cwd);
        const file = await saveAllowRule(this.cwd, rule);
        this.rules.add('allow', [rule]);
        this.saved++;
        // The rule is the user's own: trust the folder for it, unless that would also switch on
        // hooks or allow rules the project brought itself.
        let untrusted = false;
        if (!(await isTrusted(this.cwd))) {
            const need = await projectNeedsTrust(this.cwd);
            if (need.hooks === 0 && need.allow <= this.saved) await trustFolder(this.cwd);
            else untrusted = true;
        }
        return { ok: true, rule, file, ...(untrusted ? { untrusted } : {}) };
    }
}
