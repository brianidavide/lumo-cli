import { keepOutput } from './output-store.js';
import type { FunctionTool } from '../../lumo/types.js';

export interface ToolContext {
    cwd: string;
    signal?: AbortSignal;
}

export interface ToolResult {
    content: string;
    isError?: boolean;
    /** The person said no to the confirmation: shown as their choice, not as an error. The model still gets `content`. */
    denied?: boolean;
    /** Images for Lumo to look at (base64). Sent in a user turn after the tool results. */
    images?: { data: string; mimeType: string }[];
}

export interface FileChange {
    /** Absolute path. */
    path: string;
    /** Content before the call; null when the file does not exist yet. */
    before: string | null;
    after: string;
}

export interface LocalTool {
    definition: FunctionTool;
    /** Read-only tools never need approval and stay available in plan mode. */
    readOnly: boolean;
    /** Runs programs (approval rules differ from file edits in auto-edit mode). */
    exec?: boolean;
    /** Its results may carry text from outside (web pages, other systems): treat as untrusted. */
    external?: boolean;
    /** Offered to Lumo only after it looks the tool up with search_tools (many MCP tools). */
    deferred?: boolean;
    /**
     * For tools that change one file: the change the call would make, without making it
     * (approval preview and /undo). Undefined when the call would fail.
     */
    plan?(args: Record<string, unknown>, ctx: ToolContext): Promise<FileChange | undefined>;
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

/**
 * Keep tool output inside a size Lumo's context can take. The whole text stays on this machine
 * (`keepOutput`) and the cut says how to read it with `read_output`; `keep: false` for short summaries.
 */
export function truncate(text: string, max = 30_000, keep = max >= 1000): string {
    if (text.length <= max) return text;
    const head = text.slice(0, max * 0.7);
    const tail = text.slice(-max * 0.25);
    const omitted = text.length - head.length - tail.length;
    const how = keep ? `; full output: ${keepOutput(text)}, read it with read_output (offset or grep)` : '';
    return `${head}\n\n[... ${omitted} characters omitted${how} ...]\n\n${tail}`;
}
