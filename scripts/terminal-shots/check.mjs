#!/usr/bin/env node
/**
 * Checks on the transcripts (<scenario>-<cols>-tutto.txt, and -tutto.cells.json with how each line is painted)
 * that make-shots.mjs writes: what a person would see must be there, and the one-line things must stay one
 * line. Each rule comes from a defect found by looking at the pictures; each fails on the copy of the CLI
 * that had it.
 *
 *   node scripts/terminal-shots/check.mjs <folder with the -tutto.txt files>
 */
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const dir = process.argv[2];
if (!dir) {
    process.stderr.write('usage: check.mjs <folder>\n');
    process.exit(2);
}
let failures = 0;
const fail = (file, msg) => {
    failures++;
    process.stdout.write(`FAIL ${file}: ${msg}\n`);
};

// Palette colours of the Breeze theme the pictures use: SGR 31 is 1, 33 is 3, 36 is 6 (14 bright).
const RED = [1, 9];
const YELLOW = [3, 11];
const CYAN = [6, 14];

/** Display width: CJK and wide emoji count two. */
const dw = (text) => [...text].reduce((w, ch) => w + (/[ᄀ-ᅟ⺀-꓏가-힣豈-﫿＀-｠]|\p{Extended_Pictographic}/u.test(ch) ? 2 : 1), 0);
/** The display columns where the column bars stand on a line. */
const barsOf = (line) => [...line].reduce((acc, ch, i) => (ch === '│' ? [...acc, dw(line.slice(0, i))] : acc), []);

