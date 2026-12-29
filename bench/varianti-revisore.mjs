#!/usr/bin/env node
/**
 * The review of lumo-cli, one phase at a time, on works already made: only that phase changes. Works on every repetition of
 * <dir>/<task>--{max-prima,max}--<rep>; the instructions are those of dist/agent/review.js. Everything happens on copies.
 *
 *   node bench/varianti-revisore.mjs scelta <dir> --out <dir> [--jobs 4] [--dopo max] [--ordini A,B: where the work before goes; lumo-cli uses A]
 *        lumo-lite chooses between the work before and after its correction, in both orders; compared with the judges' grades
 *   node bench/varianti-revisore.mjs rapporti <dir> --out <dir> [--jobs 4]      the reviewer's reports on the works before
 *   node bench/varianti-revisore.mjs correzioni <dir> --out <dir> [--jobs 3]    Lumo corrects with those reports: <task>--rivisto--<rep>
 */
import { spawn } from 'node:child_process';
import { randomUUID } from 'node:crypto';
import { cpSync, existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, realpathSync, rmSync, statSync, symlinkSync, writeFileSync } from 'node:fs';
import { homedir, tmpdir } from 'node:os';
import { basename, dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
/** LUMO_DIST: another build, to try instructions while the usual one is in use. */
const dist = resolve(process.env.LUMO_DIST ?? join(here, '..', 'dist'));
const { betterOf, compareBrief, NO_PROBLEMS, reviewBrief, reviewNote } = await import(pathToFileURL(join(dist, 'agent', 'review.js')).href);
const argv = process.argv.slice(2);
const arg = (n, d) => (argv.includes(`--${n}`) ? argv[argv.indexOf(`--${n}`) + 1] : d);
const [phase, root, out] = [argv[0], resolve(argv[1]), resolve(arg('out'))];
mkdirSync(out, { recursive: true });
const config = join(homedir(), '.cache', 'lumo-bench', 'config');
const sessions = join(config, 'lumo-cli', 'sessions');
const parse = (f) => (existsSync(f) ? readFileSync(f, 'utf8') : '').split('\n').filter(Boolean).flatMap((l) => { try { return [JSON.parse(l)]; } catch { return []; } });
const result = (f) => parse(f).find((l) => l.type === 'result');
const files = (dir, at = '') => readdirSync(join(dir, at)).flatMap((n) => {
    // The bench's own files (_prompt.md, _stream.jsonl…), not Python's __init__.py: until 27/12/2026 the copies lost those too.
    if ((n.startsWith('_') && !n.startsWith('__')) || n === '__pycache__' || n.startsWith('.') || n === 'node_modules') return [];
    return statSync(join(dir, at, n)).isDirectory() ? files(dir, join(at, n)) : [join(at, n)];
});
const copy = (from, to) => { mkdirSync(to, { recursive: true }); for (const f of files(from)) cpSync(join(from, f), join(to, f), { recursive: true }); };
const room = (name) => { const d = join(homedir(), '.local', 'share', 'lavori', basename(out), name); rmSync(d, { recursive: true, force: true }); mkdirSync(d, { recursive: true }); return d; };
const lumo = (prompt, cwd, file, extra) => new Promise((ok) => {
    const checker = extra.includes('lumo-lite'); // the reviewer and the chooser
    const child = spawn('node', [...(checker ? ['--import', pathToFileURL(join(here, 'solo-revisore.mjs')).href] : []), join(dist, 'cli', 'main.js'), ...extra, '-p', prompt, '-o', 'stream-json', '--yolo', '--no-title', '--no-hooks', '--strict-mcp-config', '--quota-reserve', '0', '--no-web'], { cwd, env: { ...process.env, LUMO_BENCH_DIST: dist, LUMO_CLI_REVIEW: 'off', XDG_CONFIG_HOME: config }, stdio: ['ignore', 'pipe', 'pipe'] });
    let so = '', se = '';
    // Each event carries its time of arrival (`at`, ms): it says where the time goes, the model or the tools.
    let part = '';
    child.stdout.setEncoding('utf8');
    child.stdout.on('data', (d) => {
        const lines = (part + d).split('\n');
        part = lines.pop();
        for (const l of lines) so += l.startsWith('{') ? `{"at":${Date.now()},${l.slice(1)}\n` : `${l}\n`;
    });
    child.stderr.on('data', (d) => (se += d));
    child.on('close', () => { if (se.trim()) console.log(`${basename(file)} stderr: ${se.slice(0, 300)}`); writeFileSync(file, so + part); ok(); });
});
const pool = async (items, fn) => { const q = [...items]; await Promise.all(Array.from({ length: Number(arg('jobs', '4')) }, async () => { while (q.length) { const x = q.shift(); try { await fn(x); } catch (e) { console.log(`FALLITO ${x.id ?? ''}: ${e.message}`); } } })); };

/** --sforzo: the effort of the reviewer and of the chooser. */
const effort = arg('sforzo') ? ['--effort', arg('sforzo')] : [];
// --only task--rep,...: scripts left in /tmp by a work already corrected would give its corrections away.
const only = arg('only', '').split(',').filter(Boolean);
const works = readdirSync(root).filter((n) => /--max-prima--\d+$/.test(n) && (!only.length || only.includes(n.replace('--max-prima--', '--')))).sort().map((n) => {
    const [task, , rep] = n.split('--');
    const before = realpathSync(join(root, n));
    return { id: `${task}--${rep}`, task, rep, before, request: readFileSync(join(before, '_prompt.md'), 'utf8'), answer: result(join(before, '_stream.jsonl')).result };
});

if (phase === 'scelta') {
    const dopo = arg('dopo', 'max');
    const sides = arg('ordini', 'A,B').split(',');
    const runs = works.filter((w) => existsSync(join(root, `${w.task}--${dopo}--${w.rep}`))).flatMap((w) => sides.map((beforeIs) => ({ ...w, beforeIs })));
    await pool(runs, async (w) => {
        const file = join(out, `${w.id}--prima-${w.beforeIs}.jsonl`);
        if (result(file) && !result(file).is_error) return;
        const after = realpathSync(join(root, `${w.task}--${dopo}--${w.rep}`));
        const dir = room(`${w.id}-${w.beforeIs}`);
        const other = w.beforeIs === 'A' ? 'B' : 'A';
        copy(w.before, join(dir, w.beforeIs));
        copy(after, join(dir, other));
        await lumo(compareBrief(w.request, { [w.beforeIs]: w.answer, [other]: result(join(after, '_stream.jsonl')).result }), dir, file, ['-m', 'lumo-lite', ...effort]);
    });
    // Read last: the judges may have worked meanwhile.
    const votesFile = join(root, '_giudizi', 'voti.json');
    const votes = existsSync(votesFile) ? JSON.parse(readFileSync(votesFile, 'utf8')) : [];
    console.log('| lavoro | giudici (dopo − prima) | prima=A | prima=B | insieme |\n|---|---|---|---|---|');
    for (const w of works) {
        const grade = (agent) => votes.filter((v) => v.task === w.task && String(v.rep) === w.rep && v.agent === agent);
        const deltas = grade(dopo).map((v) => v.totale - grade('max-prima').find((x) => x.judge === v.judge)?.totale).filter((n) => !Number.isNaN(n));
        const picks = ['A', 'B'].map((b) => { const c = betterOf(result(join(out, `${w.id}--prima-${b}.jsonl`))?.result ?? ''); return !c ? '?' : c === 'SAME' ? 'pari' : c === b ? 'prima' : 'dopo'; });
        console.log(`| ${w.id} | ${deltas.join(', ')} | ${picks.join(' | ')} | ${picks[0] === picks[1] ? picks[0] : 'incerto'} |`);
    }
}

if (phase === 'rapporti') {
    await pool(works, async (w) => {
        const file = join(out, `${w.id}.rapporto.jsonl`);
        if (result(file) && !result(file).is_error) return;
        const originals = join(here, 'comportamento', 'compiti', w.task, 'files');
        const same = (f) => readFileSync(join(originals, f)).equals(readFileSync(join(w.before, f)));
        const mine = files(w.before);
        const changes = { created: mine.filter((f) => !existsSync(join(originals, f))), changed: mine.filter((f) => existsSync(join(originals, f)) && !same(f)) };
        const dir = room(`${w.id}-rapporto`);
        copy(w.before, dir);
        // --originali: the changed files as they were, in a folder of their own.
        let before;
        if (argv.includes('--originali') && changes.changed.length) {
            before = mkdtempSync(join(tmpdir(), 'lumo-before-'));
            for (const f of changes.changed) cpSync(join(originals, f), join(before, f), { recursive: true });
        }
        await lumo(reviewBrief(w.request, w.answer, changes, before && { dir: before, files: changes.changed }), dir, file, ['-m', 'lumo-lite', ...effort]);
        const r = result(file);
        console.log(`${w.id}: ${r?.num_turns} messaggi, ${(r?.result ?? '').split('\n').filter((l) => l.trim()).length} righe${r?.is_error ? ', ERRORE' : ''}`);
    });
}

if (phase === 'correzioni') {
    const old = JSON.parse(readFileSync(join(root, 'results.json'), 'utf8'));
    await pool(works, async (w) => {
        const link = join(out, `${w.task}--rivisto--${w.rep}`);
        if (existsSync(link)) return;
        const report = result(join(out, `${w.id}.rapporto.jsonl`))?.result?.trim();
        if (!report) throw new Error('nessun rapporto');
        const row = old.find((r) => r.task === w.task && r.config === 'max-prima' && String(r.rep) === w.rep);
        const save = (more) => writeFileSync(join(out, `${w.id}.riga.json`), JSON.stringify({ ...row, config: 'rivisto', rep: Number(w.rep), ...more }));
        if (report.includes(NO_PROBLEMS)) { symlinkSync(w.before, link); save({ messages: 0, seconds: 0 }); console.log(`${w.id}: nessun problema, resta com'era`); return; }
        const run = realpathSync(join(root, `${w.task}--max--${w.rep}`));
        const work = room(`progetto-${randomUUID().slice(0, 6)}`);
        copy(w.before, work);
        const { session_id: sid, cwd } = parse(join(run, '_stream.jsonl')).find((l) => l.subtype === 'init');
        const from = JSON.parse(readFileSync(join(sessions, `${sid}.json`), 'utf8'));
        const cut = from.turns.findIndex((t) => t.role === 'user' && t.content.includes('an independent reviewer, who saw only'));
        const id = randomUUID();
        const text = JSON.stringify({ ...from, id, turns: cut < 0 ? from.turns : from.turns.slice(0, cut) }).replaceAll(cwd ?? run, work); // where Lumo worked: <dir> may hold copies
        const last = JSON.parse(text).turns.at(-1);
        if (last.role !== 'assistant' || !last.content.trim()) throw new Error('la sessione tagliata non finisce con una risposta');
        writeFileSync(join(sessions, `${id}.json`), text, { mode: 0o600 });
        const started = Date.now();
        // In lumo-cli the note comes inside the user's turn; here it is the prompt, so the language is said.
        await lumo(`${reviewNote(report, '[lumo-cli:')}\n(The user writes in Italian.)`, work, join(work, '_stream.jsonl'), ['-r', id, '-m', 'lumo-max']);
        writeFileSync(join(work, '_prompt.md'), w.request);
        writeFileSync(join(work, '_rapporto.md'), report);
        const res = result(join(work, '_stream.jsonl'));
        const seconds = Math.round((Date.now() - started) / 1000);
        console.log(`${w.id}: ${res?.num_turns ?? 'NESSUN RISULTATO'} messaggi, ${seconds}s${res?.is_error ? ', ERRORE' : ''}`);
        if (!res || res.is_error) return;
        symlinkSync(work, link);
        save({ messages: res.num_turns, seconds, answer: res.result.slice(0, 600) });
    });
}
