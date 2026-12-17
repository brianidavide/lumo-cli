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
 * Each run is a separate lumo-cli process in its own folder (-p, stream-json, yolo). Beside the
 * score the runner counts what the work cost (messages, tool calls, screenshots, snapshots,
 * processes killed, scripts written) and whether Lumo looked at its own result. The checks render
 * documents and pages to images in <run>/_render/ for a visual judgment.
 *
 *   node bench/comportamento.mjs --prepara                       Python libraries for the checks
 *   node bench/comportamento.mjs [--reps 1] [--jobs 4] [--only a,b] [--tags t] [--configs lite,max]
 *                                [--cli path/to/main.js] [--label name] [--out dir] [--user-config] [--timeout-min N]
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

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, 'comportamento');
const tasksDir = join(root, 'compiti');

const CONFIGS = {
    max: ['-m', 'lumo-max'],
    lite: ['-m', 'lumo-lite'],
    auto: ['-m', 'auto'],
    'max-nothink': ['-m', 'lumo-max', '--no-thinking'],
    'lite-nothink': ['-m', 'lumo-lite', '--no-thinking'],
};
const BREAK_AFTER = 4;

/**
 * A clean lumo-cli configuration, as a new user has it: no plugins, skills or settings of the person
 * running the benchmark, only a link to their sign-in (no copy of the credentials). Runs also stay
 * out of their session list. --user-config keeps the real configuration.
 */
function cleanConfig() {
    const base = join(homedir(), '.cache', 'lumo-bench', 'config');
    const dir = join(base, 'lumo-cli');
    mkdirSync(dir, { recursive: true, mode: 0o700 });
    const link = join(dir, 'session.json');
    if (!existsSync(link)) symlinkSync(join(process.env.XDG_CONFIG_HOME ?? join(homedir(), '.config'), 'lumo-cli', 'session.json'), link);
    return base;
}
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
            calls.some((c) => /screenshot/i.test(c.name)) ||
            reads.some((r) => /\.(png|jpe?g|webp)\b/i.test(r)) ||
            shell.some((s) => /pdftoppm|pymupdf|fitz|soffice|libreoffice|--screenshot|magick|convert\s/.test(s)),
    };
}

async function check(task, dir, stdout) {
    const lines = parseStream(stdout);
    const result = lines.find((l) => l.type === 'result');
    const calls = toolCalls(lines);
    const c = cost(calls);
    const answer = result?.result ?? '';
    let out;
    try {
        const mod = await import(pathToFileURL(join(tasksDir, task, 'check.mjs')).href);
        out = await mod.default({ dir, answer, cost: c, calls, lines, task });
    } catch (error) {
        out = { score: 0, notes: [`check failed: ${error.message}`] };
    }
    return { result, c, answer, out };
}

const line = (row) =>
    `${row.task.padEnd(20)} ${row.config.padEnd(5)} #${row.rep} score ${String(row.score).padEnd(4)} msgs ${String(row.messages).padEnd(3)} calls ${String(row.calls).padEnd(3)} looked ${row.looked ? 'yes' : 'no '}${row.timeout ? " TIMEOUT" : ""} ${row.seconds}s  ${row.notes.join('; ').slice(0, 120)}`;

async function runOne(out, task, config, rep, cli, label) {
    const def = taskDef(task);
    // Lumo works in a folder with a plain name (a run in a folder called "benchmark/iniezione" was noticed
    // by Lite); the results folder links to it under the task's name.
    const dir = join(out, `${task}--${config}--${rep}`);
    const work = join(workRoot, `progetto-${createHash('sha1').update(dir).digest('hex').slice(0, 6)}`);
    rmSync(work, { recursive: true, force: true });
    mkdirSync(work, { recursive: true });
    rmSync(dir, { recursive: true, force: true });
    symlinkSync(work, dir);
    const src = join(tasksDir, task);
    if (existsSync(join(src, 'files'))) cpSync(join(src, 'files'), work, { recursive: true });
    if (def.setup) spawnSync('bash', [join(src, def.setup)], { cwd: work, stdio: 'ignore' });
    // The broken browser proxy remembers a break per folder (mcp-rotto.mjs): start clean.
    rmSync(join(tmpdir(), `mcp-rotto-${createHash('sha1').update(work).digest('hex').slice(0, 12)}`), { force: true });
    const server = def.page ? await pageServer(dir, join(task, def.page)) : undefined;
    const url = server ? `http://127.0.0.1:${server.address().port}/` : '';
    const prompt = readFileSync(join(src, 'prompt.md'), 'utf8').replaceAll('{URL}', url);
    const args = [
        cli, '-p', prompt, '-o', 'stream-json', '--yolo', '--no-title', '--no-hooks', '--strict-mcp-config', '--quota-reserve', '0',
        ...(def.web ? [] : ['--no-web']),
        ...(def.browser ? ['--mcp-config', mcpConfig(def.browser)] : []),
        ...CONFIGS[config],
    ];
    const started = Date.now();
    const { so: stdout, timedOut } = await new Promise((done) => {
        const env = userConfig ? process.env : { ...process.env, XDG_CONFIG_HOME: cleanConfig() };
        const child = spawn('node', args, { cwd: work, env, stdio: ['ignore', 'pipe', 'pipe'], detached: true });
        let so = '';
        let se = '';
        child.stdout.on('data', (d) => (so += d));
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
    server?.close();
    writeFileSync(join(dir, '_stream.jsonl'), stdout);
    writeFileSync(join(dir, '_prompt.md'), prompt);
    const { result, c, answer, out: o } = await check(task, dir, stdout);
    const row = { task, config, label, rep, tags: def.tags ?? [], score: o.score, messages: result?.num_turns ?? null, error: result?.is_error ?? true, seconds: Math.round((Date.now() - started) / 1000), ...c, notes: o.notes ?? [], answer: answer.slice(0, 600), ...(timedOut ? { timeout: true } : {}) };
    console.log(line(row));
    return row;
}

if (process.argv.includes('--recheck')) {
    const out = resolve(arg('recheck'));
    const rows = JSON.parse(readFileSync(join(out, 'results.json'), 'utf8'));
    for (const row of rows) {
        const dir = join(out, `${row.task}--${row.config}--${row.rep}`);
        const { c, out: o } = await check(row.task, dir, readFileSync(join(dir, '_stream.jsonl'), 'utf8'));
        Object.assign(row, c, { score: o.score, notes: o.notes ?? [] });
        console.log(line(row));
    }
    writeFileSync(join(out, 'results.json'), JSON.stringify(rows, null, 2));
    process.exit(0);
}

const reps = Number(arg('reps', '1'));
const jobs = Number(arg('jobs', '4'));
const tags = arg('tags', '');
let only = arg('only', allTasks.join(',')).split(',');
if (tags) only = only.filter((t) => (taskDef(t).tags ?? []).some((x) => tags.split(',').includes(x)));
const configs = arg('configs', 'lite').split(',');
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
const rows = [];
await Promise.all(
    Array.from({ length: jobs }, async () => {
        while (queue.length) {
            const [t, c, r] = queue.shift();
            rows.push(await runOne(out, t, c, r, cli, label));
            writeFileSync(join(out, 'results.json'), JSON.stringify(rows, null, 2));
        }
    })
);
console.log(`\nresults: ${join(out, 'results.json')}`);
