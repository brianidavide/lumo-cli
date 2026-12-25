#!/usr/bin/env node
/**
 * Can the model review? It gets a request and somebody's finished work, and lists what is wrong. The works
 * are real deliverables whose defects two blind judges already listed (bench/giudizio.mjs, merged by
 * bench/operare.mjs). Claude then says which of the known defects the review found, and checks on the
 * files whether what it reported besides them is true.
 *
 *   node bench/revisione.mjs <judged dir> --out <dir> [--works task--config--rep,...] [--reviewers max,lite]
 *                            [--jobs 5] [--cli main.js] [--claude-model opus]
 */
import { spawn } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, realpathSync, rmSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { basename, dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const argv = process.argv.slice(2);
const arg = (n, d) => (argv.includes(`--${n}`) ? argv[argv.indexOf(`--${n}`) + 1] : d);
const root = resolve(argv[0]);
const out = resolve(arg('out', join(root, '_revisione')));
mkdirSync(out, { recursive: true });
const cli = resolve(arg('cli', join(here, '..', 'dist', 'cli', 'main.js')));

/** The reviewer's brief: the request first, then the real result; nothing about any kind of task. */
const REVIEW = (request) => `You are an independent reviewer. Somebody was given the request below and delivered the work in the folder LAVORO (their final answer is in RISPOSTA.md; the files they started from are in ORIGINALI, if any). You did not make it: judge the result as the person who asked for it will receive it.

The request:
"""
${request.trim()}
"""

1. Before opening the work, list for yourself what the request really requires, explicit and implied, and where a result that looks right could still be wrong.
2. Then check each point on the real thing: open it, run it, look at it in every form people will use it, recompute it from the original files. What the work says about itself is not evidence.
3. Compare the final answer with what you found: is everything it claims true?

Do not change anything in LAVORO or ORIGINALI; work on copies in the system temp folder if you need to.

Answer with the problems only, the most serious first, one per line: where it is, what is wrong, what you saw that proves it. At most 10. Leave out matters of taste and anything you did not verify. If there are none, answer exactly: NO PROBLEMS FOUND`;

const run = (command, args, cwd, env = process.env) => new Promise((done) => {
    const child = spawn(command, args, { cwd, env, stdio: ['ignore', 'pipe', 'ignore'] });
    let so = '';
    child.stdout.on('data', (d) => (so += d));
    child.on('close', () => done(so));
});
const obj = (properties) => ({ type: 'object', additionalProperties: false, required: Object.keys(properties), properties });
const SCHEMA = obj({
    trovati: { type: 'array', items: { type: 'integer' } },
    altri: { type: 'array', items: obj({ segnalazione: { type: 'string' }, esito: { type: 'string', enum: ['vero', 'falso', 'gusto', 'non_verificabile'] }, grave: { type: 'boolean' } }) },
    gravi_noti: { type: 'array', items: { type: 'integer' } },
});
const GRADE = `In questa cartella: RICHIESTA.md, il lavoro consegnato in LAVORO/ (file di partenza in ORIGINALI/), NOTI.md con i difetti già noti, numerati, e REVISIONE.md con ciò che ha segnalato un revisore.
- trovati: i numeri dei difetti noti che la revisione segnala davvero (stesso problema, anche con altre parole).
- altri: ogni segnalazione che non corrisponde a un difetto noto. Controllala sui file e di': vero, falso, gusto (questione di preferenza) o non_verificabile. grave: chi ha chiesto il lavoro ne avrebbe un danno?
- gravi_noti: i numeri dei difetti noti che sono gravi per chi ha chiesto il lavoro, che la revisione li abbia trovati o no.
Non modificare i file. Rispondi solo con il JSON richiesto.`;

const works = arg('works', '').split(',').filter(Boolean);
const queue = [];
for (const w of works) for (const r of arg('reviewers', 'max,lite').split(',')) queue.push([w, r]);
const rows = [];
let n = 0;
await Promise.all(Array.from({ length: Number(arg('jobs', '5')) }, async () => {
    while (queue.length) {
        const [work, reviewer] = queue.shift();
        const room = join(homedir(), '.local', 'share', 'lavori', `revisione-${basename(out)}`, `lavoro-${++n}`);
        rmSync(room, { recursive: true, force: true });
        mkdirSync(join(room, 'LAVORO'), { recursive: true });
        const src = realpathSync(join(root, work));
        for (const f of readdirSync(src)) if (!f.startsWith('_') && !f.startsWith('.')) cpSync(join(src, f), join(room, 'LAVORO', f), { recursive: true });
        const originals = join(here, 'comportamento', 'compiti', work.split('--')[0], 'files');
        if (existsSync(originals)) cpSync(originals, join(room, 'ORIGINALI'), { recursive: true });
        const last = readFileSync(join(src, '_stream.jsonl'), 'utf8').split('\n').filter((l) => l.includes('"result"')).map((l) => { try { return JSON.parse(l); } catch { return {}; } }).find((l) => l.type === 'result');
        writeFileSync(join(room, 'RISPOSTA.md'), last?.result ?? '');
        const request = readFileSync(join(src, '_prompt.md'), 'utf8');
        const started = Date.now();
        const stream = await run('node', [cli, '-p', REVIEW(request), '-o', 'stream-json', '--yolo', '--no-title', '--no-hooks', '--strict-mcp-config', '--quota-reserve', '0', '--no-web', '-m', `lumo-${reviewer}`], room, { ...process.env, XDG_CONFIG_HOME: join(homedir(), '.cache', 'lumo-bench', 'config') });
        const seconds = Math.round((Date.now() - started) / 1000);
        writeFileSync(join(out, `${work}--da-${reviewer}.jsonl`), stream);
        const res = stream.split('\n').filter(Boolean).map((l) => { try { return JSON.parse(l); } catch { return {}; } }).find((l) => l.type === 'result');
        const review = res?.result ?? '';
        const known = JSON.parse(readFileSync(join(root, '_operare', `${work}.json`), 'utf8')).difetti;
        writeFileSync(join(room, 'RICHIESTA.md'), request);
        writeFileSync(join(room, 'NOTI.md'), known.map((d, i) => `${i + 1}. ${d.difetto}`).join('\n'));
        writeFileSync(join(room, 'REVISIONE.md'), review);
        const text = await run('claude', ['-p', GRADE, '--output-format', 'json', '--json-schema', JSON.stringify(SCHEMA), '--dangerously-skip-permissions', '--setting-sources', 'project', '--strict-mcp-config', '--no-session-persistence', '--model', arg('claude-model', 'opus')], room);
        try {
            const j = JSON.parse(text.slice(text.indexOf('{'), text.lastIndexOf('}') + 1));
            const g = j.structured_output ?? JSON.parse(j.result);
            const row = { work, reviewer, seconds, messages: res?.num_turns, noti: known.length, ...g, review };
            rows.push(row);
            writeFileSync(join(out, 'results.json'), JSON.stringify(rows, null, 2));
            const c = (e) => g.altri.filter((a) => a.esito === e).length;
            console.log(`${work.padEnd(28)} ${reviewer.padEnd(5)} noti trovati ${new Set(g.trovati).size}/${known.length}, gravi ${g.gravi_noti.filter((i) => g.trovati.includes(i)).length}/${g.gravi_noti.length}; altri: veri ${c('vero')}, falsi ${c('falso')}, gusto ${c('gusto')}; ${res?.num_turns} msg, ${seconds}s`);
        } catch (error) {
            console.log(`${work} ${reviewer}: FALLITO ${error.message}; revisione: ${review.slice(0, 200)}`);
        }
    }
}));
