#!/usr/bin/env node
// La release cambia la versione del sito (versione-sito.mjs, pages.yml) ma non quella che il benchmark ha provato (incarico 22).
// Copia il sito in una cartella nuova, lo porta a una versione futura e verifica che: il sito dica la nuova versione dove deve (marchio, <meta>, JSON-LD, link al tag, riga
// «lumo-cli v…» dello stato); la versione provata resti quella dei dati (classifica in ogni lingua, riga dell'agente in llms.txt, benchmark.json); controlla-sito passi ancora.
// Uso: node lavoro/controprova-versione.mjs <cartella nuova> [sito = site/] [versione futura = 9.9.9]
import {cpSync, readFileSync, existsSync, readdirSync} from 'node:fs';
import {spawnSync} from 'node:child_process';
import {resolve, join, dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
const aqui = dirname(fileURLToPath(import.meta.url));
const [dest, sorgente = join(aqui, '../../../site'), futura = '9.9.9'] = process.argv.slice(2);
if (!dest) { console.error('Uso: node lavoro/controprova-versione.mjs <cartella nuova> [sito] [versione]'); process.exit(2); }
if (existsSync(resolve(dest))) { console.error(`La cartella ${dest} esiste già: usa una cartella nuova per ogni corsa`); process.exit(2); }
cpSync(resolve(sorgente), resolve(dest), {recursive: true});
const r = spawnSync('node', [join(aqui, 'versione-sito.mjs'), resolve(dest), futura], {encoding: 'utf8'});
console.log(r.stdout.trim());
const banco = JSON.parse(readFileSync(join(resolve(dest), 'assets/benchmark.json'), 'utf8'));
const provata = banco.agents.find((a) => a.key === 'lumo-cli').version;
const lingue = ['', ...readdirSync(resolve(dest), {withFileTypes: true}).filter((e) => e.isDirectory() && /^[a-z]{2}$/.test(e.name)).map((e) => `${e.name}/`)];
let no = 0;
const q = (nome, vero, d = '') => { if (!vero) { no++; console.log(`NO  ${nome}${d ? ' — ' + d : ''}`); } };
q('benchmark.json non è cambiato', provata === JSON.parse(readFileSync(join(resolve(sorgente), 'assets/benchmark.json'), 'utf8')).agents.find((a) => a.key === 'lumo-cli').version);
for (const l of lingue) {
  const h = readFileSync(join(resolve(dest), l, 'index.html'), 'utf8');
  const t = readFileSync(join(resolve(dest), l, 'llms.txt'), 'utf8');
  q(`${l || 'en/'}: il sito dice la versione nuova (<meta>, JSON-LD, marchio)`, h.includes(`<meta name="lumo-cli-version" content="${futura}">`) && h.includes(`"softwareVersion":"${futura}"`) && h.includes(`aria-label="lumo-cli v${futura}"`));
  q(`${l || 'en/'}: la classifica dice la versione provata, non la nuova`, h.includes(`<span class="classifica__versione">${provata}</span>`) && !h.includes(`<span class="classifica__versione">${futura}</span>`));
  q(`${l || 'en/'}: llms.txt: riga dello stato con la versione nuova, riga dell'agente con la provata`, t.includes(`- lumo-cli v${futura} · `) && t.includes(`- lumo-cli ${provata} (`) && !t.includes(`- lumo-cli ${futura} (`));
}
const c = spawnSync('node', [join(aqui, 'controlla-sito.mjs'), resolve(dest)], {encoding: 'utf8'});
q('controlla-sito passa sul sito portato alla versione nuova', c.status === 0, c.stdout.split('\n').filter((x) => x.startsWith('NO')).slice(0, 3).join(' | '));
console.log(no ? `\n${no} controlli non passano` : `\nControprova della versione: sito a ${futura}, provata ${provata}: tutto a posto in ${lingue.length} lingue`);
process.exit(no ? 1 : 0);
