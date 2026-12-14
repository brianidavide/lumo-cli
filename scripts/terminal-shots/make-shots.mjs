#!/usr/bin/env node
/**
 * Terminal screenshots of the real interactive CLI, with a fake Lumo (no network, no quota, never the
 * user's own session). One command regenerates everything:
 *
 *   SHOTS_TOOLS=<folder with @xterm/xterm and playwright-core> \
 *   node scripts/terminal-shots/make-shots.mjs --out <folder for the PNGs> [--scenarios b-ask,c-yolo] [--sizes 80x30,120x40]
 *
 * For every scenario and size: run-mock.ts (the CLI against the fake) runs in a pseudo-terminal driven by
 * drive.py, which types the scenario's keys and records the raw output with times; render.mjs replays it in
 * xterm.js and photographs it with headless Chromium (no window on any screen). Output, per scenario and size:
 *   <scenario>-<cols>-<moment>.png   the screen at a marked moment (thinking, confirmation, end, ...)
 *   <scenario>-<cols>-tutto.png      the whole transcript, as tall as the output (and -tutto.txt: the same as text, for check.mjs)
 *   <scenario>-<cols>.raw.json       the raw bytes with times (replayable), and index.html showing everything.
 */
import { spawn } from 'node:child_process';
import { mkdir, mkdtemp, readFile, writeFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const repo = resolve(here, '..', '..');
const arg = (name, fallback) => {
    const i = process.argv.indexOf(`--${name}`);
    return i > 0 ? process.argv[i + 1] : fallback;
};
const out = resolve(arg('out', join(repo, 'terminal-shots-out')));
const work = resolve(arg('work', join(out, '..', 'work')));
const tools = arg('tools', process.env.SHOTS_TOOLS);
if (!tools) {
    process.stderr.write('set SHOTS_TOOLS (or --tools) to a folder where `npm install @xterm/xterm playwright-core` was run\n');
    process.exit(2);
}
const sizes = arg('sizes', '80x30,120x40')
    .split(',')
    .map((s) => s.split('x').map(Number));

const run = (cmd, args, opts = {}) =>
    new Promise((resolvePromise) => {
        const p = spawn(cmd, args, { stdio: ['ignore', 'pipe', 'pipe'], ...opts });
        let stdout = '';
        let stderr = '';
        p.stdout.on('data', (d) => (stdout += d));
        p.stderr.on('data', (d) => (stderr += d));
        p.on('close', (code) => resolvePromise({ code, stdout, stderr }));
    });

// Nothing here may reach the owner's screen or the owner's session.
const cleanEnv = { ...process.env };
for (const k of ['DISPLAY', 'WAYLAND_DISPLAY', 'NO_COLOR', 'LUMO_CLI_PLAIN', 'XDG_CONFIG_HOME', 'XDG_DATA_HOME', 'XDG_STATE_HOME']) delete cleanEnv[k];

const tsx = join(repo, 'node_modules', '.bin', 'tsx');
const known = JSON.parse((await run(tsx, ['-e', "import('./scripts/terminal-shots/scenarios.js').then((m) => console.log(JSON.stringify(Object.keys(m.SCENARIOS))))"], { cwd: repo, env: cleanEnv })).stdout.trim() || '[]');
const wanted = arg('scenarios', known.join(',')).split(',');
for (const s of wanted) if (!known.includes(s)) throw new Error(`unknown scenario ${s}; known: ${known.join(', ')}`);

await mkdir(out, { recursive: true });
await mkdir(work, { recursive: true });

async function one(scenario, cols, rows) {
    const tag = `${scenario}-${cols}`;
    const root = await mkdtemp(join(work, `${tag}-`));
    const cwd = join(root, 'sito demo');
    await mkdir(cwd, { recursive: true });
    const env = {
        ...cleanEnv,
        HOME: join(root, 'home'),
        XDG_CONFIG_HOME: join(root, 'config'),
        LUMO_CLI_SESSION_STORE: 'file',
        LUMO_CLI_NO_UPDATE_CHECK: '1',
        LUMO_SHOTS_CWD: cwd,
        TERM: 'xterm-256color',
        COLORTERM: 'truecolor',
        LANG: 'C.UTF-8',
        SHELL: '/bin/bash',
    };
    await mkdir(env.HOME, { recursive: true });
    const described = await run(tsx, ['scripts/terminal-shots/run-mock.ts', '--describe', scenario], { cwd: repo, env });
    if (described.code !== 0) throw new Error(`describe ${scenario}: ${described.stderr}`);
    const info = JSON.parse(described.stdout);
    const stepsFile = join(root, 'steps.json');
    await writeFile(stepsFile, JSON.stringify(info.steps));
    const rawFile = join(out, `${tag}.raw.json`);
    const drove = await run('python3', [join(here, 'drive.py'), '--cols', String(cols), '--rows', String(rows), '--steps', stepsFile, '--out', rawFile, '--cwd', repo, '--', tsx, 'scripts/terminal-shots/run-mock.ts', scenario], { env: { ...env, ...info.env } });
    if (drove.code !== 0) process.stderr.write(`[${tag}] pilot: ${drove.stderr.trim()}\n`);
    const rendered = await run('node', [join(here, 'render.mjs'), '--raw', rawFile, '--prefix', join(out, tag), '--tools', tools], { env: cleanEnv });
    if (rendered.code !== 0) throw new Error(`render ${tag}: ${rendered.stderr}`);
    process.stdout.write(`[${tag}] ${drove.code === 0 ? 'ok' : 'PILOT FAILED'}: ${rendered.stdout.trim().split('\n').pop()}\n`);
    return { scenario, cols, rows, title: info.title, ok: drove.code === 0, meta: JSON.parse(await readFile(join(out, `${tag}.json`), 'utf8')) };
}

const jobs = wanted.flatMap((s) => sizes.map(([c, r]) => [s, c, r]));
const results = [];
for (let i = 0; i < jobs.length; i += 4) {
    results.push(...(await Promise.all(jobs.slice(i, i + 4).map(([s, c, r]) => one(s, c, r)))));
}

// The index: every picture with its name.
const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
let html = `<!doctype html><meta charset="utf-8"><title>LUMO CLI: schermate del terminale</title>
<style>body{margin:24px;background:#16181a;color:#ddd;font:15px/1.4 system-ui,sans-serif}h1{font-size:20px}h2{font-size:17px;margin:36px 0 4px}p{margin:2px 0 10px;color:#9aa}
.row{display:flex;flex-wrap:wrap;gap:20px;align-items:flex-start}figure{margin:0}figcaption{font:13px ui-monospace,monospace;color:#9fd;margin:4px 0}img{display:block;max-width:100%;border:1px solid #333}
.bad{color:#f88}</style><h1>LUMO CLI: schermate del terminale (Lumo finto, xterm.js)</h1>\n`;
for (const s of wanted) {
    const rs = results.filter((r) => r.scenario === s);
    html += `<h2>${esc(s)}</h2><p>${esc(rs[0]?.title ?? '')}</p>\n`;
    for (const r of rs) {
        html += `<h3>${r.cols} colonne x ${r.rows} righe${r.ok ? '' : ' <span class="bad">(pilota non concluso)</span>'}</h3><div class="row">\n`;
        for (const f of r.meta.files) {
            const name = f.split('/').pop();
            html += `<figure><figcaption>${esc(name)}</figcaption><a href="${esc(name)}"><img src="${esc(name)}" alt="${esc(name)}" loading="lazy"></a></figure>\n`;
        }
        html += `</div>\n`;
    }
}
await writeFile(join(out, 'index.html'), html);
process.stdout.write(`index: ${join(out, 'index.html')}\n`);
// The checks on the transcripts (check.mjs): what must be on the screen, what must stay on one line.
const checked = await run('node', [join(here, 'check.mjs'), out], { env: cleanEnv });
process.stdout.write(checked.stdout + checked.stderr);
process.exit(results.every((r) => r.ok) && checked.code === 0 ? 0 : 1);
