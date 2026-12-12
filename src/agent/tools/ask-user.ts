/**
 * `ask_user_questions`: Lumo's multiple-choice question tool (web client, GPL-3.0). The schema is kept
 * so the model uses it natively. In the web app the answers come back as a new user message; in the
 * terminal we ask on the spot and return the answers as the tool result, which saves one message.
 * Offered only when someone can answer (interactive terminal).
 */
import type { FunctionTool } from '../../lumo/types.js';

export const ASK_USER_TOOL_NAME = 'ask_user_questions';

export interface QuestionOption {
    id: string;
    label: string;
    description?: string;
}
export interface Question {
    id: string;
    title: string;
    options: QuestionOption[];
    allowMultiple: boolean;
    allowCustomAnswer?: boolean;
}
export interface QuestionAnswer {
    title: string;
    answers: string[];
    skipped: boolean;
}

/** Shows the questions to the user and returns one answer per question, in order. */
export type AskUser = (questions: Question[]) => Promise<QuestionAnswer[]>;

export const askUserToolDefinition: FunctionTool = {
    type: 'function',
    function: {
        name: ASK_USER_TOOL_NAME,
        description:
            'Show the user one or more multiple-choice questions in the terminal and wait for their answers. ' +
            'Example arguments: {"questions":[{"id":"format","type":"choice","title":"Which format would you prefer?",' +
            '"options":[{"id":"summary","label":"Summary"},{"id":"checklist","label":"Checklist"}],"allowMultiple":false}]}. ' +
            'Use it whenever choosing from options is easier for the user than typing a reply: ' +
            'to clarify missing details or preferences, to let them pick between alternatives, ' +
            'or when they ask to be asked questions (quizzes, games, polls, interviews, checklists). ' +
            'Do not use it for questions you can answer from the conversation or other tools. ' +
            "Group concise choice questions together in the user's language. " +
            'Prefer at most 5 options per question (at most 4 when allowCustomAnswer is true). ' +
            "Set allowMultiple to true when several options can apply, or false for a single selection. " +
            'Prefer allowCustomAnswer true when useful answers are likely to fall outside the listed options; ' +
            'then do not add an "Other" option. ' +
            "Never print the questions yourself or mention the tool's name to the user. " +
            "The result contains the user's answers: continue the task with them. " +
            'Skipped questions provide no answer or approval.',
        parameters: {
            type: 'object',
            properties: {
                questions: {
                    type: 'array',
                    minItems: 1,
                    maxItems: 5,
                    description: 'Questions in display order. Each question must have a unique id within this request.',
                    items: {
                        type: 'object',
                        properties: {
                            id: { type: 'string', description: 'A stable question identifier, such as "sources".' },
                            type: { type: 'string', enum: ['choice'], description: 'The question type. Omitted means "choice".' },
                            title: { type: 'string', description: 'A self-contained question to display to the user.' },
                            options: {
                                type: 'array',
                                minItems: 1,
                                description: 'Concrete choices with unique ids within this question.',
                                items: {
                                    type: 'object',
                                    properties: {
                                        id: { type: 'string' },
                                        label: { type: 'string', description: 'Short choice label, returned to the model when selected.' },
                                        description: { type: 'string', description: 'Optional explanation of the choice or its tradeoffs.' },
                                    },
                                    required: ['id', 'label'],
                                    additionalProperties: false,
                                },
                            },
                            allowMultiple: { type: 'boolean', description: 'Allow multiple selections for this question.' },
                            allowCustomAnswer: { type: 'boolean', description: 'Also accept a typed answer. Omitted means false.' },
                        },
                        required: ['id', 'title', 'options', 'allowMultiple'],
                        additionalProperties: false,
                    },
                },
            },
            required: ['questions'],
            additionalProperties: false,
        },
    },
};

const nonEmpty = (v: unknown): v is string => typeof v === 'string' && /\S/.test(v);

/** Validate the call; the error text tells the model what to fix. */
export function parseQuestions(args: Record<string, unknown>): { ok: true; questions: Question[] } | { ok: false; error: string } {
    const qs = args.questions;
    if (!Array.isArray(qs) || qs.length < 1 || qs.length > 5) return { ok: false, error: 'questions: must be an array of 1 to 5 items' };
    const ids = new Set<string>();
    const out: Question[] = [];
    for (const [i, q] of qs.entries()) {
        const at = `questions[${i}]`;
        if (!q || typeof q !== 'object') return { ok: false, error: `${at}: must be an object` };
        const r = q as Record<string, unknown>;
        if (!nonEmpty(r.id)) return { ok: false, error: `${at}.id: required` };
        if (ids.has(r.id)) return { ok: false, error: `${at}.id: duplicate "${r.id}"` };
        ids.add(r.id);
        if (!nonEmpty(r.title)) return { ok: false, error: `${at}.title: required` };
        if (!Array.isArray(r.options) || r.options.length < 1) return { ok: false, error: `${at}.options: at least one option` };
        const optIds = new Set<string>();
        const options: QuestionOption[] = [];
        for (const [j, o] of r.options.entries()) {
            const oo = (o ?? {}) as Record<string, unknown>;
            if (!nonEmpty(oo.id) || !nonEmpty(oo.label)) return { ok: false, error: `${at}.options[${j}]: id and label required` };
            if (optIds.has(oo.id)) return { ok: false, error: `${at}.options[${j}].id: duplicate "${oo.id}"` };
            optIds.add(oo.id);
            options.push({ id: oo.id, label: oo.label, ...(nonEmpty(oo.description) ? { description: oo.description } : {}) });
        }
        out.push({
            id: r.id,
            title: r.title,
            options,
            allowMultiple: r.allowMultiple === true,
            allowCustomAnswer: r.allowCustomAnswer === true,
        });
    }
    return { ok: true, questions: out };
}

/** Same wording as the web client's answer message. */
export function formatAnswers(answers: QuestionAnswer[]): string {
    return answers
        .map(({ title, answers: a, skipped }) =>
            skipped || !a.length ? `Question: ${title}\nThe user skipped this question.` : `Question: ${title}\nUser answered: ${a.join(', ')}`
        )
        .join('\n\n');
}

/**
 * Interpret what the user typed for one question: option numbers ("2", "1,3"), or free text when
 * custom answers are allowed (or when the text is not a valid choice), or nothing to skip.
 */
export function interpretReply(q: Question, reply: string): QuestionAnswer {
    const text = reply.trim();
    if (!text) return { title: q.title, answers: [], skipped: true };
    const nums = text.split(/[\s,;]+/).filter(Boolean);
    if (nums.every((n) => /^\d+$/.test(n))) {
        const picked = [...new Set(nums.map(Number))].filter((n) => n >= 1 && n <= q.options.length);
        if (picked.length) {
            const chosen = (q.allowMultiple ? picked : picked.slice(0, 1)).map((n) => q.options[n - 1]!.label);
            return { title: q.title, answers: chosen, skipped: false };
        }
    }
    return { title: q.title, answers: [text], skipped: false };
}
