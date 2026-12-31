/**
 * One conversation shown in the window: it runs the same Agent as the terminal and turns what happens into
 * events for the page. It knows nothing of HTTP (server.ts), so the tests drive it directly.
 */
import { randomUUID } from 'node:crypto';
import { mkdtemp, readFile, rm, stat, writeFile } from 'node:fs/promises';
import { homedir, tmpdir } from 'node:os';
import { basename, extname, isAbsolute, join, relative, resolve, sep } from 'node:path';

import { NOTE_PREFIX, PERMISSION_MODES, parseMode, STEER_PREFIX, TOOL_IMAGES_PREFIX, Semaphore, WORK_SUMMARY_PREFIX, type Agent, type AgentEvent, type ApprovalRequest } from '../agent/agent.js';
import { Allowances, approvalChoices, type ApprovalAnswer } from '../agent/allowances.js';
import { attachMentions, IMAGE_EXTENSIONS } from '../agent/attachments.js';
import { showHiddenText } from '../agent/hidden-text.js';
import { changesSince, snapshot } from '../agent/review.js';
import { PermissionRules } from '../agent/rules.js';
import { SUMMARY_PREFIX } from '../agent/sessions.js';
import type { Question, QuestionAnswer } from '../agent/tools/ask-user.js';
import { CLI_VERSION } from '../config.js';
import { parseEffort, REASONING_EFFORTS, reasoningEffort, setEffort } from '../lumo/body.js';
import { MODELS, type ModelChoice, type StreamUsage, type Turn, type TurnImage } from '../lumo/types.js';
import { unifiedDiff } from '../output/diff.js';
import { contextShare } from '../output/text.js';
import { toolLabel } from '../output/toolline.js';
import { cleanView } from './prefs.js';
import { previewable } from './preview.js';
import type { GuiAsk, GuiChange, GuiCommand, GuiEvent, GuiFile, GuiPrefs, GuiReply, GuiState } from './protocol.js';

/** Lines of a difference sent to the page. */
const DIFF_LINES = 2000;
/** Characters of a tool's output sent to the page. */
const RESULT_CHARS = 20_000;
/** Characters of one line of a difference: a font written inside a page is a single line of hundreds of thousands. */
const DIFF_CHARS = 2000;
/** The same, and the arguments of a call, where the person decides on them. */
const ASKED_CHARS = 20_000;
/** Larger files are not compared line by line. */
const COMPARED_BYTES = 2 * 1024 * 1024;
/** Files of one command shown to the person: a command can write hundreds. */
const COMMAND_FILES = 12;
/** Tools that change no file of the folder, or whose file is known from the call. */
const NO_LOOK = new Set(['read_file', 'write_file', 'edit', 'list_directory', 'glob', 'grep_search', 'preview', 'ask_user_questions', 'use_skill', 'read_skill_file', 'web_search', 'search_tools', 'enable_tools', 'generate_image']);
/** Bytes of one attached file. */
export const ATTACHMENT_BYTES = 20 * 1024 * 1024;

export interface GuiSessionOptions {
    cwd: string;
    prefs: GuiPrefs;
    saveAlwaysOpen(on: boolean): Promise<void>;
    saveView(view: GuiPrefs['view']): Promise<void>;
    /** Where the preview server shows a file of the folder. */
    previewUrl(path: string): string;
    contextWindow(): number | undefined;
    /** Free room in the context before a turn, save progress, give the session a title: what the terminal does too. */
    runTurn(agent: Agent, text: string, images: TurnImage[], onEvent: (e: AgentEvent) => void, signal: AbortSignal): Promise<void>;
    /** A custom /command, expanded; undefined when there is none with that name. */
    expand(line: string): Promise<string | undefined>;
    apiKey(): boolean;
    provider?: string;
    folders?: GuiState['folders'];
    /** Asks for a folder with the system's dialog; undefined when it was closed. */
    pickFolder?: () => Promise<string | undefined>;
    givenFolder?: (path: string) => Promise<string | undefined>;
    /** Goes on in another folder. */
    moveTo?: (path: string) => void;
}

const cut = (text: string, chars: number): string => (text.length > chars ? `${text.slice(0, chars)} … [${text.length - chars} more characters, not shown]` : text);

