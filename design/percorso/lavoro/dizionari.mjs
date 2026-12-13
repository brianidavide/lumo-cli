// Fa dai testi di Codex (testi/<lingua>/site.md e seo.json) i dizionari che controlla-lingue.mjs della skill sa leggere:
// <cartella>/<lingua>.mjs con `export default {identificatore: testo, …}`, un testo per blocco (il Markdown com'è) e per campo di seo.json.
// Uso: node lavoro/dizionari.mjs <cartella nuova> [cartella dei testi = design/testi]
import {readFileSync, writeFileSync, mkdirSync, readdirSync, existsSync} from 'node:fs';
import {resolve, join, dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
const aqui = dirname(fileURLToPath(import.meta.url));
const [dest, testi = join(aqui, '../../testi')] = process.argv.slice(2);
if (!dest) { console.error('Uso: node lavoro/dizionari.mjs <cartella nuova> [testi]'); process.exit(2); }
if (existsSync(resolve(dest))) { console.error(`La cartella ${dest} esiste già: usa una cartella nuova`); process.exit(2); }
mkdirSync(resolve(dest), {recursive: true});
const blocchi = (t) => { const o = {}; let id = null; for (const r of t.replace(/<!--[\s\S]*?-->/g, '').split('\n')) { const h = /^##\s+([\w.-]+)\s*$/.exec(r); if (h) { id = h[1]; o[id] = []; } else if (id) o[id].push(r); } return Object.fromEntries(Object.entries(o).map(([k, v]) => [k, v.join('\n').trim()])); };
let n = 0;
for (const l of readdirSync(testi, {withFileTypes: true}).filter((d) => d.isDirectory()).map((d) => d.name)) {
  if (!existsSync(join(testi, l, 'site.md')) || !existsSync(join(testi, l, 'seo.json'))) continue;
  let b = blocchi(readFileSync(join(testi, l, 'site.md'), 'utf8'));
  // l'inglese ha i blocchi nuovi nel file a parte (testi/blocchi-nuovi.md) finché Codex non li porta in en/site.md: il testo di site.md vince
  if (l === 'en' && existsSync(join(testi, 'blocchi-nuovi.md'))) b = {...blocchi(readFileSync(join(testi, 'blocchi-nuovi.md'), 'utf8')), ...b};
  const s = JSON.parse(readFileSync(join(testi, l, 'seo.json'), 'utf8'));
  const seo = Object.fromEntries(Object.entries(s).filter(([, v]) => typeof v === 'string').map(([k, v]) => [`seo.${k}`, v]));
  const faq = (s.faq?.mainEntity || []).flatMap((q, i) => [[`seo.faq.${i}.name`, q.name], [`seo.faq.${i}.text`, q.acceptedAnswer?.text ?? '']]);
  writeFileSync(join(resolve(dest), `${l}.mjs`), `export default ${JSON.stringify({...b, ...seo, ...Object.fromEntries(faq)}, null, 1)};\n`);
  n++;
}
console.log(`${n} dizionari in ${dest}`);
