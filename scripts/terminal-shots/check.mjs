#!/usr/bin/env node
/**
 * Checks on the transcripts (<scenario>-<cols>-tutto.txt) that make-shots.mjs writes: what a person would
 * see must be there, and the one-line things must stay one line. Each rule comes from a defect found by
 * looking at the pictures; each fails on the copy of the CLI that had it.
 *
 *   node scripts/terminal-shots/check.mjs <folder with the -tutto.txt files>
 */
import { readdirSync, readFileSync } from 'node:fs';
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

for (const file of readdirSync(dir).filter((f) => f.endsWith('-tutto.txt')).sort()) {
    const m = /^(.+)-(\d+)-tutto\.txt$/.exec(file);
    const [, scenario, colsText] = m;
    const cols = Number(colsText);
    const text = readFileSync(join(dir, file), 'utf8');
    const lines = text.split('\n');
    const flat = text.replace(/\s+/g, ' '); // line breaks and indentation of a wrapped command do not count
    const has = (s) => flat.includes(s);
    const need = (s, why) => has(s) || fail(file, `missing "${s}" (${why})`);
    const count = (s) => flat.split(s).length - 1;
    let ok = failures;

    // One-line things stay one line: the tool line, the sub-agent's tool line, the question.
    for (const l of lines) {
        if (/^(●|◆|  ↳) /.test(l) && l.length > cols - 1) fail(file, `a tool line runs past the width (${l.length} > ${cols - 1}): ${l.slice(0, 60)}…`);
        if (/^\? Allow /.test(l) && l.length > cols) fail(file, `the question is longer than the screen (${l.length} > ${cols}): ${l.slice(0, 60)}…`);
        if (/^ {2}\[y\]es/.test(l) && l.length > cols) fail(file, `the choices are longer than the screen: ${l}`);
    }
    // The question never repeats the command.
    for (const l of lines) if (/^\? Allow /.test(l) && /(for [a-z]+ in |curl |xargs|wc -l)/.test(l)) fail(file, `the question repeats the command: ${l.slice(0, 80)}…`);
    // Nothing is erased: the last prompt is under the answer, with its rule.
    if (scenario !== 'f-print' && !/─{10,}\n› \/exit/.test(text)) fail(file, 'the rule above the last prompt is gone (output erased by the prompt)');

    if (scenario === 'a-pensiero') {
        need('Da sistemare prima del rilascio', 'the answer');
        need('te le mostro prima di applicarle.', 'the answer to the end');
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
    }
    if (scenario === 'c-yolo') {
        need('yolo: not asked (sends data to the network)', 'the yolo notice');
        need('Vuoi il resto in un file?', 'the last answer');
        if (count('? Allow ') !== 0) fail(file, 'yolo asked something');
    }
    if (scenario === 'd-subagente') {
        need('se è troppo, abbassa retries.', 'the last line of the answer (erased by a stale prompt)');
        need('Allow this command from revisore', 'the sub-agent question names the agent');
        if (count('| head -20 && echo "controllo finito senza errori"') !== 1) fail(file, 'the end of the sub-agent command should appear once');
    }
    if (scenario === 'f-print') {
        need('? Allow this command? [y/N]: y', 'the question of -p, on one line');
        need('con 7 righe.', 'the answer');
        if (count('| head -20 && echo "controllo finito senza errori"') !== 1) fail(file, 'the end of the command should appear once');
    }
    process.stdout.write(`${failures === ok ? 'ok  ' : 'FAIL'} ${file}\n`);
}
process.exit(failures ? 1 : 0);