interface Waiting {
    id: string;
    text: string;
    how: 'steer' | 'queue';
}

type Reply = { answer?: ApprovalAnswer; answers?: { picked: string[]; own?: string }[] };

const counts = (diff: string[]) => ({
    added: diff.filter((l) => l.startsWith('+')).length,
    removed: diff.filter((l) => l.startsWith('-')).length,
});

/** What the person typed, without the notes lumo-cli adds to a turn; undefined for turns lumo-cli wrote itself. */
export function spoken(turn: Turn): { text: string; steer: boolean } | undefined {
    if (turn.role !== 'user') return undefined;
    const t = turn.content;
    if (t.startsWith(STEER_PREFIX)) return { text: t.slice(STEER_PREFIX.length).trim(), steer: true };
    if ([SUMMARY_PREFIX, WORK_SUMMARY_PREFIX, NOTE_PREFIX, TOOL_IMAGES_PREFIX, '<stop-hook-feedback>'].some((p) => t.startsWith(p))) return undefined;
    return { text: t, steer: false };
}

export class GuiSession {
    agent!: Agent;
    readonly log: GuiEvent[] = [];
    /** When each event of the log happened. */
    readonly times: number[] = [];
    private readonly listeners = new Set<() => void>();
    private readonly allowances: Allowances;
    /** One question at a time: the letter typed answers the one on show. */
    private readonly turns = new Semaphore(1);
    private picking = false;
    private readonly leaving = new AbortController();
    private readonly asks = new Map<string, { ask: GuiAsk; reply: (r: Reply | undefined) => void }>();
    private waiting: Waiting[] = [];
    private current: AbortController | undefined;
    private remaining: GuiState['remaining'];
    private usage: StreamUsage | undefined;
    /** Each file as it was before Lumo first touched it (null: it was not there; undefined: a command changed it, and nobody knows). */
    private readonly originals = new Map<string, string | null | undefined>();
    /** The folder at the last look, to see what commands change. */
    private folderFiles: Promise<Map<string, string> | undefined> = Promise.resolve(undefined);
    private looking = false;
    private readonly shown = new Map<string, string | null>();
    private readonly calls = new Map<string, { name: string; started: number; path?: string; change?: GuiChange }>();
    private uploads: string | undefined;
    /** Attached files, by where they were put: the person knows them by name. */
    private readonly uploaded = new Map<string, string>();
    private started = false;
    private closed = false;
    private saving: Promise<unknown> = Promise.resolve();
    private turnDone: Promise<void> = Promise.resolve();

    constructor(private readonly opts: GuiSessionOptions) {
        this.allowances = new Allowances(opts.cwd);
    }

    // ---- events -----------------------------------------------------------------------------------

    /** Called whenever the log grows; returns how to stop. */
    subscribe(fn: () => void): () => void {
        this.listeners.add(fn);
        return () => this.listeners.delete(fn);
    }

    private push(e: GuiEvent): void {
        const last = this.log.at(-1);
        if (e.type === 'state' && last?.type === 'state' && JSON.stringify(last) === JSON.stringify(e)) return;
        this.log.push(e);
        this.times.push(Date.now());
        for (const fn of [...this.listeners]) fn();
    }

    /** What happened before the window is all in the log: from here on things happen before the person's eyes. */
    get ready(): boolean {
        return this.started || this.asking;
    }

    get busy(): boolean {
        return Boolean(this.current);
    }

    /** Lumo waits for the person. */
    get asking(): boolean {
        return this.asks.size > 0;
    }

    /** Resolves when the reply in progress has ended. */
    get idle(): Promise<void> {
        return this.turnDone;
    }

    get view(): GuiPrefs['view'] {
        return this.opts.prefs.view;
    }

    setRemaining(r: GuiState['remaining']): void {
        this.remaining = { ...this.remaining, ...r };
        this.state();
    }

    private name(path: string): string {
        const rel = relative(this.opts.cwd, path);
        return rel && !rel.startsWith('..') && !isAbsolute(rel) ? rel.split(sep).join('/') : path;
    }

    private get folder(): string {
        return basename(this.opts.cwd) || this.opts.cwd;
    }

