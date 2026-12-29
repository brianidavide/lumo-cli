/**
 * Request body for `POST ai/v1/chat/completions`, mirroring Proton's
 * `toChatCompletionsBody` (lumo-api-client core/chat-completions.ts, GPL-3.0).
 */
import type { RequestEncryption } from './crypto.js';
import type { FunctionTool, ModelChoice, ServerToolName, Turn, TurnRole } from './types.js';

export const CHAT_ENDPOINT = 'ai/v1/chat/completions';
export const LIMITS_ENDPOINT = 'ai/v1/limits';
export const MODELS_ENDPOINT = 'ai/v1/models';

/** `frontend` and `lumo_desktop` use the plan's quota; `api` is billed in API credits (API keys). */
export type ClientType = 'frontend' | 'lumo_desktop' | 'api';

export interface BodyOptions {
    model: ModelChoice;
    reasoning: boolean;
    /** How hard to think when reasoning is on, for this request alone: a sub-agent's own effort (default: the user's choice). */
    effort?: ReasoningEffort;
    serverTools: ServerToolName[];
    clientTools: FunctionTool[];
    clientType: ClientType;
    /** `message` (default) for answers, `title` for a short conversation title. */
    target?: 'message' | 'title';
    /** Constrain the answer to a JSON schema (OpenAI structured outputs). */
    jsonSchema?: { name: string; schema: Record<string, unknown> };
    /** Aspect ratio for generated images. */
    imageAspectRatio?: ImageAspectRatio;
    /** Let the backend offer a switch to Lite when Max is busy (`lumo.answer_now` events). */
    answerNow?: boolean;
    /** Resumable generation: the job can be picked up again with `ai/v1/jobs/{id}/resume`. */
    job?: { id: string; token: string };
}

export const REASONING_EFFORTS = ['medium', 'high', 'max'] as const;
export type ReasoningEffort = (typeof REASONING_EFFORTS)[number];

/** Judged blind on 12 tasks run twice, max gives better work than high (26-27/12/2026); it takes longer and more messages. */
export const DEFAULT_EFFORT: ReasoningEffort = 'max';

export const parseEffort = (text: unknown): ReasoningEffort | undefined => REASONING_EFFORTS.find((e) => e === text);

/** Chosen with --effort, /effort or settings.json: one for the whole program, sub-agents that do not say theirs and the review included. */
let chosen: ReasoningEffort | undefined;
export function setEffort(effort: ReasoningEffort | undefined): void {
    chosen = effort;
}

/** The request's own effort, else what the user chose (--effort and /effort win over LUMO_CLI_EFFORT, see main.ts), else the default. */
export function reasoningEffort(own?: ReasoningEffort): ReasoningEffort {
    return own ?? chosen ?? parseEffort(process.env.LUMO_CLI_EFFORT) ?? DEFAULT_EFFORT;
}

export const IMAGE_ASPECT_RATIOS = ['1:1', '2:3', '3:2', '9:16', '16:9'] as const;
export type ImageAspectRatio = (typeof IMAGE_ASPECT_RATIOS)[number];

function wireRole(role: TurnRole): string {
    switch (role) {
        case 'tool_result':
            return 'tool';
        case 'tool_call':
            // Non-standard Lumo role: the call's JSON travels in `content` so it can be encrypted.
            return 'lumo_tool_call';
        default:
            return role;
    }
}

function resolveModel(model: ModelChoice): string {
    // Same default as the web client: 'auto' sends lumo-lite and lets the backend route.
    return model === 'auto' ? 'lumo-lite' : model;
}

function normalizeTool(tool: FunctionTool): FunctionTool {
    const p = tool.function.parameters;
    return {
        type: 'function',
        function: {
            name: tool.function.name,
            description: tool.function.description,
            parameters: {
                ...p,
                type: p.type ?? 'object',
                $schema: p.$schema ?? 'https://json-schema.org/draft/2020-12/schema',
                properties: p.properties ?? {},
            },
        },
    };
}

export async function buildBody(turns: Turn[], opts: BodyOptions, encryption: RequestEncryption) {
    const messages = await Promise.all(
        turns.map(async (turn) => {
            const role = wireRole(turn.role);
            const content = await encryption.encryptTurnText(turn.content);
            if (!turn.images?.length) {
                return { role, content, encrypted: true };
            }
            const parts: unknown[] = [];
            if (turn.content) {
                parts.push({ type: 'text', text: content, encrypted: true });
            }
            for (const image of turn.images) {
                const data = await encryption.encryptTurnBytes(new Uint8Array(Buffer.from(image.data, 'base64')));
                parts.push({
                    type: 'image_url',
                    image_url: { url: `data:application/octet-stream;base64,${data}`, encrypted: true },
                });
            }
            return { role, content: parts, encrypted: true };
        })
    );

    const tools = [...opts.serverTools.map((name) => ({ name })), ...opts.clientTools.map(normalizeTool)];

    return {
        model: resolveModel(opts.model),
        messages,
        stream: true,
        stream_options: { include_usage: true },
        reasoning_effort: opts.reasoning ? reasoningEffort(opts.effort) : 'none',
        ...(tools.length > 0 ? { tools, tool_choice: 'auto' } : {}),
        ...(opts.jsonSchema
            ? { response_format: { type: 'json_schema', json_schema: { name: opts.jsonSchema.name, schema: opts.jsonSchema.schema, strict: true } } }
            : {}),
        lumo: {
            client_type: opts.clientType,
            target: opts.target ?? 'message',
            request_key: await encryption.encryptedRequestKey(),
            request_id: encryption.requestId,
            ...(opts.imageAspectRatio ? { image_aspect_ratio: opts.imageAspectRatio } : {}),
            ...(opts.answerNow && (opts.target ?? 'message') === 'message'
                ? { answer_now: true, feature_flags: { LumoAnswerNow: 'true' } }
                : {}),
            ...(opts.job ? { job_id: opts.job.id, resumable: true } : {}),
        },
    };
}