for (const file of readdirSync(dir).filter((f) => f.endsWith('-tutto.txt')).sort()) {
    const m = /^(.+)-(\d+)-tutto\.txt$/.exec(file);
    const [, scenario, colsText] = m;
    const cols = Number(colsText);
    const text = readFileSync(join(dir, file), 'utf8');
    const lines = text.split('\n');
    const cellsFile = join(dir, file.replace('.txt', '.cells.json'));
    const cells = existsSync(cellsFile) ? JSON.parse(readFileSync(cellsFile, 'utf8')) : [];
    const flat = text.replace(/\s+/g, ' '); // line breaks and indentation of a wrapped command do not count
    const has = (s) => flat.includes(s);
    const need = (s, why) => has(s) || fail(file, `missing "${s}" (${why})`);
    const count = (s) => flat.split(s).length - 1;
    const lineIndex = (re) => lines.findIndex((l) => re.test(l));
    const paint = (re, why) => {
        const i = lineIndex(re);
        if (i < 0) {
            fail(file, `no line matches ${re} (${why})`);
            return undefined;
        }
        return cells[i];
    };
    const before = failures;

    // One-line things stay one line: the tool line, the sub-agent's tool line, the question.
    for (const l of lines) {
        if (/^(●|◆|  ↳) /.test(l) && l.length > cols - 1) fail(file, `a tool line runs past the width (${l.length} > ${cols - 1}): ${l.slice(0, 60)}…`);
        if (/^\? Allow /.test(l) && l.length > cols) fail(file, `the question is longer than the screen (${l.length} > ${cols}): ${l.slice(0, 60)}…`);
        if (/^ {2}\[y\]es/.test(l) && l.length > cols) fail(file, `the choices are longer than the screen: ${l}`);
    }
    // The question never repeats the command.
    for (const l of lines) if (/^\? Allow /.test(l) && /(for [a-z]+ in |curl |xargs|wc -l)/.test(l)) fail(file, `the question repeats the command: ${l.slice(0, 80)}…`);
    // Nothing is erased: the last prompt is under the answer, with its rule.
    if (scenario !== 'f-print' && scenario !== 'g-update' && !/─{10,}\n› \/exit/.test(text)) fail(file, 'the rule above the last prompt is gone (output erased by the prompt)');
    // Tables are drawn: no separator row (|---|) is shown.
    for (const l of lines) if (/^\s*\|[\s:|-]*-{2,}[\s:|-]*$/.test(l)) fail(file, `a table separator row is shown: ${l}`);
    // No JSON of a tool's arguments on a tool line.
    for (const l of lines) if (/^(●|◆|  ↳) /.test(l) && /\{"[a-z_]+":/.test(l)) fail(file, `a tool line shows raw JSON: ${l.slice(0, 80)}`);

    if (scenario === 'a-pensiero') {
        need('Da sistemare prima del rilascio', 'the answer');
        need('te le mostro prima di applicarle.', 'the answer to the end');
        // 9: a blank line between what was typed and the start of the thinking.
        // (the typed line may take two rows: readline breaks it itself, so look from the thinking up)
        const t = lineIndex(/^✻ thinking/);
        const p = lineIndex(/^› Controlla la configurazione/);
        if (t < 2 || p < 0 || p >= t - 1 || lines[t - 1] !== '' || lines[t - 2] === '') fail(file, 'no blank line between the typed prompt and "✻ thinking"');
        // 1: the text after the closing ``` is text again, not painted as code.
        // The table is drawn: header, rule, no marks.
        if (lineIndex(/^Host +│ +Stato +│ +Problema principale$/) < 0) fail(file, 'the table is not drawn (no "Host │ Stato │ Problema principale" header)');
        if (lineIndex(/^─+┼─+┼─+$/) < 0) fail(file, 'the table has no rule under its header');
        if (has('`www.example.test`') || lines.some((l) => /^\| /.test(l))) fail(file, 'the table still shows its Markdown');
        const last = paint(/Se vuoi, preparo le modifiche/, 'the sentence after the code block');
        if (last && last.fg.some((f) => CYAN.includes(f))) fail(file, 'the text after the code block is still painted as code');
    }
    if (scenario === 'b-ask') {
        need('Controllo anche i file sorgente per vedere dove sono impostati timeout e tentativi.', 'the text before the second command (erased by a stale prompt)');
        need('Va bene, salto il secondo controllo', 'the text before the edit');
        need('quella parte resta da rifare con la rete vera.', 'the last answer');
        if (count('? Allow ') !== 3) fail(file, `expected 3 questions, found ${count('? Allow ')}`);
        if (count('(sends data to the network)') !== 1) fail(file, 'the risk reason is not shown exactly once');
        // The whole risky command is readable once: its end appears once (the tool line is cut before it).
        if (count('grep -i -E "access-control|HTTP/"; done') !== 1) fail(file, `the end of the long command should appear once, found ${count('grep -i -E "access-control|HTTP/"; done')}`);
        if (count('--resolve "$h:9:127.0.0.1" --max-time 3 -H "Origin: https://evil.example" "https://$h:9/" | head -20') !== 1) fail(file, 'the middle of the long command should appear once');
        // 4: a compound command is read line by line, at && | and after ;.
        if (lineIndex(/^ {4,}&& for h in cms\.example\.test/) < 0) fail(file, 'the command does not start a line at "&& for h in …"');
        if (lineIndex(/^ {4,}\| head -20;$/) < 0) fail(file, 'the command does not start a line at "| head -20;"');
        if (lineIndex(/^ {4}done$/) < 0 || lineIndex(/^ {4}do echo "=== \$h CORS\/methods ===";$/) < 0) fail(file, 'the do ... done of the loop is not on lines of its own');
        // 6: "no" is the person's choice: dim, not red, and not the error sentence.
        need('not run (you said no)', 'the refused command');
        if (has('The user denied this action')) fail(file, 'the refusal is still shown as the error sentence');
        const no = paint(/not run \(you said no\)/, 'the refused command');
        if (no && (no.fg.some((f) => RED.includes(f)) || !no.dim)) fail(file, 'the refusal is not dim, or it is red');
    }
    if (scenario === 'c-yolo') {
        need('Vuoi il resto in un file?', 'the last answer');
        if (count('? Allow ') !== 0) fail(file, 'yolo asked something');
        // 2: the notice is seen (yellow, marked) and the whole command is under the cut tool line.
        need('⎿ ! yolo: not asked (sends data to the network)', 'the yolo notice, marked');
        const y = paint(/! yolo: not asked/, 'the yolo notice');
        if (y && !y.fg.some((f) => YELLOW.includes(f))) fail(file, 'the yolo notice is not yellow');
        if (count('non risponde (porta 9 chiusa) | – | – |"') !== 1) fail(file, 'the end of the command that ran should be shown once, under the cut tool line');
        if (lineIndex(/^ {4,}&& |^ {4,}\|\| echo/) < 0) fail(file, 'the command that ran is not shown line by line');
        // The table in the answer is drawn.
        if (lineIndex(/^# +│ +Host +│ +Origine$/) < 0) fail(file, 'the table of the answer is not drawn');
        // 3: a tool with no special line shows what it was asked, not JSON.
        need('● search_sessions timeout', 'a tool without its own line');
    }
    if (scenario === 'd-subagente') {
        need('se è troppo, abbassa retries.', 'the last line of the answer (erased by a stale prompt)');
        need('Allow this command from revisore', 'the sub-agent question names the agent');
        if (count('| head -20 && echo "controllo finito senza errori"') !== 1) fail(file, 'the end of the sub-agent command should appear once');
        // 3: delegate says what is handed over.
        need('● delegate · Revisione configurazione', 'the delegate line');
        // 10: the report is drawn, not shown with its Markdown marks.
        need('Relazione', 'the sub-agent report');
        if (/\*\*Relazione\*\*|`timeoutMs`/.test(text)) fail(file, 'the sub-agent report still shows its Markdown marks');
    }
    if (scenario === 'h-tabelle') {
        if (/`|\*\*/.test(text)) fail(file, 'Markdown marks (** or backticks) are still shown');
        // 1: a table drawn with alignments and a wide (CJK) cell, columns aligned by visible width.
        const head = lineIndex(/^Host +│ +Stato +│ +Problema principale$/);
        if (head < 0) fail(file, 'table 1 is not drawn');
        else {
            const cjk = lines.find((l) => l.startsWith('日本語.example.test'));
            if (!cjk || JSON.stringify(barsOf(cjk)) !== JSON.stringify(barsOf(lines[head]))) fail(file, 'the CJK row is not aligned with the header');
            if (!/^─+┼─+┼─+$/.test(lines[head + 1] ?? '')) fail(file, 'table 1 has no rule under its header');
        }
        // 2: a table wider than the line: cells wrap between words, columns stay aligned, nothing is wider than the screen.
        const wide = lineIndex(/^Controllo +│ +Esito +│ +Dettaglio/);
        if (wide < 0) fail(file, 'table 2 is not drawn as a grid');
        else {
            const rows = lines.slice(wide, wide + 14).filter((l) => l.includes('│'));
            for (const r of rows) {
                if (dw(r) > cols - 1) fail(file, `a table line is wider than the screen (${dw(r)}): ${r.slice(0, 50)}`);
                if (barsOf(r).length > 3) fail(file, 'a table line has more column bars than the table has columns');
            }
        }
        need('Strict-Transport-Security', 'a long word of a cell is whole');
        // 3: many columns: cards at 80, a grid at 120.
        if (cols <= 100) {
            if (lineIndex(/^• Intestazioni$/) < 0 || lineIndex(/^ {2}Sviluppo: Presenti$/) < 0) fail(file, 'table 3 should be cards at this width');
        } else if (lineIndex(/^Controllo +│ +Sviluppo +│ +Collaudo +│ +Produzione/) < 0) fail(file, 'table 3 should be a grid at this width');
        // A line that starts with | and is not a table stays as written; the text after it wraps as usual.
        need('| non | è una tabella', 'a line that is not a table');
        need('poi testo normale', 'the text after it');
        // A table at the very end with no line break after it.
        if (lineIndex(/^Fine +│ +Valore$/) < 0 || lineIndex(/^ultima +│ +riga$/) < 0) fail(file, 'the last table (no final line break) is not drawn');
    }
    if (scenario === 'f-print') {
        need('? Allow this command? [y/N]: y', 'the question of -p, on one line');
        need('con 7 righe.', 'the answer');
        if (count('| head -20 && echo "controllo finito senza errori"') !== 1) fail(file, 'the end of the command should appear once');
        if (lines[0] === '') fail(file, 'one-shot output starts with a blank line');
    }
    if (scenario === 'g-update') {
        // The update notice comes once, at the start, not after every reply.
        const n = count('is available (you have');
        if (n !== 1) fail(file, `the update notice should appear once in a session of two replies, found ${n}`);
        need('Dimmi pure cosa devo fare.', 'the first answer');
        need('ecco la seconda risposta.', 'the second answer');
    }
    process.stdout.write(`${failures === before ? 'ok  ' : 'FAIL'} ${file}\n`);
}
process.exit(failures ? 1 : 0);