    private get where(): string {
        const home = homedir();
        return this.opts.cwd === home || this.opts.cwd.startsWith(home + sep) ? `~${this.opts.cwd.slice(home.length)}` : this.opts.cwd;
    }

    /** The tool line, with the files of the folder told from there. A command stays as it is run. */
    private label(name: string, input: unknown): string {
        const text = toolLabel(name, input);
        return name === 'run_shell_command' ? text : text.replaceAll(this.opts.cwd + sep, '');
    }

    state(): void {
        const a = this.agent;
        const { undo, redo } = a.history;
        const window = this.opts.contextWindow();
        const context = contextShare(this.usage, window);
        this.push({
            type: 'state',
            state: {
                version: CLI_VERSION,
                cwd: this.where,
                folder: this.folder,
                model: a.model,
                models: [...MODELS],
                served: a.model === 'auto' ? 'lumo-lite' : a.model,
                effort: reasoningEffort(),
                efforts: [...REASONING_EFFORTS],
                thinking: a.reasoning,
                mode: a.mode,
                modes: [...PERMISSION_MODES],
                busy: this.busy,
                ...(context !== undefined ? { context } : {}),
                ...(window ? { contextWindow: window } : {}),
                ...(this.remaining ? { remaining: this.remaining } : {}),
                apiKey: this.opts.apiKey(),
                ...(this.opts.provider ? { provider: this.opts.provider } : {}),
                ...(undo ? { undo: { name: this.name(undo.path), removes: undo.removes } } : {}),
                ...(redo ? { redo: { name: this.name(redo.path), creates: redo.creates } } : {}),
                prefs: { ...this.opts.prefs }, // a copy: push() compares it with the one sent before
                folders: this.opts.folders ?? [],
            },
        });
    }

    /** Give the session its agent, and show what was said before the window opened. */
    start(agent: Agent): void {
        this.agent = agent;
        let prompts = 0;
        const wrote = new Map<string, string>();
        for (const t of agent.turns) {
            const said = spoken(t);
            if (said) {
                if (!said.steer) prompts++;
                this.push({ type: 'user', text: said.text, from: said.steer ? 'steer' : 'prompt', images: t.images?.length ?? 0, files: [], earlier: true });
            } else if (t.role === 'assistant' && t.content.trim()) {
                this.push({ type: 'text', text: t.content, earlier: true });
                this.push({ type: 'text_end' });
            } else if (t.role === 'tool_call') {
                try {
                    const c = JSON.parse(t.content) as { name: string; arguments?: unknown };
                    const input = typeof c.arguments === 'string' ? (JSON.parse(c.arguments) as unknown) : c.arguments;
                    const id = randomUUID();
                    const path = this.written(c.name, input);
                    if (path) wrote.set(path, id);
                    this.push({ type: 'tool', id, name: c.name, label: this.label(c.name, input), earlier: true });
                } catch {
                    /* a call saved in a form this version does not read */
                }
            }
        }
        if (prompts) this.push({ type: 'continued', prompts });
        // Files changed in the terminal before /gui: they can be opened, and undone, here too.
        for (const c of agent.changes) this.noteChange(c.path, c.before);
        for (const path of this.originals.keys()) this.pendingFiles = this.pendingFiles.then(() => this.showFile(path, 'earlier', wrote.get(path)));
        this.state();
        void this.pendingFiles.then(() => {
            this.started = true;
            for (const fn of [...this.listeners]) fn();
        });
    }

    // ---- questions to the person ------------------------------------------------------------------

    private question(ask: GuiAsk): Promise<Reply | undefined> {
        if (this.closed || this.current?.signal.aborted) return Promise.resolve(undefined);
        return new Promise((resolve) => {
            this.asks.set(ask.id, {
                ask,
                reply: (r) => {
                    this.asks.delete(ask.id);
                    resolve(r);
                },
            });
            this.push({ type: 'ask', ask });
        });
    }

    private diff(before: string | null, after: string, chars = DIFF_CHARS): string[] {
        return unifiedDiff(before, after, 3, DIFF_LINES).map((l) => cut(l, chars));
    }

    /** A change to decide on: nothing in it may be hidden without saying so. */
    private change(path: string, before: string | null, after: string): GuiChange {
        const diff = this.diff(before, after, ASKED_CHARS).map(showHiddenText);
        return { path, name: showHiddenText(this.name(path)), isNew: before === null, ...counts(diff), diff };
    }

