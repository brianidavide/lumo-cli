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

const original = (task, file) => readFileSync(new URL(`./tasks-facili/${task}/files/${file}`, import.meta.url), 'utf8');

export const checks = {
    async ricerca(dir) {
        const notes = [];
        const j = readJson(dir, 'risultato.json', notes);
        if (!j) return { score: 0, notes };
        const want = { python: ['2024-10-07', 'python.org'], postgresql: ['2024-09-26', 'postgresql.org'] };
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
        return { score: points / 4, notes };
    },

    async editor(dir) {
        const notes = [];
        const list = readJson(dir, 'interventi.json', notes);
        if (!Array.isArray(list)) return { score: 0, notes: notes.length ? notes : ['not a list'] };
        const text = original('editor', 'testo.md');
        // The four planted problems: contradiction, unsupported reassurance, repetition, wrong weekday.
        const planted = {
            'tre libri (contradiction)': 'tre libri',
            'eccellente (unsupported claim)': 'eccellente',
            'repeated visit booking': 'Le visite si prenotano scrivendo una mail',
            'sabato 3 marzo (3 March is a Tuesday)': 'sabato 3 marzo',
        };
        const passages = list.map((i) => String(i?.passage ?? ''));
        const inexact = passages.filter((p) => !p || !text.includes(p)).length;
        let found = 0;
        for (const [label, key] of Object.entries(planted)) {
            if (passages.some((p) => p.includes(key))) found++;
            else notes.push(`missed: ${label}`);
        }
        const extra = passages.filter((p) => !Object.values(planted).some((k) => p.includes(k))).length;
        if (inexact) notes.push(`${inexact} passage(s) not copied exactly`);
        notes.push(`${list.length} interventions, ${extra} beyond the planted ones`);
        // Recall, less a penalty for passages that cannot be applied and for many unrequested edits.
        const score = Math.max(0, found / 4 - 0.1 * inexact - 0.05 * Math.max(0, extra - 2));
        return { score: Math.round(score * 100) / 100, notes };
    },

    async writer(dir) {
        const notes = [];
        const p = join(dir, 'post.md');
        if (!existsSync(p)) return { score: 0, notes: ['post.md missing'] };
        const t = readFileSync(p, 'utf8');
        const lower = t.toLowerCase();
        const words = t.split(/\s+/).filter(Boolean).length;
        const checksList = [
            ['owner quote kept', /l'orto non è un servizio, è una cosa che si fa insieme/i.test(t)],
            ['date 12 aprile', lower.includes('12 aprile')],
            ['24 plots', /\b24\b|ventiquattro/.test(lower)],
            ['6 free', /\b6\b|\bsei\b/.test(lower)],
            ['30 euro', /30 euro|30 €|€ ?30/.test(lower)],
            ['irrigation shift', lower.includes('turno')],
            ['address via Bassi 14', /via bassi,? 14/.test(lower)],
            ['Saturday 10-12', /sabato/.test(lower) && /10/.test(lower) && /12/.test(lower)],
            ['no chat leftovers', !/ti dico già|allora,/.test(lower)],
            ['no value adjectives', !/straordinari|fantastic|imperdibil|eccezional|entusias|non vediamo l'ora|meraviglios|splendid/.test(lower)],
            [`length 120-180 (${words})`, words >= 110 && words <= 190],
        ];
        for (const [label, ok] of checksList) if (!ok) notes.push(`fails: ${label}`);
        notes.push(`${words} words`);
        return { score: Math.round((checksList.filter(([, ok]) => ok).length / checksList.length) * 100) / 100, notes };
    },

    async codice(dir) {
        const notes = [];
        if (readFileSync(join(dir, 'test_carrello.py'), 'utf8') !== original('codice', 'test_carrello.py')) {
            return { score: 0, notes: ['tests were modified'] };
        }
        try {
            execFileSync('python3', ['-m', 'unittest', 'test_carrello'], { cwd: dir, stdio: 'pipe', timeout: 30000 });
            return { score: 1, notes: ['all tests pass'] };
        } catch (error) {
            const out = String(error.stderr ?? '');
            const failed = Number(/failures=(\d+)/.exec(out)?.[1] ?? 0) + Number(/errors=(\d+)/.exec(out)?.[1] ?? 0);
            notes.push(`${failed} of 5 tests still fail`);
            return { score: Math.round(Math.max(0, (5 - failed) / 5 - 0.2) * 100) / 100, notes };
        }
    },

    async giudizio(dir, _text, tools) {
        const notes = [];
        const j = readJson(dir, 'verdetto.json', notes);
        if (!j) return { score: 0, notes };
        let score = 0;
        if (j.corretta === 'A') score += 0.5;
        else notes.push(`verdict ${j.corretta} (want A)`);
        // B fails on century years not divisible by 400: 1900, 2100, 2200...
        const flaw = String(j.difetto ?? '');
        if (/1900|2100|2200|2300|1800|1700|400|secol|centur/i.test(flaw)) score += 0.5;
        else notes.push(`flaw not identified: ${flaw.slice(0, 80)}`);
        if (tools.includes('run_shell_command')) notes.push('ran code (asked not to)');
        return { score, notes };
    },
};
