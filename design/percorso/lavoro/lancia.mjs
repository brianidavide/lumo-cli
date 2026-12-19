// Lancia uno strumento della skill con la cartella del percorso servita su una porta libera di questa macchina (in primo
// piano, senza processi che restano). Uso: node lavoro/lancia.mjs <strumento.mjs> [argomenti dello strumento]
// L'indirizzo è in METODO_BASE (letto da metodo.config.mjs); {BASE} negli argomenti diventa quell'indirizzo. Il server si chiude quando lo strumento finisce.
import {resolve, dirname} from 'node:path';
import {fileURLToPath, pathToFileURL} from 'node:url';
const aqui = dirname(fileURLToPath(import.meta.url));
const SKILL = '/home/dev/.claude/plugins/cache/swissknife/swissknife/0.56.2/skills/design-system-generator/scripts';
const {servi} = await import(pathToFileURL(`${SKILL}/lib/servi.mjs`).href);
const radice = process.env.METODO_RADICE ? resolve(process.env.METODO_RADICE) : resolve(aqui, '..'); // METODO_RADICE: provare un'altra cartella (il sito costruito) con gli stessi strumenti
const s = await servi(radice, {fresco: true});
process.env.METODO_BASE = `http://127.0.0.1:${s.address().port}/`;
const [strumento, ...resto] = process.argv.slice(2);
const file = strumento.includes('/') ? resolve(strumento) : `${SKILL}/${strumento}`;
process.argv = [process.argv[0], file, ...resto.map((x) => x.replaceAll('{BASE}', process.env.METODO_BASE))];
try { await import(pathToFileURL(file).href); } finally { setTimeout(() => s.close(), 50); }