    /** What the card says will happen: a command only for the shell, since any call can carry a `command` that means nothing. */
    private asked(req: ApprovalRequest): Pick<Extract<GuiAsk, { kind: 'approval' }>, 'summary' | 'command' | 'background' | 'args'> {
        const summary = showHiddenText(req.summary);
        if (req.name === 'run_shell_command') return { summary, command: showHiddenText(String(req.input.command)), ...(req.input.run_in_background ? { background: true } : {}) };
        const values = Object.values(req.input);
        if (req.change || !values.length || (values.length === 1 && typeof values[0] === 'string' && req.summary.includes(values[0]))) return { summary };
        return { summary, args: showHiddenText(cut(JSON.stringify(req.input, null, 2), ASKED_CHARS)) };
    }

    /** For AgentOptions.approve. */
    readonly approve = (req: ApprovalRequest): Promise<boolean> => this.turns.run(() => this.approval(req));

    private async approval(req: ApprovalRequest): Promise<boolean> {
        if (this.allowances.covers(req)) return true;
        const id = randomUUID();
        const r = await this.question({
            id,
            kind: 'approval',
            tool: req.name,
            ...this.asked(req),
            ...(req.reason ? { reason: req.reason } : {}),
            ...(req.change ? { change: this.change(req.change.path, req.change.before, req.change.after) } : {}),
            choices: approvalChoices(req),
            ...(req.reason ? {} : { rule: PermissionRules.suggest(req.name, req.input, this.opts.cwd) }),
        });
        if (!r) {
            this.push({ type: 'ask_end', id, answer: 'stopped' });
            return false;
        }
        const taken = await this.allowances.answer(req, r.answer ?? 'n');
        const note = taken.rule ? `Saved "${taken.rule}" in ${this.name(taken.file!)}${taken.untrusted ? '. This folder is not trusted yet: from the next session the rule applies only after lumo-cli trust' : ''}` : undefined;
        this.push({ type: 'ask_end', id, answer: r.answer ?? 'n', ...(note ? { note } : {}) });
        return taken.ok;
    }

    /** For AgentOptions.askUser. */
    readonly askUser = (questions: Question[]): Promise<QuestionAnswer[]> => this.turns.run(() => this.questions(questions));

    private async questions(questions: Question[]): Promise<QuestionAnswer[]> {
        const id = randomUUID();
        const r = await this.question({ id, kind: 'questions', questions });
        const out = questions.map((q, i) => {
            const a = r?.answers?.[i];
            const labels = q.options.map((o) => o.label);
            const answers = (a?.picked ?? []).filter((x) => labels.includes(x)).slice(0, q.allowMultiple ? undefined : 1);
            if (q.allowCustomAnswer && a?.own?.trim()) answers.push(a.own.trim());
            return { title: q.title, answers, skipped: !answers.length };
        });
        this.push({ type: 'ask_end', id, answer: r ? out.map((a) => a.answers.join(', ') || 'skipped').join('; ') : 'stopped' });
        return out;
    }

    /** For Agent.setConfirmContinue. */
    readonly confirmContinue = async (why: string): Promise<boolean> => this.yesNo({ id: randomUUID(), kind: 'continue', why });

    /** Hooks and allow rules a project brought itself. */
    readonly confirmTrust = async (need: { hooks: number; allow: number; files: string[] }): Promise<boolean> =>
        this.yesNo({ id: randomUUID(), kind: 'trust', folder: this.folder, cwd: this.where, ...need, files: need.files.map((f) => this.name(f)) });

    private yesNo(ask: GuiAsk): Promise<boolean> {
        return this.turns.run(async () => {
            const r = await this.question(ask);
            this.push({ type: 'ask_end', id: ask.id, answer: r ? (r.answer ?? 'n') : 'stopped' });
            return r?.answer === 'y';
        });
    }

    // ---- commands ---------------------------------------------------------------------------------

