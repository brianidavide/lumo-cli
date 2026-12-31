/**
 * The agent loop: send the conversation to Lumo, run the client tools it asks for on this
 * machine, feed the results back, and repeat until Lumo answers without tool calls.
 * Turn bookkeeping mirrors Proton's client (`appendClientToolResults` in lumo-api-client).
 */
import { withTrailer } from './sign.js';
import { readArgs } from './args.js';
import { keepOutput } from './tools/output-store.js';
import { CircleWatch, circleNote } from './circles.js';
import { RepeatWatch } from './repeats.js';
import { Versions } from './versions.js';
import { NOTES_CLOSE, NOTES_OPEN, NotesFilter, splitNotes } from './notes-filter.js';
import { createHash, randomUUID } from 'node:crypto';
import { appendFileSync } from 'node:fs';
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { dirname, extname, isAbsolute, join, resolve } from 'node:path';

import { isPlanQuotaError, type LumoApi } from '../auth/api.js';
import type { ClientType, ImageAspectRatio, ReasoningEffort } from '../lumo/body.js';
import { cleanExternal } from './hidden-text.js';
import type { PermissionRules } from './rules.js';
import { CHARS_PER_TOKEN, KEEP_RECENT_TOKENS, usedTokens } from './context.js';
import { answerNow, newJob, runCompletion, type CompletionResult } from '../lumo/client.js';
import type { ModelChoice, ServerToolName, StreamUsage, Turn, TurnImage } from '../lumo/types.js';
import { EXTERNAL_SERVER_TOOLS, harmfulCall, harmfulRefusal, isOutsideProject, riskyCall } from './guard.js';
import { claudeToolName, type HookOutcome, type HookRunner } from './hooks.js';
import { wrongLanguage } from './lang.js';
import { lookNote, missingNamed, notLookedAt, scanProject, stillFlagged, VISUAL_EXTENSIONS } from './look.js';
import { BROWSER_GUIDE, browserGuideMode, isBrowserTool } from './browser-guide.js';
import { memoryPrompt } from './memory.js';
import { betterOf, changesSince, CHOOSER, compareBrief, foundNothing, keepOriginals, logReview, reviewBrief, REVIEWER, reviewerTool, reviewNote, requestText, snapshot, worthReview, type Changes } from './review.js';
import { DELEGATE_TOOL_NAME, delegateToolDefinition, routeModel, type AgentDefinition, type AgentModelTable } from './subagents.js';
import { skillCatalogue, skillTools, type Skill } from './skills.js';
import { ASK_USER_TOOL_NAME, askUserToolDefinition, formatAnswers, parseQuestions, type AskUser } from './tools/ask-user.js';
import { systemPrompt } from './prompt.js';
import { SUMMARY_PREFIX } from './sessions.js';
import { ALL_TOOLS, toolByName, type LocalTool, type ToolResult } from './tools/index.js';
import { PAGE_TO_VIDEO_TOOL_NAME } from './tools/page-to-video.js';
import { PREVIEW_TOOL_NAME } from './tools/preview.js';
import { enlargeForEyes } from './preview/enlarge.js';
import { describeError, isLostResume, isTransientNetworkError, networkRetryDelay, pause } from '../lumo/network.js';
import type { FileChange } from './tools/types.js';

/**
 * - ask: reads freely, asks before edits and commands
 * - auto-edit: edits files on its own, asks before commands
 * - yolo: acts without asking
 * - plan: read and search only
 * Whatever the mode, risky calls (guard.ts) and actions after external content are confirmed.
 */
export const PERMISSION_MODES = ['ask', 'auto-edit', 'yolo', 'plan'] as const;
export type PermissionMode = (typeof PERMISSION_MODES)[number];

export function parseMode(value: string): PermissionMode | undefined {
    if (value === 'auto') return 'yolo';
    return (PERMISSION_MODES as readonly string[]).includes(value) ? (value as PermissionMode) : undefined;
}

export interface ApprovalRequest {
    name: string;
    summary: string;
    input: Record<string, unknown>;
    /** Set when the call needs confirmation whatever the mode; "always allow" must not skip it. */
    reason?: string;
    /** For file edits: what the file looks like before and after, for a diff. */
    change?: FileChange;
}

export type AgentEvent =
    | { type: 'round_start'; round: number }
    | { type: 'queued' }
    | { type: 'model'; model: string }
    | { type: 'text'; text: string }
    | { type: 'reasoning'; text: string }
    | { type: 'text_end' }
    | { type: 'tool_use'; id: string; name: string; input: unknown; local: boolean }
    /** `denied`: the person said no to the confirmation (not a failure of the tool). */
    | { type: 'tool_result'; id: string; content: string; isError: boolean; denied?: boolean }
    | { type: 'image'; id: string; path: string }
    | { type: 'usage'; usage: StreamUsage }
    /** `call`: the tool call the notice is about (for "yolo: not asked", so the renderer can show what ran). */
    | { type: 'notice'; message: string; call?: { name: string; input: Record<string, unknown> } }
    | { type: 'subagent'; name: string; event: AgentEvent }
    | { type: 'error'; code: string; message: string }
    | { type: 'turn_end'; text: string; rounds: number; usage?: StreamUsage; isError: boolean };

/** Models that see images in user turns (verified live for lumo-lite; 'auto' is sent as lumo-lite). */
const VISION_MODEL: ModelChoice = 'lumo-lite';
export const seesImages = (model: ModelChoice) => model === 'lumo-lite' || model === 'auto';
const MAX_IMAGES_PER_ROUND = 4;
const IMAGE_SERVER_TOOLS = new Set(['generate_image', 'edit_image']);
const MAX_SERVER_RESULT = 20_000;
/** Starts lumo-lite's description of images inside the turn that carries them. */
const EYES_MARK = '[What lumo-lite sees in these images, described for you because your model cannot see them:]';
const EYES_PROMPT = [
    'You are the eyes of an agent whose model cannot see images. It decides what to do from your description alone and cannot ask you again, so be exact and complete.',
    'For each image, in order:',
    '1. Inventory: list every element, also the thin and faint ones (lines, connectors, rules, borders, dots, icons, shadows, outlines), with its position and size as fractions of the width and height (for example "title from 10% to 90% of the width, at 30% of the height").',
    '2. Visible text: where it is, and whether anything is drawn over it, crosses it or cuts it. When the tool output above already gives the exact text (for example a PDF page\'s text), do not copy it out again: name only the text that is cut, covered, overlapping, too small, illegible or different from that output. Otherwise give the text verbatim.',
    '3. Crossings and contacts: for each line or shape, say what it passes over or through. Look at the places where elements meet; do not assume a layout is clean.',
    '4. Shapes, bars, lines and charts: measure their proportions from the drawing itself, never from the labels next to them (if a bar labelled -75% is only a quarter filled, say so).',
    '5. Anything cut off, outside the margins or off the edge, illegible, too small, low in contrast, broken (empty boxes in place of characters, artifacts), and large empty areas.',
    '6. For user interfaces: the state of controls, errors and messages on screen.',
    'Cover explicitly the points the task and the agent\'s words show it is checking.',
    'Report what you see, not a verdict: never write that the image is fine, correct or ready; the agent judges. Say plainly when something is not visible or you are unsure.',
].join('\n');
/** Under measurement (23/12/2026): a look costs about 33 s, most of it lumo-lite's own writing. LUMO_CLI_EYES=noreason,short tries cheaper looks. */
const eyesMode = (name: string) => (process.env.LUMO_CLI_EYES ?? '').split(',').includes(name);
const EYES_SHORT =
    'Be brief: at most 200 words per image, in short notes. Group elements that are alike and fine in one line; spend the words on ' +
    'what the task asks about, on exact text and numbers, on proportions, and on every crossing, cut, overlap or defect.';
/** Rough tokens one image takes in Lumo's context (82 frames of 1080×1920 overflowed 262k, seen live). */
const IMAGE_TOKENS = 2500;
/** Turns whose images stay in the conversation; older ones keep lumo-lite's description or a note. */
const KEEP_IMAGE_TURNS = 2;
/** Times a turn is sent back to work after an answer cut short or a tool call written as text. */
const MAX_RECOVERIES = 3;
/** How many times an unusable --json-schema answer is asked for again. */
const MAX_JSON_RETRIES = 2;

