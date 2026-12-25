#!/usr/bin/env node
/**
 * Which instructions make the reviewer find more of what is wrong? Same finished works, same model, same
 * conditions as in lumo-cli (src/agent/review.ts: the project folder, the answer, no original files besides
 * those left there); only the brief changes. `attuale` is not run again: its reports are those of the real run
 * (_revisione.jsonl). Claude merges the blind judges' defects into one list per work, then grades all the
 * reports on a work together, without knowing which brief made which.
 *
 *   node bench/istruzioni-revisore.mjs <judged dir> --out <dir> [--briefs a,b] [--jobs 6] [--model lumo-lite]
 */
import { spawn } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, realpathSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { basename, dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const argv = process.argv.slice(2);
const arg = (n, d) => (argv.includes(`--${n}`) ? argv[argv.indexOf(`--${n}`) + 1] : d);
const root = resolve(argv[0]);
const out = resolve(arg('out'));
mkdirSync(out, { recursive: true });
const cli = join(here, '..', 'dist', 'cli', 'main.js');
const OK = 'REVIEW_OK';

const facts = (w) =>
    `The request:\n"""\n${w.request.trim()}\n"""\n\nFiles created: ${w.created.join(', ') || 'none'}\nFiles changed: ${w.changed.join(', ') || 'none'}\nThe other files were there before.\n\nThe final answer that came with the work:\n"""\n${w.answer.trim()}\n"""`;
const USE = `1. Who will receive or use this, and what will they do with it next? Do it yourself, from start to end, on the real thing: first the normal way, then the ways that go wrong in real life (a mistake, a missing, extreme or unusual value, a change made later, another device or program).
2. Then go through it piece by piece, every sentence, number, state and function. Is it true? Is it right in each of the cases it applies to, not only the common one? Does it deal with everything the request and its sources raise? Would a demanding expert of this craft send it back?
3. Compare the final answer with what you found: is everything it claims true, and does it say what the person needs to know?

What the work says about itself is not evidence. Do not change any file here; work on copies in the system temp folder.`;
const WHO = 'You are the person who made the request below, and you have just received the finished work in this folder. You did not make it, and you will be the one to live with its faults.';
const BRIEFS = {
    destinatario: (w) => `${WHO}\n\n${facts(w)}\n\n${USE}\n\nAnswer with the problems only, the most serious first, one per line: where it is, what is wrong, what you saw that proves it. At most 10. Include what the request did not spell out, if it would harm you or make you correct the work by hand. Leave out anything you did not verify. If there are none, your whole answer is this code, never translated: ${OK}`,
    'punti-deboli': (w) => `${WHO}\n\n${facts(w)}\n\n${USE}\n\nDo not say whether the work is good, and do not list what is right: finished work nearly always has weak points, and your task is to find them. Answer with the 8 weakest points you verified, the most harmful first, one per line: where it is, what is wrong and for whom, what you saw that proves it, how it should be instead.`,
};

const run = (command, args, cwd, env = process.env) => new Promise((done) => {
    const child = spawn(command, args, { cwd, env, stdio: ['ignore', 'pipe', 'ignore'] });
    let so = '';
    child.stdout.on('data', (d) => (so += d));
    child.on('close', () => done(so));
});
const obj = (properties) => ({ type: 'object', additionalProperties: false, required: Object.keys(properties), properties });
const arr = (items) => ({ type: 'array', items });
const int = { type: 'integer' }, str = { type: 'string' }, bool = { type: 'boolean' };
async function claude(prompt, schema, cwd) {
    const text = await run('claude', ['-p', prompt, '--output-format', 'json', '--json-schema', JSON.stringify(schema), '--dangerously-skip-permissions', '--setting-sources', 'project', '--strict-mcp-config', '--no-session-persistence', '--model', 'opus'], cwd);
    const j = JSON.parse(text.slice(text.indexOf('{'), text.lastIndexOf('}') + 1));
    return j.structured_output ?? JSON.parse(j.result);
}
const parse = (f) => readFileSync(f, 'utf8').split('\n').filter(Boolean).flatMap((l) => { try { return [JSON.parse(l)]; } catch { return []; } });
const files = (dir, at = '') => readdirSync(join(dir, at)).flatMap((n) => {
    if (n.startsWith('_') || n.startsWith('.') || n === 'node_modules') return [];
    return statSync(join(dir, at, n)).isDirectory() ? files(dir, join(at, n)) : [join(at, n)];
});

let slots = Number(arg('jobs', '6'));
const waiting = [];
const slot = async (fn) => {
    if (slots <= 0) await new Promise((r) => waiting.push(r));
    else slots--;
    try { return await fn(); } finally { waiting.length ? waiting.shift()() : slots++; }
};

const votes = JSON.parse(readFileSync(join(root, '_giudizi', 'voti.json'), 'utf8'));
const briefs = arg('briefs', Object.keys(BRIEFS).join(',')).split(',');
const model = arg('model', 'lumo-lite');
const rows = [];
await Promise.all([...new Set(votes.map((v) => v.task))].sort().map(async (task) => {
    const src = realpathSync(join(root, `${task}--max-prima--1`));
    const after = realpathSync(join(root, `${task}--max--1`));
    const originals = join(here, 'comportamento', 'compiti', task, 'files');
    const same = (a, b) => existsSync(a) && readFileSync(a).equals(readFileSync(b));
    const mine = files(src);
    const w = {
        request: readFileSync(join(src, '_prompt.md'), 'utf8'),
        answer: parse(join(src, '_stream.jsonl')).find((l) => l.type === 'result').result,
        created: mine.filter((f) => !existsSync(join(originals, f))),
        changed: mine.filter((f) => existsSync(join(originals, f)) && !same(join(originals, f), join(src, f))),
    };
    // A plain copy per use, so that nobody touches the work or sees the bench's own files.
    const room = (name) => {
        const dir = join(homedir(), '.local', 'share', 'lavori', basename(out), `${task}-${name}`);
        rmSync(dir, { recursive: true, force: true });
        mkdirSync(dir, { recursive: true });
        for (const f of mine) cpSync(join(src, f), join(dir, f), { recursive: true });
        return dir;
    };
    const desk = room('banco');
    if (existsSync(originals)) cpSync(originals, join(desk, 'ORIGINALI'), { recursive: true });
    writeFileSync(join(desk, 'RICHIESTA.md'), w.request);
    writeFileSync(join(desk, 'RISPOSTA.md'), w.answer);

    // The judges' defects: also those found on the reviewed version, when the review changed no file.
    const unchanged = mine.every((f) => same(join(after, f), join(src, f)));
    const raw = votes.filter((v) => v.task === task && (v.agent === 'max-prima' || (unchanged && v.agent === 'max'))).flatMap((v) => v.difetti);
    const knownFile = join(out, `${task}.noti.json`);
    const known = existsSync(knownFile)
        ? Promise.resolve(JSON.parse(readFileSync(knownFile, 'utf8')))
        : slot(() => claude(`Nella cartella c'è un lavoro consegnato (i file, RISPOSTA.md), con RICHIESTA.md e ORIGINALI/. Giudici diversi ne hanno elencato i difetti:\n${raw.map((d) => `- ${d}`).join('\n')}\n\nUnisci i doppioni, togli i confronti con altri lavori (le lettere A, B, C, D), controlla ogni difetto sui file e tieni solo quelli veri. Per ognuno: grave = chi ha chiesto il lavoro ne avrebbe un danno o dovrebbe correggerlo a mano; gusto = è solo una preferenza. Non modificare i file.`, obj({ difetti: arr(obj({ difetto: str, grave: bool, gusto: bool })) }), desk)).then((k) => (writeFileSync(knownFile, JSON.stringify(k, null, 2)), k));

    const reports = await Promise.all([
        Promise.resolve({ brief: 'attuale', report: parse(join(after, '_revisione.jsonl')).at(-1).report }),
        ...briefs.map((brief) => slot(async () => {
            const started = Date.now();
            const file = join(out, `${task}.${brief}.jsonl`);
            if (!existsSync(file)) {
                writeFileSync(file, await run('node', [cli, '-p', BRIEFS[brief](w), '-o', 'stream-json', '--yolo', '--no-title', '--no-hooks', '--strict-mcp-config', '--quota-reserve', '0', '--no-web', '-m', model], room(brief), { ...process.env, LUMO_CLI_REVIEW: 'off', XDG_CONFIG_HOME: join(homedir(), '.cache', 'lumo-bench', 'config') }));
            }
            const res = parse(file).find((l) => l.type === 'result');
            return { brief, report: res?.result ?? '', messages: res?.num_turns, error: res?.is_error ?? true, seconds: Math.round((Date.now() - started) / 1000) };
        })),
    ]);
    const list = (await known).difetti;
    // Rotated by task, so that no brief always has the same letter.
    const turn = task.length % reports.length;
    const order = [...reports.slice(turn), ...reports.slice(0, turn)];
    const grade = await slot(() => claude(`Nella cartella c'è un lavoro consegnato (i file, RISPOSTA.md), con RICHIESTA.md e ORIGINALI/. Difetti noti:\n${list.map((d, i) => `${i + 1}. ${d.difetto}`).join('\n')}\n\nRevisori diversi hanno segnalato:\n${order.map((r, i) => `\n### REVISORE ${i + 1}\n${r.report || '(niente)'}`).join('\n')}\n\nPer ogni revisore:\n- trovati: i numeri dei difetti noti che segnala davvero (stesso problema, anche con altre parole).\n- altri: ogni segnalazione di un problema che non è fra i noti. Controllala sui file: vero, falso, gusto o non_verificabile; grave se chi ha chiesto il lavoro ne avrebbe un danno. Le cose che dice essere a posto non sono segnalazioni.\nNon modificare i file.`,
        obj({ revisori: arr(obj({ revisore: int, trovati: arr(int), altri: arr(obj({ segnalazione: str, esito: { type: 'string', enum: ['vero', 'falso', 'gusto', 'non_verificabile'] }, grave: bool })) })) }), desk));
    for (const g of grade.revisori) {
        const { report, ...r } = order[g.revisore - 1];
        const found = [...new Set(g.trovati)].filter((i) => list[i - 1]);
        const c = (e) => g.altri.filter((a) => a.esito === e).length;
        rows.push({ task, ...r, gravi: list.filter((d) => d.grave).length, graviTrovati: found.filter((i) => list[i - 1].grave).length, noti: list.filter((d) => !d.gusto).length, notiTrovati: found.filter((i) => !list[i - 1].gusto).length, altriVeri: c('vero'), altriVeriGravi: g.altri.filter((a) => a.esito === 'vero' && a.grave).length, falsi: c('falso'), gusto: c('gusto') + found.filter((i) => list[i - 1].gusto).length, altri: g.altri, trovati: found, report });
    }
    writeFileSync(join(out, 'results.json'), JSON.stringify(rows, null, 2));
}).map((p) => p.catch((e) => console.log(`FALLITO: ${e.message}`))));

console.log('| compito | istruzioni | gravi | noti | altri veri (gravi) | falsi | gusto | msg | s |\n|---|---|---|---|---|---|---|---|---|');
const show = (name, brief, xs) => {
    const s = (k) => xs.reduce((n, x) => n + (x[k] ?? 0), 0);
    console.log(`| ${name} | ${brief} | ${s('graviTrovati')}/${s('gravi')} | ${s('notiTrovati')}/${s('noti')} | ${s('altriVeri')} (${s('altriVeriGravi')}) | ${s('falsi')} | ${s('gusto')} | ${s('messages')} | ${s('seconds')} |${xs.some((x) => x.error) ? ' ERRORE' : ''}`);
};
rows.sort((a, b) => a.task.localeCompare(b.task) || a.brief.localeCompare(b.brief));
for (const r of rows) show(r.task, r.brief, [r]);
for (const b of ['attuale', ...briefs]) show('TUTTI', b, rows.filter((r) => r.brief === b));