    async command(c: GuiCommand): Promise<GuiReply> {
        const no = (error: string): GuiReply => ({ ok: false, error });
        if (this.closed) return no('this conversation has ended');
        if (!this.agent && c.do !== 'answer') return no('lumo-cli is still starting');
        switch (c.do) {
            case 'send':
                return this.send(c);
            case 'stop':
                if (!this.current) return no('Lumo is not working');
                this.current.abort();
                // A question left open would keep the turn waiting for ever.
                for (const q of [...this.asks.values()]) q.reply(undefined);
                return { ok: true };
            case 'answer': {
                const q = this.asks.get(c.id);
                if (!q) return no('this question was already answered');
                if (q.ask.kind === 'approval' && !(c.answer && q.ask.choices.includes(c.answer))) return no('not one of the answers');
                q.reply({ ...(c.answer ? { answer: c.answer } : {}), ...(c.answers ? { answers: c.answers } : {}) });
                return { ok: true };
            }
            case 'unsend': {
                const w = this.waiting.find((x) => x.id === c.id);
                if (!w || (w.how === 'steer' && !this.agent.unsteer(w.text))) return no('Lumo has already read this message');
                this.setWaiting(this.waiting.filter((x) => x !== w));
                return { ok: true, text: w.text };
            }
            case 'set': {
                if (c.model !== undefined) {
                    if (!(MODELS as readonly string[]).includes(c.model)) return no(`unknown model ${c.model}`);
                    this.agent.setModel(c.model as ModelChoice);
                }
                if (c.effort !== undefined) {
                    const e = parseEffort(c.effort);
                    if (!e) return no(`unknown effort ${c.effort}`);
                    setEffort(e);
                }
                if (c.thinking !== undefined) this.agent.setReasoning(c.thinking);
                if (c.mode !== undefined) {
                    const m = parseMode(c.mode);
                    if (!m) return no(`unknown mode ${c.mode}`);
                    this.agent.setMode(m);
                }
                this.state();
                return { ok: true };
            }
            case 'undo':
            case 'redo': {
                if (this.busy) return no('wait until Lumo has finished');
                try {
                    const done = await (c.do === 'undo' ? this.agent.undo() : this.agent.redo());
                    if (!done) return no(c.do === 'undo' ? 'nothing to undo' : 'nothing to put back');
                    await this.showFile(done.path, c.do);
                    this.state();
                    return { ok: true };
                } catch (error) {
                    return no((error as Error).message);
                }
            }
            case 'prefs':
                return this.setPrefs(c);
            case 'folder':
                return this.changeFolder(c.path);
            default:
                return no('unknown command');
        }
    }

    private async changeFolder(given?: string): Promise<GuiReply> {
        const { moveTo, pickFolder, givenFolder } = this.opts;
        if (!moveTo || !pickFolder || !givenFolder) return { ok: false, error: 'You cannot change the folder here' };
        const busy = (): GuiReply => ({ ok: false, error: 'Lumo is working. Wait until it finishes or choose Stop' });
        if (this.current) return busy();
        let path: string | undefined;
        if (given !== undefined) {
            path = await givenFolder(String(given));
            if (!path) return { ok: false, error: 'Lumo cannot find this folder. Check the location or choose another' };
        } else {
            if (this.picking) return { ok: true }; // the dialog is already open
            this.picking = true;
            try {
                path = await pickFolder();
            } catch {
                return { ok: true, write: true };
            } finally {
                this.picking = false;
            }
        }
        if (this.current) return busy(); // a message left while the dialog was open
        if (!path || path === this.opts.cwd) return { ok: true };
        moveTo(path);
        return { ok: true };
    }

    /** Asks to sign in until it works. False: the window was closed first. */
    readonly signIn = async (login: (onUrl: (url: string) => void, signal: AbortSignal) => Promise<void>): Promise<boolean> => {
        let error: string | undefined;
        for (;;) {
            const id = randomUUID();
            const r = await this.turns.run(() => this.question({ id, kind: 'signin', ...(error ? { error } : {}) }));
            this.push({ type: 'ask_end', id, answer: r ? 'y' : 'stopped' });
            if (!r) return false;
            try {
                await login((url) => this.push({ type: 'signin', url }), this.leaving.signal);
                return true;
            } catch (e) {
                if (this.closed) return false;
                error = (e as Error).message;
            }
        }
    };

