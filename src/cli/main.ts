#!/usr/bin/env node
/**
 * lumo-cli — unofficial agentic terminal client for Proton Lumo, using your Lumo plan.
 */
import { randomUUID } from 'node:crypto';
import { spawn } from 'node:child_process';
import { createInterface } from 'node:readline';
import { parseArgs } from 'node:util';

import { Agent, PERMISSION_MODES, parseMode, type AgentEvent, type ApprovalRequest, type PermissionMode } from '../agent/agent.js';
import { loadTurns, saveTurns } from '../agent/sessions.js';
import { ALL_TOOLS } from '../agent/tools/index.js';
import { ApiError, LumoApi } from '../auth/api.js';
import { loginWithBrowser } from '../auth/fork.js';
import { clearSession, loadSession, saveSession } from '../auth/session.js';
import { CLI_VERSION } from '../config.js';
import type { ClientType } from '../lumo/body.js';
import { fetchLimits, fetchModels } from '../lumo/client.js';
import { MODELS, type ModelChoice } from '../lumo/types.js';
import { ndjsonWriter, StreamJsonEmitter } from '../output/stream-json.js';
import { bold, cyan, dim, red, TextRenderer, yellow } from '../output/text.js';

const HELP = `lumo-cli ${CLI_VERSION} — unofficial terminal agent for Proton Lumo (uses your Lumo plan, not API credits)

Usage:
  lumo-cli login [--no-browser]     Sign in with your Proton account (opens the browser)
  lumo-cli logout                   Forget the local session
  lumo-cli status                   Show session, remaining usage and models
  lumo-cli auth status --json       Machine-readable sign-in check
  lumo-cli [options] [prompt]       Interactive session (prompt optional)
  lumo-cli -p "prompt" [options]    Run one prompt and exit

Options:
  -m, --model <name>        ${MODELS.join(' | ')} (default: lumo-max)
      --thinking            Enable reasoning (thinking) mode
      --mode <mode>         ask (default) | auto-edit | yolo | plan
      --auto-edit           Same as --mode auto-edit: edit files without asking, ask before commands
      --yolo                Same as --mode yolo: run actions without asking
      --plan                Same as --mode plan: read-only
      --no-web              Disable Lumo's web search tools
      --no-images           Disable Lumo's image generation tools
      --cwd <dir>           Working directory (default: current)
      --append-system-prompt <text>  Extra instructions added to the system prompt
      --session-id <id>     Use this session id (new session)
  -r, --resume <id>         Resume a saved session
  -o, --output-format <f>   text (default) | stream-json
      --input-format <f>    text (default) | stream-json (NDJSON turns on stdin)
  -v, --version             Print version
  -h, --help                Show this help

Interactive commands: /model <name>, /mode <ask|auto-edit|yolo|plan> (Shift+Tab cycles), /thinking, /limits, /clear, /help, /exit
`;

interface Options {
    model: ModelChoice;
    thinking: boolean;
    mode: PermissionMode;
    web: boolean;
    images: boolean;
    cwd: string;
    sessionId: string;
    resume: boolean;
    outputFormat: 'text' | 'stream-json';
    inputFormat: 'text' | 'stream-json';
    clientType: ClientType;
    appendSystemPrompt?: string;
}

function fail(msg: string): never {
    process.stderr.write(`${red('error:')} ${msg}\n`);
    process.exit(1);
}

function openBrowser(url: string): void {
    const cmd = process.platform === 'darwin' ? 'open' : process.platform === 'win32' ? 'cmd' : 'xdg-open';
    const args = process.platform === 'win32' ? ['/c', 'start', '', url] : [url];
    try {
        const child = spawn(cmd, args, { stdio: 'ignore', detached: true });
        child.on('error', () => undefined);
        child.unref();
    } catch {
        /* the URL is printed anyway */
    }
}

