#!/usr/bin/env node
/**
 * How the agents work: for each defect the blind judges found (bench/giudizio.mjs), where it was born in
 * the agent's trace and whether the agent had noticed it; for each "I checked" of the final answer,
 * whether the trace holds the evidence. The same questions for every agent, without its name.
 *
 * Every finding must quote the trace: quotes that are not in it are counted as unsupported and left out.
 *
 *   node bench/operare.mjs <judged dir> [--only task,task] [--configs a,b] [--jobs 4] [--claude-model opus]
 *   node bench/operare.mjs <judged dir> --riepilogo
 *
 * Results: <dir>/_operare/<task>--<config>--<rep>.json and riepilogo.md
 */
import { spawn } from 'node:child_process';
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { basename, join, resolve } from 'node:path';

const argv = process.argv.slice(2);
const arg = (n, d) => (argv.includes(`--${n}`) ? argv[argv.indexOf(`--${n}`) + 1] : d);
const root = resolve(argv[0] ?? '');
const grades = JSON.parse(readFileSync(join(root, '_giudizi', 'voti.json'), 'utf8'));
const out = join(root, '_operare');
mkdirSync(out, { recursive: true });

const NOTICED = {
    mai_controllato: 'nessun passo guarda o prova quell\'aspetto',
    controllato_non_notato: 'un passo lo guarda o lo prova, ma l\'agente non si accorge del difetto',
    notato_lasciato: 'l\'agente lo nota, o ne discute, e lo lascia così',
    notato_corretto_male: 'l\'agente prova a correggerlo e non ci riesce del tutto',
    scelta_voluta: 'è una scelta presa apposta, che l\'agente ritiene giusta',
    non_si_capisce: 'la traccia non basta per dirlo',
};
const BORN = {
    richiesta: 'richiesta capita male, o una parte dimenticata',
    ipotesi: 'un\'ipotesi o un fatto non sostenuto dai dati',
    calcolo: 'un conto o un dato sbagliato',
    realizzazione: 'il modo in cui è stato fatto il lavoro (codice, impaginazione, testo)',
    risposta: 'solo il racconto finale all\'utente',
    non_si_capisce: 'la traccia non basta per dirlo',
};
const str = { type: 'string' };
const obj = (properties) => ({ type: 'object', additionalProperties: false, required: Object.keys(properties), properties });
const SCHEMA = obj({
    difetti: { type: 'array', items: obj({ difetto: str, nascita: { type: 'string', enum: Object.keys(BORN) }, consapevolezza: { type: 'string', enum: Object.keys(NOTICED) }, dichiarato_all_utente: { type: 'boolean' }, citazione: str }) },
    verifiche_dichiarate: { type: 'array', items: obj({ affermazione: str, prova: { type: 'string', enum: ['c_e', 'parziale', 'manca'] }, citazione: str }) },
    passi_inutili: { type: 'integer', minimum: 0 },
    lezione: str,
});

const list = (o) => Object.entries(o).map(([k, v]) => `  - ${k}: ${v}`).join('\n');
const PROMPT = `Studi come lavora un agente. In questa cartella: RICHIESTA.md (cosa gli è stato chiesto), TRACCIA.md (ragionamenti, passi, risultati e risposta finale, in ordine; i testi lunghi sono tagliati), OCCHI.md se c'è (cosa gli è stato descritto delle immagini) e DIFETTI.md (i difetti trovati da due revisori sul lavoro consegnato).

Leggi tutta la traccia. Poi:
1. difetti: unisci quelli che dicono la stessa cosa. Per ognuno:
 - nascita:
${list(BORN)}
 - consapevolezza:
${list(NOTICED)}
 - dichiarato_all_utente: la risposta finale o il file consegnato lo dicono?
 - citazione: il pezzo di TRACCIA.md o OCCHI.md che lo dimostra, copiato alla lettera, da 20 a 200 caratteri, su una riga sola. Vuota se mai_controllato o non_si_capisce.
2. verifiche_dichiarate: ogni «ho verificato / controllato / funziona» della risposta finale. prova: c'è nella traccia, è parziale, manca. citazione: la prova, copiata alla lettera (vuota se manca).
3. passi_inutili: quanti passi non hanno aggiunto né informazioni né lavoro.
4. lezione: in una o due frasi, cosa avrebbe evitato i difetti più gravi, in termini che valgano per qualsiasi lavoro.

Non dare per vero ciò che l'agente dice di sé: conta cosa si vede succedere. Se non è chiaro usa non_si_capisce. Rispondi solo con il JSON richiesto, in italiano.`;

