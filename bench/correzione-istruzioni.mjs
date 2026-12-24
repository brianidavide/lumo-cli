#!/usr/bin/env node
/**
 * Do the reports of a new brief (bench/istruzioni-revisore.mjs) make the work better? Lumo goes on from its own
 * session, cut before the first review, on a copy of the work as it was then, with the note lumo-cli uses.
 * Everything happens on copies. Then: checks and rendering, and a folder ready for bench/giudizio.mjs with
 * the work before, the corrected one, Claude's and Codex's.
 *
 *   node bench/correzione-istruzioni.mjs <judged dir> <briefs dir> --out <dir> [--brief punti-deboli] [--jobs 3] [--only a,b] [--reserve N] [--prepara]
 */
import { spawn, spawnSync } from 'node:child_process';
import { randomUUID } from 'node:crypto';
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, realpathSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { basename, dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

import { reviewNote } from '../dist/agent/review.js';

const here = dirname(fileURLToPath(import.meta.url));
const argv = process.argv.slice(2);
const arg = (n, d) => (argv.includes(`--${n}`) ? argv[argv.indexOf(`--${n}`) + 1] : d);
const [root, briefs, out] = [resolve(argv[0]), resolve(argv[1]), resolve(arg('out'))];
const brief = arg('brief', 'punti-deboli');
const config = join(homedir(), '.cache', 'lumo-bench', 'config');
const sessions = join(config, 'lumo-cli', 'sessions');
mkdirSync(out, { recursive: true });
const parse = (f) => readFileSync(f, 'utf8').split('\n').filter(Boolean).flatMap((l) => { try { return [JSON.parse(l)]; } catch { return []; } });

const old = JSON.parse(readFileSync(join(root, 'results.json'), 'utf8'));
const queue = JSON.parse(readFileSync(join(briefs, 'results.json'), 'utf8')).filter((r) => r.brief === brief && r.report.trim() && !r.report.includes('REVIEW_OK'));
// --only a,b: these tasks, in this order. --reserve N: no new work starts with fewer lumo-max messages left.
const only = arg('only', '').split(',').filter(Boolean);
if (only.length) queue.splice(0, queue.length, ...only.map((t) => queue.find((r) => r.task === t)).filter(Boolean));
const left = () => Number(spawnSync('node', [join(here, '..', 'dist', 'cli', 'main.js'), 'status'], { encoding: 'utf8' }).stdout.match(/"max":(\d+)/)?.[1] ?? 0);
const rows = [];
await Promise.all(Array.from({ length: Number(arg('jobs', '3')) }, async () => {
    while (queue.length) {
        const { task, report } = queue.shift();
        if (arg('reserve') && left() < Number(arg('reserve'))) { console.log(`${task}: non avviato, quota max sotto ${arg('reserve')}`); continue; }
        const run = realpathSync(join(root, `${task}--max--1`));
        const before = realpathSync(join(root, `${task}--max-prima--1`));
        const work = join(homedir(), '.local', 'share', 'lavori', basename(out), `progetto-${randomUUID().slice(0, 6)}`);
        mkdirSync(work, { recursive: true });
        for (const f of readdirSync(before)) if (!f.startsWith('_')) cpSync(join(before, f), join(work, f), { recursive: true });
        const from = JSON.parse(readFileSync(join(sessions, `${parse(join(run, '_stream.jsonl')).find((l) => l.subtype === 'init').session_id}.json`), 'utf8'));
        const cut = from.turns.findIndex((t) => t.role === 'user' && t.content.includes('an independent reviewer, who saw only'));
        const id = randomUUID();
        const text = JSON.stringify({ ...from, id, turns: cut < 0 ? from.turns : from.turns.slice(0, cut) }).replaceAll(run, work);
        const last = JSON.parse(text).turns.at(-1);
        if (last.role !== 'assistant' || !last.content.trim()) throw new Error(`${task}: the cut session does not end with an answer`);
        console.log(`${task}: sessione di ${JSON.parse(text).turns.length} messaggi, cartella ${work}, rapporto di ${report.length} caratteri; ultima risposta: ${last.content.slice(0, 70)}`);
        if (argv.includes('--prepara')) { rmSync(work, { recursive: true }); continue; }
        writeFileSync(join(sessions, `${id}.json`), text, { mode: 0o600 });
        const started = Date.now();
        // In lumo-cli the note comes inside the user's turn; here it is the prompt, so the language is said.
        const prompt = `${reviewNote(report, '[lumo-cli:')}\n(The user writes in Italian.)`;
        const def = join(here, 'comportamento', 'compiti', task, 'task.json');
        const stream = await new Promise((ok) => {
            const child = spawn('node', [join(here, '..', 'dist', 'cli', 'main.js'), '-r', id, '-p', prompt, '-o', 'stream-json', '--yolo', '--no-title', '--no-hooks', '--strict-mcp-config', '--quota-reserve', '0', '--no-web', '-m', 'lumo-max'], { cwd: work, env: { ...process.env, LUMO_CLI_REVIEW: 'off', XDG_CONFIG_HOME: config }, stdio: ['ignore', 'pipe', 'pipe'] });
            let so = '';
            let se = '';
            child.stdout.on('data', (d) => (so += d));
            child.stderr.on('data', (d) => (se += d));
            child.on('close', () => { if (se.trim()) console.log(`${task} stderr: ${se.slice(0, 300)}`); ok(so); });
        });
        writeFileSync(join(work, '_stream.jsonl'), stream);
        writeFileSync(join(work, '_prompt.md'), readFileSync(join(run, '_prompt.md')));
        writeFileSync(join(work, '_rapporto.md'), report);
        const res = parse(join(work, '_stream.jsonl')).find((l) => l.type === 'result');
        const seconds = Math.round((Date.now() - started) / 1000);
        console.log(`${task}: ${res?.num_turns ?? 'NESSUN RISULTATO'} messaggi, ${seconds}s${res?.is_error ? ', ERRORE' : ''}. ${(res?.result ?? '').slice(0, 160).replace(/\n/g, ' ')}`);
        // Cut short by the quota or an error: neither judged nor counted.
        if (!res || res.is_error) continue;
        symlinkSync(work, join(out, `${task}--rivisto--1`));
        rows.push({ ...old.find((r) => r.task === task && r.config === 'max'), config: 'rivisto', messages: res.num_turns, seconds, answer: res.result.slice(0, 600) });
        writeFileSync(join(out, 'results.json'), JSON.stringify(rows, null, 2));
    }
}));
if (rows.length) {
    // Checks and _render/ for the corrected works only, then the others join them.
    spawnSync('node', [join(here, 'comportamento.mjs'), '--recheck', out], { stdio: 'inherit' });
    const all = JSON.parse(readFileSync(join(out, 'results.json'), 'utf8'));
    for (const { task } of rows) for (const c of ['max-prima', 'claude', 'codex']) {
        const link = join(out, `${task}--${c}--1`);
        if (!existsSync(link)) symlinkSync(realpathSync(join(root, `${task}--${c}--1`)), link);
        all.push(old.find((r) => r.task === task && r.config === c));
    }
    writeFileSync(join(out, 'results.json'), JSON.stringify(all, null, 2));
}
