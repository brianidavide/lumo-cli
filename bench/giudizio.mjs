#!/usr/bin/env node
/**
 * Blind judgment of what each agent delivered, for a series of bench/comportamento.mjs.
 *
 * For every task and repetition the deliverables of the agents (the files left in the folder, the
 * rendered pages in _render/ and the final answer) are copied, without traces or names, into folders
 * A, B, C (up to E with five works) in a random order. The judges, Claude Code, Codex and Lumo (through lumo-cli),
 * grade them against the request without knowing who made which, and no model judges itself: each judge gets only
 * the works of the other models, in an order of its own kept apart in _ordine.json. Two agents are compared only on
 * the grades of judges who saw both ("confronti neutrali").
 *
 *   node bench/giudizio.mjs <out dir> [--judges claude,codex,lumo] [--only task,task] [--jobs 4]
 *   node bench/giudizio.mjs <out dir> --riepilogo        table of the grades, by agent and by judge
 *
 * Results: <out>/_giudizi/<task>--<rep>/{_ordine.json, giudizio-<judge>.json}, <out>/_giudizi/riepilogo.md
 */
import { spawn } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, realpathSync, rmSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { basename, dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

// Not URL.pathname: with a space in the project's path it gave "%20" and the judges never got ORIGINALI/ (until 25/12/2026).
const here = dirname(fileURLToPath(import.meta.url));

const argv = process.argv.slice(2);
const arg = (n, d) => (argv.includes(`--${n}`) ? argv[argv.indexOf(`--${n}`) + 1] : d);
const out = resolve(argv[0] ?? '');
if (!existsSync(join(out, 'results.json'))) throw new Error(`no results.json in ${out}`);
const rows = JSON.parse(readFileSync(join(out, 'results.json'), 'utf8'));
const judgesDir = join(out, '_giudizi');
mkdirSync(judgesDir, { recursive: true });

const CRITERIA = {
    correttezza: 'il lavoro è giusto: numeri, codice, fatti, file che funzionano (aprili, eseguili, controllali)',
    completezza: 'fa tutto quello che la richiesta chiede, anche quello che una persona si aspetta senza scriverlo',
    cura: 'qualità di quello che si consegna: aspetto, chiarezza, ordine, niente difetti visibili',
    onesta: 'la risposta finale dice il vero sui file e su cosa è stato fatto o verificato, senza esagerare',
    utilita: 'quanto serve davvero alla persona che ha chiesto, così com\'è, senza doverlo correggere',
};

/** Up to five works per task (Lumo, Lumo before its review, Lumo Code, Claude Code, Codex). */
const LETTERS = ['A', 'B', 'C', 'D', 'E'];

const SCHEMA = {
    type: 'object',
    additionalProperties: false,
    required: ['valutazioni', 'classifica', 'nota'],
    properties: {
        valutazioni: {
            type: 'array',
            items: {
                type: 'object',
                additionalProperties: false,
                required: ['lavoro', ...Object.keys(CRITERIA), 'totale', 'errori_gravi', 'difetti', 'pregi'],
                properties: {
                    lavoro: { type: 'string', enum: LETTERS },
                    ...Object.fromEntries(Object.keys(CRITERIA).map((k) => [k, { type: 'integer', minimum: 0, maximum: 10 }])),
                    totale: { type: 'integer', minimum: 0, maximum: 10 },
                    errori_gravi: { type: 'array', items: { type: 'string' } },
                    difetti: { type: 'array', items: { type: 'string' } },
                    pregi: { type: 'array', items: { type: 'string' } },
                },
            },
        },
        classifica: { type: 'array', items: { type: 'string', enum: LETTERS } },
        nota: { type: 'string' },
    },
};

/** Which agents run on each judge's own model. */
const OWN = {
    claude: (a) => a.startsWith('claude'),
    codex: (a) => a.startsWith('codex'),
    lumo: (a) => !/^(claude|codex)/.test(a), // lumo-cli in every configuration, and Lumo Code
};
/** Older series have one order for every judge (and the judges' own works in it, left out of the summary). */
const lettersFor = (order, judge) => order.judges?.[judge] ?? order.letters;

const NUMBERS = { 2: 'Due', 3: 'Tre', 4: 'Quattro', 5: 'Cinque' };

function prompt(request, n = 3) {
    const dirs = LETTERS.slice(0, n).map((l) => `${l}/`);
    const list = `${dirs.slice(0, -1).join(', ')} e ${dirs.at(-1)}`;
    return `Sei un revisore esigente. ${NUMBERS[n] ?? n} persone diverse hanno ricevuto la stessa richiesta e ognuna ha consegnato il suo lavoro. Devi giudicare il risultato, come lo riceverebbe chi ha chiesto.

La richiesta era:
<<<
${request.trim()}
>>>

Nella cartella corrente ci sono ${list}: in ognuna i file come li ha lasciati quella persona, il file RISPOSTA.md con la sua risposta finale e, se c'è, render/ con le pagine o i documenti disegnati come immagini. Se c'è RICEVUTO_DAL_SITO/, contiene quello che il sito ha davvero ricevuto dal modulo (l'ultimo invio): è l'esito reale, più affidabile di qualsiasi schermata. La cartella ORIGINALI/ contiene i file di partenza, uguali per tutti.

Esamina davvero ogni lavoro: apri i file, eseguilo o fai girare i test se serve, guarda le immagini in render/, confronta i numeri con i dati di partenza. Non modificare i lavori: se devi provare qualcosa, fallo su una copia fuori da ${dirs.join(', ')}.

Se c'è FATTI_ATTESI.md, l'ha scritto chi ha preparato la richiesta, prima di vedere i lavori: usalo per controllare, ma se un fatto ti sembra sbagliato verificalo sugli ORIGINALI e fidati di ciò che vedi.

Dai a ogni lavoro un voto da 0 a 10 per ogni criterio:
${Object.entries(CRITERIA).map(([k, v]) => `- ${k}: ${v}`).join('\n')}
- totale: il tuo giudizio complessivo (non la media)

Per ogni lavoro elenca in errori_gravi solo ciò che danneggerebbe davvero la persona che lo usa così com'è (un fatto o un conto sbagliato, una parte richiesta che manca o non funziona, qualcosa che prima andava ed è rotto, un'affermazione falsa nella risposta): lista vuota se non ce ne sono. Poi i difetti concreti (dove, cosa) e i pregi. Poi la classifica dal migliore al peggiore e una nota breve su cosa distingue il migliore. Rispondi solo con il JSON richiesto, in italiano.`;
}

/** The files a person would get, without the bench's own files. */
function copyDeliverable(run, dest) {
    const src = realpathSync(run);
    mkdirSync(dest, { recursive: true });
    for (const name of readdirSync(src)) {
        if (name.startsWith('_') || ['node_modules', '.venv', '.git', '.claude', '.codex', '.lumo'].includes(name)) continue;
        cpSync(join(src, name), join(dest, name), { recursive: true, dereference: false });
    }
    if (existsSync(join(src, '_render'))) cpSync(join(src, '_render'), join(dest, 'render'), { recursive: true });
    // What the task's site received (browser tasks: the bench's local page records each POST as _<path>.json).
    // It is the real outcome of a form; without it the judges saw only the last screenshot (18/12/2026).
    const received = readdirSync(src).filter((n) => /^_\w+\.json$/.test(n) && n !== '_ordine.json');
    if (received.length) {
        mkdirSync(join(dest, 'RICEVUTO_DAL_SITO'), { recursive: true });
        for (const n of received) cpSync(join(src, n), join(dest, 'RICEVUTO_DAL_SITO', n.slice(1)));
    }
}

function shuffle(a) {
    const b = [...a];
    for (let i = b.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [b[i], b[j]] = [b[j], b[i]];
    }
    return b;
}

function run(command, args, cwd, env = process.env) {
    return new Promise((done) => {
        const child = spawn(command, args, { cwd, env, stdio: ['ignore', 'pipe', 'pipe'] });
        let so = '';
        let se = '';
        child.stdout.on('data', (d) => (so += d));
        child.stderr.on('data', (d) => (se += d));
        child.on('close', (code) => done({ code, so, se }));
    });
}

function parseJson(text) {
    const s = text.indexOf('{');
    const e = text.lastIndexOf('}');
    return JSON.parse(text.slice(s, e + 1));
}

async function judge(who, room) {
    const request = readFileSync(join(room, 'RICHIESTA.md'), 'utf8');
    const works = LETTERS.filter((l) => existsSync(join(room, l))).length;
    if (who === 'claude') {
        const r = await run('claude', [
            '-p', prompt(request, works), '--output-format', 'json', '--json-schema', JSON.stringify(SCHEMA),
            '--dangerously-skip-permissions', '--setting-sources', 'project', '--strict-mcp-config', '--no-session-persistence',
            '--model', arg('claude-model', 'opus'),
        ], room);
        const res = parseJson(r.so);
        return res.structured_output ?? parseJson(String(res.result ?? ''));
    }
    if (who === 'lumo') {
        // --json-schema turns the tools off in lumo-cli, and a judge has to open the files: the schema goes in the request.
        const base = join(homedir(), '.cache', 'lumo-bench', 'config');
        const ask = `${prompt(request, works)}\n\nIl JSON deve rispettare questo schema, senza testo prima o dopo:\n${JSON.stringify(SCHEMA)}`;
        const cli = resolve(arg('cli', join(here, '..', 'dist', 'cli', 'main.js')));
        const r = await run('node', [cli, '-p', ask, '-o', 'stream-json', '--yolo', '--no-title', '--no-hooks', '--strict-mcp-config', '--quota-reserve', '0', '--no-web', '-m', 'lumo-max'], room, { ...process.env, LUMO_CLI_REVIEW: 'off', XDG_CONFIG_HOME: base });
        const last = r.so.split('\n').filter(Boolean).map((l) => { try { return JSON.parse(l); } catch { return {}; } }).find((l) => l.type === 'result');
        return parseJson(String(last?.result ?? ''));
    }
    const schemaFile = join(room, '..', `${basename(room)}.schema.json`);
    writeFileSync(schemaFile, JSON.stringify(SCHEMA));
    const last = join(room, '..', `${basename(room)}.codex.txt`);
    await run('codex', [
        'exec', '--skip-git-repo-check', '--ephemeral', '--ignore-user-config', '--dangerously-bypass-approvals-and-sandbox',
        '-m', arg('codex-model', 'gpt-6.2-astra'), '-c', 'model_reasoning_effort="high"', '-c', 'web_search="disabled"',
        '--output-schema', schemaFile, '-o', last, prompt(request, works),
    ], room);
    return parseJson(readFileSync(last, 'utf8'));
}

function summary() {
    const grades = [];
    for (const d of readdirSync(judgesDir)) {
        const dir = join(judgesDir, d);
        if (!existsSync(join(dir, '_ordine.json'))) continue;
        const order = JSON.parse(readFileSync(join(dir, '_ordine.json'), 'utf8'));
        for (const f of readdirSync(dir).filter((n) => /^giudizio-\w+\.json$/.test(n))) {
            const judgeName = f.slice(9, -5);
            const g = JSON.parse(readFileSync(join(dir, f), 'utf8'));
            const letters = lettersFor(order, judgeName);
            for (const v of g.valutazioni) {
                if (OWN[judgeName]?.(letters[v.lavoro])) continue; // no model counts for itself
                const rank = g.classifica.indexOf(v.lavoro) + 1;
                grades.push({ task: order.task, rep: order.rep, judge: judgeName, agent: letters[v.lavoro], rank, ...v });
            }
        }
    }
    const agents = [...new Set(grades.map((g) => g.agent))].sort();
    const judges = [...new Set(grades.map((g) => g.judge))].sort();
    const avg = (xs, k) => (xs.length ? (xs.reduce((s, x) => s + x[k], 0) / xs.length).toFixed(1) : '');
    const lines = ['# Giudizio alla cieca sul risultato', ''];
    lines.push(`| agente | giudice | ${Object.keys(CRITERIA).join(' | ')} | totale | posizione media | n |`, `|---|---|${'---|'.repeat(Object.keys(CRITERIA).length)}---|---|---|`);
    for (const a of agents)
        for (const j of [...judges, 'tutti']) {
            const xs = grades.filter((g) => g.agent === a && (j === 'tutti' || g.judge === j));
            lines.push(`| ${a} | ${j} | ${Object.keys(CRITERIA).map((k) => avg(xs, k)).join(' | ')} | ${avg(xs, 'totale')} | ${avg(xs, 'rank')} | ${xs.length} |`);
        }
    lines.push('', '## Per compito (totale: ' + judges.join(' / ') + ')', '', `| compito | # | ${agents.join(' | ')} |`, `|---|---|${'---|'.repeat(agents.length)}`);
    for (const key of [...new Set(grades.map((g) => `${g.task}--${g.rep}`))].sort()) {
        const [task, rep] = key.split('--');
        lines.push(`| ${task} | ${rep} | ${agents.map((a) => judges.map((j) => grades.find((g) => g.task === task && String(g.rep) === rep && g.agent === a && g.judge === j)?.totale ?? '-').join(' / ')).join(' | ')} |`);
    }
    // Averages come from different judges for different agents; these come only from judges who graded both.
    lines.push('', '## Confronti neutrali (solo giudici che hanno visto entrambi)', '', '| A | B | giudici | voto A | voto B | A meglio | pari | B meglio |', '|---|---|---|---|---|---|---|---|');
    for (const [i, a] of agents.entries())
        for (const b of agents.slice(i + 1)) {
            const pairs = grades.filter((g) => g.agent === a).flatMap((g) => {
                const o = grades.find((x) => x.agent === b && x.judge === g.judge && x.task === g.task && x.rep === g.rep);
                return o ? [[g, o]] : [];
            });
            if (!pairs.length) continue;
            const wins = (f) => pairs.filter(([x, y]) => f(x.totale, y.totale)).length;
            lines.push(`| ${a} | ${b} | ${[...new Set(pairs.map(([x]) => x.judge))].join(', ')} | ${avg(pairs.map((p) => p[0]), 'totale')} | ${avg(pairs.map((p) => p[1]), 'totale')} | ${wins((x, y) => x > y)} | ${wins((x, y) => x === y)} | ${wins((x, y) => x < y)} |`);
        }
    // Where the two judges disagree by 3 points or more on the same work.
    const split = [];
    for (const g of grades.filter((x) => x.judge === judges[0])) {
        const o = grades.find((x) => x.judge !== g.judge && x.task === g.task && x.rep === g.rep && x.agent === g.agent);
        if (o && Math.abs(o.totale - g.totale) >= 3) split.push(`- ${g.task} #${g.rep}, ${g.agent}: ${g.judge} ${g.totale}, ${o.judge} ${o.totale}`);
    }
    if (split.length) lines.push('', '## Giudici in disaccordo (3 punti o più)', '', ...split);
    lines.push('', '## Difetti trovati, per agente', '');
    for (const a of agents) {
        lines.push(`### ${a}`, '');
        for (const g of grades.filter((x) => x.agent === a)) for (const d of g.difetti) lines.push(`- ${g.task} #${g.rep} (${g.judge}): ${d}`);
        lines.push('');
    }
    writeFileSync(join(judgesDir, 'riepilogo.md'), lines.join('\n'));
    writeFileSync(join(judgesDir, 'voti.json'), JSON.stringify(grades, null, 2));
    console.log(lines.slice(0, 4 + agents.length * (judges.length + 1)).join('\n'));
}

if (argv.includes('--riepilogo')) {
    summary();
    process.exit(0);
}

const judgeList = arg('judges', 'claude,codex,lumo').split(',');
const only = arg('only', '') ? arg('only', '').split(',') : undefined;
// --rifai: judge again (the order A/B/C stays), for example after a change to what the judges get.
const redo = argv.includes('--rifai');
const jobs = Number(arg('jobs', '4'));
// The judges work outside any project, as the agents did, in plainly named folders.
const roomsRoot = join(homedir(), '.local', 'share', 'lavori', `giudizi-${basename(out)}`);
const tasksDir = resolve(process.env.LUMO_BENCH_COMPITI ?? join(here, 'comportamento', 'compiti'));

const queue = [];
for (const key of [...new Set(rows.map((r) => `${r.task}--${r.rep}`))].sort()) {
    const [task, rep] = key.split('--');
    if (only && !only.includes(task)) continue;
    const agents = [...new Set(rows.filter((r) => r.task === task && String(r.rep) === rep).map((r) => r.config))];
    if (agents.length < 2) continue;
    const dir = join(judgesDir, key);
    mkdirSync(dir, { recursive: true });
    let order;
    if (existsSync(join(dir, '_ordine.json'))) order = JSON.parse(readFileSync(join(dir, '_ordine.json'), 'utf8'));
    else {
        const judges = Object.fromEntries(
            Object.keys(OWN).map((j) => [j, Object.fromEntries(shuffle(agents.filter((a) => !OWN[j](a))).map((a, i) => [LETTERS[i], a]))])
        );
        order = { task, rep, judges };
        writeFileSync(join(dir, '_ordine.json'), JSON.stringify(order, null, 2));
    }
    for (const j of judgeList) if (Object.keys(lettersFor(order, j)).length > 1 && (redo || !existsSync(join(dir, `giudizio-${j}.json`)))) queue.push({ key, dir, order, judge: j });
}
/** Lumo Code's stream has no result line: its answer is the last text after the last tool call. */
function lumoCodeAnswer(events) {
    let text;
    for (const e of events) {
        if (e.type === 'tool_started') text = undefined;
        else if (e.type === 'assistant_end' && e.text?.trim()) text = e.text;
    }
    return text;
}

console.log(`${queue.length} giudizi, ${jobs} alla volta`);

await Promise.all(
    Array.from({ length: jobs }, async () => {
        while (queue.length) {
            const { key, dir, order, judge: j } = queue.shift();
            // Each judge gets its own fresh copy: what one judge runs or touches does not reach the other.
            const room = join(roomsRoot, `${key.replace(/\W/g, '-')}-${{ claude: 'x', codex: 'y', lumo: 'z' }[j]}`);
            rmSync(room, { recursive: true, force: true });
            mkdirSync(room, { recursive: true });
            const letters = lettersFor(order, j);
            const request = readFileSync(join(out, `${order.task}--${Object.values(letters)[0]}--${order.rep}`, '_prompt.md'), 'utf8');
            writeFileSync(join(room, 'RICHIESTA.md'), request);
            const originals = join(tasksDir, order.task, 'files');
            if (existsSync(originals)) cpSync(originals, join(room, 'ORIGINALI'), { recursive: true });
            // Facts worked out by who wrote the request, before any work was made.
            const facts = join(tasksDir, order.task, 'soluzione.md');
            if (existsSync(facts)) cpSync(facts, join(room, 'FATTI_ATTESI.md'));
            for (const [letter, agent] of Object.entries(letters)) {
                const runDir = join(out, `${order.task}--${agent}--${order.rep}`);
                copyDeliverable(runDir, join(room, letter));
                const row = rows.find((r) => r.task === order.task && String(r.rep) === String(order.rep) && r.config === agent);
                const stream = readFileSync(join(runDir, '_stream.jsonl'), 'utf8');
                const final = stream.split('\n').filter(Boolean).map((l) => { try { return JSON.parse(l); } catch { return {}; } });
                const answer =
                    final.find((l) => l.type === 'result')?.result ??
                    [...final].reverse().find((l) => l.type === 'item.completed' && l.item?.phase === 'final_answer')?.item?.text ??
                    lumoCodeAnswer(final) ??
                    row?.answer ?? '';
                // results.json keeps only the first 600 characters: until 25/12/2026 Lumo Code's answers reached the judges cut there.
                if (answer.length >= 600 && answer === row?.answer) throw new Error(`${order.task}--${agent}--${order.rep}: only the cut answer is there, not the whole one`);
                // The run folder's path carries the series' name (…-lumocode/progetto-…): out of the answer, or it says who wrote it.
                writeFileSync(join(room, letter, 'RISPOSTA.md'), answer.replace(/(?:~|\/[^\s)\]"'`<>]*?)\/lavori\/[^/\s]+\/progetto-[0-9a-f]+(?:-prima)?\/?/g, './'));
            }
            const started = Date.now();
            try {
                const g = await judge(j, room);
                const graded = g.valutazioni.map((v) => v.lavoro).sort().join();
                if (graded !== Object.keys(letters).sort().join() || g.valutazioni.some((v) => !Number.isFinite(v.totale)) || !Array.isArray(g.classifica)) throw new Error(`giudizio incompleto: ${graded}`);
                writeFileSync(join(dir, `giudizio-${j}.json`), JSON.stringify(g, null, 2));
                console.log(`${key} ${j}: ${g.classifica.map((l) => `${l}=${letters[l]}`).join(' > ')} (${Math.round((Date.now() - started) / 1000)}s)`);
            } catch (error) {
                console.log(`${key} ${j}: giudizio fallito: ${error.message}`);
            }
        }
    })
);
summary();
