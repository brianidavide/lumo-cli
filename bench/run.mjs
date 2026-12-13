#!/usr/bin/env node
/**
 * Benchmark of Lumo models for sub-agent roles (issue #34).
 *
 *   node bench/run.mjs [--reps 2] [--jobs 3] [--only task,task] [--configs max,lite-think] [--out dir]
 *
 * --level facili runs the first, easier set (tasks-facili/), kept as a baseline; --level design the
 * design roles (tasks-design/), with screenshots that carry planted defects.
 *
 * Each run: a fresh folder with the task's files, `lumo-cli -p` in stream-json with the role's
 * instructions (swissknife's, where the role exists), then an automatic check. Results go to
 * <out>/results.json; every run folder is kept for reading the work by hand.
 */
import { spawn } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

import { checks as hardChecks } from './checks.mjs';
import { checks as easyChecks } from './checks-facili.mjs';
import { checks as designChecks } from './checks-design.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const cli = resolve(here, '..', 'dist', 'cli', 'main.js');
const swissknife = process.env.SWISSKNIFE_ROOT ?? join(homedir(), '.claude/plugins/cache/swissknife/swissknife/0.55.0');

export const CONFIGS = {
    max: ['-m', 'lumo-max'],
    'max-think': ['-m', 'lumo-max', '--thinking'],
    lite: ['-m', 'lumo-lite'],
    'lite-think': ['-m', 'lumo-lite', '--thinking'],
    apertus: ['-m', 'apertus-15'],
    preview: ['-m', 'lumo-preview'],
};

const writerRefs = ['difetti.md', 'toni.md', 'generi.md'].map((f) => join(swissknife, 'skills/writer/references', f));
const TASKS = {
    ricerca: { role: 'research', web: true },
    editor: { role: 'editor', refs: writerRefs },
    writer: { role: 'writer', refs: writerRefs },
    codice: { maxTurns: 20, reps: 1 },
    giudizio: {},
    // Design roles (--level design): images with planted defects, read with read_file.
    difetti: { role: 'design-visual' },
    confronto: { role: 'design-judge' },
    fedelta: { role: 'design-judge' },
    componente: { role: 'design-build', maxTurns: 20 },
};
const LEVELS = {
    facili: { root: 'tasks-facili', checks: easyChecks, tasks: ['ricerca', 'editor', 'writer', 'codice', 'giudizio'] },
    difficili: { root: 'tasks', checks: hardChecks, tasks: ['ricerca', 'editor', 'writer', 'codice', 'giudizio'] },
    design: { root: 'tasks-design', checks: designChecks, tasks: ['difetti', 'confronto', 'fedelta', 'componente'] },
};

function roleInstructions(role) {
    if (!role) return undefined;
    const text = readFileSync(join(swissknife, 'agents', `${role}.md`), 'utf8');
    return text.replace(/^---\n[\s\S]*?\n---\n/, '').trim();
}

function arg(name, fallback) {
    const i = process.argv.indexOf(`--${name}`);
    return i > 0 ? process.argv[i + 1] : fallback;
}

const reps = Number(arg('reps', '2'));
const jobs = Number(arg('jobs', '3'));
const level = arg('level', 'difficili');
const only = arg('only', LEVELS[level].tasks.join(',')).split(',');
const configs = arg('configs', Object.keys(CONFIGS).join(',')).split(',');
const taskRoot = LEVELS[level].root;
const checks = LEVELS[level].checks;
const out = resolve(arg('out', join(here, 'out', new Date().toISOString().slice(0, 16).replace(/[:T]/g, '-'))));
mkdirSync(out, { recursive: true });

function runOne(task, config, rep) {
    const def = TASKS[task];
    const dir = join(out, `${task}--${config}--${rep}`);
    mkdirSync(dir, { recursive: true });
    const src = join(here, taskRoot, task);
    if (existsSync(join(src, 'files'))) cpSync(join(src, 'files'), dir, { recursive: true });
    for (const f of ['brief.md']) if (existsSync(join(src, f))) cpSync(join(src, f), join(dir, f));
    for (const r of def.refs ?? []) cpSync(r, join(dir, r.split('/').pop()));
    const prompt = readFileSync(join(src, 'prompt.md'), 'utf8');
    const role = roleInstructions(def.role);
    const args = [
        cli,
        '-p',
        prompt,
        '-o',
        'stream-json',
        '--yolo',
        '--no-images',
        '--no-title',
        '--no-hooks',
        '--strict-mcp-config',
        ...(def.web ? [] : ['--no-web']),
        ...(def.maxTurns ? ['--max-turns', String(def.maxTurns)] : []),
        ...(role ? ['--append-system-prompt', role] : []),
        ...CONFIGS[config],
    ];
    const started = Date.now();
    return new Promise((done) => {
        const child = spawn('node', args, { cwd: dir, stdio: ['ignore', 'pipe', 'pipe'] });
        let stdout = '';
        let stderr = '';
        child.stdout.on('data', (d) => (stdout += d));
        child.stderr.on('data', (d) => (stderr += d));
        const timer = setTimeout(() => child.kill('SIGTERM'), 8 * 60_000);
        child.on('close', async (code) => {
            clearTimeout(timer);
            writeFileSync(join(dir, '_stream.jsonl'), stdout);
            const lines = stdout
                .split('\n')
                .filter(Boolean)
                .map((l) => {
                    try {
                        return JSON.parse(l);
                    } catch {
                        return undefined;
                    }
                })
                .filter(Boolean);
            const result = lines.find((l) => l.type === 'result');
            const tools = lines
                .filter((l) => l.type === 'assistant')
                .flatMap((l) => l.message?.content ?? [])
                .filter((c) => c.type === 'tool_use' || c.type === 'server_tool_use')
                .map((c) => c.name);
            let check;
            try {
                check = await checks[task](dir, result?.result ?? '', tools);
            } catch (error) {
                check = { score: 0, notes: [`check failed: ${error.message}`] };
            }
            const row = {
                task,
                config,
                rep,
                exit: code,
                error: result?.is_error ?? true,
                messages: result?.num_turns ?? null,
                seconds: Math.round((Date.now() - started) / 1000),
                tools,
                score: check.score,
                notes: check.notes,
                ...(stderr.trim() ? { stderr: stderr.trim().slice(-500) } : {}),
            };
            console.log(`${task.padEnd(9)} ${config.padEnd(11)} #${rep}  score ${String(check.score).padEnd(5)} msgs ${row.messages}  ${row.seconds}s  ${check.notes.join('; ').slice(0, 120)}`);
            done(row);
        });
    });
}

const queue = [];
for (let rep = 1; rep <= reps; rep++)
    for (const task of only) for (const config of configs) if (rep <= (TASKS[task].reps ?? reps)) queue.push([task, config, rep]);
const rows = [];
await Promise.all(
    Array.from({ length: jobs }, async () => {
        while (queue.length) {
            const [t, c, r] = queue.shift();
            rows.push(await runOne(t, c, r));
            writeFileSync(join(out, 'results.json'), JSON.stringify(rows, null, 2));
        }
    })
);
console.log(`\nresults: ${join(out, 'results.json')}`);
