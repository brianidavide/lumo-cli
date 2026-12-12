/**
 * Request body for `POST ai/v1/chat/completions`, mirroring Proton's
 * `toChatCompletionsBody` (lumo-api-client core/chat-completions.ts, GPL-3.0).
 */
import type { RequestEncryption } from './crypto.js';
import type { FunctionTool, ModelChoice, ServerToolName, Turn, TurnRole } from './types.js';

export const CHAT_ENDPOINT = 'ai/v1/chat/completions';
export const LIMITS_ENDPOINT = 'ai/v1/limits';
export const MODELS_ENDPOINT = 'ai/v1/models';

export type ClientType = 'frontend' | 'lumo_desktop';

export interface BodyOptions {
    model: ModelChoice;
    reasoning: boolean;
    serverTools: ServerToolName[];
    clientTools: FunctionTool[];
    clientType: ClientType;
}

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
        reasoning_effort: opts.reasoning ? 'high' : 'none',
        ...(tools.length > 0 ? { tools, tool_choice: 'auto' } : {}),
        lumo: {
            client_type: opts.clientType,
            target: 'message',
            request_key: await encryption.encryptedRequestKey(),
            request_id: encryption.requestId,
        },
    };
}
