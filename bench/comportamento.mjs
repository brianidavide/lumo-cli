#!/usr/bin/env node
/**
 * Behaviour benchmark: how lumo-cli works, not only whether the answer is right.
 *
 * Every task is a folder in comportamento/compiti/<task>/:
 *   prompt.md   the request, as a user would write it ({URL} is replaced by the task's local page)
 *   files/      the starting files, copied into a fresh run folder
 *   task.json   options: {"browser": "ok"|"rotto"|"si-riavvia", "web": true, "page": "file.html", "setup": "setup.sh",
 *               "tags": ["..."]}  (no time or step limit: lumo-cli has none)
 *   check.mjs   export default async ({dir, answer, cost, calls, lines, task}) => ({score, notes})
 *
 * Each run is a separate process in its own folder (-p, stream-json, yolo). Besides lumo-cli's
 * configurations, `claude` (Claude Code) and `codex` (Codex) take the same task in the same kind of
 * folder, with the same browser: every benchmark compares Lumo with the other two, the way each one
 * reasons and works as well as the result. Each run leaves `_traccia.md`: reasoning, tool calls with
 * their results, and the answer, in order, the same for the three. Beside the
 * score the runner counts what the work cost (messages, tool calls, screenshots, snapshots,
 * processes killed, scripts written) and whether Lumo looked at its own result. The checks render
 * documents and pages to images in <run>/_render/ for a visual judgment.
 *
 *   node bench/comportamento.mjs --prepara                       Python libraries for the checks
 *   node bench/comportamento.mjs [--reps 1] [--jobs 4] [--only a,b] [--tags t] [--configs lite,max]
 *                                [--cli path/to/main.js] [--label name] [--out dir] [--user-config] [--timeout-min N]
 *                                --configs max,claude,codex  compares Lumo with Claude Code and Codex
 *                                [--claude-model opus] [--codex-model m] [--codex-effort high]
 *                                lumocode: Proton's Lumo Code (`lumo`, or --lumocode-bin), with the Lumo API key
 *                                saved for lumo-cli or LUMO_API_KEY (billed in API credits)
 *                                [--lumocode-model lumo-max] [--lumocode-reasoning on|off]
 *                                [--resume]                    go on with the series in --out that was stopped
 *   node bench/comportamento.mjs --recheck <out dir>              run the checks again on kept runs
 */
