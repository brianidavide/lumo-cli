#!/usr/bin/env node
/**
 * Runs the vision test set (bench/vista/genera.mjs) through lumo-cli: lumo-max answers each question
 * about an attached image, so it only knows what lumo-lite's description tells it. Scores the answers.
 *
 *   node bench/vista/prova.mjs <items dir> --cli <main.js> --out <file.json> [--jobs 4] [--reps 1] [--only kind,kind]
 *   node bench/vista/prova.mjs --riepilogo a.json b.json …     accuracy by kind, side by side
 */
import { spawn } from 'node:child_process';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

const argv = process.argv.slice(2);
const arg = (n, d) => (argv.includes(`--${n}`) ? argv[argv.indexOf(`--${n}`) + 1] : d);

const norm = (s) =>
    String(s)
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[«»"'*`.]/g, '')
        .replace(/\s+/g, ' ')
        .trim();
/** The answer is right if its last non-empty line starts with an accepted form (numbers: digits only). */
function right(item, text) {
    const lines = String(text).split('\n').map((l) => l.trim()).filter(Boolean);
    const last = norm(lines[lines.length - 1] ?? '');
    return item.accept.some((a) => {
        const A = norm(a);
        if (/^[\d.,]+$/.test(String(item.answer))) return last.replace(/[^\d,]/g, '') === A.replace(/[^\d,]/g, '');
        if (A === 'no') return /^no\b/.test(last);
        const [, what] = A.split(': ');
        return /^si\b/.test(last) && last.replace(/^si\s*:?\s*/, '').trim() === what;
    });
}

if (argv[0] === '--riepilogo') {
    const files = argv.slice(1);
    const runs = files.map((f) => JSON.parse(readFileSync(f, 'utf8')));
    const kinds = [...new Set(runs.flatMap((r) => r.map((x) => x.kind)))];
    const cell = (r, k) => {
        const xs = r.filter((x) => !k || x.kind === k);
        return `${xs.filter((x) => x.ok).length}/${xs.length}`;
    };
    console.log(`| tipo | ${files.map((f) => f.split('/').pop()).join(' | ')} |\n|---|${files.map(() => '---|').join('')}`);
    for (const k of kinds) console.log(`| ${k} | ${runs.map((r) => cell(r, k)).join(' | ')} |`);
    console.log(`| **totale** | ${runs.map((r) => cell(r)).join(' | ')} |`);
    const fp = (r) => r.filter((x) => x.answer === 'no' && !x.ok).length;
    console.log(`| difetti inventati (controlli puliti sbagliati) | ${runs.map(fp).join(' | ')} |`);
    process.exit(0);
}

const dir = resolve(argv[0]);
const cli = resolve(arg('cli', 'dist/cli/main.js'));
const outFile = resolve(arg('out', join(dir, 'risultati.json')));
const jobs = Number(arg('jobs', '4'));
const reps = Number(arg('reps', '1'));
const only = arg('only', '')?.split(',').filter(Boolean);
const items = JSON.parse(readFileSync(join(dir, 'items.json'), 'utf8')).filter((i) => !only.length || only.includes(i.kind));
const queue = [];
for (let r = 1; r <= reps; r++) for (const item of items) queue.push({ item, rep: r });
const results = existsSync(outFile) ? JSON.parse(readFileSync(outFile, 'utf8')) : [];
const done = new Set(results.map((x) => `${x.id}#${x.rep}`));

function run({ item, rep }) {
    return new Promise((ok) => {
        const log = `${outFile}.occhi.jsonl`;
        const prompt = `@${join(dir, `${item.id}.png`)} Guarda l'immagine allegata e rispondi alla domanda, senza usare strumenti. Nell'ultima riga scrivi solo la risposta nella forma richiesta.\n\n${item.question}`;
        const p = spawn('node', [cli, '-p', prompt, '-m', arg('model', 'lumo-max'), '--mode', 'plan', '--no-web', '--no-images', '--cwd', dir], {
            env: { ...process.env, LUMO_CLI_EYES_LOG: log, LUMO_CLI_ID: `${item.id}#${rep}` },
        });
        let out = '';
        p.stdout.on('data', (d) => (out += d));
        p.stderr.on('data', () => {});
        const t = Date.now();
        p.on('close', () => {
            const text = out.replace(/\n\[remaining:[^\n]*\]\s*$/, '').trim();
            ok({ id: item.id, kind: item.kind, rep, answer: item.answer, got: text.split('\n').filter(Boolean).pop() ?? '', ok: right(item, text), seconds: Math.round((Date.now() - t) / 1000) });
        });
    });
}

const todo = queue.filter((q) => !done.has(`${q.item.id}#${q.rep}`));
let next = 0;
await Promise.all(
    Array.from({ length: jobs }, async () => {
        while (next < todo.length) {
            const r = await run(todo[next++]);
            results.push(r);
            writeFileSync(outFile, JSON.stringify(results, null, 1));
            console.log(`${r.ok ? 'ok ' : 'NO '} ${r.id.padEnd(16)} #${r.rep} ${r.seconds}s  atteso «${r.answer}», detto «${r.got.slice(0, 60)}»`);
        }
    })
);
console.log(`${results.filter((x) => x.ok).length}/${results.length} giuste → ${outFile}`);