/** What makes the answer to a JSON schema unusable. Only what is certain: a value like "x" can be right. */
function jsonProblem(text: string): string | undefined {
    const dots = (v: unknown): boolean => (typeof v === 'string' ? /^\s*(\.{3,}|…)\s*$/.test(v) : v !== null && typeof v === 'object' && Object.values(v).some(dots));
    try {
        return dots(JSON.parse(text)) ? 'has "..." in place of the content' : undefined;
    } catch {
        return 'is not complete JSON';
    }
}
/** The end of the reasoning kept when an answer is cut short. */
const REASONING_KEPT = 6000;
/** Notes lumo-cli adds to the conversation itself (not the user's words). */
export const NOTE_PREFIX = '[lumo-cli:';
/** The notice when a loop ends with an answer written without tools. */
const LAST_WORD = 'Lumo writes its answer without tools.';
export const WORK_SUMMARY_PREFIX = '[Summary of the work so far on this request]';
/** A tool call written as text instead of through function calling (seen live: ":invoke run_shell_command :"). */
const FAKE_CALL = /(^|\n)\s*(:invoke\b|<invoke\b|<\/?function_calls>|<\/?tool_call>|<\|tool_call|```tool_code)/;

/** Messages left in the plan below which a long turn asks before going on (5% of the Max plan's 1000). */
export const LOW_QUOTA_RESERVE = 50;
/** The same call with the same result this many times in the recent steps: Lumo is told to change approach… */
const LOOP_WARN = 3;
/** …and at this many the turn stops (or asks). */
const LOOP_STOP = 5;
const LOOP_WINDOW = 12;
/** Calls that legitimately repeat with the same result (waiting on a job, rewriting the task list). */
const LOOP_EXEMPT = new Set(['shell_output', 'todo_write']);

/**
 * Working notes: GLM (the model family behind Lumo) works best when the reasoning of every step is given
 * back to it with the tool results ("preserved thinking", Z.ai's docs), but Lumo's API drops reasoning
 * fields (tried live on 17/12/2026). So each assistant step carries its reasoning inside its content. The
 * newest steps keep it almost whole, older ones only its end. LUMO_CLI_NOTES: plain (default), think
 * (GLM's own <think> tags), off.
 */
type NotesMode = 'plain' | 'think' | 'off';
function notesMode(): NotesMode {
    const v = process.env.LUMO_CLI_NOTES;
    return v === 'off' || v === 'think' ? v : 'plain';
}
const NOTES_RECENT_STEPS = 6;
const NOTES_RECENT_CHARS = 6000;
const NOTES_OLD_CHARS = 600;
const NOTES_PROMPT =
    'Your earlier messages in this conversation may start with your own reasoning from that step, between ' +
    `${NOTES_OPEN} and ${NOTES_CLOSE} (or <think> tags): lumo-cli keeps it for you because reasoning is not carried over otherwise. ` +
    'Use it to stay consistent with what you found, decided and planned; trust tool results over it when they disagree. ' +
    'Never write such a block yourself: think as usual, and write only your message.';

function cutNotes(text: string, max: number): string {
    if (text.length <= max) return text;
    if (max <= NOTES_OLD_CHARS) return `…${text.slice(-max)}`;
    const head = Math.round(max / 4);
    return `${text.slice(0, head)}\n…\n${text.slice(-(max - head))}`;
}

export function workingNotes(turns: Turn[], mode: Exclude<NotesMode, 'off'>): Turn[] {
    let recent = 0;
    const out = [...turns];
    for (let i = out.length - 1; i >= 0; i--) {
        const t = out[i]!;
        if (t.role !== 'assistant' || !t.reasoning) continue;
        const notes = cutNotes(t.reasoning, recent++ < NOTES_RECENT_STEPS ? NOTES_RECENT_CHARS : NOTES_OLD_CHARS);
        const block = mode === 'think' ? `<think>\n${notes}\n</think>` : `${NOTES_OPEN}\n${notes}\n${NOTES_CLOSE}`;
        out[i] = { role: t.role, content: t.content.trim() ? `${block}\n\n${t.content}` : block, ...(t.images ? { images: t.images } : {}) };
    }
    return out;
}

const MAX_PARALLEL_DELEGATES = 3;

/** At most `size` tasks at once. */
export class Semaphore {
    private active = 0;
    private readonly waiting: (() => void)[] = [];
    constructor(private readonly size: number) {}
    async run<T>(task: () => Promise<T>): Promise<T> {
        // who waits takes over the place of who ends: nobody can slip in between
        if (this.active >= this.size) await new Promise<void>((r) => this.waiting.push(r));
        else this.active++;
        try {
            return await task();
        } finally {
            const next = this.waiting.shift();
            if (next) next();
            else this.active--;
        }
    }
}
export const TOOL_IMAGES_PREFIX = '[Images returned by';
/** A tool output cleared by pruneToolOutputs. */
export const SEARCH_TOOLS_DEFINITION = {
    type: 'function' as const,
    function: {
        name: 'search_tools',
        description:
            'Many tools of connected services (MCP servers) are not listed, to save room. Search them by words (service, action); ' +
            'an empty query lists them all. Then turn on the ones you need with enable_tools.',
        parameters: { type: 'object', properties: { query: { type: 'string', description: 'Words, e.g. "github issue" or "slack message"' } }, required: [] },
    },
};

export const ENABLE_TOOLS_DEFINITION = {
    type: 'function' as const,
    function: {
        name: 'enable_tools',
        description: 'Turn on tools found with search_tools, by their full names; they are offered from your next step.',
        parameters: { type: 'object', properties: { names: { type: 'array', items: { type: 'string' } } }, required: ['names'] },
    },
};

export const STEER_PREFIX = '[The user wrote this while you were working. Take it into account from your next step:]';

export const PRUNED_PREFIX = '[output cleared to save context:';
const PRUNED_MIN = 400;

export interface AgentOptions {
    api: LumoApi;
    cwd: string;
    model: ModelChoice;
    reasoning: boolean;
    /** The effort of this agent alone (a sub-agent's file says it), instead of the user's choice. */
    effort?: ReasoningEffort;
    mode: PermissionMode;
    webSearch: boolean;
    images: boolean;
    clientType: ClientType;
    /** Extra instructions from the host (`--append-system-prompt`). */
    appendSystemPrompt?: string;
    /** What lumo-cli knows about its own setup that Lumo should be able to tell (plugins installed but off). */
    setupNote?: string;
    /** Ask for the shortest useful answers (`/terse`). */
    terse?: boolean;
    /** Who answers: Lumo (default, runCompletion) or another OpenAI-compatible service (--provider). */
    completer?: typeof runCompletion;
    /** Co-authored-by trailer added to the commits Lumo makes (/sign). */
    sign?: string;
    /** When Max is busy: `ask` just reports it, `auto` switches the answer to Lite at once. */
    answerNow?: 'off' | 'auto';
    imageAspectRatio?: ImageAspectRatio;
    /** Constrain Lumo's final answer to this JSON schema. */
    jsonSchema?: { name: string; schema: Record<string, unknown> };
    /** Before the final answer, ask Lumo to look at the visual files it made and did not look at (default on). */
    lookCheck?: boolean;
    /** Resume interrupted streams (default on). */
    resumable?: boolean;
    /** Local skills Lumo may load (catalogue in the system prompt, use_skill & co. as tools). */
    skills?: Skill[];
    /** More client tools, e.g. from MCP servers. */
    extraTools?: LocalTool[];
    /** Hooks in Claude Code's format. */
    hooks?: HookRunner;
    /** Sub-agent roles; with at least one, Lumo gets the `delegate` tool. */
    agents?: AgentDefinition[];
    agentModels?: AgentModelTable;
    /** Set when this agent is itself a sub-agent. */
    subagent?: { id: string; type: string };
    /** Only these client tools (by lumo-cli name) are offered, when set. */
    toolFilter?: (name: string) => boolean;
    /** Shows Lumo's multiple-choice questions to the user. Without it the tool is not offered. */
    askUser?: AskUser;
    /** Asked when a call needs the user's confirmation. Without it such calls are denied. */
    approve?: (req: ApprovalRequest) => Promise<boolean>;
    /** Told about each file Lumo changed, with what it held before (null: it was not there). */
    onChange?: (path: string, before: string | null) => void;
    /** Steps per prompt; none by default: Lumo works until it answers without a tool (as Claude Code). */
    maxRounds?: number;
    /**
     * Plan messages left (in the quota the step used) below which a turn stops to ask whether to go on
     * (default LOW_QUOTA_RESERVE; 0 never). Asked through `confirmContinue`; without it the turn stops.
     */
    quotaReserve?: number;
    /** Asked when a long turn hits a guard (quota running low, Lumo going round in circles). Without it the turn stops. */
    confirmContinue?: (why: string) => Promise<boolean>;
    /** Permission rules from settings.json (allow / ask / deny). */
    rules?: PermissionRules;
    /** Tokens at which old tool output is cleared during a turn (free: no request). */
    contextLimit?: () => number | undefined;
    /** The model's context window in tokens, for the meter after each step's results. */
    contextWindow?: () => number | undefined;
}

/** Write a file as it was, or remove it when it did not exist. */
async function putFile(path: string, content: string | null): Promise<void> {
    if (content === null) return rm(path, { force: true });
    await mkdir(dirname(path), { recursive: true });
    await writeFile(path, content, 'utf8');
}

export class Agent {
    turns: Turn[] = [];
    /** Called when the turns change during a request (the prompt, each finished step), so the session can be saved as it goes. */
    onProgress?: () => void;
    /** The conversation has taken in text from outside (web results, files outside the project). */
    tainted = false;
    /** Files Lumo looked at (preview, or the preview create_artifact returns), with the time it did. */
    private looked = new Map<string, number>();
    /** The local file the browser shows (last file:// URL Lumo opened), for screenshots. */
    private browserFile?: string;
    /** Files whose last preview in this turn measured problems, with what it measured. */
    private flagged = new Map<string, { at: number; problems: string }>();
    /** The browser guide was given in this session. */
    private browserGuided = false;

    private readonly extraTools: LocalTool[];
    /** Context from SessionStart hooks, added to the system prompt. */
    private sessionContext: string | undefined;
    private emitCurrent: (e: AgentEvent) => void = () => {};
    private readonly approvals = new Semaphore(1);
    /** Set by a hook's `continue: false`: the turn ends after the current step. */
    private hookStop: string | undefined;
    /** File contents before each change Lumo made, newest last, for /undo. */
    private readonly undoStack: { path: string; before: string | null }[] = [];
    /** Changes taken back with undo(), newest last, for redo(). Emptied when Lumo changes a file again. */
    private redoStack: { path: string; content: string | null; creates: boolean }[] = [];
    /** Messages typed during a turn, for its next step. */
    private steering: string[] = [];
    /** Context estimate after the last attempt to make room in this request (see makeRoom). */
    private roomFloor = 0;
    /** Deferred tools Lumo turned on with enable_tools in this session. */
    private readonly enabledTools = new Set<string>();

    constructor(private opts: AgentOptions) {
        this.extraTools = [...skillTools(opts.skills ?? []), ...(opts.extraTools ?? [])];
    }

    private canDelegate(): boolean {
        return Boolean(this.opts.agents?.length) && !this.opts.subagent && this.opts.mode !== 'plan';
    }

    /** Extra fields hooks get inside a sub-agent (as in Claude Code). */
    private hookFields(fields: Record<string, unknown>): Record<string, unknown> {
        return this.opts.subagent ? { ...fields, agent_id: this.opts.subagent.id, agent_type: this.opts.subagent.type } : fields;
    }

    private tool(name: string): LocalTool | undefined {
        // The filter applies to calls too: a tool not offered is never run, even if Lumo names it.
        if (this.opts.toolFilter && !this.opts.toolFilter(name)) return undefined;
        return toolByName(name) ?? this.extraTools.find((t) => t.definition.function.name === name);
    }

    setModel(model: ModelChoice): void {
        this.opts.model = model;
    }

    /** True with the plan sign-in; false with an API key. */
    get onPlan(): boolean {
        return this.opts.api.mode === 'plan';
    }

    /** With an API key the request is billed as `api`, whatever --client-type says. */
    private get clientType(): ClientType {
        return this.onPlan ? this.opts.clientType : 'api';
    }

    get model(): ModelChoice {
        return this.opts.model;
    }

    get reasoning(): boolean {
        return this.opts.reasoning;
    }

    setReasoning(on: boolean): void {
        this.opts.reasoning = on;
    }

    get mode(): PermissionMode {
        return this.opts.mode;
    }

    setMode(mode: PermissionMode): void {
        this.opts.mode = mode;
    }

    private serverTools(): ServerToolName[] {
        // Structured output with tools makes Lumo call tools round after round (seen live, 8 Max
        // messages for one answer): a JSON-schema answer is a single round without tools.
        if (this.opts.jsonSchema) return [];
        const tools: ServerToolName[] = ['proton_info'];
        if (this.opts.webSearch) tools.push('web_search', 'web_extract', 'weather', 'stock', 'cryptocurrency');
        // Not describe_image: it needs image ids lumo-cli does not give, and seen live its separate pass
        // misread proportions (a bar a quarter filled described as 75%); lumo-lite's task-aware description replaces it.
        if (this.opts.images) tools.push('generate_image', 'edit_image');
        return tools;
    }

    private clientTools() {
        if (this.opts.jsonSchema) return [];
        const filter = this.opts.toolFilter ?? (() => true);
        const all = [...ALL_TOOLS, ...this.extraTools].filter((t) => filter(t.definition.function.name));
        const offered = all.filter((t) => !t.deferred || this.enabledTools.has(t.definition.function.name));
        const tools = this.opts.mode === 'plan' ? offered.filter((t) => t.readOnly) : offered;
        const hidden = all.length > offered.length;
        return [
            ...tools.map((t) => t.definition),
            ...(hidden ? [SEARCH_TOOLS_DEFINITION, ENABLE_TOOLS_DEFINITION] : []),
            ...(this.opts.askUser ? [askUserToolDefinition] : []),
            ...(this.canDelegate() ? [delegateToolDefinition(this.opts.agents!)] : []),
        ];
    }

    /** A message for the turn in progress: Lumo reads it at its next step (after the current tools). */
    steer(text: string): void {
        this.steering.push(text);
    }

    /** Take back a message Lumo has not read yet. False when it is too late. */
    unsteer(text: string): boolean {
        const i = this.steering.indexOf(text);
        if (i < 0) return false;
        this.steering.splice(i, 1);
        return true;
    }

    /** Messages not read yet (the turn ended first): the caller sends them as the next prompt. */
    takeSteering(): string[] {
        const s = this.steering;
        this.steering = [];
        return s;
    }

    /** The last prompt, Lumo's answer to it and the tools it used (for /feedback). */
    lastExchange(): { prompt: string; answer: string; tools: string[] } | undefined {
        let i = this.turns.length - 1;
        while (i >= 0 && !(this.turns[i]!.role === 'assistant' && this.turns[i]!.content.trim())) i--;
        if (i < 0) return undefined;
        const answer = this.turns[i]!.content;
        const tools = new Set<string>();
        let j = i - 1;
        for (; j >= 0; j--) {
            const t = this.turns[j]!;
            if (t.role === 'tool_call') {
                try {
                    tools.add(String((JSON.parse(t.content) as { name?: string }).name));
                } catch {
                    /* ignore */
                }
            }
            if (t.role === 'user' && !t.content.startsWith('[')) break;
        }
        return j >= 0 ? { prompt: this.turns[j]!.content, answer, tools: [...tools] } : undefined;
    }

    /** With /sign on, a plain `git commit` gets the trailer (shown and approved as it will run). */
    private signed(name: string, input: Record<string, unknown>): Record<string, unknown> {
        if (name !== 'run_shell_command' || !this.opts.sign || typeof input.command !== 'string') return input;
        const command = withTrailer(input.command, this.opts.sign);
        return command ? { ...input, command } : input;
    }

    private get complete(): typeof runCompletion {
        return this.opts.completer ?? runCompletion;
    }

    /** The commit trailer for /sign, or undefined when off. */
    get sign(): string | undefined {
        return this.opts.sign;
    }

    setSign(signature: string | undefined): void {
        this.opts.sign = signature;
    }

    get terse(): boolean {
        return Boolean(this.opts.terse);
    }

    setTerse(on: boolean): void {
        this.opts.terse = on;
    }

    /** Turns with images the model has not been told about yet (newest first, back to its last reply). */
    private freshImageTurns(): Turn[] {
        const fresh: Turn[] = [];
        for (let i = this.turns.length - 1; i >= 0; i--) {
            const t = this.turns[i]!;
            if (t.images?.length && !t.content.includes(EYES_MARK)) fresh.push(t);
            if (t.role === 'assistant' && t.content) break;
        }
        return fresh;
    }

    /**
     * The model for the next request. Only lumo-lite sees images (verified live: lumo-max says it cannot
     * see them, or invents their content). With a model that cannot see, lumo-lite looks at the new images
     * first and describes them, measured, for what the task needs; the description goes into the turn and
     * the step stays with the chosen model, which keeps the judgment (as Claude Code's model judges what it
     * looks at). If the description fails, the step goes to lumo-lite as before.
     */
    private async roundModel(emit: (e: AgentEvent) => void, signal?: AbortSignal): Promise<ModelChoice> {
        const model = this.opts.model;
        if (seesImages(model)) return model;
        const fresh = this.freshImageTurns();
        if (!fresh.length) return model;
        if (this.opts.completer === undefined || this.opts.completer === runCompletion) {
            emit({ type: 'notice', message: `${VISION_MODEL} looks at the images for ${model}` });
            try {
                for (const t of fresh.reverse()) {
                    const seen = await this.lookUntilConnected(t, emit, signal);
                    if (!seen) throw new Error('empty description');
                    // LUMO_CLI_EYES_LOG: append each description to a file (to study what the eyes get wrong).
                    if (process.env.LUMO_CLI_EYES_LOG) appendFileSync(process.env.LUMO_CLI_EYES_LOG, `${JSON.stringify({ at: new Date().toISOString(), id: process.env.LUMO_CLI_ID, ...this.lastLook, seen })}\n`);
                    t.content = `${t.content}\n${EYES_MARK}\n${seen}\n[end of ${VISION_MODEL}'s description]`;
                }
                return model;
            } catch (err) {
                if (signal?.aborted) throw err;
            }
        }
        emit({ type: 'notice', message: `${model} cannot see images: this step uses ${VISION_MODEL}` });
        return VISION_MODEL;
    }

    /**
     * A look whose connection fails is tried again, like any other step. Before (seen 23/12/2026 on a bad
     * line) the whole step, and with it the decision, went to lumo-lite instead of the chosen model.
     */
    private async lookUntilConnected(turn: Turn, emit: (e: AgentEvent) => void, signal?: AbortSignal): Promise<string> {
        for (let retries = 0; ; ) {
            try {
                return await this.describeImages(turn, signal);
            } catch (err) {
                if (signal?.aborted || !(isTransientNetworkError(err) || isLostResume(err))) throw err;
                const wait = networkRetryDelay(retries++);
                emit({ type: 'notice', message: `no connection to Lumo while looking at the images (${describeError(err)}): looking again in ${Math.round(wait / 1000)}s (attempt ${retries})` });
                await pause(wait, signal);
                if (signal?.aborted) throw err;
            }
        }
    }

    /** What the last look cost, for LUMO_CLI_EYES_LOG. */
    private lastLook: Record<string, number> = {};

    /** lumo-lite describes one turn's images for the working model, knowing what the task is. */
    private async describeImages(turn: Turn, signal?: AbortSignal, only?: number): Promise<string> {
        const total = turn.images!.length;
        if (only === undefined && total > 1 && eyesMode('split')) {
            const started = Date.now();
            const seen = await Promise.all(turn.images!.map((_, i) => this.describeImages(turn, signal, i)));
            this.lastLook = { lookMs: Date.now() - started };
            return seen.map((s, i) => `Image ${i + 1} of ${total}:\n${s}`).join('\n\n');
        }
        const images = only === undefined ? turn.images! : [turn.images![only]!];
        const asked = this.userPrompts().filter((p) => !p.text.startsWith(TOOL_IMAGES_PREFIX) && !p.text.startsWith(STEER_PREFIX));
        const task = [asked[0]?.text, asked.length > 1 ? asked[asked.length - 1]!.text : undefined].filter(Boolean).join('\n…\n');
        const at = this.turns.indexOf(turn);
        const before = this.turns.slice(0, at < 0 ? this.turns.length : at);
        const thought = [...before].reverse().find((t) => t.role === 'assistant' && t.content.trim())?.content ?? '';
        const calls = before
            .slice(-12)
            .filter((t) => t.role === 'tool_call')
            .map((t) => t.content.slice(0, 400))
            .slice(-4);
        // What the tool measured and extracted with the images (a PDF's exact text, widths, overflows):
        // the eyes need not transcribe it, which keeps the description short and the step fast.
        const results = before
            .slice(-12)
            .filter((t) => t.role === 'tool_result' && t.content.trim())
            .map((t) => t.content.slice(0, 6000))
            .slice(-2);
        const started = Date.now();
        const pictures = await enlargeForEyes(images.map((i) => i.data));
        const enlarged = Date.now();
        const brief = [
            `The user's task:\n${task.slice(0, 3000) || '(not given)'}`,
            thought ? `What the agent said before looking:\n${thought.slice(-1500)}` : '',
            calls.length ? `The calls that produced or opened the images:\n${calls.join('\n')}` : '',
            results.length ? `What those tools returned with the images (measured facts and exact text):\n${results.join('\n…\n')}` : '',
            pictures.some((p) => p.note)
                ? `${pictures.length} picture(s) follow, in order, enlarged so that small text and thin lines are easier to see (sizes below are of the original image; a strip is a consecutive part of one image, top to bottom: describe each image as a whole):\n${pictures.map((p, i) => `picture ${i + 1}: ${p.note ?? 'as it is'}`).join('\n')}`
                : `${images.length} image(s) follow, in order.`,
            only === undefined ? '' : `The tools returned ${total} images; you are given only number ${only + 1}. Describe that one; the others are described separately.`,
        ]
            .filter(Boolean)
            .join('\n\n');
        const result = await this.complete(
            this.opts.api,
            [
                { role: 'system', content: eyesMode('short') ? `${EYES_PROMPT}\n${EYES_SHORT}` : EYES_PROMPT },
                { role: 'user', content: brief, images: pictures.map((p) => ({ id: randomUUID(), data: p.data })) },
            ],
            { model: VISION_MODEL, reasoning: !eyesMode('noreason'), serverTools: [], clientTools: [], clientType: this.clientType },
            () => {},
            signal
        );
        if (result.error) throw new Error(result.error.message);
        this.lastLook = { enlargeMs: enlarged - started, lookMs: Date.now() - enlarged, reasoningChars: result.reasoning.length };
        return result.text.trim();
    }

    private requestTurns(model: ModelChoice = this.opts.model): Turn[] {
        const parts = [systemPrompt(this.opts.cwd, this.opts.mode)];
        if (browserGuideMode() === 'prompt' && this.extraTools.some((t) => isBrowserTool(t.definition.function.name, this.extraTools))) parts.push(BROWSER_GUIDE.slice(11, -1));
        if (this.opts.terse) parts.push('TERSE: answer in as few words as possible. No preamble, no recap, no lists unless asked.');
        if (this.sessionContext) parts.push(this.sessionContext);
        const catalogue = skillCatalogue(this.opts.skills ?? []);
        if (catalogue) parts.push(catalogue);
        if (this.opts.setupNote) parts.push(this.opts.setupNote);
        const memory = memoryPrompt(this.opts.cwd);
        if (memory) parts.push(memory);
        if (this.opts.appendSystemPrompt) parts.push(this.opts.appendSystemPrompt);
        // The service holds the answer to the schema's shape without telling the model what it is: on one request lumo-max gave
        // 4 empty or placeholder answers out of 4, and none out of 4 once it could read the schema (30/12/2026).
        if (this.opts.jsonSchema) parts.push(`Your answer must be only JSON in this schema, with the real content in every field:\n${JSON.stringify(this.opts.jsonSchema.schema)}`);
        // A /compact summary is stored as the first turn (so it is saved with the session) but sent
        // as context in the system message: no fake exchange that could pull the reply off-language.
        let turns = this.turns;
        const first = turns[0];
        if (first?.role === 'user' && first.content.startsWith(SUMMARY_PREFIX)) {
            parts.push(
                'Earlier part of this conversation, summarized (continue from it as if you remembered it; keep the language ' +
                    'of the conversation and quote names, values and paths exactly as written):\n' +
                    first.content.slice(SUMMARY_PREFIX.length).trim()
            );
            turns = turns.slice(1);
        }
        // A model that cannot see images gets a placeholder instead of the bytes.
        if (!seesImages(model)) {
            turns = turns.map((t) =>
                t.images?.length
                    ? { role: t.role, content: t.content.includes(EYES_MARK) ? t.content : `${t.content}\n[${t.images.length} image(s), not visible to this model]` }
                    : t
            );
        }
        const mode = notesMode();
        if (mode !== 'off') {
            parts.push(NOTES_PROMPT);
            turns = workingNotes(turns, mode);
        } else {
            // A step kept only for its reasoning (no text) would go out as an empty message.
            turns = turns.filter((t) => !(t.role === 'assistant' && t.reasoning && !t.content.trim()));
        }
        return [{ role: 'system', content: parts.join('\n\n') }, ...turns];
    }

    /**
     * A short title for the conversation, from Lumo's own title target (costs one Lite message,
     * verified live). Uses the first prompt and the first reply.
     */
    async title(signal?: AbortSignal): Promise<string | undefined> {
        const prompt = this.userPrompts()[0];
        if (!prompt) return undefined;
        const reply = this.turns.slice(prompt.index + 1).find((t) => t.role === 'assistant' && t.content.trim());
        const turns: Turn[] = [{ role: 'user', content: prompt.text.slice(0, 4000) }];
        if (reply) turns.push({ role: 'assistant', content: reply.content.slice(0, 4000) });
        const result = await this.complete(
            this.opts.api,
            turns,
            { model: 'lumo-lite', reasoning: false, serverTools: [], clientTools: [], clientType: this.clientType, target: 'title' },
            () => {},
            signal
        );
        const title = result.text.replace(/^["'“”\s]+|["'“”\s.]+$/g, '').trim();
        return title ? title.slice(0, 80) : undefined;
    }

    /** Undo the last file change Lumo made. Returns what was undone, or undefined when nothing is left. */
    async undo(): Promise<{ path: string; removed: boolean } | undefined> {
        const last = this.undoStack.at(-1);
        if (!last) return undefined;
        const content = await readFile(last.path, 'utf8').catch(() => null);
        await putFile(last.path, last.before);
        this.undoStack.pop();
        this.redoStack.push({ path: last.path, content, creates: last.before === null });
        return { path: last.path, removed: last.before === null };
    }

    /** Put back what the last undo() took away. Undefined when there is nothing to put back. */
    async redo(): Promise<{ path: string; removed: boolean } | undefined> {
        const last = this.redoStack.at(-1);
        if (!last) return undefined;
        const before = await readFile(last.path, 'utf8').catch(() => null);
        await putFile(last.path, last.content);
        this.redoStack.pop();
        this.undoStack.push({ path: last.path, before });
        return { path: last.path, removed: last.content === null };
    }

    /** What undo() and redo() would act on now. */
    get history(): { undo?: { path: string; removes: boolean }; redo?: { path: string; creates: boolean } } {
        const u = this.undoStack.at(-1);
        const r = this.redoStack.at(-1);
        return {
            ...(u ? { undo: { path: u.path, removes: u.before === null } } : {}),
            ...(r ? { redo: { path: r.path, creates: r.creates } } : {}),
        };
    }

    /** Prompts the user typed, oldest first, with their index in `turns`. */
    userPrompts(): { index: number; text: string }[] {
        return this.turns
            .map((t, index) => ({ index, t }))
            .filter(
                ({ t }) =>
                    t.role === 'user' &&
                    !t.content.startsWith(SUMMARY_PREFIX) &&
                    !t.content.startsWith(WORK_SUMMARY_PREFIX) &&
                    !t.content.startsWith(NOTE_PREFIX) &&
                    !t.content.startsWith(TOOL_IMAGES_PREFIX) &&
                    !t.content.startsWith('<stop-hook-feedback>')
            )
            .map(({ index, t }) => ({ index, text: t.content }));
    }

    /** Drop the last `n` exchanges (prompt, tool calls, reply). Returns the prompts removed, oldest first. */
    rewind(n = 1): string[] {
        const prompts = this.userPrompts();
        if (n < 1 || prompts.length === 0) return [];
        const cut = prompts[Math.max(0, prompts.length - n)]!;
        const removed = prompts.slice(Math.max(0, prompts.length - n)).map((p) => p.text);
        this.turns = this.turns.slice(0, cut.index);
        return removed;
    }

    /** Rough size of the next request in tokens: text, tool definitions and images (usage lags a step, and leaves images out). */
    contextEstimate(): number {
        let chars = JSON.stringify(this.clientTools()).length;
        let images = 0;
        for (const t of this.requestTurns(this.opts.model)) chars += t.content.length;
        for (const t of this.turns) images += t.images?.length ?? 0;
        return Math.round(chars / CHARS_PER_TOKEN) + images * IMAGE_TOKENS;
    }

    /**
     * Keep image bytes only in the newest `keep` turns that carry images. Older images leave the
     * conversation: lumo-lite's description stays when there is one, otherwise a note says how to
     * look again. Returns the number of images removed.
     */
    expireImages(keep = KEEP_IMAGE_TURNS): number {
        let seen = 0;
        let removed = 0;
        for (let i = this.turns.length - 1; i >= 0; i--) {
            const t = this.turns[i]!;
            if (!t.images?.length) continue;
            if (++seen <= keep) continue;
            removed += t.images.length;
            const note = t.content.includes(EYES_MARK) ? '' : `\n[${t.images.length} image(s) removed from the conversation to save room; open the file again to look at it]`;
            this.turns[i] = { role: t.role, content: `${t.content}${note}` };
        }
        return removed;
    }

    /**
     * Make room during a request, as Claude Code compacts mid-task: old images, then old tool output,
     * then (when still above 80% of the limit, or `force`) a summary of the work done so far on this
     * request, keeping the request itself and the most recent steps.
     */
    private async makeRoom(limit: number, emit: (e: AgentEvent) => void, signal?: AbortSignal, force = false): Promise<void> {
        const images = this.expireImages(force ? 1 : KEEP_IMAGE_TURNS);
        const freed = this.pruneToolOutputs(force ? 1 : 3);
        if (images || freed) {
            const parts = [images ? `${images} old image(s)` : '', freed ? `old tool output (about ${Math.round(freed / CHARS_PER_TOKEN / 1000)}k tokens)` : ''].filter(Boolean);
            emit({ type: 'notice', message: `context nearly full: cleared ${parts.join(' and ')}` });
        }
        // A summary costs a message: try again only once the conversation has grown since the last try.
        const estimate = this.contextEstimate();
        if (!force && (estimate < limit * 0.8 || estimate < this.roomFloor + limit * 0.1)) return;
        try {
            const done = await this.compactWork(signal, undefined, () =>
                emit({ type: 'notice', message: 'context nearly full: summarizing the work so far on this request (one message)…' })
            );
            if (!done && force) emit({ type: 'notice', message: 'nothing older to summarize in this request' });
        } catch (err) {
            if (signal?.aborted) throw err;
            emit({ type: 'notice', message: `could not summarize: ${err instanceof Error ? err.message : String(err)}` });
        }
        this.roomFloor = this.contextEstimate();
    }

    /**
     * Summarize the steps of the current request, except the most recent ones (about `keepChars`),
     * so a long task goes on within the context window. The request stays as it is. Returns false
     * when there is nothing to summarize.
     */
    async compactWork(signal?: AbortSignal, keepChars = KEEP_RECENT_TOKENS * CHARS_PER_TOKEN, starting?: () => void): Promise<boolean> {
        const prompt = this.userPrompts().at(-1);
        if (!prompt) return false;
        const start = prompt.index + 1;
        // A cut falls where a step begins: Lumo's words or call right after a tool result or a note
        // (never between a call and its result, nor between Lumo's words and the call they introduce).
        const starts: number[] = [];
        for (let i = start + 1; i < this.turns.length; i++) {
            const t = this.turns[i]!;
            const prev = this.turns[i - 1]!.role;
            if ((t.role === 'tool_call' || (t.role === 'assistant' && t.content)) && (prev === 'tool_result' || prev === 'user')) starts.push(i);
        }
        if (!starts.length) return false;
        let cut = starts[starts.length - 1]!;
        for (let k = starts.length - 1; k >= 0; k--) {
            const size = this.turns.slice(starts[k]!).reduce((n, t) => n + t.content.length, 0);
            if (size > keepChars) break;
            cut = starts[k]!;
        }
        if (cut <= start + 1) return false;
        const request =
            'Summarize the work done so far on the current request, for yourself, to go on with it without losing anything: ' +
            'the plan, the task list with what is done and what is left, files created or changed (with paths), commands and results that matter, ' +
            'problems found and how they were solved, decisions taken, and the next step. Be complete but compact; use the language of the request. ' +
            'Answer with the summary only.';
        starting?.();
        const all = this.turns;
        this.turns = all.slice(0, cut);
        let result: CompletionResult;
        try {
            result = await this.complete(
                this.opts.api,
                [...this.requestTurns(), { role: 'user', content: request }],
                { model: this.opts.model, reasoning: false, serverTools: [], clientTools: [], clientType: this.clientType },
                () => {},
                signal
            );
        } finally {
            this.turns = all;
        }
        if (result.error) throw new Error(result.error.message);
        const summary = result.text.trim();
        if (!summary) throw new Error('Lumo returned an empty summary');
        this.turns = [...all.slice(0, start), { role: 'user', content: `${WORK_SUMMARY_PREFIX}\n${summary}` }, ...all.slice(cut)];
        return true;
    }

    /**
     * Free context without asking Lumo anything: the output of all but the last `keep` tool results
     * is replaced by a short note (the calls stay, so Lumo knows what it did and can run them again).
     * Returns the number of characters removed.
     */
    pruneToolOutputs(keep = 3): number {
        const results = this.turns.map((t, i) => ({ t, i })).filter(({ t }) => t.role === 'tool_result');
        let freed = 0;
        for (const { t, i } of results.slice(0, Math.max(0, results.length - keep))) {
            if (t.content.length <= PRUNED_MIN || t.content.startsWith(PRUNED_PREFIX)) continue;
            freed += t.content.length;
            // Kept on this machine: Lumo reads it back word for word with read_output instead of running the tool
            // again (an idea from Lumo Code, where sessions__read gives back cleared results).
            this.turns[i] = {
                role: 'tool_result',
                content: `${PRUNED_PREFIX} ${t.content.length} characters; read it back with read_output id ${keepOutput(t.content)} (offset or grep), or run the tool again]`,
            };
        }
        return freed;
    }

    /**
     * Replace the older part of the conversation with a summary written by Lumo (one request, no
     * tools), so long sessions stay within the context window. The most recent exchanges, up to about
     * `keepRecentChars`, stay as they are. Returns the summary.
     */
    async compact(instructions = '', signal?: AbortSignal, opts: { keepRecentChars?: number; trigger?: 'manual' | 'auto' } = {}): Promise<string> {
        if (this.turns.length === 0) return '';
        const hooks = this.opts.hooks;
        if (hooks?.has('PreCompact') && !this.opts.subagent) {
            this.hookNotices(await hooks.run('PreCompact', { trigger: opts.trigger ?? 'manual', custom_instructions: instructions }, opts.trigger ?? 'manual'));
        }
        // Keep the tail from the earliest user prompt whose exchanges fit in keepRecentChars.
        const keepChars = opts.keepRecentChars ?? 0;
        let cut = this.turns.length;
        if (keepChars > 0) {
            let size = 0;
            for (let i = this.turns.length - 1; i > 0; i--) {
                size += this.turns[i]!.content.length;
                if (size > keepChars) break;
                const t = this.turns[i]!;
                if (t.role === 'user' && !t.content.startsWith(TOOL_IMAGES_PREFIX)) cut = i;
            }
        }
        const head = this.turns.slice(0, cut);
        const tail = this.turns.slice(cut);
        if (head.length === 0) return '';
        const request =
            'Summarize our conversation so far for your own later use: the goal, decisions made, files created or changed ' +
            '(with paths), commands that matter, what is done and what is still open. Be complete but compact; use the language ' +
            'of the conversation. Answer with the summary only.' +
            (instructions ? ` Focus: ${instructions}` : '');
        const all = this.turns;
        this.turns = head;
        let result: CompletionResult;
        try {
            result = await this.complete(
                this.opts.api,
                [...this.requestTurns(), { role: 'user', content: request }],
                { model: this.opts.model, reasoning: false, serverTools: [], clientTools: [], clientType: this.clientType },
                () => {},
                signal
            );
        } finally {
            this.turns = all;
        }
        if (result.error) throw new Error(result.error.message);
        const summary = result.text.trim();
        if (!summary) throw new Error('Lumo returned an empty summary');
        this.turns = [{ role: 'user', content: `${SUMMARY_PREFIX}\n${summary}` }, ...tail];
        return summary;
    }

    private stripTrailingEmptyAssistant(): void {
        const last = this.turns[this.turns.length - 1];
        if (last && last.role === 'assistant' && !last.content.trim() && !last.reasoning) this.turns.pop();
    }

    private hookNotices(o: HookOutcome): void {
        for (const m of o.messages) this.emitCurrent({ type: 'notice', message: m });
    }

    async run(prompt: string, emit: (e: AgentEvent) => void, signal?: AbortSignal, images?: TurnImage[]): Promise<string> {
        this.emitCurrent = emit;
        this.hookStop = undefined;
        const hooks = this.opts.hooks;
        if (hooks && this.sessionContext === undefined && !this.opts.subagent) {
            const o = await hooks.run('SessionStart', { source: this.turns.length ? 'resume' : 'startup' });
            this.hookNotices(o);
            this.sessionContext = o.context.join('\n\n');
        }
        if (hooks?.has('UserPromptSubmit') && !this.opts.subagent) {
            const o = await hooks.run('UserPromptSubmit', { prompt });
            this.hookNotices(o);
            const blocked = o.block ?? o.stop;
            if (blocked) {
                emit({ type: 'error', code: 'hook_blocked', message: `prompt blocked by a hook: ${blocked}` });
                emit({ type: 'turn_end', text: '', rounds: 0, isError: true });
                return '';
            }
            if (o.context.length) prompt = `${prompt}\n\n<hook-context>\n${o.context.join('\n\n')}\n</hook-context>`;
        }
        this.turns.push({ role: 'user', content: prompt, ...(images?.length ? { images } : {}) });
        this.onProgress?.();
        let stopBlocks = 0;
        const maxRounds = this.opts.maxRounds ?? Number.POSITIVE_INFINITY;
        const repeats = new RepeatWatch();
        const circles = new CircleWatch();
        /** The last real result of each recent call, quoted when the same call is blocked. */
        const lastResults = new Map<string, string>();
        let recoveries = 0;
        this.roomFloor = 0;
        let overflowRetries = 0;
        let networkRetries = 0;
        let lastReasoning = '';
        let quotaAsked = false;
        let finalText = '';
        let lastUsage: StreamUsage | undefined;
        let rounds = 0;
        let isError = false;
        const pendingImages: Promise<void>[] = [];
        const serverCalls = new Map<string, string>();
        /** What Lumo's own tools (web search, page text...) answered in this step, kept for the next ones. */
        let serverResults: { id: string; name: string; arguments: unknown; content: string }[] = [];
        const serverInputs = new Map<string, unknown>();
        let lookChecked = this.opts.lookCheck === false;
        // Every final answer is checked, not only the first: after the other checks Lumo may write it again in another language.
        let langRewrites = 0;
        // The visual files as they were before this turn: what changes from here is this turn's work.
        const before = lookChecked ? undefined : (await scanProject(this.opts.cwd).catch(() => undefined))?.changed;
        if (!before) lookChecked = true;
        let wrote = false;
        // The independent review (review.ts), once per turn, when the turn changed files here. Not with a step limit:
        // the correction could run into it and leave the user without the answer that was ready.
        const reviewable = this.opts.lookCheck !== false && !this.opts.subagent && !this.opts.jsonSchema && this.opts.mode !== 'plan' && !Number.isFinite(maxRounds) && process.env.LUMO_CLI_REVIEW !== 'off';
        // Read while Lumo writes its first step, not before it: in a large project it would delay every prompt.
        const scanning = reviewable ? snapshot(this.opts.cwd).catch(() => undefined) : undefined;
        let reviewed = false;
        const firstEdit = this.undoStack.length;
        /** The work and the answer before the review's corrections, until the better version is chosen. */
        let earlier: { versions: Versions; answer: string; request: string } | undefined;
        // After a loop, a last step without tools so that the user gets an answer, not "Stopped".
        let lastWord = false;
        const requestStarted = Date.now();

        try {
            for (rounds = 1; rounds <= maxRounds; rounds++) {
                if (signal?.aborted) break;
                emit({ type: 'round_start', round: rounds });
                this.expireImages();
                const roundModel = await this.roundModel(emit, signal);
                const planStep = this.onPlan;
                const notesFilter = new NotesFilter();
                serverResults = [];
                let result: CompletionResult;
                try {
                    result = await this.complete(
                    this.opts.api,
                    this.requestTurns(roundModel),
                    {
                        model: roundModel,
                        reasoning: this.opts.reasoning,
                        ...(this.opts.effort ? { effort: this.opts.effort } : {}),
                        serverTools: lastWord ? [] : this.serverTools(),
                        clientTools: lastWord ? [] : this.clientTools(),
                        clientType: this.clientType,
                        ...(this.opts.imageAspectRatio ? { imageAspectRatio: this.opts.imageAspectRatio } : {}),
                        ...(this.opts.jsonSchema ? { jsonSchema: this.opts.jsonSchema } : {}),
                        // Answer now and resumable jobs are plan features (ai/v1/jobs is not on the API host).
                        ...(this.opts.answerNow === 'auto' && this.onPlan ? { answerNow: true } : {}),
                        ...(this.opts.resumable !== false && this.onPlan ? { job: newJob() } : {}),
                    },
                    (ev) => {
                        switch (ev.type) {
                            case 'answer_now': {
                                const wait = ev.wait ? ` (about ${Math.ceil(ev.wait / 1000)}s wait)` : '';
                                if (this.opts.answerNow === 'auto') {
                                    emit({ type: 'notice', message: `Lumo Max is busy${wait}: answering with Lite` });
                                    answerNow(this.opts.api, ev.jobId).catch((err: unknown) =>
                                        emit({ type: 'notice', message: `could not switch to Lite: ${String(err)}` })
                                    );
                                }
                                return;
                            }
                            case 'reconnecting':
                                emit({ type: 'notice', message: `connection lost, resuming (attempt ${ev.attempt})` });
                                return;
                            case 'queued':
                            case 'model':
                            case 'reasoning':
                            case 'usage':
                                emit(ev);
                                return;
                            case 'text': {
                                const text = notesFilter.push(ev.text);
                                if (text) emit({ type: 'text', text });
                                return;
                            }
                            case 'error':
                                emit(ev);
                                return;
                            case 'server_tool_call':
                                // Announce (no arguments) then dispatch (with arguments): show the dispatch only.
                                serverCalls.set(ev.id, ev.name);
                                if (ev.arguments !== undefined) {
                                    serverInputs.set(ev.id, safeParse(ev.arguments));
                                    emit({ type: 'tool_use', id: ev.id, name: ev.name, input: safeParse(ev.arguments), local: false });
                                }
                                return;
                            case 'server_tool_result':
                                if (serverCalls.get(ev.id) && EXTERNAL_SERVER_TOOLS.has(serverCalls.get(ev.id)!)) this.tainted = true;
                                emit({ type: 'tool_result', id: ev.id, content: ev.content, isError: false });
                                if (!IMAGE_SERVER_TOOLS.has(serverCalls.get(ev.id) ?? '')) serverResults.push({ id: ev.id, name: serverCalls.get(ev.id) ?? 'server_tool', arguments: serverInputs.get(ev.id) ?? {}, content: ev.content });
                                return;
                            case 'image':
                                pendingImages.push(
                                    this.saveImage(ev.id, ev.data).then(
                                        (path) => emit({ type: 'image', id: ev.id, path }),
                                        (err: unknown) => emit({ type: 'error', code: 'image_save', message: String(err) })
                                    )
                                );
                                return;
                        }
                    },
                    signal
                );
                } catch (err) {
                    // The request did not fit the model's context: make room the hard way and try the step again.
                    const limit = this.opts.contextLimit?.();
                    if (!signal?.aborted && overflowRetries < 2 && /context_length_exceeded|maximum context length/i.test(String(err instanceof Error ? err.message : err))) {
                        overflowRetries++;
                        emit({ type: 'notice', message: 'the request did not fit the context: making room and trying again' });
                        await this.makeRoom(limit ?? 0, emit, signal, true);
                        this.stripTrailingEmptyAssistant();
                        this.turns.push({ role: 'assistant', content: '' });
                        rounds--;
                        continue;
                    }
                    // The plan's daily quota is used up: with an API key at hand, ask whether to go on in API
                    // credits (once per session) and do the step again on the key.
                    if (!signal?.aborted && planStep && isPlanQuotaError(err)) {
                        emit({ type: 'text_end' });
                        const why = "Your plan's daily Lumo quota is used up. Your Lumo API key can carry on, billed in API credits (not your plan) until the end of this session.";
                        if (await this.opts.api.fallBackToKey(this.opts.confirmContinue && ((w) => this.goOn(w, emit)), why)) {
                            emit({ type: 'notice', message: 'Going on with the API key: billed in API credits.' });
                            rounds--;
                            continue;
                        }
                        throw new Error(
                            (await this.opts.api.keyAvailable())
                                ? "Your plan's daily Lumo quota is used up, and API credits were not used. It resets daily; to go on now in API credits, run with --auth api-key."
                                : "Your plan's daily Lumo quota is used up (it resets daily). To go on now in API credits, save a Lumo API key: lumo-cli keys add"
                        );
                    }
                    // The connection to Lumo failed (network down, DNS, dropped, gateway), or Lumo lost the answer
                    // it was resuming: wait and do the step again, for as long as it takes, instead of ending the
                    // task. Client tools run only after a complete answer, so none runs twice; at most the step's
                    // message is counted again. Stopping the request ends the wait.
                    if (!signal?.aborted && (isTransientNetworkError(err) || isLostResume(err))) {
                        const wait = networkRetryDelay(networkRetries++);
                        emit({ type: 'text_end' });
                        emit({
                            type: 'notice',
                            message: isLostResume(err)
                                ? `Lumo lost the interrupted answer: doing the step again in ${Math.round(wait / 1000)}s`
                                : `no connection to Lumo (${describeError(err)}): trying the step again in ${Math.round(wait / 1000)}s (attempt ${networkRetries}; it keeps trying until the network is back)`,
                        });
                        await pause(wait, signal);
                        if (signal?.aborted) throw err;
                        rounds--;
                        continue;
                    }
                    throw err;
                }
                networkRetries = 0;
                await Promise.all(pendingImages.splice(0));
                if (result.usage) lastUsage = result.usage;
                const heldBack = notesFilter.end();
                if (heldBack) emit({ type: 'text', text: heldBack });
                emit({ type: 'text_end' });
                const clean = splitNotes(result.text);
                if (clean.notes) {
                    // Notes with no answer after them end up as "stayed in the reasoning" below: Lumo is asked to write it.
                    result.text = clean.text;
                    result.reasoning = [result.reasoning.trim(), clean.notes].filter(Boolean).join('\n');
                }
                if (result.reasoning.trim()) lastReasoning = result.reasoning;

                if (result.error) {
                    isError = true;
                    finalText = result.text || result.error.message;
                    this.stripTrailingEmptyAssistant();
                    if (result.text.trim()) this.turns.push({ role: 'assistant', content: result.text });
                    this.keepReasoning(lastReasoning);
                    break;
                }

                this.stripTrailingEmptyAssistant();
                // Lumo's servers ran these inside the step and do not keep them: without this the next step, a resumed
                // session and the user's next question had the answer but not what it was based on (29/12/2026).
                for (const { content, ...call } of serverResults) {
                    const kept = content.length > MAX_SERVER_RESULT ? `${content.slice(0, MAX_SERVER_RESULT)}\n[cut: ${content.length - MAX_SERVER_RESULT} more characters]` : content;
                    this.turns.push({ role: 'tool_call', content: JSON.stringify(call) }, { role: 'tool_result', content: cleanExternal(kept).text });
                }
                // The step's reasoning stays with it: Lumo's API drops reasoning fields, so without this the
                // model sees what it did at each step but not why (see workingNotes).
                const thought = notesMode() === 'off' ? '' : result.reasoning.trim();
                if (result.text.trim() || thought) this.turns.push({ role: 'assistant', content: result.text, ...(thought ? { reasoning: thought } : {}) });

                const calls = lastWord ? [] : result.toolCalls.filter(
                    (c) =>
                        this.tool(c.name) ||
                        (c.name === ASK_USER_TOOL_NAME && this.opts.askUser) ||
                        (c.name === DELEGATE_TOOL_NAME && this.canDelegate()) ||
                        ((c.name === SEARCH_TOOLS_DEFINITION.function.name || c.name === ENABLE_TOOLS_DEFINITION.function.name) && this.deferredTools().length > 0)
                );
                const wrong = this.opts.jsonSchema && calls.length === 0 && !signal?.aborted ? jsonProblem(result.text) : undefined;
                if (wrong && recoveries < MAX_JSON_RETRIES) {
                    recoveries++;
                    emit({ type: 'notice', message: `the JSON answer ${wrong}: Lumo is asked to write it again` });
                    const cut = result.finishReason === 'length' ? ' It was cut off at the length limit: keep your reasoning and the values shorter.' : '';
                    this.turns.push({ role: 'user', content: `${NOTE_PREFIX} your last answer ${wrong}.${cut} Write the whole answer again, with the real content in every field.]` });
                    this.turns.push({ role: 'assistant', content: '' });
                    continue;
                }
                if (wrong) {
                    emit({ type: 'error', code: 'json_answer', message: `the answer ${wrong}` });
                    isError = true;
                }
                if (calls.length === 0 && !this.opts.jsonSchema && recoveries < MAX_RECOVERIES) {
                    // Not a real end: cut at the output limit (often inside long reasoning), or a tool call written as text.
                    // Lumo ends a normal answer with finish_reason "stop" (seen live); "length", or no reason with nothing written, is a cut.
                    const empty = !result.text.trim();
                    const thought = result.reasoning.trim();
                    const cut = result.finishReason === 'length' || (empty && result.finishReason !== 'stop' && (thought || result.finishReason === undefined));
                    // Seen live: lumo-max sometimes puts its final answer in the reasoning and writes nothing.
                    const inReasoning = !cut && empty && Boolean(thought);
                    const fake = !cut && !empty && FAKE_CALL.test(result.text);
                    if (cut || inReasoning || fake) {
                        recoveries++;
                        const kept = thought ? `\n${thought.slice(-REASONING_KEPT)}\n[end of kept reasoning]` : '';
                        const note = cut
                            ? `${NOTE_PREFIX} your last answer was cut off at the length limit before you called a tool or finished.` +
                              (kept ? ` The end of your reasoning, kept for you:]${kept}` : ']') +
                              '\nDo not plan again from the start: go on from where you stopped. Keep reasoning short, act with tools, and write large files in several smaller steps (write_file, then edit to add the rest).'
                            : inReasoning
                              ? `${NOTE_PREFIX} you ended with nothing written: your words stayed in your reasoning, which is not shown as an answer. The end of it:]${kept}\n` +
                                'If the work is done, write the final answer now. If it is not, go on with tools.'
                              : `${NOTE_PREFIX} you wrote a tool call as text, so it did not run. Call the tool through function calling, or answer in plain text if you are done.]`;
                        emit({
                            type: 'notice',
                            message: cut
                                ? 'the answer was cut short: Lumo goes on from its reasoning'
                                : inReasoning
                                  ? 'the answer stayed in the reasoning: Lumo is asked to write it'
                                  : 'a tool call was written as text: Lumo is asked to call it',
                        });
                        this.turns.push({ role: 'user', content: note });
                        this.turns.push({ role: 'assistant', content: '' });
                        continue;
                    }
                }
                if (calls.length === 0 && !lookChecked && !lastWord && !signal?.aborted && !this.opts.jsonSchema) {
                    // Once per turn: work people will look at that Lumo never looked at, and file names in the
                    // answer that do not exist. Seen in the benchmark: "the slides are fine" without a look.
                    lookChecked = true;
                    const files = await scanProject(this.opts.cwd, before).catch(() => undefined);
                    if (files) {
                        const unchecked = notLookedAt(files, this.looked, this.opts.cwd);
                        const missing = wrote ? missingNamed(result.text, this.opts.cwd, files) : [];
                        const flagged = stillFlagged(this.flagged, this.opts.cwd);
                        if (unchecked.length || missing.length || flagged.length) {
                            emit({
                                type: 'notice',
                                message: unchecked.length
                                    ? `Lumo is asked to look at ${unchecked.join(', ')} before answering`
                                    : flagged.length
                                      ? `Lumo is asked to fix what its preview measured: ${flagged.join('; ')}`
                                      : `the answer names files that do not exist: ${missing.join(', ')}`,
                            });
                            this.turns.push({ role: 'user', content: lookNote(unchecked, missing, NOTE_PREFIX, flagged) });
                            this.turns.push({ role: 'assistant', content: '' });
                            continue;
                        }
                    }
                }
                // Not for the reviewer: its report goes to Lumo, not to the user.
                if (calls.length === 0 && langRewrites < 2 && !lastWord && !signal?.aborted && !this.opts.jsonSchema && this.opts.subagent?.type !== REVIEWER && this.opts.subagent?.type !== CHOOSER) {
                    // An answer in another language than the request is usually the model going astray (seen in the
                    // benchmark: a tool-like English line after an Italian request).
                    const off = wrongLanguage(prompt, result.text);
                    if (off) {
                        langRewrites++;
                        emit({ type: 'notice', message: 'the answer is not in the language of the request: Lumo is asked to write it again' });
                        this.turns.push({
                            role: 'user',
                            content:
                                `${NOTE_PREFIX} your final answer is not in the language the user writes in. Write it again, complete, in the user's ` +
                                'language: it replaces the previous one, which the user will not see. Say what you did and what you found, from the tool results above.]',
                        });
                        this.turns.push({ role: 'assistant', content: '' });
                        continue;
                    }
                }
                const filesBefore = await scanning; // done before any tool of this step can change a file
                if (calls.length === 0 && filesBefore && !reviewed && wrote && !lastWord && !signal?.aborted) {
                    const now = await snapshot(this.opts.cwd);
                    const changes = now ? changesSince(filesBefore, now, this.opts.cwd) : undefined;
                    reviewed = true;
                    if (now && changes && worthReview(rounds, changes, now, this.opts.cwd)) {
                        const request = requestText([...(this.turns[0]?.content.startsWith(SUMMARY_PREFIX) ? [this.turns[0].content] : []), ...this.userPrompts().map((p) => p.text)]);
                        const originals = await keepOriginals(this.undoStack.slice(firstEdit), changes, filesBefore, this.opts.cwd).catch(() => undefined);
                        const brief = reviewBrief(request, result.text, changes, originals);
                        await logReview({ start: true, answer: result.text });
                        // A service error (2 reviews in 12 on 28/12/2026) is worth a second try; after that, say it.
                        let review = await this.review(brief, signal, images);
                        if (review.failed && !signal?.aborted) review = await this.review(brief, signal, images);
                        if (review.failed && !signal?.aborted) emit({ type: 'notice', message: 'the independent review could not finish: this work was not reviewed' });
                        if (originals) await rm(originals.dir, { recursive: true, force: true }).catch(() => {});
                        const report = review.report;
                        if (report && !signal?.aborted) {
                            emit({ type: 'notice', message: 'the independent review found something: Lumo checks it and corrects its work' });
                            const files = await snapshot(this.opts.cwd);
                            const versions = files ? await Versions.keep(this.opts.cwd, files) : undefined;
                            if (versions) earlier = { versions, answer: result.text, request };
                            this.turns.push({ role: 'user', content: reviewNote(report, NOTE_PREFIX) });
                            this.turns.push({ role: 'assistant', content: '' });
                            continue;
                        }
                    }
                }
                if (calls.length === 0 && earlier && !lastWord && !signal?.aborted) {
                    const { versions, answer, request } = earlier;
                    earlier = undefined;
                    if (await this.keepsEarlier(versions, request, answer, result.text, signal, images)) {
                        emit({ type: 'notice', message: `the version before the corrections was better: files put back as they were (the other version is in ${versions.dir})` });
                        this.turns.push({
                            role: 'user',
                            content: `${NOTE_PREFIX} the version of the work before the review was better: lumo-cli put the files back as they were then. The user got the answer of that version, which follows.]`,
                        });
                        this.turns.push({ role: 'assistant', content: answer });
                        emit({ type: 'text', text: `\n\n${answer}` });
                        result.text = answer;
                    }
                }
                if (calls.length === 0) {
                    finalText = result.text;
                    if (lastWord) {
                        isError = true;
                        if (!finalText.trim()) finalText = 'Stopped: Lumo went round in circles and wrote no answer.';
                        break;
                    }
                    // Stop hooks may send Lumo back to work (Claude Code's `decision: block`), at most 3 times.
                    if (hooks?.has('Stop') && !this.opts.subagent && !this.hookStop && stopBlocks < 3) {
                        const o = await hooks.run('Stop', { stop_hook_active: stopBlocks > 0, last_assistant_message: result.text });
                        this.hookNotices(o);
                        if (o.block && !o.stop) {
                            stopBlocks++;
                            emit({ type: 'notice', message: `a hook asks to continue: ${o.block.split('\n')[0]}` });
                            this.turns.push({ role: 'user', content: `<stop-hook-feedback>\n${o.block}\n</stop-hook-feedback>` });
                            continue;
                        }
                    }
                    break;
                }

                const roundImages: { tool: string; data: string }[] = [];
                let loopName: string | undefined;
                // Delegations in the same reply run in parallel (at most MAX_PARALLEL_DELEGATES at once);
                // their results still go back to Lumo in the order of the calls.
                const early = new Map<string, Promise<ToolResult>>();
                const delegates = this.canDelegate() ? calls.filter((c) => c.name === DELEGATE_TOOL_NAME) : [];
                if (delegates.length > 1) {
                    const slots = new Semaphore(MAX_PARALLEL_DELEGATES);
                    const seen = new Map<string, number>();
                    for (const call of delegates) {
                        const input = this.signed(call.name, safeParseObject(call.arguments));
                        const type = typeof input.subagent_type === 'string' && input.subagent_type.trim() ? input.subagent_type.trim() : 'general-purpose';
                        const n = (seen.get(type) ?? 0) + 1;
                        seen.set(type, n);
                        emit({ type: 'tool_use', id: call.id, name: call.name, input, local: true });
                        early.set(call.id, slots.run(() => this.execute(call.name, input, signal, `#${n}`)));
                    }
                }
                for (const call of calls) {
                    const read = early.has(call.id) ? { input: safeParseObject(call.arguments), notes: [] as string[] } : readArgs(call.arguments, this.tool(call.name)?.definition.function.parameters as never);
                    const input = this.signed(call.name, read.input);
                    const started = early.get(call.id);
                    if (!started) emit({ type: 'tool_use', id: call.id, name: call.name, input, local: true });
                    // The same call that already gave the same result twice, with nothing changed since, is not run a third time.
                    const same = LOOP_EXEMPT.has(call.name) ? undefined : repeats.repeated(call.name, input);
                    const callId = `${call.name}\u0000${JSON.stringify(input)}`;
                    const before = lastResults.get(callId);
                    const outcome: ToolResult = read.unreadable
                        ? {
                              content:
                                  `${NOTE_PREFIX} not run: the arguments of this call are not a valid JSON object (${read.unreadable}). ` +
                                  `Send the call again with valid JSON${this.tool(call.name) ? ` with the keys ${Object.keys((this.tool(call.name)!.definition.function.parameters as { properties?: object }).properties ?? {}).join(', ')}` : ''}.]`,
                              isError: true,
                          }
                        : same
                        ? {
                              content:
                                  `${NOTE_PREFIX} not run: this exact call already gave the same result ${same} times in the last steps` +
                                  (before ? `, which was:\n${before.slice(0, 600)}\n` : '. ') +
                                  'Running it again will not change it. Read that result again: it is the fact to start from, not what you ' +
                                  'expected or remember. Then take a different approach (another command, the missing step first), ' +
                                  'or, if something outside your reach blocks you, stop and tell the user what it is.]',
                              isError: true,
                          }
                        : await (started ?? this.execute(call.name, input, signal));
                    if (read.notes.length) outcome.content += `\n\n${NOTE_PREFIX} arguments: ${read.notes.join('; ')}. The call is kept in its repaired form: use that form next time.]`;
                    if (!same && !outcome.isError) this.noteCall(call.name, input, outcome);
                    if (!this.browserGuided && browserGuideMode() === 'first' && isBrowserTool(call.name, this.extraTools)) {
                        this.browserGuided = true;
                        outcome.content += `\n\n${BROWSER_GUIDE}`;
                    }
                    if (!same && !outcome.isError && !this.tool(call.name)?.readOnly) wrote = true;
                    if (!same) {
                        lastResults.set(callId, outcome.content);
                        if (lastResults.size > LOOP_WINDOW) lastResults.delete(lastResults.keys().next().value!);
                    }
                    if (!LOOP_EXEMPT.has(call.name)) {
                        const seen = repeats.add(call.name, input, outcome.content, !same && !outcome.isError && !this.tool(call.name)?.readOnly);
                        // Nearly the same calls (not exact repeats, handled just below).
                        const circle = circles.add(call.name, input);
                        if (circle && seen < LOOP_WARN && !same) outcome.content += `\n\n${circleNote(call.name, circle)}`;
                        if (seen >= LOOP_WARN && !same) {
                            outcome.content +=
                                `\n\n[lumo-cli: this exact call has now given this exact result ${seen} times. ` +
                                'Repeating it will not change anything: find the cause, try a different approach, or tell the user what blocks you.]';
                        }
                        // A blocked call gets one chance to change approach with the tools on (seen on 17/12/2026: tools
                        // off at the first block left a report unfinished that one other command would have made).
                        if ((same && repeats.refuse(call.name, input)) || seen >= LOOP_STOP) loopName = call.name;
                    }
                    emit({ type: 'tool_result', id: call.id, content: outcome.content, isError: Boolean(outcome.isError), ...(outcome.denied ? { denied: true } : {}) });
                    this.turns.push({
                        role: 'tool_call',
                        content: JSON.stringify({ id: call.id, name: call.name, arguments: input }),
                    });
                    this.turns.push({ role: 'tool_result', content: outcome.content });
                    for (const img of outcome.images ?? []) roundImages.push({ tool: call.name, data: img.data });
                }
                // The meter, after the step's last result: room left, steps and time so far. It paces the work
                // without a step limit (an idea from Lumo Code's notes.rs).
                const lastResult = [...this.turns].reverse().find((t) => t.role === 'tool_result');
                if (lastResult && typeof lastResult.content === 'string') {
                    lastResult.content += `\n\n${meterLine(Math.max(usedTokens(result.usage) ?? 0, this.contextEstimate()), this.opts.contextWindow?.(), rounds, Date.now() - requestStarted)}`;
                }
                // Lumo reads images only in user turns (verified live: in a tool turn they are ignored).
                if (roundImages.length) {
                    const kept = roundImages.slice(-MAX_IMAGES_PER_ROUND);
                    const names = [...new Set(kept.map((i) => i.tool))].join(', ');
                    this.turns.push({
                        role: 'user',
                        content: `${TOOL_IMAGES_PREFIX} ${names}${roundImages.length > kept.length ? ` (last ${kept.length} of ${roundImages.length})` : ''}]`,
                        images: kept.map((i) => ({ id: randomUUID(), data: i.data })),
                    });
                }
                // Messages the user wrote while Lumo worked (steer): read from the next step of this turn.
                if (this.steering.length) {
                    const said = this.takeSteering();
                    this.turns.push({ role: 'user', content: `${STEER_PREFIX}\n${said.join('\n\n')}` });
                    emit({ type: 'notice', message: `Lumo reads your message${said.length > 1 ? 's' : ''} now` });
                }
                this.turns.push({ role: 'assistant', content: '' });
                this.onProgress?.();
                if (this.hookStop) {
                    finalText = `Stopped by a hook: ${this.hookStop}`;
                    emit({ type: 'notice', message: finalText });
                    break;
                }
                recoveries = 0;
                // Room in the context, measured on the next request (usage lags a step and leaves images out).
                const limit = this.opts.contextLimit?.();
                if (limit && Math.max(usedTokens(result.usage) ?? 0, this.contextEstimate()) >= limit) await this.makeRoom(limit, emit, signal);
                // Guards in place of a fixed step limit: going round in circles, and the plan running out.
                if (loopName) {
                    const why = `Lumo repeated the same ${loopName} call ${LOOP_STOP} times with the same result, without progress.`;
                    if (!(await this.goOn(why, emit))) {
                        lastWord = true;
                        emit({ type: 'notice', message: `${why} ${LAST_WORD}` });
                        this.turns.push({
                            role: 'user',
                            content:
                                `${NOTE_PREFIX} you repeated the same call without progress, so tools are now off for this request. ` +
                                'Write the final answer: what is done (only what tool results showed), what is not, and what blocked you, ' +
                                'with what the user could do next. Do not claim anything you did not see happen.]',
                        });
                        this.turns.push({ role: 'assistant', content: '' });
                        continue;
                    }
                    repeats.reset();
                    circles.reset();
                }
                const left = this.quotaLeft(lastUsage);
                const reserve = this.opts.quotaReserve ?? LOW_QUOTA_RESERVE;
                if (!quotaAsked && left !== undefined && reserve > 0 && left.count <= reserve) {
                    quotaAsked = true;
                    const why =
                        `Only ${left.count} ${left.category} messages are left in your plan, and this task is still going.` +
                        ((await this.opts.api.hasKeyFallback()) ? ' When they run out, you will be asked whether to go on with your API key (API credits).' : '');
                    if (!(await this.goOn(why, emit))) {
                        finalText = `Stopped: ${why}`;
                        isError = true;
                        break;
                    }
                }
            }
            if (rounds > maxRounds && Number.isFinite(maxRounds)) {
                isError = true;
                finalText = `Stopped after ${maxRounds} tool rounds.`;
                emit({ type: 'error', code: 'max_rounds', message: finalText });
            }
        } catch (error) {
            this.stripTrailingEmptyAssistant();
            this.keepReasoning(lastReasoning);
            isError = true;
            finalText = describeError(error);
            if (!signal?.aborted) emit({ type: 'error', code: 'exception', message: finalText });
        }
        // Interrupted or failed while correcting: the files stay as they are, and so does the copy of the version before.
        if (earlier) emit({ type: 'notice', message: `the work as it was before the corrections is in ${join(earlier.versions.dir, 'A')}` });
        this.stripTrailingEmptyAssistant();
        // Preview problems count for the turn they were measured in.
        this.flagged.clear();
        emit({ type: 'turn_end', text: finalText, rounds: Math.min(rounds, maxRounds), ...(lastUsage ? { usage: lastUsage } : {}), isError });
        return finalText;
    }

    /**
     * A turn that ends on an error keeps the end of Lumo's last reasoning, so the plan is not lost when
     * the work is resumed (reasoning is not part of the conversation otherwise).
     */
    private keepReasoning(reasoning: string): void {
        const kept = reasoning.trim().slice(-REASONING_KEPT);
        if (kept) this.turns.push({ role: 'assistant', content: `(My reasoning before the interruption, kept by lumo-cli:)\n${kept}` });
    }

    /** Messages left in the quota the last step was billed to (plan only). */
    private quotaLeft(usage: StreamUsage | undefined): { category: string; count: number } | undefined {
        if (!this.onPlan || !usage?.remaining_limits) return undefined;
        const category = usage.applied_limit_category === 'lite' ? 'lite' : usage.applied_limit_category === 'max' ? 'max' : undefined;
        const count = category ? usage.remaining_limits[category] : undefined;
        return category && typeof count === 'number' ? { category, count } : undefined;
    }

    /** A guard was hit: ask the user (interactive), or stop (nobody to ask). */
    private async goOn(why: string, emit: (e: AgentEvent) => void): Promise<boolean> {
        emit({ type: 'notice', message: why });
        if (!this.opts.confirmContinue) return false;
        return this.approvals.run(() => this.opts.confirmContinue!(why));
    }

    /** Remember what Lumo looked at, for the check before its answer. */
    private noteCall(name: string, input: Record<string, unknown>, outcome: ToolResult): void {
        const at = Date.now();
        // A local page opened in the browser (file://) and then shot counts as looked at, like preview.
        const url = typeof input.url === 'string' ? input.url : undefined;
        if (url && !outcome.isError) this.browserFile = url.startsWith('file://') ? decodeURI(url.slice(7)).replace(/[?#].*$/, '') : undefined;
        const mark = (p: unknown) => {
            if (typeof p !== 'string' || !p) return;
            this.looked.set(isAbsolute(p) ? p : resolve(this.opts.cwd, p), at);
        };
        if (name === PREVIEW_TOOL_NAME) {
            mark(input.path);
            if (typeof input.path === 'string' && input.path) {
                const file = isAbsolute(input.path) ? input.path : resolve(this.opts.cwd, input.path);
                const problems = [...outcome.content.matchAll(/PROBLEMS TO FIX: ([^\n]+)/g)].map((m) => m[1]!.slice(0, 200));
                if (problems.length) this.flagged.set(file, { at, problems: problems.join('; ') });
                else this.flagged.delete(file);
            }
        }
        else if (name === PAGE_TO_VIDEO_TOOL_NAME && outcome.images?.length) {
            // The page is the video's source, seen through its frames.
            mark(input.path);
            mark(input.output);
        }
        else if (/screenshot/i.test(name) && this.browserFile && !outcome.isError) mark(this.browserFile);
        else if (name === 'read_file' && VISUAL_EXTENSIONS.has(extname(String(input.file_path ?? '')).toLowerCase()) && outcome.images?.length) mark(input.file_path);
        else if (name === 'create_artifact' && /Preview of /.test(outcome.content)) {
            try {
                for (const f of (JSON.parse(outcome.content.split('\n')[0]!) as { files?: string[] }).files ?? []) mark(f);
            } catch {
                /* not the usual result */
            }
        }
    }

    setConfirmContinue(fn: ((why: string) => Promise<boolean>) | undefined): void {
        this.opts.confirmContinue = fn;
    }

    /** Move the person's side of the conversation somewhere else: from the terminal to the window. */
    setPerson(p: Pick<AgentOptions, 'approve' | 'askUser' | 'confirmContinue' | 'onChange'>): void {
        Object.assign(this.opts, p);
    }

    /** Files Lumo changed in this session, oldest change first, as they were before each change. */
    get changes(): readonly { path: string; before: string | null }[] {
        return this.undoStack;
    }

    /** Decide whether a call runs, is denied, or needs the user's confirmation. */
    decide(name: string, input: Record<string, unknown>): { action: 'allow' } | { action: 'deny'; why: string } | { action: 'ask'; reason?: string } {
        const tool = this.tool(name);
        if (!tool) return { action: 'deny', why: `Unknown tool ${name}` };
        const mode = this.opts.mode;
        const rule = this.opts.rules?.match(name, input, this.opts.cwd);
        if (rule?.action === 'deny') return { action: 'deny', why: `Denied by the permission rule "${rule.rule}". Do not try to get around it.` };
        // Commands that can damage the machine are refused in every mode, yolo included, unless the
        // user wrote an allow rule for them (decided 15/12/2026: refused with an explanation, not asked).
        const harmful = harmfulCall(name, input);
        if (harmful && rule?.action !== 'allow') return { action: 'deny', why: harmfulRefusal(harmful) };
        if (mode === 'plan' && !tool.readOnly) {
            return { action: 'deny', why: 'Plan mode: this action is not allowed. Propose it in your plan instead.' };
        }
        // yolo is the user's explicit choice to act without being asked: the built-in checks and the
        // outside-content check give way; only the user's own deny/ask rules (and hooks) still apply.
        if (mode === 'yolo') return rule?.action === 'ask' ? { action: 'ask' } : { action: 'allow' };
        const risky = riskyCall(name, input, this.opts.cwd);
        if (risky) return { action: 'ask', reason: risky };
        if (rule?.action === 'ask') return { action: 'ask' };
        if (tool.readOnly || rule?.action === 'allow') return { action: 'allow' };
        if (this.tainted && mode === 'auto-edit') {
            return { action: 'ask', reason: 'the conversation contains content from outside (web or files outside the project)' };
        }
        if (mode === 'auto-edit' && !tool.exec) return { action: 'allow' };
        return { action: 'ask' };
    }

    private async execute(name: string, input: Record<string, unknown>, signal?: AbortSignal, tag = ''): Promise<ToolResult> {
        if (name === ASK_USER_TOOL_NAME && this.opts.askUser) {
            const parsed = parseQuestions(input);
            if (!parsed.ok) {
                return { content: JSON.stringify({ ok: false, error: parsed.error, message: 'Correct the reported fields and call ask_user_questions again.' }), isError: true };
            }
            return { content: formatAnswers(await this.approvals.run(() => this.opts.askUser!(parsed.questions))) };
        }
        if (name === DELEGATE_TOOL_NAME && this.canDelegate()) {
            const hooks = this.opts.hooks;
            if (hooks?.has('PreToolUse')) {
                const o = await hooks.run('PreToolUse', { tool_name: 'Agent', tool_input: input }, 'Agent');
                this.hookNotices(o);
                if (o.permission === 'deny') return { content: `Blocked by a hook: ${o.permissionReason ?? 'no reason given'}`, isError: true };
                if (o.updatedInput) input = o.updatedInput;
            }
            return this.delegate(input, signal, tag);
        }
        if (name === SEARCH_TOOLS_DEFINITION.function.name) return this.searchDeferred(input);
        if (name === ENABLE_TOOLS_DEFINITION.function.name) return this.enableDeferred(input);
        const tool = this.tool(name);
        if (!tool) return { content: `Unknown tool ${name}`, isError: true };
        const hooks = this.opts.hooks;
        const hookTool = claudeToolName(name);
        let hookAllows = false;
        let hookAsks: string | undefined;
        if (hooks?.has('PreToolUse')) {
            const o = await hooks.run('PreToolUse', this.hookFields({ tool_name: hookTool, tool_input: input }), hookTool);
            this.hookNotices(o);
            if (o.stop) {
                this.hookStop = o.stop;
                return { content: `Stopped by a hook: ${o.stop}`, isError: true };
            }
            if (o.updatedInput) input = o.updatedInput;
            if (o.permission === 'deny') return { content: `Blocked by a hook: ${o.permissionReason ?? 'no reason given'}`, isError: true };
            if (o.permission === 'allow') hookAllows = true;
            if (o.permission === 'ask') hookAsks = o.permissionReason ?? 'a hook asks for confirmation';
        }
        let decision = this.decide(name, input);
        if (decision.action === 'deny') return { content: decision.why, isError: true };
        const risky = riskyCall(name, input, this.opts.cwd);
        // A hook's "allow" skips the usual question, never the always-confirmed ones.
        if (hookAllows && decision.action === 'ask' && !risky) decision = { action: 'allow' };
        if (hookAsks && decision.action === 'allow') decision = { action: 'ask', reason: hookAsks };
        if (decision.action === 'ask' && hooks?.has('PermissionRequest')) {
            const o = await hooks.run('PermissionRequest', this.hookFields({ tool_name: hookTool, tool_input: input, permission_suggestions: [] }), hookTool);
            this.hookNotices(o);
            if (o.permission === 'deny') return { content: o.permissionReason ?? 'Denied by a permission hook.', isError: true };
            if (o.updatedInput) input = o.updatedInput;
            if (o.permission === 'allow' && !risky) decision = { action: 'allow' };
        }
        const change = tool.plan ? await tool.plan(input, { cwd: this.opts.cwd }).catch(() => undefined) : undefined;
        if (risky && decision.action === 'allow' && this.opts.mode === 'yolo') this.emitCurrent({ type: 'notice', message: `yolo: not asked (${risky})`, call: { name, input } });
        if (decision.action === 'ask') {
            if (!this.opts.approve) {
                // No one to ask (scripts, hosts). In an autonomous mode chosen by the host, calls that
                // only follow external content go ahead; risky calls and plain ask-mode actions are denied.
                const autonomous = this.opts.mode === 'yolo' || this.opts.mode === 'auto-edit';
                if (!(autonomous && decision.reason && !riskyCall(name, input, this.opts.cwd))) {
                    return {
                        content: `Not allowed without the user's confirmation${decision.reason ? ` (${decision.reason})` : ''}. Find another way or ask the user to do it.`,
                        isError: true,
                    };
                }
            } else {
                // One question at a time, with those of the sub-agents: an answer must go to the one the person reads.
                const ok = await this.approvals.run(() =>
                    this.opts.approve!({
                        name,
                        summary: tool.describe(input),
                        input,
                        ...(decision.reason ? { reason: decision.reason } : {}),
                        ...(change ? { change } : {}),
                    })
                );
                if (!ok) return { content: 'The user denied this action.', isError: true, denied: true };
            }
        }
        if (name === 'read_file' && typeof input.file_path === 'string' && isOutsideProject(this.opts.cwd, input.file_path)) {
            this.tainted = true;
        }
        try {
            let result = await tool.run(input, { cwd: this.opts.cwd, ...(signal ? { signal } : {}) });
            if (change && !result.isError) {
                this.undoStack.push({ path: change.path, before: change.before });
                this.redoStack = [];
                this.opts.onChange?.(change.path, change.before);
            }
            const outside = tool.external || (name === 'read_file' && typeof input.file_path === 'string' && isOutsideProject(this.opts.cwd, input.file_path));
            if (outside) {
                const cleaned = cleanExternal(result.content);
                if (cleaned.note) {
                    this.emitCurrent({ type: 'notice', message: `${tool.describe(input)}: ${cleaned.note}` });
                    result = { ...result, content: cleaned.text };
                }
            }
            if (tool.external) this.tainted = true;
            if (hooks?.has('PostToolUse')) {
                const o = await hooks.run(
                    'PostToolUse',
                    this.hookFields({ tool_name: hookTool, tool_input: input, tool_response: { content: result.content, is_error: Boolean(result.isError) } }),
                    hookTool
                );
                this.hookNotices(o);
                if (o.stop) this.hookStop = o.stop;
                const extra = [o.block ? `Hook feedback: ${o.block}` : '', ...o.context].filter(Boolean);
                if (extra.length) return { ...result, content: `${result.content}\n\n${extra.join('\n')}` };
            }
            return result;
        } catch (error) {
            return { content: `Error: ${error instanceof Error ? error.message : String(error)}`, isError: true };
        }
    }

    private deferredTools(): LocalTool[] {
        const filter = this.opts.toolFilter ?? (() => true);
        return this.extraTools.filter((t) => t.deferred && filter(t.definition.function.name));
    }

    /** search_tools: the deferred tools whose name or description matches, with their parameters' names. */
    private searchDeferred(input: Record<string, unknown>): ToolResult {
        const query = String(input.query ?? '').toLowerCase();
        const words = query.split(/\s+/).filter(Boolean);
        const hits = this.deferredTools()
            .map((t) => {
                const f = t.definition.function;
                const hay = `${f.name} ${f.description}`.toLowerCase();
                return { f, score: words.length ? words.filter((w) => hay.includes(w)).length : 1 };
            })
            .filter((h) => h.score > 0)
            .sort((a, b) => b.score - a.score)
            .slice(0, 15);
        if (!hits.length) return { content: `No tool matches "${query}". Try other words, or an empty query for the list.` };
        return {
            content:
                hits
                    .map(({ f }) => {
                        const params = Object.keys((f.parameters as { properties?: Record<string, unknown> }).properties ?? {});
                        return `${f.name}${this.enabledTools.has(f.name) ? ' (enabled)' : ''}: ${f.description.slice(0, 200)}${params.length ? ` [${params.join(', ')}]` : ''}`;
                    })
                    .join('\n') + '\n\nCall enable_tools with the names you need; they are offered from your next step.',
        };
    }

    /** enable_tools: offer these deferred tools from the next request on. */
    private enableDeferred(input: Record<string, unknown>): ToolResult {
        const names = Array.isArray(input.names) ? input.names.map(String) : [];
        const known = new Set(this.deferredTools().map((t) => t.definition.function.name));
        const ok = names.filter((n) => known.has(n));
        for (const n of ok) this.enabledTools.add(n);
        const unknown = names.filter((n) => !known.has(n));
        return {
            content: `${ok.length ? `Enabled: ${ok.join(', ')}. Call them in your next step.` : 'Nothing enabled.'}${unknown.length ? ` Not found: ${unknown.join(', ')} (use search_tools).` : ''}`,
            ...(ok.length ? {} : { isError: true }),
        };
    }

    /** Run a sub-agent for a `delegate` call and return its final report. */
    private async delegate(input: Record<string, unknown>, signal?: AbortSignal, tag = ''): Promise<ToolResult> {
        const type = typeof input.subagent_type === 'string' && input.subagent_type.trim() ? input.subagent_type.trim() : 'general-purpose';
        const prompt = typeof input.prompt === 'string' ? input.prompt : '';
        if (!prompt.trim()) return { content: 'delegate needs a prompt with the full task.', isError: true };
        const agents = this.opts.agents ?? [];
        const def = agents.find((a) => a.name === type || a.name.split(':').pop() === type);
        if (type !== 'general-purpose' && !def) {
            return { content: `Unknown subagent_type "${type}". Use one of: general-purpose, ${agents.map((a) => a.name).join(', ')}`, isError: true };
        }
        const route = routeModel(def, this.opts.agentModels ?? {}, { model: this.opts.model, reasoning: this.opts.reasoning });
        const allowed = def?.tools ? new Set(def.tools) : undefined;
        const denied = new Set(def?.disallowedTools ?? []);
        const toolFilter = (n: string) => {
            const claude = claudeToolName(n);
            if (denied.has(claude) || denied.has(n)) return false;
            return !allowed || allowed.has(claude) || allowed.has(n);
        };
        const label = `${def?.name ?? type}${tag}`;
        const parentApprove = this.opts.approve;
        // Sub-agents don't ask the user questions; their approvals go through the parent's, labelled.
        const { askUser: _askUser, ...base } = this.opts;
        const sub = new Agent({
            ...base,
            model: route.model,
            reasoning: route.reasoning,
            ...(route.effort ? { effort: route.effort } : {}),
            agents: [],
            subagent: { id: randomUUID(), type: label },
            toolFilter,
            ...(def ? { appendSystemPrompt: `You are the "${label}" sub-agent. Your final answer is your report to the agent that gave you the task.\n\n${def.instructions}` } : {}),
            // Parallel sub-agents ask one question at a time.
            ...(parentApprove ? { approve: (req: ApprovalRequest) => this.approvals.run(() => parentApprove({ ...req, summary: `[${label}] ${req.summary}` })) } : {}),
        });
        const emit = this.emitCurrent;
        emit({ type: 'subagent', name: label, event: { type: 'notice', message: `started (${route.model}${route.reasoning ? ', thinking' : ''}; ${route.via})` } });
        let rounds = 0;
        let isError = false;
        const text = await sub.run(
            prompt,
            (e) => {
                if (e.type === 'turn_end') {
                    rounds = e.rounds;
                    isError = e.isError;
                }
                emit({ type: 'subagent', name: label, event: e });
            },
            signal
        );
        if (sub.tainted) this.tainted = true;
        return {
            content: `${text || '(no report)'}\n\n[sub-agent ${label}: ${rounds} step${rounds === 1 ? '' : 's'}, model ${route.model}]`,
            ...(isError ? { isError: true } : {}),
        };
    }

    /**
     * lumo-lite reviews the finished work in a context of its own: it sees images by itself and does not use
     * the lumo-max quota. Without a report the answer stands as it is: it found nothing, or `failed`.
     */
    private async review(brief: string, signal?: AbortSignal, images?: TurnImage[]): Promise<{ report?: string; failed: boolean }> {
        const { agent: sub, model } = this.checker(REVIEWER, this.opts.cwd);
        const emit = this.emitCurrent;
        emit({ type: 'subagent', name: REVIEWER, event: { type: 'notice', message: `started (${model}): an independent look at the finished work` } });
        const start = await snapshot(this.opts.cwd);
        let steps = 0;
        const said: string[] = [];
        let failed = false;
        // A reviewer stopped in a loop still reports what it had verified until then: that report is good.
        let looped = false;
        const text = await sub
            .run(
                brief,
                (e) => {
                    if (e.type === 'turn_end') {
                        failed = e.isError && (!looped || !e.text.trim() || e.text.startsWith('Stopped:'));
                        steps = e.rounds;
                    }
                    if (e.type === 'notice' || e.type === 'error') {
                        said.push(e.message);
                        looped = e.type === 'notice' && (looped || e.message.endsWith(LAST_WORD));
                    }
                    emit({ type: 'subagent', name: REVIEWER, event: e });
                },
                signal,
                images
            )
            .catch(() => ((failed = true), ''));
        if (sub.tainted) this.tainted = true;
        const after = await snapshot(this.opts.cwd);
        const touched = start && after ? changesSince(start, after, this.opts.cwd) : undefined;
        const names = touched ? [...touched.created, ...touched.changed, ...touched.deleted] : [];
        if (names.length) emit({ type: 'notice', message: `files written while the review ran its checks: ${names.slice(0, 10).join(', ')}${names.length > 10 ? ` and ${names.length - 10} more` : ''}` });
        const report = text.trim();
        await logReview({ report, failed, steps, touched: names, said });
        return failed || !report ? { failed: true } : foundNothing(report) ? { failed: false } : { report, failed: false };
    }

    /** An agent with a clean context, for the review and for the choice between two versions. */
    private checker(type: string, cwd: string): { agent: Agent; model: string } {
        // It never asks: a question here (going on in a loop, a low quota) would leave work already finished waiting for
        // someone who may be away. Without `confirmContinue` it stops by itself and reports what it has verified.
        const { askUser: _askUser, confirmContinue: _confirm, appendSystemPrompt: _append, ...base } = this.opts;
        const model = /^lumo-|^auto$/.test(this.opts.model) ? VISION_MODEL : this.opts.model;
        const agent = new Agent({
            ...base,
            cwd,
            model,
            reasoning: true,
            agents: [],
            lookCheck: false,
            subagent: { id: randomUUID(), type },
            toolFilter: reviewerTool,
            // Whatever would need the user's consent is refused: a review must not interrupt them.
            approve: async () => false,
        });
        return { agent, model };
    }

    /** True when the version before the corrections is better and is back in place. */
    private async keepsEarlier(versions: Versions, request: string, before: string, after: string, signal?: AbortSignal, images?: TurnImage[]): Promise<boolean> {
        const emit = this.emitCurrent;
        let restored = false;
        try {
            if (!(await versions.addCorrected())) return false;
            const { agent, model } = this.checker(CHOOSER, versions.dir);
            emit({ type: 'subagent', name: CHOOSER, event: { type: 'notice', message: `started (${model}): is the corrected work better than before?` } });
            const text = await agent.run(compareBrief(request, { A: before, B: after }, this.opts.cwd), (event) => emit({ type: 'subagent', name: CHOOSER, event }), signal, images);
            const better = betterOf(text);
            restored = better === 'A' && !signal?.aborted && (await versions.restore());
            await logReview({ choice: better ?? null, restored, why: text });
        } catch (err) {
            emit({ type: 'notice', message: `could not compare the two versions: ${err instanceof Error ? err.message : String(err)}` });
        } finally {
            if (!restored) await versions.discard();
        }
        return restored;
    }

    private async saveImage(id: string, base64: string): Promise<string> {
        const dir = join(this.opts.cwd, 'lumo-images');
        await mkdir(dir, { recursive: true });
        const bytes = Buffer.from(base64, 'base64');
        const ext = bytes.subarray(0, 4).toString('hex') === '89504e47' ? 'png' : bytes[0] === 0xff ? 'jpg' : 'webp';
        const file = join(dir, `${new Date().toISOString().replace(/[:.]/g, '-')}-${(id || 'image').slice(0, 8)}.${ext}`);
        await writeFile(file, bytes);
        return file;
    }
}

/** "[lumo-cli: context about 41k of 256k tokens (16%) · step 12 of this request · 3m 10s]" */
export function meterLine(tokens: number, window: number | undefined, step: number, ms: number): string {
    const k = (n: number) => `${Math.round(n / 1000)}k`;
    const context = window ? `about ${k(tokens)} of ${k(window)} tokens (${Math.round((100 * tokens) / window)}%)` : `about ${k(tokens)} tokens`;
    const s = Math.round(ms / 1000);
    const time = s >= 60 ? `${Math.floor(s / 60)}m ${s % 60}s` : `${s}s`;
    return `${NOTE_PREFIX} context ${context} · step ${step} of this request · ${time}]`;
}

function safeParse(s: string): unknown {
    try {
        return JSON.parse(s);
    } catch {
        return s;
    }
}

function safeParseObject(s: string): Record<string, unknown> {
    const v = safeParse(s);
    return v && typeof v === 'object' && !Array.isArray(v) ? (v as Record<string, unknown>) : {};
}