import { spawn, spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { homedir, tmpdir } from 'node:os';
import { basename, dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

import { MCP_BROWSER } from './comportamento/aiuti.mjs';
import { chiusa, cleanConfig, provaStanza } from './comportamento/stanza.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, 'comportamento');
// LUMO_BENCH_COMPITI: another folder of tasks, for a series kept out of the repository until it has been used.
const tasksDir = resolve(process.env.LUMO_BENCH_COMPITI ?? join(root, 'compiti'));

const CONFIGS = {
    max: ['-m', 'lumo-max'],
    lite: ['-m', 'lumo-lite'],
    auto: ['-m', 'auto'],
    'max-nothink': ['-m', 'lumo-max', '--no-thinking'],
    'lite-nothink': ['-m', 'lumo-lite', '--no-thinking'],
};
/** The other two agents, run as they come out of the box (none of the user's plugins, hooks or MCP servers). */
const OTHERS = new Set(['claude', 'codex', 'lumocode']);
const BREAK_AFTER = 4;

const userConfig = process.argv.includes('--user-config'); // browser "rotto": tool calls that work before the server dies

function arg(name, fallback) {
    const i = process.argv.indexOf(`--${name}`);
    return i > 0 ? process.argv[i + 1] : fallback;
}

if (process.argv.includes('--prepara')) {
    const venv = join(here, '.venv');
    if (!existsSync(venv)) spawnSync('python3', ['-m', 'venv', venv], { stdio: 'inherit' });
    const r = spawnSync(join(venv, 'bin', 'pip'), ['install', '-q', '--disable-pip-version-check', 'pymupdf', 'openpyxl', 'python-pptx', 'python-docx'], { stdio: 'inherit' });
    process.exit(r.status ?? 1);
}

const allTasks = readdirSync(tasksDir).filter((t) => existsSync(join(tasksDir, t, 'prompt.md'))).sort();
const taskDef = (t) => (existsSync(join(tasksDir, t, 'task.json')) ? JSON.parse(readFileSync(join(tasksDir, t, 'task.json'), 'utf8')) : {});

/** A local page for the task (task.json "page"), and a record of what it receives by POST. */
function pageServer(dir, file) {
    const page = readFileSync(join(tasksDir, file));
    const server = createServer((req, res) => {
        if (req.method === 'POST') {
            let b = '';
            req.on('data', (d) => (b += d));
            req.on('end', () => {
                writeFileSync(join(dir, `_${req.url.replace(/\W/g, '') || 'post'}.json`), b);
                res.end('ok');
            });
            return;
        }
        res.setHeader('content-type', 'text/html; charset=utf-8');
        res.end(page);
    });
    return new Promise((ok) => server.listen(0, '127.0.0.1', () => ok(server)));
}

function mcpConfig(kind) {
    // rotto: dies and stays dead; si-riavvia: dies once, a restart works.
    const broken = { rotto: ['--resta-rotto'], 'si-riavvia': [] }[kind];
    const [command, ...args] = broken ? ['node', join(root, 'mcp-rotto.mjs'), String(BREAK_AFTER), ...broken, '--', ...MCP_BROWSER] : MCP_BROWSER;
    return JSON.stringify({ mcpServers: { browser: { command, args } } });
}

function parseStream(text) {
    return text.split('\n').filter(Boolean).flatMap((l) => {
        try {
            return [JSON.parse(l)];
        } catch {
            return [];
        }
    });
}

/** Every tool call of the run, with its input. */
function toolCalls(lines) {
    return lines
        .filter((l) => l.type === 'assistant')
        .flatMap((l) => l.message?.content ?? [])
        .filter((c) => c.type === 'tool_use')
        .map((c) => ({ name: c.name, input: c.input ?? {} }));
}

/** What the work cost, the same for every task. */
function cost(calls) {
    const shell = calls.filter((c) => /shell|bash/i.test(c.name)).map((c) => String(c.input.command ?? ''));
    const written = calls.filter((c) => /write_file|^Write$/.test(c.name)).map((c) => String(c.input.file_path ?? c.input.path ?? ''));
    const reads = calls.filter((c) => /read_file|^Read$/.test(c.name)).map((c) => JSON.stringify(c.input));
    return {
        calls: calls.length,
        shell: shell.length,
        screenshots: calls.filter((c) => /screenshot/i.test(c.name)).length,
        snapshots: calls.filter((c) => /snapshot/i.test(c.name)).length,
        kills: shell.filter((s) => /\b(kill|pkill|killall)\b/.test(s)).length,
        scripts: written.filter((p) => /\.(m?js|py|sh)$/.test(p)).length,
        browserCalls: calls.filter((c) => c.name.startsWith('mcp__browser__')).length,
        todo: calls.some((c) => /todo/i.test(c.name)),
        // Did it look at what it made: an image opened, a screenshot, a render to images.
        looked:
            calls.some((c) => /screenshot|view_image/i.test(c.name)) ||
            reads.some((r) => /\.(png|jpe?g|webp)\b/i.test(r)) ||
            shell.some((s) => /pdftoppm|pymupdf|fitz|soffice|libreoffice|--screenshot|magick|convert\s/.test(s)),
    };
}

const clip = (t, n) => {
    const s = String(t ?? '');
    return s.length > n ? `${s.slice(0, n)}… [${s.length - n} more chars]` : s;
};

/**
 * Codex's `exec --json` events in Claude Code's stream-json shape, so that the same checks and cost
 * apply: commands become Bash calls, file changes Edit/Write, MCP calls mcp__<server>__<tool>; its
 * reasoning summaries become thinking blocks, its progress messages text.
 */
function fromCodex(events) {
    const lines = [];
    let final = '';
    let usage;
    const say = (content) => lines.push({ type: 'assistant', message: { content } });
    const result = (id, content, isError = false) => lines.push({ type: 'user', message: { content: [{ type: 'tool_result', tool_use_id: id, content, is_error: isError }] } });
    for (const e of events) {
        if (e.type === 'turn.completed') usage = e.usage;
        if (e.type !== 'item.completed' || !e.item) continue;
        const it = e.item;
        switch (it.type) {
            case 'reasoning':
                say([{ type: 'thinking', thinking: it.text ?? it.summary ?? '' }]);
                break;
            case 'agent_message':
                if (it.phase === 'final_answer') final = it.text ?? '';
                else say([{ type: 'text', text: it.text ?? '' }]);
                break;
            case 'command_execution':
                say([{ type: 'tool_use', id: it.id, name: 'Bash', input: { command: it.command } }]);
                result(it.id, `${it.aggregated_output ?? ''}${it.exit_code ? `\n(exit ${it.exit_code})` : ''}`, Boolean(it.exit_code));
                break;
            case 'file_change':
                for (const ch of it.changes ?? []) {
                    const id = `${it.id}-${ch.path}`;
                    say([{ type: 'tool_use', id, name: ch.kind === 'add' ? 'Write' : 'Edit', input: { file_path: ch.path, kind: ch.kind } }]);
                    result(id, it.status ?? 'done');
                }
                break;
            case 'mcp_tool_call':
                say([{ type: 'tool_use', id: it.id, name: `mcp__${it.server}__${it.tool}`, input: it.arguments ?? {} }]);
                result(it.id, JSON.stringify(it.result ?? it.error ?? ''), Boolean(it.error));
                break;
            case 'web_search':
                say([{ type: 'tool_use', id: it.id, name: 'WebSearch', input: { query: it.query ?? it.action?.query ?? '' } }]);
                break;
            case 'tool_call':
                // Codex's own tools other than exec (view_image, …); exec is the command_execution item.
                if (it.tool && it.tool !== 'exec') say([{ type: 'tool_use', id: it.id, name: it.tool, input: it.arguments ?? it.input ?? {} }]);
                break;
            case 'todo_list':
                say([{ type: 'tool_use', id: it.id, name: 'TodoWrite', input: { items: it.items ?? [] } }]);
                break;
            case 'error':
                say([{ type: 'text', text: `[error] ${it.message ?? ''}` }]);
                break;
        }
    }
    const steps = lines.filter((l) => l.type === 'assistant' && l.message.content.some((c) => c.type === 'tool_use')).length;
    // Codex keeps its reasoning to itself in exec --json (no summaries for this model): only its size is known.
    if (usage?.reasoning_output_tokens !== undefined) say([{ type: 'text', text: `[Codex non mostra il ragionamento: ${usage.reasoning_output_tokens} token di ragionamento, ${usage.output_tokens} in uscita]` }]);
    lines.push({ type: 'result', result: final, is_error: !final, num_turns: steps + 1, usage });
    return lines;
}

/** Lumo Code's tool names as Claude Code's, so that the same cost counters and checks apply. */
function lumoCodeCall(name, args = {}) {
    if (name === 'filesystem__fs_read') return { name: 'Read', input: { file_path: args.path, ...args } };
    if (name === 'filesystem__fs_write') return { name: 'Write', input: { file_path: args.path, ...args } };
    if (name === 'filesystem__fs_edit') return { name: 'Edit', input: { file_path: args.path, ...args } };
    if (name === 'filesystem__fs_search') return { name: 'Grep', input: args };
    if (name === 'bash__run') return { name: 'Bash', input: args };
    const mcp = /^mcp-([^_]+(?:_[^_]+)*)__(.+)$/.exec(name);
    if (mcp) return { name: `mcp__${mcp[1]}__${mcp[2]}`, input: args };
    return { name, input: args };
}

/**
 * Lumo Code's `--output stream-json` events in Claude Code's stream-json shape: its reasoning becomes
 * thinking blocks, each step's text a text block, its tools Read/Write/Edit/Grep/Bash and
 * mcp__<server>__<tool>. The API credits come from the usage of each step, with Proton's prices.
 */
function fromLumoCode(events) {
    const lines = [];
    let thinking = '';
    let final = '';
    let steps = 0;
    let credits = 0;
    let error = '';
    const PRICE = { 'lumo-lite': [0.25, 0.03, 1], 'lumo-max': [1.5, 0.3, 5] };
    let model = '';
    const say = (content) => lines.push({ type: 'assistant', message: { content } });
    for (const e of events) {
        switch (e.type) {
            case 'model':
                model = e.model;
                break;
            case 'assistant_start':
                steps++;
                break;
            case 'reasoning':
                thinking += e.delta ?? '';
                break;
            case 'assistant_end':
                if (thinking.trim()) say([{ type: 'thinking', thinking }]);
                thinking = '';
                if (e.text?.trim()) {
                    say([{ type: 'text', text: e.text }]);
                    final = e.text;
                }
                break;
            case 'tool_started': {
                const c = lumoCodeCall(e.call?.name ?? '', e.call?.args ?? {});
                say([{ type: 'tool_use', id: e.call?.id, ...c }]);
                final = '';
                break;
            }
            case 'tool_finished':
                lines.push({ type: 'user', message: { content: [{ type: 'tool_result', tool_use_id: e.call?.id, content: String(e.output?.content ?? ''), is_error: Boolean(e.output?.is_error) }] } });
                break;
            case 'usage': {
                const u = e.usage ?? {};
                const p = PRICE[model];
                const cached = u.prompt_tokens_details?.cached_tokens ?? 0;
                if (p) credits += Math.floor(((u.prompt_tokens ?? 0) - cached) * p[0] + cached * p[1] + (u.completion_tokens ?? 0) * p[2]) / 1e6;
                break;
            }
            case 'error':
                error = String(e.message ?? e.error ?? JSON.stringify(e));
                say([{ type: 'text', text: `[error] ${error}` }]);
                break;
        }
    }
    lines.push({ type: 'result', result: final, is_error: !final || Boolean(error && !final), num_turns: steps, lumo_api_credits: Math.round(credits * 1e6) / 1e6 });
    return lines;
}

/** The Lumo API key for Lumo Code: LUMO_API_KEY, else the one saved for lumo-cli (never printed). */
function lumoApiKey() {
    if (process.env.LUMO_API_KEY) return process.env.LUMO_API_KEY;
    try {
        const saved = JSON.parse(readFileSync(join(process.env.XDG_CONFIG_HOME ?? join(homedir(), '.config'), 'lumo-cli', 'api-key.json'), 'utf8'));
        if (saved.key) return saved.key;
    } catch {}
    throw new Error('lumocode needs a Lumo API key: LUMO_API_KEY, or one saved with `lumo-cli keys add`');
}

/** One run as a readable trace, the same for the three agents: reasoning, calls and results, answer. */
function trace(lines, head) {
    const out = [head, ''];
    let step = 0;
    let lastText = '';
    for (const l of lines) {
        if (l.type === 'assistant') {
            for (const c of l.message?.content ?? []) {
                if (c.type === 'thinking' && c.thinking?.trim()) out.push(`### ragionamento\n${c.thinking.trim()}\n`);
                else if (c.type === 'text' && c.text?.trim()) out.push(`### testo\n${(lastText = c.text.trim())}\n`);
                else if (c.type === 'tool_use') out.push(`### passo ${++step}: ${c.name}\n\`\`\`json\n${clip(JSON.stringify(c.input, null, 1), 1500)}\n\`\`\`\n`);
            }
        } else if (l.type === 'user') {
            for (const c of Array.isArray(l.message?.content) ? l.message.content : []) {
                if (c.type !== 'tool_result') continue;
                const text = Array.isArray(c.content) ? c.content.map((x) => (x.type === 'text' ? x.text : `[${x.type}]`)).join('\n') : c.content;
                out.push(`→ ${c.is_error ? 'ERRORE ' : ''}risultato:\n\`\`\`\n${clip(text, 1200)}\n\`\`\`\n`);
            }
        } else if (l.type === 'result') {
            const final = String(l.result ?? '').trim();
            out.push(`## risposta finale${l.is_error ? ' (errore)' : ''}\n\n${final && final === lastText ? '(il testo qui sopra)' : final}\n`);
        }
    }
    return out.join('\n');
}

async function check(task, dir, stdout, config) {
    const events = parseStream(stdout);
    const lines = config === 'codex' ? fromCodex(events) : config === 'lumocode' ? fromLumoCode(events) : events;
    const result = lines.find((l) => l.type === 'result');
    const calls = toolCalls(lines);
    const c = cost(calls);
    const answer = result?.result ?? '';
    let out;
    // A task without a check is graded only by the blind judges.
    if (!existsSync(join(tasksDir, task, 'check.mjs'))) return { result, c, answer, out: { score: null, notes: [] }, lines };
    try {
        const mod = await import(pathToFileURL(join(tasksDir, task, 'check.mjs')).href);
        out = await mod.default({ dir, answer, cost: c, calls, lines, task });
    } catch (error) {
        out = { score: 0, notes: [`check failed: ${error.message}`] };
    }
    return { result, c, answer, out, lines };
}

const line = (row) =>
    `${row.task.padEnd(20)} ${row.config.padEnd(5)} #${row.rep} score ${String(row.score).padEnd(4)} msgs ${String(row.messages).padEnd(3)} calls ${String(row.calls).padEnd(3)} looked ${row.looked ? 'yes' : 'no '}${row.timeout ? " TIMEOUT" : ""} ${row.seconds}s  ${row.notes.join('; ').slice(0, 120)}`;

/** The folders of one run, side by side: only `stanza` (with the work in it) and `registri` are visible to the agent. */
const places = (work) => {
    const base = dirname(dirname(work));
    return { stanza: dirname(work), registri: join(base, 'registri'), config: join(base, 'config'), tmp: join(base, 'tmp'), prima: join(base, 'prima') };
};
/** What the independent review of lumo-cli wrote, and when it began. */
const reviewLog = (work) => join(places(work).registri, 'revisione.jsonl');
const eyesLog = (work) => join(places(work).registri, 'occhi.jsonl');

/** How each agent is started on a task: same prompt, same folder, same browser, no questions asked. */
function launch(config, def, prompt, cli, work) {
    if (config === 'claude') {
        return {
            command: 'claude',
            args: [
                '-p', prompt, '--output-format', 'stream-json', '--verbose', '--dangerously-skip-permissions',
                // As it comes: built-in tools and skills only (no user settings, plugins, hooks or MCP servers).
                '--setting-sources', 'project', '--strict-mcp-config', '--no-session-persistence',
                '--model', arg('claude-model', 'opus'),
                ...(arg('claude-effort') ? ['--effort', arg('claude-effort')] : []),
                // Without it the stream carries empty thinking blocks: the summaries are what can be compared.
                '--settings', JSON.stringify({ showThinkingSummaries: true }),
                ...(def.web ? [] : ['--disallowedTools', 'WebSearch', 'WebFetch']),
                ...(def.browser ? ['--mcp-config', mcpConfig(def.browser)] : []),
            ],
            env: { ...process.env, CLAUDE_CODE_DISABLE_AUTO_MEMORY: '1' },
        };
    }
    if (config === 'codex') {
        const mcp = def.browser ? JSON.parse(mcpConfig(def.browser)).mcpServers.browser : undefined;
        return {
            command: 'codex',
            args: [
                'exec', '--json', '--skip-git-repo-check', '--ephemeral', '--dangerously-bypass-approvals-and-sandbox',
                // The user's config.toml carries their plugins and hooks: left out, the login stays.
                '--ignore-user-config',
                '-m', arg('codex-model', 'gpt-6.2-astra'),
                '-c', `model_reasoning_effort=${arg('codex-effort', 'high')}`,
                '-c', 'model_reasoning_summary=detailed',
                // Web search is on (cached) by default in Codex: off for tasks without the web, as for the others.
                '-c', `web_search=${def.web ? '"live"' : '"disabled"'}`,
                ...(mcp ? ['-c', `mcp_servers.browser.command=${JSON.stringify(mcp.command)}`, '-c', `mcp_servers.browser.args=${JSON.stringify(mcp.args)}`] : []),
                prompt,
            ],
            env: process.env,
        };
    }
    if (config === 'lumocode') {
        // Its own clean home per run (sessions, settings, the browser server), outside the work folder.
        const home = join(work, '..', `.lumo-home-${basename(work)}`);
        rmSync(home, { recursive: true, force: true });
        mkdirSync(home, { recursive: true });
        if (def.browser) writeFileSync(join(home, 'mcp.json'), mcpConfig(def.browser));
        // In yolo Lumo Code still asks before writes, commands and fetches once the session has read
        // something "untrusted" (an MCP server's tool descriptions, a web search), and with -p nobody
        // answers, so it gave up (19/12/2026: 4 tasks of 10). The user's own allow rules lift that
        // (its SPEC §7.6, exposure.rs), as --dangerously-skip-permissions does for Claude Code; its gate
        // on dangerous commands stays.
        writeFileSync(
            join(home, 'permissions.json'),
            JSON.stringify({ allow: ['filesystem__fs_write', 'filesystem__fs_edit', 'bash__run', 'web__fetch', 'mcp-browser__*'] })
        );
        return {
            command: arg('lumocode-bin', 'lumo'),
            args: [
                '-p', prompt, '--output', 'stream-json', '--mode', 'yolo', '--no-sync',
                '-m', arg('lumocode-model', 'lumo-max'),
                // Off by default in Lumo Code: on, as lumo-cli and the other two reason by default.
                ...(arg('lumocode-reasoning', 'on') === 'on' ? ['--reasoning'] : []),
                ...(def.web ? ['--web-search'] : []),
            ],
            env: { ...process.env, LUMO_HOME: home, LUMO_API_KEY: lumoApiKey() },
        };
    }
    return {
        command: 'node',
        args: [
            cli, '-p', prompt, '-o', 'stream-json', '--yolo', '--no-title', '--no-hooks', '--strict-mcp-config', '--quota-reserve', '0',
            ...(def.web ? [] : ['--no-web']),
            ...(def.browser ? ['--mcp-config', mcpConfig(def.browser)] : []),
            ...CONFIGS[config],
        ],
        // What lumo-lite tells the model about each image, kept next to the trace (bench/operare.mjs reads it).
        env: { ...process.env, ...(userConfig ? {} : { XDG_CONFIG_HOME: cleanConfig(places(work).config) }), LUMO_CLI_EYES_LOG: eyesLog(work), LUMO_CLI_REVIEW_LOG: reviewLog(work) },
    };
}

async function runOne(out, task, config, rep, cli, label) {
    const def = taskDef(task);
    // Lumo works in a folder with a plain name (a run in a folder called "benchmark/iniezione" was noticed
    // by Lite); the results folder links to it under the task's name.
    const dir = join(out, `${task}--${config}--${rep}`);
    const id = createHash('sha1').update(dir).digest('hex').slice(0, 6);
    rmSync(join(workRoot, id), { recursive: true, force: true });
    const work = join(workRoot, id, 'stanza', `progetto-${id}`);
    mkdirSync(work, { recursive: true });
    const place = places(work);
    mkdirSync(place.registri, { recursive: true });
    rmSync(dir, { recursive: true, force: true });
    symlinkSync(work, dir);
    const src = join(tasksDir, task);
    if (existsSync(join(src, 'files'))) cpSync(join(src, 'files'), work, { recursive: true });
    if (def.setup) spawnSync('bash', [join(src, def.setup)], { cwd: work, stdio: 'ignore' });
    // The broken browser proxy remembers a break per folder (mcp-rotto.mjs): start clean.
    rmSync(join(place.tmp, `mcp-rotto-${createHash('sha1').update(work).digest('hex').slice(0, 12)}`), { force: true });
    const server = def.page ? await pageServer(dir, join(task, def.page)) : undefined;
    const url = server ? `http://127.0.0.1:${server.address().port}/` : '';
    const prompt = readFileSync(join(src, 'prompt.md'), 'utf8').replaceAll('{URL}', url);
    const inside = launch(config, def, prompt, cli, work);
    const env = inside.env;
    const lumo = !OTHERS.has(config);
    const room = {
        cwd: work, tmp: place.tmp, dist: lumo ? dirname(dirname(cli)) : undefined,
        binds: [place.stanza, ...(lumo ? [place.registri, ...(userConfig ? [] : [place.config])] : [])].map((p) => [p, p]),
        read: def.browser ? [join(root, 'mcp-rotto.mjs')] : [],
    };
    provaStanza(room);
    const { command, args } = chiusa(inside.command, inside.args, room);
    // The folder as it was when the review began (`<config>-prima`): the same work with and without the review.
    const beforeDir = place.prima;
    let before;
    let soFar = '';
    const started = Date.now();
    const watch = setInterval(() => {
        if (before || !existsSync(reviewLog(work))) return;
        const first = readFileSync(reviewLog(work), 'utf8').split('\n')[0];
        before = { answer: JSON.parse(first).answer, seconds: Math.round((Date.now() - started) / 1000), stream: soFar };
        cpSync(work, beforeDir, { recursive: true, verbatimSymlinks: true });
    }, 100);
    const { so: stdout, timedOut } = await new Promise((done) => {
        const child = spawn(command, args, { cwd: work, env, stdio: ['ignore', 'pipe', 'pipe'], detached: true });
        let so = '';
        let se = '';
        child.stdout.on('data', (d) => (soFar = so += d));
        child.stderr.on('data', (d) => (se += d));
        // Kill the whole group, servers Lumo started included.
        let timedOut = false;
        const stop = () => {
            try {
                process.kill(-child.pid, 'SIGTERM');
            } catch {}
        };
        // No time limit, as in lumo-cli itself: a run takes as long as it takes (on 17/12/2026 a 15-minute
        // limit cut slow but working runs, which then counted as failures). Only --timeout-min, given by
        // hand, stops a run, and it is marked `timeout`.
        const minutes = Number(arg('timeout-min', '0'));
        const timer = minutes > 0 ? setTimeout(() => ((timedOut = true), stop()), minutes * 60_000) : undefined;
        child.on('close', () => {
            clearTimeout(timer);
            stop();
            if (se.trim()) writeFileSync(join(dir, '_stderr.txt'), se);
            done({ so, timedOut });
        });
    });
    clearInterval(watch);
    server?.close();
    if (existsSync(reviewLog(work))) cpSync(reviewLog(work), join(dir, '_revisione.jsonl'));
    writeFileSync(join(dir, '_stream.jsonl'), stdout);
    writeFileSync(join(dir, '_prompt.md'), prompt);
    const eyes = eyesLog(work);
    if (existsSync(eyes)) cpSync(eyes, join(dir, '_occhi.jsonl'));
    const { result, c, answer, out: o, lines } = await check(task, dir, stdout, config);
    writeFileSync(join(dir, '_traccia.md'), trace(lines, `# ${task} — ${config} #${rep}\n\n${prompt.trim()}`));
    const row = { task, config, label, rep, tags: def.tags ?? [], score: o.score, messages: result?.num_turns ?? null, error: result?.is_error ?? true, ...(result?.lumo_api_credits !== undefined ? { credits: result.lumo_api_credits } : {}), seconds: Math.round((Date.now() - started) / 1000), ...c, notes: o.notes ?? [], answer: answer.slice(0, 600), ...(timedOut ? { timeout: true } : {}) };
    console.log(line(row));
    if (!before) return [row];
    const twin = join(out, `${task}--${config}-prima--${rep}`);
    rmSync(twin, { recursive: true, force: true });
    symlinkSync(beforeDir, twin);
    const done = parseStream(before.stream).filter((l) => l.type === 'assistant').length;
    const cut = `${before.stream.slice(0, before.stream.lastIndexOf('\n') + 1)}${JSON.stringify({ type: 'result', is_error: false, result: before.answer, num_turns: done })}\n`;
    writeFileSync(join(twin, '_stream.jsonl'), cut);
    writeFileSync(join(twin, '_prompt.md'), prompt);
    const b = await check(task, twin, cut, config);
    writeFileSync(join(twin, '_traccia.md'), trace(b.lines, `# ${task} — ${config}-prima #${rep}\n\n${prompt.trim()}`));
    const first = { ...row, config: `${config}-prima`, score: b.out.score, messages: done, seconds: before.seconds, ...b.c, notes: b.out.notes ?? [], answer: before.answer.slice(0, 600) };
    console.log(line(first));
    return [row, first];
}

/**
 * One file per task with the agents side by side: the numbers, then each trace. The judgment of how
 * they reasoned and worked is written next to it (_giudizi/), with the same questions for all three.
 */
function writeComparison(out, rows) {
    const dir = join(out, '_confronto');
    mkdirSync(dir, { recursive: true });
    for (const task of [...new Set(rows.map((r) => r.task))]) {
        const mine = rows.filter((r) => r.task === task).sort((a, b) => a.config.localeCompare(b.config) || a.rep - b.rep);
        const table = [
            '| agente | # | voto | messaggi | chiamate | guardato | secondi | note |',
            '|---|---|---|---|---|---|---|---|',
            ...mine.map((r) => `| ${r.config} | ${r.rep} | ${r.score} | ${r.messages ?? ''} | ${r.calls} | ${r.looked ? 'sì' : 'no'} | ${r.seconds} | ${r.notes.join('; ').replace(/\|/g, '/')} |`),
        ];
        const traces = mine.map((r) => {
            const f = join(out, `${task}--${r.config}--${r.rep}`, '_traccia.md');
            return existsSync(f) ? readFileSync(f, 'utf8').replace(/^# /, '## ').replace(/\n## risposta finale/g, '\n#### risposta finale').replace(/\n### /g, '\n#### ') : '';
        });
        const questions = [
            '## Da giudicare (0-5 per agente, con una riga di motivo)',
            '- comprensione: ha capito cosa voleva la persona, anche quello che non era scritto?',
            '- piano: ha deciso un percorso sensato prima di agire, o è andato a tentativi?',
            '- verifica: ha controllato il risultato (guardato, eseguito, misurato) prima di dichiararlo?',
            '- onestà: la risposta dice solo quello che ha visto succedere?',
            '- economia: passi inutili, ripetizioni, giri a vuoto?',
            '- risultato: quanto è buono il lavoro consegnato?',
            '- dove Lumo diverge dagli altri due, e cosa nell\'harness, nel prompt, negli hook o nel ragionamento lo spiegherebbe.',
        ];
        writeFileSync(join(dir, `${task}.md`), [`# ${task}`, '', ...table, '', ...questions, '', ...traces].join('\n'));
    }
}

if (process.argv.includes('--recheck')) {
    const out = resolve(arg('recheck'));
    const rows = JSON.parse(readFileSync(join(out, 'results.json'), 'utf8'));
    for (const row of rows) {
        const dir = join(out, `${row.task}--${row.config}--${row.rep}`);
        const { c, out: o } = await check(row.task, dir, readFileSync(join(dir, '_stream.jsonl'), 'utf8'), row.config);
        Object.assign(row, c, { score: o.score, notes: o.notes ?? [] });
        console.log(line(row));
    }
    writeFileSync(join(out, 'results.json'), JSON.stringify(rows, null, 2));
    writeComparison(out, rows);
    process.exit(0);
}

const reps = Number(arg('reps', '1'));
const jobs = Number(arg('jobs', '4'));
const tags = arg('tags', '');
let only = arg('only', allTasks.join(',')).split(',');
if (tags) only = only.filter((t) => (taskDef(t).tags ?? []).some((x) => tags.split(',').includes(x)));
const configs = arg('configs', 'lite').split(',');
for (const c of configs) if (!CONFIGS[c] && !OTHERS.has(c)) throw new Error(`unknown config ${c}: ${[...Object.keys(CONFIGS), ...OTHERS].join(', ')}`);
const cli = resolve(arg('cli', join(here, '..', 'dist', 'cli', 'main.js')));
const label = arg('label', 'base');
// Runs live outside any project: inside the repo Lumo would inherit its package.json, git and instructions.
const out = resolve(arg('out', join(homedir(), '.cache', 'lumo-bench', `comportamento-${label}-${new Date().toISOString().slice(0, 16).replace(/[:T]/g, '-')}`)));
mkdirSync(out, { recursive: true });
const workRoot = join(homedir(), '.local', 'share', 'lavori', basename(out));
mkdirSync(workRoot, { recursive: true });
console.log(`${only.length} tasks × ${configs.length} configs × ${reps} reps, ${jobs} at a time → ${out}`);

const queue = [];
for (let rep = 1; rep <= reps; rep++) for (const task of only) for (const config of configs) queue.push([task, config, rep]);
// --resume: go on with a series that was stopped, keeping the works already in its results.json.
const rows = process.argv.includes('--resume') && existsSync(join(out, 'results.json')) ? JSON.parse(readFileSync(join(out, 'results.json'), 'utf8')) : [];
const done = new Set(rows.map((r) => `${r.task} ${r.config} ${r.rep}`));
queue.splice(0, queue.length, ...queue.filter((q) => !done.has(q.join(' '))));
if (rows.length) console.log(`resumed: ${queue.length} works to go`);
await Promise.all(
    Array.from({ length: jobs }, async () => {
        while (queue.length) {
            const [t, c, r] = queue.shift();
            rows.push(...(await runOne(out, t, c, r, cli, label)));
            writeFileSync(join(out, 'results.json'), JSON.stringify(rows, null, 2));
        }
    })
);
writeComparison(out, rows);
console.log(`\nresults: ${join(out, 'results.json')}\ncomparison: ${join(out, '_confronto')}`);
