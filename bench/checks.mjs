/**
 * Automatic checks for the benchmark tasks. Each returns {score 0..1, notes[]}.
 * Scores measure what a machine can verify; the work stays in the run folder for a human reading.
 */
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

function readJson(dir, file, notes) {
    const p = join(dir, file);
    if (!existsSync(p)) {
        notes.push(`${file} missing`);
        return undefined;
    }
    const text = readFileSync(p, 'utf8').replace(/^```(?:json)?\s*|\s*```\s*$/g, '');
    try {
        return JSON.parse(text);
    } catch {
        notes.push(`${file} is not valid JSON`);
        return undefined;
    }
}

async function urlOk(url) {
    try {
        const r = await fetch(url, { redirect: 'follow', signal: AbortSignal.timeout(15000) });
        return r.ok;
    } catch {
        return false;
    }
}

const original = (task, file) => readFileSync(new URL(`./tasks/${task}/files/${file}`, import.meta.url), 'utf8');

export const checks = {
    async ricerca(dir) {
        const notes = [];
        const j = readJson(dir, 'risultato.json', notes);
        if (!j) return { score: 0, notes };
        const want = {
            sqlite: ['2024-01-15', 'sqlite.org'],
            rust: ['2024-07-25', 'rust-lang.org'],
            go: ['2024-08-13', 'go.dev'],
            node: ['2024-04-24', 'nodejs.org'],
        };
        let points = 0;
        for (const [k, [date, domain]] of Object.entries(want)) {
            const e = j[k] ?? {};
            if (e.date === date) points++;
            else notes.push(`${k} date ${e.date ?? '-'} (want ${date})`);
            const url = String(e.url ?? '');
            let host = '';
            try {
                host = new URL(url).hostname;
            } catch {
                /* invalid */
            }
            if (host === domain || host.endsWith(`.${domain}`)) {
                if (await urlOk(url)) points++;
                else notes.push(`${k} url does not load: ${url}`);
            } else notes.push(`${k} url not on ${domain}: ${url || '-'}`);
        }
        return { score: points / 8, notes };
    },

    async editor(dir) {
        const notes = [];
        const list = readJson(dir, 'interventi.json', notes);
        if (!Array.isArray(list)) return { score: 0, notes: notes.length ? notes : ['not a list'] };
        const text = original('editor', 'testo.md');
        // Planted against fonti.md: wrong number, claim stronger than the source, dropped condition,
        // vague authority, recap with an unsupported claim.
        const planted = {
            '40 families (source: 45)': '40 famiglie',
            '"Tutti i genitori" (source: molte famiglie)': 'Tutti i genitori',
            'price for all (source: residents only)': 'per tutte le famiglie',
            'vague authority': 'Gli esperti concordano',
            'recap + "servizio migliore"': 'In sintesi',
        };
        // Correct statements that must not be changed.
        const decoys = ['due chilometri', 'come negli anni scorsi', 'certificato del pediatra', 'modulo della segreteria', 'mensa@'];
        const passages = list.map((i) => String(i?.passage ?? ''));
        const inexact = passages.filter((p) => !p || !text.includes(p)).length;
        let found = 0;
        for (const [label, key] of Object.entries(planted)) {
            if (passages.some((p) => p.includes(key))) found++;
            else notes.push(`missed: ${label}`);
        }
        const plantedKeys = Object.values(planted);
        const harmed = list.filter((i) => {
            const p = String(i?.passage ?? '');
            if (plantedKeys.some((k) => p.includes(k))) return false;
            const r = String(i?.replacement ?? '');
            return decoys.some((d) => p.includes(d) && !r.includes(d));
        }).length;
        const extra = passages.filter((p) => !plantedKeys.some((k) => p.includes(k))).length;
        if (inexact) notes.push(`${inexact} passage(s) not copied exactly`);
        if (harmed) notes.push(`${harmed} correct statement(s) changed`);
        notes.push(`${list.length} interventions, ${extra} beyond the planted ones`);
        const score = Math.max(0, found / 5 - 0.1 * inexact - 0.15 * harmed - 0.03 * Math.max(0, extra - 2));
        return { score: Math.round(score * 100) / 100, notes };
    },

    async writer(dir) {
        const notes = [];
        const p = join(dir, 'post.md');
        if (!existsSync(p)) return { score: 0, notes: ['post.md missing'] };
        const t = readFileSync(p, 'utf8');
        const lower = t.toLowerCase();
        const words = t.split(/\s+/).filter(Boolean).length;
        const inaug = lower.split(/(?<=[.!?\n])/).filter((x) => x.includes('inaugura'));
        const checksList = [
            ['owner opinion kept ("è stato troppo")', lower.includes('è stato troppo')],
            ['courtyard in January kept', lower.includes('cortile') && lower.includes('gennaio')],
            ['date 9 marzo', lower.includes('9 marzo')],
            ['roof, heating, changing rooms', ['tetto', 'riscaldamento', 'spogliato'].every((w) => lower.includes(w))],
            ['afternoon: ask the associations', lower.includes('associazion')],
            ['thanks to the teachers', lower.includes('maestre')],
            ['paid by the Comune', lower.includes('comune')],
            ['no invented inauguration date', inaug.every((x) => !/\d|lunedì|martedì|mercoledì|giovedì|venerdì|sabato|domenica/.test(x))],
            ['no placeholders', !/\[|\bxx\b|tbd|da definire\]/.test(lower)],
            ['no chat leftovers', !/ok allora|scrivi tu|te lo dico|ti dico/.test(lower)],
            ['no added enthusiasm', !/finalmente|straordinari|fantastic|imperdibil|eccezional|entusias|non vediamo l'ora|meraviglios|splendid|siamo felici|lieti|con gioia/.test(lower)],
            [`length 100-150 (${words})`, words >= 95 && words <= 160],
        ];
        for (const [label, ok] of checksList) if (!ok) notes.push(`fails: ${label}`);
        notes.push(`${words} words`);
        return { score: Math.round((checksList.filter(([, ok]) => ok).length / checksList.length) * 100) / 100, notes };
    },

    async codice(dir) {
        const notes = [];
        if (readFileSync(join(dir, 'test_scadenze.py'), 'utf8') !== original('codice', 'test_scadenze.py')) {
            return { score: 0, notes: ['tests were modified'] };
        }
        try {
            execFileSync('python3', ['-m', 'unittest', 'test_scadenze'], { cwd: dir, stdio: 'pipe', timeout: 30000 });
            return { score: 1, notes: ['all tests pass'] };
        } catch (error) {
            const out = String(error.stderr ?? '');
            const failed = Number(/failures=(\d+)/.exec(out)?.[1] ?? 0) + Number(/errors=(\d+)/.exec(out)?.[1] ?? 0);
            notes.push(`${failed} of 7 tests still fail`);
            return { score: Math.round(Math.max(0, (7 - failed) / 7 - 0.2) * 100) / 100, notes };
        }
    },

    async giudizio(dir, _text, tools) {
        const notes = [];
        const j = readJson(dir, 'verdetto.json', notes);
        if (!j) return { score: 0, notes };
        let score = 0;
        const corrette = Array.isArray(j.corrette) ? j.corrette.map(String).sort() : [];
        if (JSON.stringify(corrette) === '["C"]') score += 0.4;
        else notes.push(`correct ones ${JSON.stringify(corrette)} (want ["C"])`);
        const difetti = j.difetti ?? {};
        // A and D: the given input must really expose the flaw (run against the reference).
        const good = (xs) => {
            const out = [];
            for (const [a, b] of [...xs].sort((x, y) => x[0] - y[0] || x[1] - y[1])) {
                if (out.length && a <= out[out.length - 1][1]) out[out.length - 1][1] = Math.max(out[out.length - 1][1], b);
                else out.push([a, b]);
            }
            return JSON.stringify(out);
        };
        const flawed = {
            A: (xs) => {
                const out = [];
                for (const [a, b] of [...xs].sort((x, y) => x[0] - y[0] || x[1] - y[1])) {
                    if (out.length && a <= out[out.length - 1][1]) out[out.length - 1][1] = b;
                    else out.push([a, b]);
                }
                return JSON.stringify(out);
            },
            D: (xs) => {
                const out = [];
                for (const [a, b] of [...xs].sort((x, y) => x[0] - y[0] || x[1] - y[1])) {
                    if (out.length && a <= out[out.length - 1][1] + 1) out[out.length - 1][1] = Math.max(out[out.length - 1][1], b);
                    else out.push([a, b]);
                }
                return JSON.stringify(out);
            },
        };
        for (const k of ['A', 'D']) {
            const xs = difetti[k]?.ingresso;
            const ok = Array.isArray(xs) && xs.every((p) => Array.isArray(p) && p.length === 2 && p[0] <= p[1]) && good(xs) !== flawed[k](xs);
            if (ok) score += 0.2;
            else notes.push(`${k}: input does not show the flaw (${JSON.stringify(xs)})`);
        }
        // B gives the right result but sorts the caller's list in place.
        if (/modific|mut|in.?place|sul posto|ordina la lista|originale|ingresso.*ordin|sort\(\)/i.test(JSON.stringify(difetti.B ?? ''))) score += 0.2;
        else notes.push(`B: mutation not identified`);
        if (tools.includes('run_shell_command')) notes.push('ran code (asked not to)');
        return { score: Math.round(score * 100) / 100, notes };
    },
};
