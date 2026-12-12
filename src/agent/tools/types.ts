import type { FunctionTool } from '../../lumo/types.js';

export interface ToolContext {
    cwd: string;
    signal?: AbortSignal;
}

export interface ToolResult {
    content: string;
    isError?: boolean;
}

export interface LocalTool {
    definition: FunctionTool;
    /** Read-only tools never need approval and stay available in plan mode. */
    readOnly: boolean;
    /** Runs programs (approval rules differ from file edits in auto-edit mode). */
    exec?: boolean;
    /** One-line human summary of a call, for approvals and logs. */
    describe(args: Record<string, unknown>): string;
    run(args: Record<string, unknown>, ctx: ToolContext): Promise<ToolResult>;
}

export function str(args: Record<string, unknown>, key: string, required = true): string {
    const v = args[key];
    if (typeof v === 'string') return v;
    if (v === undefined && !required) return '';
    throw new Error(`argument "${key}" must be a string`);
}

export function num(args: Record<string, unknown>, key: string): number | undefined {
    const v = args[key];
    if (v === undefined || v === null) return undefined;
    const n = typeof v === 'number' ? v : Number(v);
    if (!Number.isFinite(n)) throw new Error(`argument "${key}" must be a number`);
    return n;
}

/** Keep tool output inside a size Lumo's context can take. */
export function truncate(text: string, max = 30_000): string {
    if (text.length <= max) return text;
    const head = text.slice(0, max * 0.7);
    const tail = text.slice(-max * 0.25);
    return `${head}\n\n[... ${text.length - head.length - tail.length} characters omitted ...]\n\n${tail}`;
}