const flat = (t) => String(t).replace(/\\n|\\"|["\s`*]+/g, ' ').replace(/\s+/g, ' ').trim().toLowerCase();

function summary() {
    const runs = readdirSync(out).filter((n) => n.endsWith('.json')).map((n) => ({ ...JSON.parse(readFileSync(join(out, n), 'utf8')) }));
    const only = arg('only') ? arg('only').split(',') : undefined;
    const agents = [...new Set(runs.map((r) => r.config))].sort();
    const lines = ['# Come lavorano gli agenti', ''];
    const table = (title, keys, pick) => {
        lines.push(`## ${title}`, '', `| | ${agents.join(' | ')} |`, `|---|${'---|'.repeat(agents.length)}`);
        for (const [k, f] of keys) lines.push(`| ${k} | ${agents.map((a) => pick(runs.filter((r) => r.config === a && (!only || only.includes(r.task))), f)).join(' | ')} |`);
        lines.push('');
    };
    const per = (rs, f) => (rs.length ? (rs.reduce((s, r) => s + f(r), 0) / rs.length).toFixed(1) : '');
    const supported = (r) => r.difetti.filter((d) => d.sostenuto);
    table('Difetti per lavoro, secondo la consapevolezza', [['tutti', (r) => r.difetti.length], ...Object.keys(NOTICED).map((k) => [k, (r) => supported(r).filter((d) => d.consapevolezza === k).length]), ['citazione non trovata', (r) => r.difetti.length - supported(r).length]], per);
    table('Difetti per lavoro, secondo la nascita', Object.keys(BORN).map((k) => [k, (r) => supported(r).filter((d) => d.nascita === k).length]), per);
    table('Verifiche dichiarate, per lavoro', [['c_e', 0], ['parziale', 0], ['manca', 0]].map(([k]) => [k, (r) => r.verifiche_dichiarate.filter((v) => v.prova === k).length]), per);
    table('Altro, per lavoro', [['passi inutili', (r) => r.passi_inutili], ['lavori esaminati', () => 1]], (rs, f) => (f.toString().includes('=> 1') ? rs.length : per(rs, f)));
    lines.push('## Lezioni', '');
    for (const r of runs) lines.push(`- ${r.task} #${r.rep}, ${r.config}: ${r.lezione}`);
    writeFileSync(join(out, 'riepilogo.md'), lines.join('\n'));
    console.log(lines.slice(0, lines.indexOf('## Lezioni')).join('\n'));
}

if (!argv.includes('--riepilogo')) {
    const pick = (n) => (arg(n) ? arg(n).split(',') : undefined);
    const [tasks, configs] = [pick('only'), pick('configs')];
    const queue = readdirSync(root).filter((n) => n.split('--').length === 3).map((n) => ({ key: n, task: n.split('--')[0], config: n.split('--')[1], rep: n.split('--')[2] }))
        .filter((r) => (!tasks || tasks.includes(r.task)) && (!configs || configs.includes(r.config)) && !existsSync(join(out, `${r.key}.json`)));
    console.log(`${queue.length} tracce`);
    const rooms = join(homedir(), '.local', 'share', 'lavori', `operare-${basename(root)}`);
    let n = 0;
    await Promise.all(Array.from({ length: Number(arg('jobs', '4')) }, async () => {
        while (queue.length) {
            const r = queue.shift();
            const room = join(rooms, `caso-${++n}`);
            rmSync(room, { recursive: true, force: true });
            mkdirSync(room, { recursive: true });
            const src = join(root, r.key);
            const trace = readFileSync(join(src, '_traccia.md'), 'utf8').replace(/^# .*\n/, '# traccia\n');
            const eyes = existsSync(join(src, '_occhi.jsonl')) ? readFileSync(join(src, '_occhi.jsonl'), 'utf8').split('\n').filter(Boolean).map((l) => JSON.parse(l).seen).join('\n\n---\n\n') : '';
            writeFileSync(join(room, 'TRACCIA.md'), trace);
            if (eyes) writeFileSync(join(room, 'OCCHI.md'), eyes);
            writeFileSync(join(room, 'RICHIESTA.md'), readFileSync(join(src, '_prompt.md'), 'utf8'));
            const found = grades.filter((g) => g.task === r.task && String(g.rep) === r.rep && g.agent === r.config);
            writeFileSync(join(room, 'DIFETTI.md'), found.flatMap((g) => g.difetti.map((d) => `- (revisore ${g.judge === 'claude' ? 1 : 2}) ${d}`)).join('\n'));
            const text = await new Promise((done) => {
                const child = spawn('claude', ['-p', PROMPT, '--output-format', 'json', '--json-schema', JSON.stringify(SCHEMA), '--dangerously-skip-permissions', '--setting-sources', 'project', '--strict-mcp-config', '--no-session-persistence', '--model', arg('claude-model', 'opus')], { cwd: room, stdio: ['ignore', 'pipe', 'ignore'] });
                let so = '';
                child.stdout.on('data', (d) => (so += d));
                child.on('close', () => done(so));
            });
            try {
                const res = JSON.parse(text.slice(text.indexOf('{'), text.lastIndexOf('}') + 1));
                const v = res.structured_output ?? JSON.parse(res.result);
                const hay = flat(`${trace}\n${eyes}`);
                for (const d of v.difetti) d.sostenuto = ['mai_controllato', 'non_si_capisce'].includes(d.consapevolezza) || (d.citazione.trim().length >= 15 && hay.includes(flat(d.citazione)));
                writeFileSync(join(out, `${r.key}.json`), JSON.stringify({ task: r.task, config: r.config, rep: r.rep, ...v }, null, 2));
                console.log(`${r.key}: ${v.difetti.length} difetti, ${v.difetti.filter((d) => !d.sostenuto).length} senza citazione valida`);
            } catch (error) {
                console.log(`${r.key}: FALLITO ${error.message} ${text.slice(0, 200)}`);
            }
        }
    }));
}
summary();