async function cmdLogin(noBrowser: boolean): Promise<void> {
    process.stdout.write('Signing in to Proton for Lumo.\n');
    const session = await loginWithBrowser({
        onUrl: (url) => {
            process.stdout.write(`\nOpen this link to sign in (any browser, any device):\n\n  ${url}\n\nWaiting for you to finish signing in…\n`);
            if (!noBrowser) openBrowser(url);
        },
    });
    await saveSession(session);
    process.stdout.write(`\nSigned in. Session saved.\n`);
    try {
        const api = await LumoApi.fromStoredSession();
        const limits = await fetchLimits(api);
        process.stdout.write(`Remaining usage: ${JSON.stringify(limits)}\n`);
    } catch (error) {
        process.stdout.write(yellow(`Signed in, but checking Lumo access failed: ${(error as Error).message}\n`));
    }
}

async function cmdStatus(): Promise<void> {
    const session = await loadSession();
    if (!session) fail('not signed in. Run `lumo-cli login`.');
    process.stdout.write(`Session: ${session.uid.slice(0, 8)}… (signed in ${session.createdAt})\n`);
    const api = await LumoApi.fromStoredSession();
    try {
        process.stdout.write(`Remaining usage: ${JSON.stringify(await fetchLimits(api))}\n`);
    } catch (error) {
        process.stdout.write(red(`Limits: ${(error as Error).message}\n`));
    }
    try {
        const models = await fetchModels(api);
        process.stdout.write(
            `Models: ${models.map((m) => `${m.id}${m.context_window ? ` (${m.context_window} ctx)` : ''}`).join(', ') || '(none listed)'}\n`
        );
    } catch (error) {
        process.stdout.write(red(`Models: ${(error as Error).message}\n`));
    }
}

async function makeAgent(opts: Options, approve?: (req: ApprovalRequest) => Promise<boolean>): Promise<Agent> {
    const api = await LumoApi.fromStoredSession();
    const agent = new Agent({
        api,
        cwd: opts.cwd,
        model: opts.model,
        reasoning: opts.thinking,
        mode: opts.mode,
        webSearch: opts.web,
        images: opts.images,
        clientType: opts.clientType,
        ...(opts.appendSystemPrompt ? { appendSystemPrompt: opts.appendSystemPrompt } : {}),
        ...(approve ? { approve } : {}),
    });
    if (opts.resume) {
        const turns = await loadTurns(opts.sessionId);
        if (!turns) fail(`no saved session "${opts.sessionId}"`);
        agent.turns = turns;
    }
    return agent;
}

/** One-shot `-p` with text output. */
async function runPrint(opts: Options, prompt: string): Promise<void> {
    const renderer = new TextRenderer();
    const agent = await makeAgent(opts, process.stdin.isTTY ? ttyApprover() : undefined);
    const ac = new AbortController();
    process.once('SIGINT', () => ac.abort());
    let isError = false;
    await agent.run(prompt, (e) => {
        if (e.type === 'turn_end') isError = e.isError;
        renderer.handle(e);
    }, ac.signal);
    await saveTurns(opts.sessionId, opts.cwd, agent.turns);
    process.exitCode = isError ? 1 : 0;
}

function approvalQuestion(req: ApprovalRequest, always: boolean): string {
    const why = req.reason ? ` ${red(`(${req.reason})`)}` : '';
    return `${yellow('?')} Allow ${bold(req.summary)}${why} ? ${always ? `[y]es / [n]o / [a]lways for ${req.name}` : '[y/N]'}: `;
}

function ttyApprover(): (req: ApprovalRequest) => Promise<boolean> {
    return (req) =>
        new Promise((resolve) => {
            const rl = createInterface({ input: process.stdin, output: process.stdout });
            rl.question(approvalQuestion(req, false), (a) => {
                rl.close();
                resolve(/^y(es)?$/i.test(a.trim()));
            });
        });
}