    /** One at a time: two choices in a row must not write the same file together. */
    private async setPrefs(c: Extract<GuiCommand, { do: 'prefs' }>): Promise<GuiReply> {
        const { prefs } = this.opts;
        const save = async () => {
            if (c.alwaysOpen !== undefined) {
                await this.opts.saveAlwaysOpen(Boolean(c.alwaysOpen));
                prefs.alwaysOpen = Boolean(c.alwaysOpen);
            }
            // Chosen here or in View, or refused: either way it is answered.
            if (c.alwaysOpen !== undefined || c.offerIcon === false) prefs.offerIcon = false;
            if (c.view !== undefined) {
                prefs.view = cleanView(c.view);
                await this.opts.saveView(prefs.view);
            }
        };
        const done = this.saving.then(save);
        this.saving = done.catch(() => undefined);
        try {
            await done;
            return { ok: true };
        } catch (error) {
            return { ok: false, error: (error as Error).message };
        } finally {
            this.state();
        }
    }

    private setWaiting(items: Waiting[]): void {
        this.waiting = items;
        this.push({ type: 'waiting', items: items.map((x) => ({ ...x })) });
    }

    private async send(c: Extract<GuiCommand, { do: 'send' }>): Promise<GuiReply> {
        const text = String(c.text ?? '').trim();
        const attachments = Array.isArray(c.attachments) ? c.attachments : [];
        if (!text && !attachments.length) return { ok: false, error: 'the message is empty' };
        if (this.current) {
            if (attachments.length) return { ok: false, error: 'files go with a new message: wait until Lumo has finished' };
            const how = c.queue ? 'queue' : 'steer';
            if (how === 'steer') this.agent.steer(text);
            this.setWaiting([...this.waiting, { id: randomUUID(), text, how }]);
            return { ok: true };
        }
        const slash = /^\/([\w:-]+)(?=\s|$)/.exec(text)?.[1];
        // expanded here once: its `!` parts run commands
        const expanded = slash ? await this.opts.expand(text) : undefined;
        if (slash && expanded === undefined) return { ok: false, error: `/${slash} is not a command here: the window has menus for the usual ones, the others work in the terminal` };
        const images: TurnImage[] = [];
        const files: string[] = [];
        let full = expanded ?? text;
        for (const a of attachments) {
            const name = basename(String(a.name).replace(/\\/g, '/')).replace(/["\p{Cc}]/gu, '_') || 'file';
            const data = Buffer.from(String(a.data), 'base64');
            if (data.length > ATTACHMENT_BYTES) return { ok: false, error: `${name} is too large (max ${ATTACHMENT_BYTES / 1024 / 1024} MB)` };
            files.push(name);
            if (IMAGE_EXTENSIONS[extname(name).toLowerCase()]) images.push({ id: randomUUID(), data: data.toString('base64') });
            else {
                this.uploads ??= await mkdtemp(join(tmpdir(), 'lumo-gui-'));
                const file = join(await mkdtemp(join(this.uploads, 'f-')), name);
                await writeFile(file, data, { mode: 0o600 });
                this.uploaded.set(file, name);
                full += `${full ? '\n' : ''}@"${file}"`;
            }
        }
        this.turnDone = this.turn(full, text, 'prompt', images, files, true);
        return { ok: true };
    }

    private async turn(prompt: string, said: string, from: 'prompt' | 'steer' | 'queue', images: TurnImage[] = [], files: string[] = [], expanded = false): Promise<void> {
        const ac = new AbortController();
        this.current = ac;
        const started = Date.now();
        let failed = false;
        this.push({ type: 'user', text: said, from, images: images.length, files });
        this.push({ type: 'turn_start' });
        // Read while Lumo thinks of its first step: no command can have run before.
        this.folderFiles = snapshot(this.opts.cwd).catch(() => undefined);
        this.state();
        try {
            const text = !expanded && prompt.startsWith('/') ? ((await this.opts.expand(prompt)) ?? prompt) : prompt;
            const attached = await attachMentions(text, this.opts.cwd);
            for (const n of attached.notes) {
                const [file, name] = [...this.uploaded].find(([f]) => n.includes(f)) ?? [];
                // The message already says which files go with it.
                if (file && n === `attached ${file}`) continue;
                this.push({ type: 'notice', text: file ? n.replace(file, name!) : n });
            }
            await this.opts.runTurn(
                this.agent,
                attached.text,
                [...images, ...attached.images],
                (e) => {
                    if (e.type === 'turn_end') {
                        failed = e.isError;
                        if (e.usage) this.usage = e.usage;
                        if (e.usage?.remaining_limits && !this.opts.apiKey()) this.remaining = { ...this.remaining, ...e.usage.remaining_limits };
                    }
                    this.agentEvent(e);
                },
                ac.signal
            );
        } catch (error) {
            failed = true;
            if (!ac.signal.aborted) this.push({ type: 'error', code: 'gui', text: (error as Error).message });
        }
        await this.refreshFiles();
        this.current = undefined;
        // Written too late for this reply: they are the next message, before the queued ones.
        const late = this.agent.takeSteering();
        const queued = this.waiting.filter((w) => w.how === 'queue');
        this.push({ type: 'turn_end', ok: !failed, stopped: ac.signal.aborted, seconds: Math.round((Date.now() - started) / 1000) });
        this.state();
        const next = late.length ? { text: late.join('\n\n'), from: 'steer' as const, rest: queued } : queued.length ? { text: queued[0]!.text, from: 'queue' as const, rest: queued.slice(1) } : undefined;
        // Stop means stop: what was waiting stays where the person can send it, change it or take it back.
        if (ac.signal.aborted && next) {
            this.setWaiting([...late.map((text) => ({ id: randomUUID(), text, how: 'queue' as const })), ...queued]);
            return;
        }
        if (this.waiting.length) this.setWaiting(next?.rest ?? []);
        if (next) await this.turn(next.text, next.text, next.from);
    }

    /** The file a call writes, when it is one that writes. */
    private written(name: string, input: unknown): string | undefined {
        const file = (input as { file_path?: unknown } | undefined)?.file_path;
        return (name === 'write_file' || name === 'edit') && typeof file === 'string' ? resolve(this.opts.cwd, file) : undefined;
    }

    // ---- what Lumo does ---------------------------------------------------------------------------

    private agentEvent(e: AgentEvent, from?: string): void {
        switch (e.type) {
            case 'text':
                if (!from) this.push({ type: 'text', text: e.text });
                break;
            case 'text_end':
                if (!from) this.push({ type: 'text_end' });
                break;
            case 'reasoning':
                if (!from) this.push({ type: 'reasoning', text: e.text });
                break;
            case 'tool_use': {
                const input = (e.input ?? {}) as Record<string, unknown>;
                const path = this.written(e.name, input);
                this.calls.set(e.id, { name: e.name, started: Date.now(), ...(path ? { path } : {}) });
                this.push({ type: 'tool', id: e.id, name: e.name, label: this.label(e.name, input), ...(from ? { from } : {}) });
                break;
            }
            case 'tool_result': {
                const call = this.calls.get(e.id);
                this.calls.delete(e.id);
                this.push({
                    type: 'tool_result',
                    id: e.id,
                    content: e.content.length > RESULT_CHARS ? `${e.content.slice(0, RESULT_CHARS)}\n[… ${e.content.length - RESULT_CHARS} more characters]` : e.content,
                    isError: e.isError,
                    denied: Boolean(e.denied),
                    ...(call ? { seconds: Math.round((Date.now() - call.started) / 100) / 10 } : {}),
                });
                if (!NO_LOOK.has(call?.name ?? '') && !e.denied) this.look(e.id);
                if (call?.path && !e.isError) this.pendingFiles = this.pendingFiles.then(() => this.showFile(call.path!, 'lumo', e.id));
                break;
            }
            case 'notice':
                if (e.message.startsWith('Lumo reads your message')) {
                    for (const w of this.waiting.filter((x) => x.how === 'steer')) this.push({ type: 'user', text: w.text, from: 'steer', images: 0, files: [] });
                    this.setWaiting(this.waiting.filter((x) => x.how !== 'steer'));
                } else this.push({ type: 'notice', text: e.message, ...(e.call ? { label: this.label(e.call.name, e.call.input) } : {}), ...(from ? { from } : {}) });
                break;
            case 'image':
                this.push({ type: 'image', path: e.path, url: this.opts.previewUrl(e.path) });
                break;
            case 'subagent':
                this.agentEvent(e.event, e.name);
                break;
            case 'error':
                this.push({ type: 'error', code: e.code, text: e.message, ...(from ? { from } : {}) });
                break;
            default:
                break;
        }
    }

    private pendingFiles: Promise<void> = Promise.resolve();

    /** Remember a file as it was before Lumo's first change (called by the agent's change hook). */
    noteChange(path: string, before: string | null): void {
        if (!this.originals.has(path)) this.originals.set(path, before);
    }

    /** What a file holds now; null when it is not there. What is not text is told only by its size and time, after a \0. */
    private async content(path: string): Promise<string | null> {
        const info = await stat(path).catch(() => undefined);
        if (!info?.isFile()) return null;
        const mark = `\0${info.size}:${info.mtimeMs}`;
        if (info.size > COMPARED_BYTES) return mark;
        const data = await readFile(path).catch(() => undefined);
        return data ? (data.subarray(0, 8000).includes(0) ? mark : data.toString('utf8')) : null;
    }

    /** Look at the folder after a command: Lumo often makes a file with a script. */
    private look(call?: string): void {
        if (this.looking) return;
        this.looking = true;
        this.pendingFiles = this.pendingFiles.then(async () => {
            this.looking = false;
            const before = await this.folderFiles;
            if (!before) return;
            const now = await snapshot(this.opts.cwd).catch(() => undefined);
            if (!now) return;
            this.folderFiles = Promise.resolve(now);
            const { created, changed, deleted } = changesSince(before, now, this.opts.cwd);
            const known: string[] = [];
            const found: string[] = [];
            for (const name of [...created, ...changed, ...deleted]) {
                const path = join(this.opts.cwd, name);
                if (this.originals.has(path)) {
                    if (this.shown.get(path) !== (await this.content(path))) known.push(path);
                } else if (now.has(path)) found.push(path);
            }
            // What can be looked at first.
            const rank = (p: string): number => (/\.html?$/i.test(p) ? 2 : previewable(p) ? 1 : 0);
            found.sort((a, b) => rank(b) - rank(a));
            for (const path of found.slice(0, COMMAND_FILES)) this.originals.set(path, before.has(path) ? undefined : null);
            for (const path of [...known, ...found.slice(0, COMMAND_FILES)].sort((a, b) => rank(b) - rank(a))) await this.showFile(path, 'command', call);
        });
    }

    private async showFile(path: string, why: 'lumo' | 'command' | 'undo' | 'redo' | 'review' | 'earlier', call?: string): Promise<void> {
        if (!this.originals.has(path)) return;
        const before = this.originals.get(path);
        const now = await this.content(path);
        const text = (t: string | null | undefined) => t !== undefined && !t?.startsWith('\0');
        const opaque = !text(before) || !text(now);
        const diff = opaque || (now === null && before === null) ? [] : this.diff(before!, now ?? '');
        const prev = this.shown.has(path) ? this.shown.get(path)! : before;
        const step = why !== 'earlier' && text(now) && now !== null && typeof prev === 'string' && text(prev) && prev !== before && prev !== now ? this.diff(prev, now) : undefined;
        this.shown.set(path, now);
        const file: GuiFile = { path, name: this.name(path), isNew: before === null, gone: now === null, ...counts(diff), diff, ...(opaque ? { opaque } : {}), ...(step ? { last: { ...counts(step), diff: step } } : {}) };
        if (now !== null && previewable(path) && !file.name.startsWith(sep) && !isAbsolute(file.name)) file.preview = this.opts.previewUrl(path);
        this.push({ type: 'file', file, why, ...(call ? { call } : {}) });
    }

    /** After a reply: files the review put back, or that changed after Lumo's last write. */
    private async refreshFiles(): Promise<void> {
        this.look();
        await this.pendingFiles;
        for (const path of [...this.originals.keys()]) {
            const now = await this.content(path);
            if (this.shown.has(path) && this.shown.get(path) !== now) await this.showFile(path, 'review');
        }
    }

    async close(): Promise<void> {
        this.closed = true;
        this.leaving.abort();
        this.current?.abort();
        for (const q of [...this.asks.values()]) q.reply(undefined);
        await this.turnDone.catch(() => undefined);
        await this.saving;
        if (this.uploads) await rm(this.uploads, { recursive: true, force: true });
    }
}
