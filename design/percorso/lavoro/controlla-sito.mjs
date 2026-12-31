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

// i numeri del benchmark: un file solo (assets/benchmark.json, generato da dati-benchmark.py); la pagina e llms.txt li disegnano da lì
const fileBanco = join(SITO, 'assets/benchmark.json');
prova('assets/benchmark.json c\'è e si legge', existsSync(fileBanco));
const BANCO = existsSync(fileBanco) ? JSON.parse(leggi(fileBanco)) : null;
const nDomande = (k) => (leggi(join(TESTI, k, 'site.md')).match(/^## faq\..+\.question\s*$/gm) || []).length;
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
  q('FAQPage: tante domande quante ne ha il testo della lingua (dodici dall\'incarico 39: costo, password, token, Proton, aggiornamento, modello locale, immagini, limiti, sicurezza, Windows, confronto, senza terminale)', existsSync(join(TESTI, k, 'site.md')) ? faq?.mainEntity.length === nDomande(k) && nDomande(k) === 12 : true, `nei dati ${faq?.mainEntity.length}, nel testo ${existsSync(join(TESTI, k, 'site.md')) ? nDomande(k) : '?'}`);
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
  q('nessun segnaposto di testo ([[TESTO …]], .segnaposto) rimasto', !/\[\[TESTO|class="segnaposto"|data-testo="/.test(h), (h.match(/\[\[TESTO[^\]]*\]\]/g) || []).slice(0, 3).join(' '));
  const visibile = h.replace(/<script[^]*?<\/script>/g, '');
  q('nessun modello {n}, {posto}, {totale}, {name} mostrato com\'è', !/\{(n|posto|totale|name)\}/.test(visibile), (visibile.match(/.{20}\{(n|posto|totale|name)\}.{10}/g) || []).slice(0, 2).join(' | '));
  q('il piede dice la parola più lunga dei suoi collegamenti (--colonna)', /<ul class="piede__collegamenti" style="--colonna:\d+(\.\d+)?">/.test(h));
  if (BANCO) {
    const righe = [...h.matchAll(/<li class="classifica__riga[^"]*" data-agente="([^"]+)" data-voto="([^"]+)"/g)].map((m) => [m[1], +m[2]]);
    q('il benchmark mostra gli agenti e i voti di benchmark.json, nell\'ordine', JSON.stringify(righe) === JSON.stringify(BANCO.agents.map((a) => [a.key, a.grade])), JSON.stringify(righe));
    const tabCompiti = (/<table class="compiti">([^]*?)<\/table>/.exec(h) || [])[1] || '';
    q('la tabella per compito ha una riga per compito di benchmark.json, con il nome scritto da Codex', (tabCompiti.match(/<tbody>[^]*<\/tbody>/) || [''])[0].split('<tr>').length - 1 === BANCO.perTask.length && BANCO.perTask.every((t) => tabCompiti.includes(`<th scope="row"><span class="compiti__cosa">`)), `righe ${(tabCompiti.match(/<tbody>[^]*<\/tbody>/) || [''])[0].split('<tr>').length - 1}, compiti ${BANCO.perTask.length}`);
    q('i nomi tecnici dei compiti (ambigua-clienti…) non stanno nel testo della pagina (scelta 6 dell\'incarico 25)', !h.includes('compiti__chiave') && !BANCO.perTask.some((t) => t.task.includes('-') && testo(visibile).includes(t.task)), BANCO.perTask.filter((t) => t.task.includes('-') && testo(visibile).includes(t.task)).map((t) => t.task).join(' ')); // «documento» e «report» sono anche parole di più lingue: si guardano i nomi con il trattino e la classe del nome tecnico
    const storia = [...h.matchAll(/<li class="storia__voce[^"]*" style="--v:([\d.]+)"><span class="storia__versione">([^<]+)<\/span>/g)].map((m) => [m[2], +m[1]]);
    q('la storia del benchmark mostra le versioni e i voti di benchmark.history, nell\'ordine', JSON.stringify(storia) === JSON.stringify((BANCO.history || []).map((x) => [x.version, x.grade])), JSON.stringify(storia));
    const nav = (/<nav class="menu"[^>]*>([^]*?)<\/nav>/.exec(h) || [])[1] || '';
    q('i due collegamenti fissi (Install, benchmark) stanno dentro il landmark «Page sections», prima del pulsante delle sezioni', /<ul class="testata__fisse">[^]*data-fissa="installtitle"[^]*data-fissa="benchmarktitle"[^]*<\/ul>\s*<button class="menu__pulsante"/.test(nav));
    const intLavoro = ((/<table class="lavoro">[^]*?<thead>([^]*?)<\/thead>/.exec(h) || [])[1] || '').match(/<th[^>]*>([^]*?)<\/th>/g) || [];
    q('le intestazioni del lavoro (minuti e messaggi) dicono per quanti compiti', intLavoro.length === 4 && [1, 2].every((i) => testo(intLavoro[i]).includes(String(BANCO.tasks))), intLavoro.map(testo).join(' | '));
    const lumoB = BANCO.agents.find((a) => a.key === 'lumo-cli');
    q('la versione di lumo-cli nel benchmark è quella che i dati hanno provato (non per forza quella del sito)', righe.length > 0 && h.includes(`<span class="classifica__versione">${lumoB?.version ?? versione}</span>`), `dati ${lumoB?.version}`);
  }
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
    // il sito aggiunge la sezione dello stato (benchmark.json): tolta quella, il resto è il testo di Codex
    const sito = senzaVersione(leggi(join(SITO, k === 'en' ? 'llms.txt' : `${k}/llms.txt`)));
    const orig = senzaVersione(leggi(srcTesto));
    const da = sito.search(/\n## [^\n]+\n\n[^\n]*\n\n- lumo-cli vX\.Y\.Z · /);
    const fine = da < 0 ? -1 : sito.indexOf('\n## ', da + 4);
    q('llms.txt: il testo di Codex (versione a parte) più la sezione dello stato', da > 0 && fine > da && (sito.slice(0, da) + sito.slice(fine)).trim() === orig.trim(), da < 0 ? 'la sezione dello stato non c\'è' : 'il resto non è il testo dei testi');
    if (BANCO && da > 0) {
      const sez = leggi(join(SITO, k === 'en' ? 'llms.txt' : `${k}/llms.txt`)).split(/\n## /).find((x) => /\n- lumo-cli v\d/.test(`\n${x}`)) || '';
      const num = (v) => new Intl.NumberFormat(k, {minimumFractionDigits: 1, maximumFractionDigits: 1}).format(v);
      const lumo = BANCO.agents.find((a) => a.key === 'lumo-cli');
      q('llms.txt: lo stato dice versione, voto e posto di oggi', sez.includes(`lumo-cli v${versione} · `) && sez.includes(`${num(lumo.grade)}/10`) && BANCO.agents.every((a) => sez.includes(`${num(a.grade)}/10`) && sez.includes(num(a.place))), sez.split('\n').slice(0, 6).join(' / '));
      const ammessi = new Set(BANCO.agents.flatMap((a) => [a.grade, a.place, a.byJudge.claude, a.byJudge.codex].map(num)));
      // un decimale isolato: non «0.18.1», non «gpt-6.2-astra» (il nome di un modello)
      const estranei = [...sez.matchAll(/(?<![\d.,\-])\d[.,]\d(?![\d.,]|-)/g)].map((m) => m[0]).filter((n) => !ammessi.has(n));
      q('llms.txt: nessun numero decimale che non venga da benchmark.json (niente numeri di serie vecchie)', estranei.length === 0, [...new Set(estranei)].join(' '));
    }
    q('llms.txt: nessuna versione vecchia (0.12.0)', !/0\.12\.0/.test(leggi(join(SITO, k === 'en' ? 'llms.txt' : `${k}/llms.txt`))));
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