/** NDJSON mode for hosts like Reasonance (claude-stream-json dialect). */
async function runStreamJson(opts: Options, firstPrompt: string | undefined): Promise<void> {
    const write = ndjsonWriter();
    const agent = await makeAgent(opts);
    const emitter = new StreamJsonEmitter(write, opts.sessionId);
    emitter.init({
        model: opts.model,
        cwd: opts.cwd,
        tools: ALL_TOOLS.map((t) => t.definition.function.name),
        permissionMode: opts.mode === 'yolo' ? 'bypassPermissions' : opts.mode === 'auto-edit' ? 'acceptEdits' : opts.mode === 'plan' ? 'plan' : 'default',
    });

    let current: AbortController | undefined;
    const queue: string[] = [];
    let running = false;
    let stdinClosed = opts.inputFormat !== 'stream-json';

    const pump = async (): Promise<void> => {
        if (running) return;
        running = true;
        while (queue.length) {
            const prompt = queue.shift()!;
            current = new AbortController();
            await agent.run(prompt, (e: AgentEvent) => emitter.handle(e), current.signal);
            current = undefined;
            await saveTurns(opts.sessionId, opts.cwd, agent.turns);
        }
        running = false;
        if (stdinClosed) process.exit(0);
    };

    if (firstPrompt) queue.push(firstPrompt);

    if (opts.inputFormat === 'stream-json') {
        const rl = createInterface({ input: process.stdin });
        rl.on('line', (line) => {
            const s = line.trim();
            if (!s.startsWith('{')) return;
            let msg: any;
            try {
                msg = JSON.parse(s);
            } catch {
                return;
            }
            if (msg.type === 'user') {
                const content = msg.message?.content;
                const text =
                    typeof content === 'string'
                        ? content
                        : Array.isArray(content)
                          ? content
                                .filter((b: any) => b?.type === 'text')
                                .map((b: any) => String(b.text ?? ''))
                                .join('\n')
                          : '';
                queue.push(text);
                void pump();
            } else if (msg.type === 'control_request') {
                const sub = msg.request?.subtype;
                if (sub === 'interrupt') {
                    current?.abort();
                    write({ type: 'control_response', response: { subtype: 'success', request_id: msg.request_id } });
                } else if (sub === 'set_model') {
                    const m = String(msg.request?.model ?? '');
                    if ((MODELS as readonly string[]).includes(m) || m === 'default') {
                        agent.setModel(m === 'default' ? 'lumo-max' : (m as ModelChoice));
                        write({ type: 'control_response', response: { subtype: 'success', request_id: msg.request_id } });
                    } else {
                        write({
                            type: 'control_response',
                            response: { subtype: 'error', request_id: msg.request_id, error: `Model '${m}' not found` },
                        });
                    }
                } else {
                    write({
                        type: 'control_response',
                        response: { subtype: 'error', request_id: msg.request_id, error: `unsupported control request ${sub}` },
                    });
                }
            }
        });
        rl.on('close', () => {
            stdinClosed = true;
            if (!running && queue.length === 0) process.exit(0);
        });
    }
    await pump();
}

