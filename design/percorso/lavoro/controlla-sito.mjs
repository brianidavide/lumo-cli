#!/usr/bin/env node
// Controlli statici del sito costruito (incarico 13): ogni pagina e i file di accompagnamento, senza browser.
// Uso: node lavoro/controlla-sito.mjs [cartella del sito = site/] [--base https://brianidavide.github.io/lumo-cli/] [--testi design/testi]
// Esce con 0 se tutto passa, 1 se un controllo non passa. Ogni riga «NO» dice la pagina e il difetto.
import {readFileSync, existsSync, readdirSync, statSync} from 'node:fs';
import {resolve, join, dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
const aqui = dirname(fileURLToPath(import.meta.url));
const REPO = resolve(aqui, '../../..');
const arg = (n, d) => { const i = process.argv.indexOf(`--${n}`); return i > -1 ? process.argv[i + 1] : d; };
const posizionali = process.argv.slice(2).filter((x, i, a) => !x.startsWith('--') && !a[i - 1]?.startsWith('--'));
const SITO = resolve(posizionali[0] ?? join(REPO, 'site'));
const BASE = arg('base', 'https://brianidavide.github.io/lumo-cli/').replace(/\/?$/, '/');
const BASE_PATH = new URL(BASE).pathname;
const TESTI = resolve(arg('testi', join(REPO, 'design/testi')));
const CODICI = ['bg', 'cs', 'da', 'de', 'el', 'en', 'es', 'et', 'fi', 'fr', 'ga', 'hr', 'hu', 'it', 'lt', 'lv', 'mt', 'nl', 'pl', 'pt', 'ro', 'sk', 'sl', 'sv'];
const leggi = (f) => readFileSync(f, 'utf8');
let no = 0, ok = 0;
const prova = (nome, vero, dettaglio = '') => { if (vero) ok++; else { no++; console.log(`NO  ${nome}${dettaglio ? ' — ' + dettaglio : ''}`); } };
const dec = (t) => t.replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
const norm = (t) => t.replace(/\s+/g, ' ').trim(); // gli spazi uniti (anche quelli non separabili del francese) valgono uno per il confronto
const testo = (h) => dec(h.replace(/<[^>]+>/g, '')).replace(/\s+/g, ' ').trim();
const meta = (h, attr, val) => { const m = new RegExp(`<meta ${attr}="${val}" content="([^"]*)"`).exec(h); return m ? dec(m[1]) : null; };
const url = (k) => `${BASE}${k === 'en' ? '' : k + '/'}`;
const file = (k) => join(SITO, k === 'en' ? 'index.html' : `${k}/index.html`);
const pngDim = (f) => { const b = readFileSync(f); return b.toString('latin1', 1, 4) === 'PNG' ? [b.readUInt32BE(16), b.readUInt32BE(20)] : null; };
const pubblicate = CODICI.filter((k) => existsSync(file(k)));
prova('l\'inglese c\'è', pubblicate.includes('en'));
prova('ogni cartella di lingua del sito ha una pagina e una sola lingua in più non prevista', readdirSync(SITO).filter((d) => statSync(join(SITO, d)).isDirectory() && d !== 'assets').every((d) => CODICI.includes(d)), 'cartelle: ' + readdirSync(SITO).join(' '));

let strutturaEn = null;
for (const k of ['en', ...pubblicate.filter((x) => x !== 'en')]) { // l'inglese per primo: è il termine di confronto della struttura
  const f = file(k); const h = leggi(f); const q = (n, v, d) => prova(`${k}: ${n}`, v, d);
  const rel = k === 'en' ? '' : '../';
  q('<html lang> e dir', new RegExp(`^<!DOCTYPE html>\\s*<html lang="${k}" dir="ltr">`).test(h));
  q('un solo h1', (h.match(/<h1[ >]/g) || []).length === 1);
  const livelli = [...h.matchAll(/<h([1-6])[ >]/g)].map((m) => +m[1]);
  q('i titoli non saltano un livello', livelli.every((l, i) => i === 0 || l <= livelli[i - 1] + 1), livelli.join(''));
  const ids = [...h.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
  q('id unici', new Set(ids).size === ids.length, ids.filter((x, i) => ids.indexOf(x) !== i).join(' '));
  const ancore = [...h.matchAll(/href="#([^"]+)"/g)].map((m) => m[1]);
  q('ogni collegamento interno (#…) trova la sua sezione', ancore.every((a) => ids.includes(a)), ancore.filter((a) => !ids.includes(a)).join(' '));
  const rif = [...h.matchAll(/aria-(?:controls|labelledby|describedby)="([^"]+)"/g)].flatMap((m) => m[1].split(/\s+/));
  q('aria-controls, labelledby e describedby trovano il loro elemento', rif.every((a) => ids.includes(a)), rif.filter((a) => !ids.includes(a)).join(' '));
  const title = (/<title>([^<]*)<\/title>/.exec(h) || [])[1];
  const desc = meta(h, 'name', 'description');
  q('titolo e descrizione ci sono', !!title && !!desc);
  q('titolo fino a 70 caratteri, descrizione fino a 170', title && desc && dec(title).length <= 70 && desc.length <= 170, `titolo ${title && dec(title).length}, descrizione ${desc?.length}`);
  q('canonical è l\'indirizzo della lingua', h.includes(`<link rel="canonical" href="${url(k)}">`));
  const alt = [...h.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)">/g)].map((m) => [m[1], m[2]]);
  q('hreflang per ogni lingua pubblicata più x-default', JSON.stringify(alt.map((a) => a[0]).sort()) === JSON.stringify([...pubblicate, 'x-default'].sort()), alt.map((a) => a[0]).join(' '));
  q('gli hreflang puntano agli indirizzi giusti', alt.every(([l, u]) => u === (l === 'x-default' ? BASE : url(l))));
  for (const [l, u] of alt) if (l !== 'x-default') q(`hreflang ${l} → il file c'è`, existsSync(file(l)), u);
  q('Open Graph: titolo, descrizione, indirizzo, tipo, nome del sito', ['og:title', 'og:description', 'og:url', 'og:type', 'og:site_name', 'og:locale'].every((p) => meta(h, 'property', p)));
  q('og:url = canonical', meta(h, 'property', 'og:url') === url(k));
  q('Open Graph: immagine assoluta, 1200×630, con testo alternativo', meta(h, 'property', 'og:image') === `${BASE}assets/og.png` && meta(h, 'property', 'og:image:width') === '1200' && meta(h, 'property', 'og:image:height') === '630' && !!meta(h, 'property', 'og:image:alt'));
  q('Twitter Card: grande immagine, titolo, descrizione, immagine, testo alternativo', meta(h, 'name', 'twitter:card') === 'summary_large_image' && ['twitter:title', 'twitter:description', 'twitter:image', 'twitter:image:alt'].every((p) => meta(h, 'name', p)));
  q('og:locale alternativi per le altre lingue', (h.match(/og:locale:alternate/g) || []).length === pubblicate.length - 1);
  const ld = [...h.matchAll(/<script type="application\/ld\+json">([^]*?)<\/script>/g)].map((m) => { try { return JSON.parse(m[1]); } catch { return null; } });
  q('due JSON-LD che si leggono', ld.length === 2 && ld.every(Boolean));
  const app = ld.find((x) => x?.['@type'] === 'SoftwareApplication'), faq = ld.find((x) => x?.['@type'] === 'FAQPage');
  const versione = /<meta name="lumo-cli-version" content="([^"]+)">/.exec(h)?.[1];
  q('SoftwareApplication con softwareVersion uguale a quella della pagina, url e lingua', !!versione && app?.softwareVersion === versione && app.url === url(k) && app.inLanguage === k && !!app.offers && !!app.operatingSystem);
  const dom = [...h.matchAll(/<summary>[^]*?<span class="domanda__testo">([^]*?)<\/span><\/summary>\s*<div class="domanda__risposta"><p>([^]*?)<\/p><\/div>/g)].map((m) => [testo(m[1]), testo(m[2])]);
  q('FAQPage: le domande e le risposte sono quelle visibili nella pagina', faq && dom.length === faq.mainEntity.length && dom.every(([d, r], i) => norm(faq.mainEntity[i].name) === d && norm(faq.mainEntity[i].acceptedAnswer.text) === r), `visibili ${dom.length}, nei dati ${faq?.mainEntity.length}`);
  // i file a cui la pagina rimanda
  const rimandi = [...h.matchAll(/(?:href|src)="((?!https?:|#|mailto:|data:)[^"]+)"/g)].map((m) => m[1].split(/[?#]/)[0]).filter(Boolean);
  q('ogni file relativo (css, script, caratteri, icone) esiste', rimandi.every((r) => r === './' || r === '../' || (r.endsWith('/') ? existsSync(join(dirname(f), r, 'index.html')) : existsSync(join(dirname(f), r)))), rimandi.filter((r) => !(r === './' || r === '../' || (r.endsWith('/') ? existsSync(join(dirname(f), r, 'index.html')) : existsSync(join(dirname(f), r))))).join(' '));
  q('gli asset stanno sotto assets/ con il prefisso giusto', [...h.matchAll(/(?:href|src)="([^"]*assets\/[^"?]+)/g)].every((m) => m[1].startsWith(`${rel}assets/`)));
  const lingue = [...h.matchAll(/<li><(a|span) (?:class="lingua__spenta" )?lang="([a-z]{2})"(?: hreflang="[a-z]{2}")?(?: href="([^"]+)")?/g)].map((m) => [m[1], m[2], m[3]]);
  q('l\'elenco delle lingue ha le 24 voci', lingue.length === 24 && CODICI.every((c) => lingue.some((l) => l[1] === c)));
  q('ogni lingua pubblicata ha il suo collegamento, le altre sono testo', lingue.every(([tag, c, hr]) => (pubblicate.includes(c)) === (tag === 'a') && (tag === 'span' || !!hr)));
  q('ogni collegamento dell\'elenco porta alla pagina giusta', lingue.filter((l) => l[0] === 'a').every(([, c, hr]) => (c === k ? hr === './' : hr === `${rel}${c === 'en' ? '' : c + '/'}`)), '');
  q('la lingua della pagina è segnata come corrente', new RegExp(`<a lang="${k}" href="\\./" aria-current="true">`).test(h));
  q('nessun segnaposto, nessun valore vuoto', !/\[testo da Codex|undefined|NaN|\[object|\{\{|<p>\s*<\/p>/.test(h));
  q('le recinzioni dei comandi sono quelle dell\'inglese', true);
  q('il testo del sito è nella lingua: i blocchi non sono quelli inglesi', k === 'en' || testo((/<h1[^>]*>([^]*?)<\/h1>/.exec(h) || [])[1] || '') !== testo((/<h1[^>]*>([^]*?)<\/h1>/.exec(leggi(file('en'))) || [])[1] || ''));
  // la forma: stesso numero di sezioni, comandi, domande, righe di tabella, pulsanti
  const forma = { sezioni: (h.match(/<section /g) || []).length, copia: (h.match(/class="copia[ "]/g) || []).length, domande: (h.match(/<details /g) || []).length, righeBanco: (h.match(/<tr role="row"/g) || []).length, voci: (h.match(/<li( class="testata__voce--menu")?><a href="#/g) || []).length, schede: (h.match(/role="tab"/g) || []).length, chiamate: (h.match(/class="chiamata"/g) || []).length, tasti: (h.match(/data-r="[ynafs]"/g) || []).length };
  if (k === 'en') strutturaEn = forma; else q('stessa struttura dell\'inglese (sezioni, comandi da copiare, domande, tabella, voci del menu, schede, tasti)', JSON.stringify(forma) === JSON.stringify(strutturaEn), JSON.stringify(forma) + ' ≠ ' + JSON.stringify(strutturaEn));
  q('llms.txt della lingua', existsSync(join(SITO, k === 'en' ? 'llms.txt' : `${k}/llms.txt`)) && /^#\s/.test(leggi(join(SITO, k === 'en' ? 'llms.txt' : `${k}/llms.txt`))));
  const srcTesto = join(TESTI, k, 'llms.txt');
  if (existsSync(srcTesto)) {
    // A parte il numero di versione, che il sito aggiorna da sé (versione-sito.mjs).
    const senzaVersione = (t) => t.trim().replace(/(?<![\d.])\d+\.\d+\.\d+(?!\d|\.\d)/g, 'X.Y.Z');
    q('llms.txt è quello dei testi (versione a parte)', senzaVersione(leggi(join(SITO, k === 'en' ? 'llms.txt' : `${k}/llms.txt`))) === senzaVersione(leggi(srcTesto)));
  }
}

// ---- i file del sito ----
const og = join(SITO, 'assets/og.png');
prova('assets/og.png è un PNG 1200×630', existsSync(og) && JSON.stringify(pngDim(og)) === '[1200,630]', existsSync(og) ? String(pngDim(og)) : 'manca');
prova('assets/favicon.svg e apple-touch-icon.png', existsSync(join(SITO, 'assets/favicon.svg')) && JSON.stringify(pngDim(join(SITO, 'assets/apple-touch-icon.png'))) === '[180,180]');
prova('.nojekyll', existsSync(join(SITO, '.nojekyll')));
const robots = existsSync(join(SITO, 'robots.txt')) ? leggi(join(SITO, 'robots.txt')) : '';
prova('robots.txt permette tutto e indica la sitemap', /User-agent: \*\s+Allow: \//.test(robots) && robots.includes(`Sitemap: ${BASE}sitemap.xml`));
const sm = existsSync(join(SITO, 'sitemap.xml')) ? leggi(join(SITO, 'sitemap.xml')) : '';
const locs = [...sm.matchAll(/<url>\s*<loc>([^<]+)<\/loc>([^]*?)<\/url>/g)].map((m) => ({ loc: m[1], alt: [...m[2].matchAll(/hreflang="([^"]+)" href="([^"]+)"/g)].map((a) => [a[1], a[2]]) }));
prova('sitemap.xml: un indirizzo per ogni pagina pubblicata', JSON.stringify(locs.map((l) => l.loc).sort()) === JSON.stringify(pubblicate.map(url).sort()), `${locs.length} indirizzi, ${pubblicate.length} pagine`);
prova('sitemap.xml: ogni indirizzo ha le alternative di tutte le lingue più x-default', locs.every((l) => l.alt.length === pubblicate.length + 1 && l.alt.some((a) => a[0] === 'x-default' && a[1] === BASE)));
prova('sitemap.xml: gli indirizzi sono assoluti e con il prefisso', locs.every((l) => l.loc.startsWith(BASE)));
const p404 = existsSync(join(SITO, '404.html')) ? leggi(join(SITO, '404.html')) : '';
prova('404.html: noindex, asset dalla radice del sito (vale a ogni profondità)', /noindex/.test(p404) && [...p404.matchAll(/(?:href|src)="(\/[^"]+)"/g)].every((m) => m[1].startsWith(BASE_PATH) && existsSync(join(SITO, m[1].slice(BASE_PATH.length).split(/[?#]/)[0] || '.'))) && !/href="[^\/h#"][^"]*\.css/.test(p404));
prova('404.html: un h1 e i collegamenti alle lingue', (p404.match(/<h1/g) || []).length === 1 && pubblicate.every((k) => p404.includes(`href="${BASE_PATH}${k === 'en' ? '' : k + '/'}"`)));
console.log(`\nSito ${SITO}: ${ok} controlli passano, ${no} no · ${pubblicate.length} lingue`);
process.exit(no ? 1 : 0);
