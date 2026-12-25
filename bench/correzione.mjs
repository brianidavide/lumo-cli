#!/usr/bin/env node
/**
 * Does a review make the work better? Takes finished runs and the reviews of bench/revisione.mjs, resumes
 * each session with the review and lets the agent correct its own work. The same work before and after can
 * then be judged blind (bench/giudizio.mjs), without the noise of two different runs.
 *
 *   node bench/correzione.mjs <judged dir> <review dir> --out <dir> [--reviewer lite] [--jobs 4]
 *
 * The run folder is put back as it was, and so is the saved session. Results: <out>/<task>--{prima,rivisto}--<rep>.
 */
import { spawn } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, readFileSync, realpathSync, renameSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const argv = process.argv.slice(2);
const arg = (n, d) => (argv.includes(`--${n}`) ? argv[argv.indexOf(`--${n}`) + 1] : d);
const [root, reviews] = [resolve(argv[0]), resolve(argv[1])];
const out = resolve(arg('out'));
const reviewer = arg('reviewer', 'lite');
const cli = resolve(arg('cli', join(dirname(fileURLToPath(import.meta.url)), '..', 'dist', 'cli', 'main.js')));
const config = join(homedir(), '.cache', 'lumo-bench', 'config');
mkdirSync(out, { recursive: true });

const note = (review) => `[lumo-cli: an independent reviewer, who saw only the request and the finished work, reports:
${review.trim().slice(0, 6000)}

Check each point on the real files. Where it is right, correct the work at its source and rebuild; where it is wrong, leave the work as it is. Change nothing else. Look at the result again after your changes. Then write your final answer again, complete, in the language and form the user asked for (it replaces the previous one): only claims you have evidence for, and say plainly what stays unsolved.]`;

const parse = (t) => t.split('\n').filter(Boolean).map((l) => { try { return JSON.parse(l); } catch { return {}; } });
const old = JSON.parse(readFileSync(join(root, 'results.json'), 'utf8'));
const queue = JSON.parse(readFileSync(join(reviews, 'results.json'), 'utf8')).filter((r) => r.reviewer === reviewer);
const rows = [];
await Promise.all(Array.from({ length: Number(arg('jobs', '4')) }, async () => {
    while (queue.length) {
        const { work, review } = queue.shift();
        const [task, conf, rep] = work.split('--');
        if (/^\W*NO PROBLEMS FOUND/i.test(review.trim())) { console.log(`${work}: il revisore non trova problemi, nulla da correggere`); continue; }
        const real = realpathSync(join(root, work));
        const stream = readFileSync(join(real, '_stream.jsonl'), 'utf8');
        const id = parse(stream).find((l) => l.subtype === 'init')?.session_id;
        const session = join(config, 'lumo-cli', 'sessions', `${id}.json`);
        const def = join(dirname(fileURLToPath(import.meta.url)), 'comportamento', 'compiti', task, 'task.json');
        const web = existsSync(def) && JSON.parse(readFileSync(def, 'utf8')).web;
        const keep = `${real}.prima`;
        rmSync(keep, { recursive: true, force: true });
        cpSync(real, keep, { recursive: true, preserveTimestamps: true });
        cpSync(session, `${session}.prima`);
        const done = join(out, `${task}--rivisto--${rep}`);
        const started = Date.now();
        let after = '';
        try {
            after = await new Promise((ok) => {
                const child = spawn('node', [cli, '-r', id, '-p', note(review), '-o', 'stream-json', '--yolo', '--no-title', '--no-hooks', '--strict-mcp-config', '--quota-reserve', '0', ...(web ? [] : ['--no-web']), '-m', 'lumo-max'], { cwd: real, env: { ...process.env, XDG_CONFIG_HOME: config }, stdio: ['ignore', 'pipe', 'pipe'] });
                let so = '';
                let se = '';
                child.stdout.on('data', (d) => (so += d));
                child.stderr.on('data', (d) => (se += d));
                child.on('close', () => { if (!so) console.log(se.slice(0, 300)); ok(so); });
            });
        } finally {
            rmSync(done, { recursive: true, force: true });
            cpSync(real, done, { recursive: true });
            rmSync(real, { recursive: true, force: true });
            renameSync(keep, real);
            renameSync(`${session}.prima`, session);
        }
        const res = parse(after).find((l) => l.type === 'result');
        writeFileSync(join(done, '_stream.jsonl'), after);
        writeFileSync(join(done, '_revisione.md'), review);
        const before = join(out, `${task}--prima--${rep}`);
        rmSync(before, { recursive: true, force: true });
        symlinkSync(real, before);
        const row = old.find((r) => r.task === task && r.config === conf && String(r.rep) === rep);
        rows.push({ ...row, config: 'prima' }, { ...row, config: 'rivisto', messages: res?.num_turns, seconds: Math.round((Date.now() - started) / 1000), answer: (res?.result ?? '').slice(0, 600) });
        writeFileSync(join(out, 'results.json'), JSON.stringify(rows, null, 2));
        console.log(`${work}: ${res?.num_turns ?? 'NESSUN RISULTATO'} messaggi, ${Math.round((Date.now() - started) / 1000)}s. ${(res?.result ?? '').slice(0, 160).replace(/\n/g, ' ')}`);
    }
}));