/** Interactive REPL. */
async function runInteractive(opts: Options, initialPrompt: string | undefined): Promise<void> {
    const rl = createInterface({ input: process.stdin, output: process.stdout, terminal: true });
    const ask = (q: string) => new Promise<string>((resolve) => rl.question(q, resolve));
    const alwaysAllowed = new Set<string>();

    const agent = await makeAgent(opts, async (req) => {
        // "always" never covers calls that must be confirmed whatever the mode.
        if (!req.reason && alwaysAllowed.has(req.name)) return true;
        const a = (await ask(approvalQuestion(req, !req.reason))).trim().toLowerCase();
        if (!req.reason && (a === 'a' || a === 'always')) {
            alwaysAllowed.add(req.name);
            return true;
        }
        return a === 'y' || a === 'yes';
    });
    const renderer = new TextRenderer();
    const promptText = () => `${dim(agent.mode)} ${cyan('›')} `;

    // Shift+Tab cycles the permission mode, as in Lumo Code and Claude Code.
    process.stdin.on('keypress', (_s: string, key: { name?: string; shift?: boolean } | undefined) => {
        if (key?.name !== 'tab' || !key.shift) return;
        const i = PERMISSION_MODES.indexOf(agent.mode);
        agent.setMode(PERMISSION_MODES[(i + 1) % PERMISSION_MODES.length]!);
        rl.setPrompt(promptText());
        rl.prompt(true);
    });

    process.stdout.write(
        `${bold('lumo-cli')} ${dim(CLI_VERSION)} · model ${cyan(agent.model)} · mode ${cyan(agent.mode)} · ${dim(opts.cwd)}\n` +
            dim('Type /help for commands, Ctrl+C to stop a reply, Ctrl+D to quit.\n')
    );

    let current: AbortController | undefined;
    rl.on('SIGINT', () => {
        if (current) {
            current.abort();
            process.stdout.write(dim('\n[stopped]\n'));
        } else {
            rl.close();
        }
    });

    const turn = async (prompt: string) => {
        current = new AbortController();
        await agent.run(prompt, (e) => renderer.handle(e), current.signal);
        current = undefined;
        await saveTurns(opts.sessionId, opts.cwd, agent.turns);
    };

    if (initialPrompt) await turn(initialPrompt);

    for (;;) {
        let line: string;
        try {
            line = await ask(promptText());
        } catch {
            break;
        }
        const input = line.trim();
        if (!input) continue;
        if (input.startsWith('/')) {
            const [cmd, ...rest] = input.slice(1).split(/\s+/);
            const arg = rest.join(' ');
            switch (cmd) {
                case 'exit':
                case 'quit':
                    rl.close();
                    return;
                case 'help':
                    process.stdout.write(HELP);
                    break;
                case 'model':
                    if ((MODELS as readonly string[]).includes(arg)) {
                        agent.setModel(arg as ModelChoice);
                        process.stdout.write(`model: ${arg}\n`);
                    } else process.stdout.write(`models: ${MODELS.join(', ')} (current: ${agent.model})\n`);
                    break;
                case 'mode':
                    if (parseMode(arg)) {
                        agent.setMode(parseMode(arg)!);
                        process.stdout.write(`mode: ${agent.mode}\n`);
                    } else process.stdout.write(`modes: ${PERMISSION_MODES.join(', ')} (current: ${agent.mode}; Shift+Tab cycles)\n`);
                    break;
                case 'thinking':
                    opts.thinking = !opts.thinking;
                    process.stdout.write(`thinking: ${opts.thinking ? 'on' : 'off'} (applies to new sessions; restart to change)\n`);
                    break;
                case 'limits':
                    try {
                        process.stdout.write(`${JSON.stringify(await fetchLimits(await LumoApi.fromStoredSession()))}\n`);
                    } catch (error) {
                        process.stdout.write(red(`${(error as Error).message}\n`));
                    }
                    break;
                case 'clear':
                    agent.turns = [];
                    process.stdout.write('conversation cleared\n');
                    break;
                default:
                    process.stdout.write(`unknown command /${cmd}\n`);
            }
            continue;
        }
        await turn(input);
    }
    process.stdout.write(dim(`\nSession saved. Resume with: lumo-cli -r ${opts.sessionId}\n`));
}

