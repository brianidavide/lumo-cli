/** Conversation turn as Lumo's backend models it (`Role` in lumo-api-client types-api.ts). */
export type TurnRole = 'system' | 'user' | 'assistant' | 'tool_call' | 'tool_result';

export interface TurnImage {
    /** Base64 image bytes (plaintext; encrypted on send). */
    data: string;
    id: string;
}

export interface Turn {
    role: TurnRole;
    content: string;
    images?: TurnImage[];
    /** Lumo's reasoning for this step (assistant turns). Lumo's API drops reasoning fields, so it is sent
     * back inside the content as working notes (see agent.ts, workingNotes). */
    reasoning?: string;
}

/** OpenAI function tool, executed on this machine. */
export interface FunctionTool {
    type: 'function';
    function: {
        name: string;
        description: string;
        parameters: Record<string, unknown>;
    };
}

/** Built-in tools Lumo's backend executes itself (name-only shape on the wire). */
export type ServerToolName =
    | 'proton_info'
    | 'web_search'
    | 'web_extract'
    | 'weather'
    | 'stock'
    | 'cryptocurrency'
    | 'generate_image'
    | 'describe_image'
    | 'edit_image';

export const MODELS = ['auto', 'lumo-lite', 'lumo-max', 'apertus-15', 'lumo-preview'] as const;
export type ModelChoice = (typeof MODELS)[number];

export interface ToolCall {
    id: string;
    name: string;
    /** JSON-encoded arguments. */
    arguments: string;
}

export interface RemainingLimits {
    lite?: number;
    max?: number;
    images?: number;
}

export interface StreamUsage {
    completion_tokens?: number;
    prompt_tokens?: number;
    total_tokens?: number;
    remaining_limits?: RemainingLimits;
    applied_limit_category?: string;
    image_limit_applied?: boolean;
}

/** Decrypted events from one completion round. */
export type LumoEvent =
    | { type: 'queued' }
    | { type: 'model'; model: string }
    | { type: 'text'; text: string }
    | { type: 'reasoning'; text: string }
    | { type: 'server_tool_call'; id: string; name: string; arguments?: string }
    | { type: 'server_tool_result'; id: string; content: string }
    | { type: 'image'; id: string; data: string; seed?: number }
    | { type: 'usage'; usage: StreamUsage }
    | { type: 'answer_now'; jobId: string; wait: number | null }
    | { type: 'reconnecting'; attempt: number }
    | { type: 'error'; code: string; message: string };
