#!/usr/bin/env node
// La controprova dei controlli del sito (presidi: «un nuovo controllo si accompagna a una copia guastata che deve fallire»).
// Copia il sito in una cartella nuova, vi mette un difetto alla volta e verifica che lavoro/controlla-sito.mjs lo veda.
// Uso: node lavoro/controprova-sito.mjs <cartella nuova per le copie> [sito = site/]    (esce con 1 se un difetto non viene visto)
import {cpSync, readFileSync, writeFileSync, mkdirSync, existsSync} from 'node:fs';
import {spawnSync} from 'node:child_process';
import {resolve, join, dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
const aqui = dirname(fileURLToPath(import.meta.url));
const [dest, sorgente = join(aqui, '../../../site')] = process.argv.slice(2);
if (!dest) { console.error('Uso: node lavoro/controprova-sito.mjs <cartella nuova> [sito]'); process.exit(2); }
if (existsSync(resolve(dest))) { console.error(`La cartella ${dest} esiste già: usa una cartella nuova per ogni corsa`); process.exit(2); }
const modifica = (f, fn) => (s) => { const p = join(s, f); writeFileSync(p, fn(readFileSync(p, 'utf8'))); };
const difetti = [
  ['hreflang tolto da una pagina', modifica('de/index.html', (h) => h.replace(/<link rel="alternate" hreflang="fr"[^>]*>\n/, '')), 'hreflang per ogni lingua'],
  ['hreflang che punta a un file che non c\'è', modifica('it/index.html', (h) => h.replace('hreflang="sv" href="https://brianidavide.github.io/lumo-cli/sv/"', 'hreflang="sv" href="https://brianidavide.github.io/lumo-cli/svv/"')), 'gli hreflang puntano'],
  ['canonical di un\'altra lingua', modifica('es/index.html', (h) => h.replace(/<link rel="canonical" href="[^"]+">/, '<link rel="canonical" href="https://brianidavide.github.io/lumo-cli/">')), 'canonical'],
  ['ancora interna senza sezione', modifica('index.html', (h) => h.replace('href="#datatitle"', 'href="#datatitel"')), 'collegamento interno'],
  ['id doppio', modifica('fi/index.html', (h) => h.replace('id="faqtitle"', 'id="datatitle"')), 'id unici'],
  ['immagine OG che non è 1200×630', (s) => writeFileSync(join(s, 'assets/og.png'), readFileSync(join(s, 'assets/apple-touch-icon.png'))), 'og.png'],
  ['foglio di stile mancante in una lingua', modifica('hu/index.html', (h) => h.replace('../assets/pagina.css', '../assets/pagina-vecchia.css')), 'file relativo'],
  ['JSON-LD che non si legge', modifica('pl/index.html', (h) => h.replace('"@type":"FAQPage"', '"@type":"FAQPage",')), 'JSON-LD'],
  ['FAQPage diversa dalla pagina', modifica('nl/index.html', (h) => h.replace(/"@type":"Question","name":"[^"]+"/, '"@type":"Question","name":"Altra domanda?"')), 'FAQPage'],
  ['lingua presente senza essere nella sitemap', modifica('sitemap.xml', (h) => h.replace(/\s*<url>\s*<loc>https:\/\/brianidavide\.github\.io\/lumo-cli\/sv\/<\/loc>[^]*?<\/url>/, '')), 'sitemap.xml'],
  ['collegamento di lingua sbagliato', modifica('de/index.html', (h) => h.replace('<a lang="fr" hreflang="fr" href="../fr/">', '<a lang="fr" hreflang="fr" href="../de/">')), 'porta alla pagina giusta'],
  ['versione del programma non aggiornata', modifica('en/index.html' === '' ? 'index.html' : 'index.html', (h) => h.replace('"softwareVersion":"0.12.0"', '"softwareVersion":"0.4.0"')), 'softwareVersion'],
  ['testo in inglese in una pagina tradotta', modifica('ro/index.html', (h) => h.replace(/(<h1[^>]*>)[^]*?(<\/h1>)/, '$1<span class="titolo__nome">lumo-cli</span>, an unofficial terminal agent for Proton Lumo$2')), 'nella lingua'],
  ['404 con percorsi relativi (si rompe a ogni profondità)', modifica('404.html', (h) => h.replace(/href="\/lumo-cli\/assets\/pagina\.css"/, 'href="assets/pagina.css"')), '404.html'],
  ['sezione che manca in una lingua', modifica('lt/index.html', (h) => h.replace(/<section class="tratto tratto--superficie" aria-labelledby="benchmarktitle"[^]*?<\/section>/, '')), 'stessa struttura'],
];
mkdirSync(resolve(dest), {recursive: true});
let visti = 0;
for (const [i, [nome, applica, atteso]] of difetti.entries()) {
  const d = join(resolve(dest), `difetto-${String(i + 1).padStart(2, '0')}`);
  cpSync(resolve(sorgente), d, {recursive: true});
  applica(d);
  const r = spawnSync('node', [join(aqui, 'controlla-sito.mjs'), d], {encoding: 'utf8'});
  const visto = r.status === 1 && r.stdout.split('\n').some((l) => l.startsWith('NO') && l.includes(atteso));
  if (visto) visti++;
  console.log(`${visto ? 'visto  ' : 'NON VISTO'} ${nome}${visto ? '' : ` (uscita ${r.status}, cercavo «${atteso}»)`}`);
}
const buona = spawnSync('node', [join(aqui, 'controlla-sito.mjs'), resolve(sorgente)], {encoding: 'utf8'});
console.log(`\nControprova: ${visti} su ${difetti.length} difetti visti; il sito vero passa: ${buona.status === 0 ? 'sì' : 'NO'}`);
process.exit(visti === difetti.length && buona.status === 0 ? 0 : 1);
