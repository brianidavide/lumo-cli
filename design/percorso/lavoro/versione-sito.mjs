#!/usr/bin/env node
// Mette nel sito già costruito la versione di lumo-cli data (marchio, terminale, dati strutturati, link
// a GitHub del tag). La versione che il sito porta ora è nel <meta name="lumo-cli-version"> delle pagine.
// La usa pages.yml dopo ogni release, così il sito segue l'ultima versione senza rifare la build:
//   node design/percorso/lavoro/versione-sito.mjs site 0.16.1
// Senza versione la legge da package.json. Esce con 1 se il sito non dice che versione porta.
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const VALIDA = /^\d+\.\d+\.\d+$/;

/** Sostituisce la versione `vecchia` con `nuova` in ogni file di testo sotto `dir`; restituisce {file, sostituzioni}. */
export function sostituisciVersione(dir, vecchia, nuova) {
  // La versione vecchia come numero intero: non dentro un numero più lungo (10.12.0, 0.12.01).
  const cerca = new RegExp(`(?<![\\d.])${vecchia.replaceAll('.', '\\.')}(?!\\d|\\.\\d)`, 'g');
  const tutti = (d) => readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? tutti(join(d, e.name)) : [join(d, e.name)]));
  let file = 0, sostituzioni = 0;
  if (vecchia === nuova) return { file, sostituzioni };
  for (const f of tutti(dir).filter((f) => /\.(html|txt|xml|json)$/.test(f))) {
    const prima = readFileSync(f, 'utf8');
    let n = 0;
    const dopo = prima.replace(cerca, () => (n++, nuova));
    if (n) {
      writeFileSync(f, dopo);
      file++;
      sostituzioni += n;
    }
  }
  return { file, sostituzioni };
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const [dir = 'site', data] = process.argv.slice(2);
  const nuova = (data ?? JSON.parse(readFileSync('package.json', 'utf8')).version).replace(/^v/, '');
  if (!VALIDA.test(nuova)) {
    console.error(`versione non valida: "${nuova}"`);
    process.exit(1);
  }
  const radice = resolve(dir);
  const vecchia = /<meta name="lumo-cli-version" content="(\d+\.\d+\.\d+)">/.exec(readFileSync(join(radice, 'index.html'), 'utf8'))?.[1];
  if (!vecchia) {
    console.error(`${join(radice, 'index.html')}: manca <meta name="lumo-cli-version">`);
    process.exit(1);
  }
  const { file, sostituzioni } = sostituisciVersione(radice, vecchia, nuova);
  console.log(vecchia === nuova ? `il sito porta già la versione ${nuova}` : `versione del sito: ${vecchia} → ${nuova} (${sostituzioni} sostituzioni in ${file} file)`);
}