async function main(): Promise<void> {
    const { values, positionals } = parseArgs({
        allowPositionals: true,
        options: {
            print: { type: 'boolean', short: 'p' },
            model: { type: 'string', short: 'm' },
            thinking: { type: 'boolean' },
            mode: { type: 'string' },
            'auto-edit': { type: 'boolean' },
            yolo: { type: 'boolean' },
            plan: { type: 'boolean' },
            'no-web': { type: 'boolean' },
            'no-images': { type: 'boolean' },
            'no-browser': { type: 'boolean' },
            cwd: { type: 'string' },
            'session-id': { type: 'string' },
            resume: { type: 'string', short: 'r' },
            'output-format': { type: 'string', short: 'o' },
            'input-format': { type: 'string' },
            'client-type': { type: 'string' },
            'append-system-prompt': { type: 'string' },
            json: { type: 'boolean' },
            // Accepted for compatibility with hosts that launch Claude-style CLIs.
            verbose: { type: 'boolean' },
            'include-partial-messages': { type: 'boolean' },
            version: { type: 'boolean', short: 'v' },
            help: { type: 'boolean', short: 'h' },
        },
    });

    if (values.help) {
        process.stdout.write(HELP);
        return;
    }
    if (values.version) {
        process.stdout.write(`${CLI_VERSION}\n`);
        return;
    }

    const [first, ...rest] = positionals;
    if (first === 'login') return cmdLogin(Boolean(values['no-browser']));
    if (first === 'logout') {
        await clearSession();
        process.stdout.write('Signed out locally.\n');
        return;
    }
    if (first === 'status') return cmdStatus();
    if (first === 'auth' && rest[0] === 'status') {
        // Machine-readable access check for hosts (Reasonance recipe `access.reader: json-flag`).
        const session = await loadSession();
        process.stdout.write(`${JSON.stringify({ loggedIn: Boolean(session), ...(session ? { since: session.createdAt } : {}) })}\n`);
        process.exitCode = session ? 0 : 1;
        return;
    }
    if (first === 'auth' && rest[0] === 'login') return cmdLogin(Boolean(values['no-browser']));

    const model = (values.model ?? 'lumo-max') as ModelChoice;
    if (!(MODELS as readonly string[]).includes(model)) fail(`unknown model "${model}" (${MODELS.join(', ')})`);
    let mode: PermissionMode = 'ask';
    if (values.mode) {
        const m = parseMode(values.mode);
        if (!m) fail(`unknown mode "${values.mode}" (${PERMISSION_MODES.join(', ')})`);
        mode = m;
    }
    if (values['auto-edit']) mode = 'auto-edit';
    if (values.yolo) mode = 'yolo';
    if (values.plan) mode = 'plan';
    const outputFormat = (values['output-format'] ?? 'text') as Options['outputFormat'];
    const inputFormat = (values['input-format'] ?? 'text') as Options['inputFormat'];
    if (!['text', 'stream-json'].includes(outputFormat)) fail(`unknown output format "${outputFormat}"`);
    if (!['text', 'stream-json'].includes(inputFormat)) fail(`unknown input format "${inputFormat}"`);

    const opts: Options = {
        model,
        thinking: Boolean(values.thinking),
        mode,
        web: !values['no-web'],
        images: !values['no-images'],
        cwd: values.cwd ?? process.cwd(),
        sessionId: values.resume ?? values['session-id'] ?? randomUUID(),
        resume: Boolean(values.resume),
        outputFormat,
        inputFormat,
        clientType: (values['client-type'] ?? 'frontend') as ClientType,
        ...(values['append-system-prompt'] ? { appendSystemPrompt: values['append-system-prompt'] } : {}),
    };

    const prompt = [first, ...rest].filter((x): x is string => typeof x === 'string').join(' ') || undefined;

    if (outputFormat === 'stream-json' || inputFormat === 'stream-json') {
        if (inputFormat !== 'stream-json' && !prompt) fail('a prompt is required with --output-format stream-json');
        return runStreamJson(opts, prompt);
    }
    if (values.print) {
        let p = prompt;
        if (!p && !process.stdin.isTTY) {
            const chunks: Buffer[] = [];
            for await (const c of process.stdin) chunks.push(c as Buffer);
            p = Buffer.concat(chunks).toString('utf8').trim();
        }
        if (!p) fail('-p needs a prompt');
        return runPrint(opts, p);
    }
    return runInteractive(opts, prompt);
}

main().catch((error: unknown) => {
    if (error instanceof ApiError && (error.status === 401 || error.status === 403)) {
        fail(`${error.message}\nYour session may have expired: run \`lumo-cli login\`.`);
    }
    fail(error instanceof Error ? error.message : String(error));
});
