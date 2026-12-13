/**
 * Thumbs up or down on Lumo's last answer, as in the web app (POST ai/v1/feedback, same fields).
 * The web app sends the prompt and the answer with every negative vote; lumo-cli sends them only
 * when the user says yes to that question. Plan sign-in only: the API host has no feedback endpoint.
 */
import type { LumoApi } from '../auth/api.js';
import { CLI_VERSION } from '../config.js';

export const FEEDBACK_CATEGORIES = {
    style: 'style-issue',
    wrong: 'factually-incorrect',
    instructions: 'did-not-follow-instructions',
    unsafe: 'unsafe-or-problematic',
} as const;
export type FeedbackCategory = keyof typeof FEEDBACK_CATEGORIES;

export interface FeedbackInput {
    positive: boolean;
    category?: FeedbackCategory;
    comment?: string;
    requestedModel?: string;
    modelId?: string;
    toolsUsed?: string[];
    /** Only with the user's explicit yes. */
    share?: { prompt: string; answer: string };
}

export function feedbackBody(f: FeedbackInput): Record<string, unknown> {
    return {
        Category: f.positive ? 'positive' : FEEDBACK_CATEGORIES[f.category ?? 'instructions'],
        Sentiment: f.positive ? 'Positive' : 'Negative',
        Environment: 'Remote',
        ...(f.modelId ? { ModelID: f.modelId } : {}),
        ...(f.requestedModel ? { RequestedModel: f.requestedModel } : {}),
        ...(f.toolsUsed?.length ? { ToolsUsed: f.toolsUsed } : {}),
        Platform: 'unknown',
        AppVersion: `lumo-cli@${CLI_VERSION}`,
        Body: f.comment ?? '',
        Component: 'Lumo',
        ...(f.share ? { Prompt: f.share.prompt.slice(0, 20_000), ModelOutput: f.share.answer.slice(0, 20_000) } : {}),
    };
}

export async function sendFeedback(api: LumoApi, f: FeedbackInput): Promise<void> {
    if (api.mode === 'api-key') throw new Error('feedback goes through the plan sign-in (lumo-cli login); the API has no feedback endpoint');
    const res = await api.request('ai/v1/feedback', { json: feedbackBody(f) });
    if (!res.ok) {
        const detail = (await res.text().catch(() => '')).slice(0, 200);
        throw new Error(`feedback not sent (HTTP ${res.status}${detail ? `: ${detail}` : ''})`);
    }
}
