#!/usr/bin/env node
// La build del sito pubblicabile (incarico 13). Dai testi di Codex (design/testi/<lingua>/) e dal modello della pagina
// (lavoro/pagina.mjs, che è l'index.html del percorso con i testi tolti) produce:
//   site/index.html                    l'inglese (x-default)
//   site/<codice>/index.html           le altre lingue ufficiali dell'UE, ognuna solo se la sua cartella è completa e giusta
//   site/assets/                       fogli di stile, script, caratteri (i file del percorso), immagine OG, icone
//   site/sitemap.xml, robots.txt, llms.txt, <codice>/llms.txt, 404.html, .nojekyll
// Una lingua si pubblica solo se ha site.md, seo.json e llms.txt, tutti gli identificatori dei blocchi dell'inglese, la stessa
// forma (paragrafi, recinzioni, tabelle), gli stessi comandi, indirizzi e numeri. Altrimenti NON si pubblica, e il rapporto dice perché;
// nell'elenco delle lingue della pagina resta spenta. Non cancella niente: riscrive i file che produce e dice quelli di troppo.
//
// Uso (da qualunque cartella):
//   node design/percorso/lavoro/site-build.mjs                       costruisce site/ alla radice del repo
//     --testi <cartella>      i testi (predefinito design/testi)       --uscita <cartella>   dove scrivere (predefinito site/)
//     --lingue it,de          solo queste (l'inglese c'è sempre)       --og                  rifà assets/og.png dalla pagina vera (serve PLAYWRIGHT)
//     --base <url>            l'indirizzo del sito (predefinito https://brianidavide.github.io/lumo-cli/)
//     --percorso              scrive percorso/index.html (l'inglese, per le prove e il catalogo) invece del sito
//     --rapporto <file>       dove scrivere il rapporto in JSON       --severo   esce con 1 anche se una lingua non è pubblicabile
// Esce con 0 se il sito è stato scritto (anche con lingue non pubblicate), 1 se manca l'inglese o c'è un errore.
import {readFileSync, writeFileSync, mkdirSync, existsSync, statSync, readdirSync, copyFileSync} from 'node:fs';
import {resolve, dirname, join, relative} from 'node:path';
import {fileURLToPath, pathToFileURL} from 'node:url';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {sostituisciVersione} from './versione-sito.mjs';
import {leggiBlocchi, inline, semplice, esc, collegamenti} from './md.mjs';
import {renderPagina, LINGUE, leggiScena} from './pagina.mjs';

const aqui = dirname(fileURLToPath(import.meta.url));
const PERCORSO = resolve(aqui, '..');
const REPO = resolve(aqui, '../../..');
const arg = (n, d) => { const i = process.argv.indexOf(`--${n}`); return i > -1 ? process.argv[i + 1] : d; };
const flag = (n) => process.argv.includes(`--${n}`);
const TESTI = resolve(arg('testi', join(REPO, 'design/testi')));
const BASE = (arg('base', 'https://brianidavide.github.io/lumo-cli/')).replace(/\/?$/, '/');
const MODO_PERCORSO = flag('percorso');
const USCITA = resolve(arg('uscita', MODO_PERCORSO ? PERCORSO : join(REPO, 'site')));
const SOLO = arg('lingue', '').split(',').filter(Boolean);
const RAPPORTO = resolve(arg('rapporto', join(PERCORSO, 'prove/lingue-seo/build/rapporto.json')));
// La versione per cui sono scritti i testi (design/testi/*): i loro «v…» e i link ai tag la portano.
const VERSIONE_TESTI = '0.12.0';
// La versione che il sito racconta (marchio, terminale, dati strutturati, link ai tag): --versione, altrimenti
// l'ultimo tag v* del repository, altrimenti quella dei testi. Dopo ogni release pages.yml la aggiorna da sé
// (versione-sito.mjs), così il sito pubblicato segue sempre l'ultima release.
const ultimoTag = () => { try { return execFileSync('git', ['tag', '--list', 'v*', '--sort=-v:refname'], { cwd: REPO, encoding: 'utf8' }).split('\n')[0].trim().replace(/^v/, ''); } catch { return ''; } };
const VERSIONE = (arg('versione', '') || ultimoTag() || VERSIONE_TESTI).replace(/^v/, '');
const BASE_PATH = new URL(BASE).pathname;
const CODICI = LINGUE.map((l) => l[0]);
const LOCALE = Object.fromEntries(LINGUE.map((l) => [l[0], l[2]]));

const rapporto = { creato: new Date().toISOString(), testi: TESTI, uscita: USCITA, base: BASE, versione: VERSIONE, lingue: {}, avvisi: [], errori: [], file: [] };
const avviso = (m) => { rapporto.avvisi.push(m); console.log(`AVVISO  ${m}`); };
const errore = (m) => { rapporto.errori.push(m); console.log(`ERRORE  ${m}`); };

// ------------------------------------------------------------ lettura e controllo di una lingua
const leggi = (f) => readFileSync(f, 'utf8');
const forma = (parti) => parti.map((p) => (p.k === 'p' ? 'p' : p.k === 'code' ? `c:${p.lang}:${p.testo.split('\n').length}` : `t:${p.righe.length}x${p.righe[0].length}`)).join(' ');
const urls = (parti) => parti.flatMap((p) => (p.k === 'p' ? collegamenti(p.md).map((l) => l.href) : p.k === 'tab' ? p.righe.flat().flatMap((c) => collegamenti(c).map((l) => l.href)) : [])).sort();
const numeri = (parti) => parti.filter((p) => p.k === 'tab').flatMap((p) => p.righe.slice(1).flatMap((r) => r.slice(1).map((c) => c.replace(',', '.'))));
const PAROLE_BREVI = new Set(['example.edit']);

// la lingua è completa e giusta? Restituisce {blocchi, seo, llms, motivi[], avvisi[]}
function esaminaLingua(codice, en) {
  const dir = join(TESTI, codice);
  const r = { codice, dir, motivi: [], avvisi: [], blocchi: null, seo: null, llms: null };
  if (!existsSync(dir)) { r.motivi.push('la cartella non c\'è'); return r; }
  const fs = { site: join(dir, 'site.md'), seo: join(dir, 'seo.json'), llms: join(dir, 'llms.txt') };
  for (const [k, f] of Object.entries(fs)) if (!existsSync(f) || statSync(f).size === 0) r.motivi.push(`manca ${k === 'site' ? 'site.md' : k === 'seo' ? 'seo.json' : 'llms.txt'}`);
  if (r.motivi.length) return r;
  try { r.blocchi = leggiBlocchi(leggi(fs.site)); } catch (e) { r.motivi.push(`site.md non si legge: ${e.message}`); return r; }
  try { r.seo = JSON.parse(leggi(fs.seo)); } catch (e) { r.motivi.push(`seo.json non è JSON: ${e.message}`); return r; }
  r.llms = leggi(fs.llms);
  r.mtime = Math.max(...Object.values(fs).map((f) => statSync(f).mtimeMs));
  // ---- site.md contro l'inglese ----
  for (const [id, partiEn] of en.blocchi) {
    const parti = r.blocchi.get(id);
    if (!parti || !parti.length) { r.motivi.push(`blocco mancante: ${id}`); continue; }
    if (forma(parti) !== forma(partiEn)) { r.motivi.push(`${id}: forma diversa dall'inglese (${forma(parti)} invece di ${forma(partiEn)})`); continue; }
    parti.forEach((p, i) => {
      if (p.k === 'code' && p.testo !== partiEn[i].testo && !(PAROLE_BREVI.has(id) && p.lang === 'text' && i === partiEn.findIndex((x) => x.k === 'code'))) r.motivi.push(`${id}: la recinzione ${p.lang} non è uguale all'inglese (comandi e uscite del programma non si traducono)`);
    });
    if (JSON.stringify(urls(parti)) !== JSON.stringify(urls(partiEn))) r.motivi.push(`${id}: gli indirizzi dei collegamenti non sono quelli dell'inglese`);
    if (id === 'benchmark.results' && JSON.stringify(numeri(parti)) !== JSON.stringify(numeri(partiEn))) r.motivi.push(`${id}: i numeri della tabella non sono quelli dell'inglese`);
  }
  for (const id of r.blocchi.keys()) if (!en.blocchi.has(id) && !en.nuovi.has(id)) r.avvisi.push(`blocco in più, non usato: ${id}`);
  for (const id of ['nav.all', 'data.replay']) if (!r.blocchi.has(id)) r.avvisi.push(`blocco nuovo non tradotto: ${id} (${id === 'nav.all' ? 'il menu usa i titoli delle sezioni' : 'uso l\'inglese, marcato lang="en"'})`);
  // ---- seo.json ----
  for (const k of ['title', 'description', 'og_title', 'og_description', 'og_image_alt', 'twitter_title', 'twitter_description']) if (typeof r.seo[k] !== 'string' || !r.seo[k].trim()) r.motivi.push(`seo.json: manca ${k}`);
  if (!r.seo.SoftwareApplication?.description) r.motivi.push('seo.json: manca SoftwareApplication.description');
  const fe = en.seo.faq.mainEntity, fx = r.seo.faq?.mainEntity;
  if (!Array.isArray(fx) || fx.length !== fe.length) r.motivi.push(`seo.json: le domande sono ${fx?.length ?? 0}, in inglese ${fe.length}`);
  else {
    const dom = [...en.blocchi.keys()].filter((id) => /^faq\..+\.question$/.test(id));
    if (dom.length < fx.length) r.motivi.push(`la pagina ha ${dom.length} domande, seo.json ${fx.length}`);
    dom.forEach((id, i) => {
      const q = semplice(r.blocchi.get(id)?.[0]?.md ?? ''), a = semplice(r.blocchi.get(id.replace('question', 'answer'))?.[0]?.md ?? '');
      // il JSON-LD FAQPage si scrive dalle domande visibili (incarico 22: sono sette, seo.json ne ha tre): seo.json si confronta solo sulle sue
      if (i >= fx.length) return;
      if (fx[i]?.name?.trim() !== q.trim()) r.avvisi.push(`seo.json: la domanda ${i + 1} non è identica a quella visibile nella pagina`);
      if (fx[i]?.acceptedAnswer?.text?.trim() !== a.trim()) r.avvisi.push(`seo.json: la risposta ${i + 1} non è identica a quella visibile nella pagina`);
    });
  }
  if (r.seo.title && r.seo.title.length > 70) r.avvisi.push(`seo.json: il titolo ha ${r.seo.title.length} caratteri (oltre 70 si taglia nei risultati)`);
  if (r.seo.description && r.seo.description.length > 170) r.avvisi.push(`seo.json: la descrizione ha ${r.seo.description.length} caratteri (oltre 170 si taglia)`);
  if (!/^#\s+\S/.test(r.llms)) r.motivi.push('llms.txt non comincia con «# titolo»');
  return r;
}

// ------------------------------------------------------------ gli accessi ai blocchi di una lingua
function costruisciT(x, en, lang) {
  const mancanti = new Set(); const daNuovi = new Set(); const letti = new Set();
  const sintetici = new Map();
  const parti = (id) => {
    letti.add(id);
    if (x.blocchi.has(id)) return x.blocchi.get(id);
    if (lang !== 'en' && id === 'nav.all') {
      // senza «nav.all» tradotto il menu prende le voci brevi di nav.sections e per le altre il titolo della sezione, tradotto
      if (!sintetici.has(id)) {
        const brevi = new Map(collegamenti(x.blocchi.get('nav.sections')[0].md).map((l) => [l.href, l.testo]));
        const titoli = { '#installtitle': 'install.title', '#exampletitle': 'example.title', '#integrationstitle': 'integrations.title', '#quotatitle': 'quota.title', '#benchmarktitle': 'benchmark.title' };
        const tutte = collegamenti(en.nuovi.get('nav.all')[0].md).map((l) => `[${brevi.get(l.href) ?? semplice(x.blocchi.get(titoli[l.href])[0].md)}](${l.href})`);
        sintetici.set(id, [{ k: 'p', md: tutte.join(' · ') }]);
      }
      mancanti.add(id); return sintetici.get(id);
    }
    if (en.nuovi.has(id)) { (lang !== 'en' ? mancanti : daNuovi).add(id); return en.nuovi.get(id); }
    if (en.blocchi.has(id)) { mancanti.add(id); return en.blocchi.get(id); }
    throw new Error(`il blocco ${id} non esiste`);
  };
  const T = {
    mancanti, daNuovi, letti,
    ids: () => en.blocchi.keys(),
    parti,
    ps: (id) => parti(id).filter((p) => p.k === 'p').map((p) => p.md),
    p: (id, n = 0) => { const v = T.ps(id)[n]; if (v === undefined) throw new Error(`${id}: manca il paragrafo ${n}`); return v; },
    code: (id, n = 0) => { const v = parti(id).filter((p) => p.k === 'code')[n]; if (!v) throw new Error(`${id}: manca la recinzione ${n}`); return v.testo; },
    tab: (id, n = 0) => { const v = parti(id).filter((p) => p.k === 'tab')[n]; if (!v) throw new Error(`${id}: manca la tabella ${n}`); return v.righe; },
    // il blocco esiste (in questa lingua, nell'inglese o fra i nuovi)? Se no la pagina mette un segnaposto [[TESTO: …]] (incarico 20)
    ha: (id) => x.blocchi.has(id) || en.blocchi.has(id) || en.nuovi.has(id),
  };
  return T;
}

// ------------------------------------------------------------ file e impronte
const scrivi = (f, testo) => { mkdirSync(dirname(f), { recursive: true }); writeFileSync(f, testo); rapporto.file.push(relative(USCITA, f)); };
const copia = (da, a) => { mkdirSync(dirname(a), { recursive: true }); copyFileSync(da, a); rapporto.file.push(relative(USCITA, a)); };
const impronta = (f) => createHash('sha256').update(readFileSync(f)).digest('hex').slice(0, 8);
const FILE_PAGINA = ['fonts.css', 'tokens.css', 'componenti.css', 'pagina.css', 'copia.js', 'sessione.js', 'pagina.js', 'finestra.webp', 'finestra-permesso.webp', 'finestra-modifiche.webp', 'finestra-scuro.webp', 'finestra-inizio.webp'];
const colore = (nome) => (/--colore-fondo:\s*(#[0-9a-f]{6})/i.exec(leggi(join(PERCORSO, 'tokens.css'))) || [])[1];

// ------------------------------------------------------------ il capo della pagina: SEO, GEO, Open Graph
// Le domande della pagina (blocchi faq.*.question e .answer, nell'ordine in cui la pagina le scrive) come Question del JSON-LD FAQPage:
// le stesse parole che si vedono, senza i segni del Markdown.
const domandeVisibili = (T) => [...T.ids()].filter((id) => /^faq\..+\.question$/.test(id)).map((id) => ({
  '@type': 'Question', name: semplice(T.p(id)), acceptedAnswer: { '@type': 'Answer', text: semplice(T.p(id.replace(/\.question$/, '.answer'))) },
}));
function capo({ lang, seo, pubbl, T, aiuto, mtime }) {
  const url = `${BASE}${lang === 'en' ? '' : lang + '/'}`;
  const img = `${BASE}assets/og.png`;
  const alt = seo.og_image_alt;
  const al = [...pubbl.keys()].filter((k) => k !== lang);
  const app = {
    ...seo.SoftwareApplication, softwareVersion: VERSIONE, url, inLanguage: lang, image: img,
    downloadUrl: seo.SoftwareApplication.offers?.url ?? 'https://github.com/brianidavide/lumo-cli/releases',
  };
  const faq = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: domandeVisibili(T), url, inLanguage: lang };
  const ld = (o) => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, '\\u003c')}</script>`;
  const righe = [
    '<meta charset="utf-8">',
    `<meta name="lumo-cli-version" content="${VERSIONE}">`,
    '<meta name="viewport" content="width=device-width, initial-scale=1">',
    '<meta name="text-scale" content="scale">',
    `<title>${esc(seo.title)}</title>`,
    `<meta name="description" content="${esc(seo.description)}">`,
    '<meta name="robots" content="index, follow, max-image-preview:large">',
    `<link rel="canonical" href="${url}">`,
    ...[...pubbl.keys()].map((k) => `<link rel="alternate" hreflang="${k}" href="${BASE}${k === 'en' ? '' : k + '/'}">`),
    `<link rel="alternate" hreflang="x-default" href="${BASE}">`,
    `<meta name="theme-color" content="${colore()}">`,
    `<link rel="icon" href="${aiuto('favicon.svg')}" type="image/svg+xml">`,
    ...(MODO_PERCORSO ? [] : [`<link rel="apple-touch-icon" href="${aiuto('apple-touch-icon.png')}">`]),
    `<link rel="preload" href="${aiuto('font/inter-latin-wght-normal.woff2')}" as="font" type="font/woff2" crossorigin>`,
    `<link rel="preload" href="${aiuto('font/JetBrainsMono-Regular.woff2')}" as="font" type="font/woff2" crossorigin>`,
    '<meta property="og:type" content="website">',
    '<meta property="og:site_name" content="lumo-cli">',
    `<meta property="og:title" content="${esc(seo.og_title)}">`,
    `<meta property="og:description" content="${esc(seo.og_description)}">`,
    `<meta property="og:url" content="${url}">`,
    `<meta property="og:locale" content="${LOCALE[lang]}">`,
    ...al.map((k) => `<meta property="og:locale:alternate" content="${LOCALE[k]}">`),
    `<meta property="og:image" content="${img}">`,
    '<meta property="og:image:type" content="image/png">',
    '<meta property="og:image:width" content="1200">',
    '<meta property="og:image:height" content="630">',
    `<meta property="og:image:alt" content="${esc(alt)}">`,
    '<meta name="twitter:card" content="summary_large_image">',
    `<meta name="twitter:title" content="${esc(seo.twitter_title)}">`,
    `<meta name="twitter:description" content="${esc(seo.twitter_description)}">`,
    `<meta name="twitter:image" content="${img}">`,
    `<meta name="twitter:image:alt" content="${esc(alt)}">`,
    ld(app), ld(faq),
  ];
  return righe.join('\n');
}

// ------------------------------------------------------------ l'immagine OG e le icone: dalla pagina vera
const GATTO_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="7" fill="#181716"/><g fill="none" stroke="#c084fc" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M7.5 15 9 6.5 14 10.4M24.5 15 23 6.5 18 10.4"/><path d="M7.5 15C7.5 24 11.5 25.5 16 25.5S24.5 24 24.5 15C24.5 11.5 21 10 16 10S7.5 11.5 7.5 15Z"/></g><circle cx="12.2" cy="16.4" r="1.5" fill="#c084fc"/><circle cx="19.8" cy="16.4" r="1.5" fill="#c084fc"/><path d="M14.4 19.6c.8 1.5 2.4 1.5 3.2 0" fill="none" stroke="#8b5cf6" stroke-width="1.5" stroke-linecap="round"/></svg>\n`;

function paginaOg(T) {
  const scena = leggiScena(T);
  const t = semplice(T.p('hero.title'));
  const m = /^(lumo-cli)[,:|]?\s+(.*)$/su.exec(t) || [null, 'lumo-cli', t];
  return `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=1200">
<title>og</title>
<link rel="stylesheet" href="fonts.css"><link rel="stylesheet" href="tokens.css"><link rel="stylesheet" href="componenti.css"><link rel="stylesheet" href="pagina.css">
</head>
<body style="width:1200px;height:630px;overflow:hidden;display:grid;grid-template-rows:auto 1fr auto;padding:var(--spazio-8) var(--spazio-8) var(--spazio-7);gap:var(--spazio-5)">
<div class="marchio" style="font-size:var(--testo-guida)"><span class="marchio__gatto" style="font-size:var(--testo-piccolo);display:inline">/\\_/\\</span><span><span class="marchio__nome">lumo-cli</span></span></div>
<h1 class="titolo" style="font-size:4.25rem;max-width:68rem;align-self:center"><span class="titolo__nome">${esc(m[1])}</span>, ${esc(m[2])}</h1>
<div class="finestra" style="font-size:var(--testo-guida)"><div class="schermo" style="min-height:0;padding:var(--spazio-5) var(--spazio-6)">
<div class="banner riga" style="margin-bottom:var(--spazio-4)"><span class="banner__gatto"><span class="t-violetto">${'  /\\_/\\  '}</span>
<span class="t-viola">${' ( •ᴥ• ) '}</span>
<span class="t-viola">${' ╰─────╯ '}</span></span><span class="banner__testo"><span class="banner__linea"><span class="t-forte">lumo-cli</span></span><span class="banner__linea">lumo-max <span class="t-debole">·</span> ask <span class="t-debole">·</span> <span class="t-debole">~/project</span></span></span></div>
<p class="riga"><span class="t-violetto">›</span> ${esc(scena.richiesta)}</p>
<p class="riga"><span class="t-domanda">?</span> Allow <span class="t-forte">${esc(scena.nome)}</span> ? <span class="t-debole">[y]es / [n]o</span> <span class="cursore" style="animation:none">_</span></p>
</div></div>
</body></html>
`;
}

async function rifaiImmagini(T) {
  const { servi } = await import(pathToFileURL('/home/dev/.claude/plugins/cache/swissknife/swissknife/0.56.2/skills/design-system-generator/scripts/lib/servi.mjs').href);
  const { avvia } = await import(pathToFileURL('/home/dev/.claude/plugins/cache/swissknife/swissknife/0.56.2/skills/design-system-generator/scripts/lib/comune.mjs').href);
  const cartella = join(PERCORSO, 'prove/lingue-seo/build/og');
  mkdirSync(cartella, { recursive: true });
  for (const f of [...FILE_PAGINA]) copyFileSync(join(PERCORSO, f), join(cartella, f));
  mkdirSync(join(cartella, 'font'), { recursive: true });
  for (const f of readdirSync(join(PERCORSO, 'font'))) copyFileSync(join(PERCORSO, 'font', f), join(cartella, 'font', f));
  writeFileSync(join(cartella, 'og.html'), paginaOg(T));
  writeFileSync(join(cartella, 'icona.html'), `<!DOCTYPE html><html><body style="margin:0;background:transparent">${GATTO_SVG.replace('<svg ', '<svg width="180" height="180" style="display:block" ')}</body></html>`);
  const s = await servi(cartella, { fresco: true });
  const b = await avvia('chromium');
  const dest = join(USCITA, 'assets');
  mkdirSync(dest, { recursive: true });
  try {
    const ctx = await b.newContext({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1, reducedMotion: 'reduce' });
    const p = await ctx.newPage();
    await p.goto(`http://127.0.0.1:${s.address().port}/og.html`, { waitUntil: 'load' });
    await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(400);
    await p.screenshot({ path: join(dest, 'og.png'), clip: { x: 0, y: 0, width: 1200, height: 630 } });
    const q = await (await b.newContext({ viewport: { width: 180, height: 180 } })).newPage();
    await q.goto(`http://127.0.0.1:${s.address().port}/icona.html`, { waitUntil: 'load' });
    await q.screenshot({ path: join(dest, 'apple-touch-icon.png'), clip: { x: 0, y: 0, width: 180, height: 180 }, omitBackground: true });
  } finally { await b.close(); s.close(); }
  rapporto.file.push('assets/og.png', 'assets/apple-touch-icon.png');
}

// ------------------------------------------------------------ la pagina 404 (una sola, in inglese)
function pagina404(T, pubbl) {
  const radice = BASE_PATH; // la 404 vale a ogni profondità: indirizzi dalla radice del sito
  const lingue = [...pubbl.keys()].map((k) => `<li><a lang="${k}" hreflang="${k}" href="${radice}${k === 'en' ? '' : k + '/'}">${esc(LINGUE.find((l) => l[0] === k)[1])}</a></li>`).join('\n      ');
  return `<!DOCTYPE html>
<html lang="en" dir="ltr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="text-scale" content="scale">
<title>${esc(semplice(T.p('notfound.title')))} | lumo-cli</title>
<meta name="robots" content="noindex">
<meta name="theme-color" content="${colore()}">
<link rel="icon" href="${radice}assets/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="${radice}assets/fonts.css">
<link rel="stylesheet" href="${radice}assets/tokens.css">
<link rel="stylesheet" href="${radice}assets/componenti.css">
<link rel="stylesheet" href="${radice}assets/pagina.css">
</head>
<body>
<header class="testata">
  <a class="marchio" href="${radice}" aria-label="lumo-cli v${VERSIONE}">
    <span class="marchio__gatto" aria-hidden="true"> /\\_/\\
( •ᴥ• )</span>
    <span><span class="marchio__nome">lumo-cli</span> <span class="marchio__versione">v${VERSIONE}</span></span>
  </a>
</header>
<main class="eroe" style="display:block">
  <h1 class="titolo">${inline(T.p('notfound.title'))}</h1>
  <p class="guida">${inline(T.p('notfound.text'))}</p>
  <div class="azioni"><a class="comando" href="${radice}">${inline(T.p('notfound.home'))}</a></div>
  <ul class="piede__collegamenti" style="margin-top:var(--spazio-7)">
      ${lingue}
  </ul>
</main>
</body>
</html>
`;
}

// ------------------------------------------------------------ llms.txt: lo stato e il benchmark, dai dati e dai blocchi della pagina
// Il llms.txt di Codex (design/testi/<lingua>/llms.txt) descrive il progetto; lo stato di oggi (versione, voto e posto nell'ultimo benchmark, voto dei
// due giudici, dove perde ancora, roadmap) lo scrive la build, perché i numeri cambiano a ogni serie e nessun numero va scritto a mano:
// le cifre vengono da benchmark.json, le parole dagli stessi blocchi che la pagina mostra (benchmark.*, status.*), nella lingua della pagina.
// La sezione sta dopo l'introduzione e prima della prima sezione di Codex; un file di Codex senza sezioni la riceve in fondo.
function sezioneLlms({ T, lang, banco: B, versione, url }) {
  const cifra = (v, d = 1) => (v == null ? '–' : new Intl.NumberFormat(lang, { minimumFractionDigits: d, maximumFractionDigits: d }).format(v));
  const data = new Intl.DateTimeFormat(lang, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(`${B.date}T00:00:00Z`));
  const modello = (id, valori) => semplice(T.p(id)).replace(/\{(\w+)\}/g, (m, k) => (k in valori ? valori[k] : m));
  const intest = T.tab('benchmark.results')[0].map(semplice); // agente · voto · posto medio · modello
  const lumo = B.agents.find((a) => a.key === 'lumo-cli');
  const posto = B.agents.indexOf(lumo) + 1;
  const righe = [
    `## ${semplice(T.p('benchmark.title'))}`, '',
    `${data}. ${semplice(T.p('benchmark.lead'))}`, '',
    `- lumo-cli v${versione} · ${semplice(T.p('status.grade'))} ${cifra(lumo.grade)}/10 · ${modello('status.rank', { posto, totale: B.agents.length })} · ${semplice(T.p('status.unofficial'))}`,
    ...B.agents.map((a) => `- ${a.name}${a.version ? ` ${a.version}` : a.key === 'lumo-cli' ? ` ${versione}` : ''} (${a.model}): ${cifra(a.grade)}/10 · ${intest[2]} ${cifra(a.place)} · ${B.judges.map((g, i) => [g, a.byJudge[i === 0 ? 'claude' : 'codex']]).filter(([, v]) => v != null).map(([g, v]) => `${g} ${cifra(v)}`).join(', ')}`),
    '', `### ${semplice(T.p('benchmark.loses.title'))}`, '',
    ...[1, 2, 3, 4].filter((n) => T.ha(`benchmark.loses.${n}`)).map((n) => `- ${semplice(T.p(`benchmark.loses.${n}`))}`),
    '', `### ${semplice(T.p('benchmark.roadmap.title'))}`, '',
    // il segno dello stato (come nella pagina) e, se c'è, la sua parola; se il testo dello stato non c'è, solo il segno
    ...(B.roadmap || []).map((t) => `- ${{ done: '✓', doing: '◐', planned: '○' }[t.status] ?? '·'} ${T.ha(`benchmark.roadmap.state.${t.status}`) ? `${semplice(T.p(`benchmark.roadmap.state.${t.status}`))}: ` : ''}${semplice(T.p(`benchmark.roadmap.${t.key}`))}`),
    '', `[${semplice(T.p('status.link'))}](${url}#benchmarktitle)`, '',
  ];
  return righe.join('\n');
}
const conStato = (llms, sezione) => {
  const t = llms.endsWith('\n') ? llms : `${llms}\n`;
  const i = t.search(/\n## /);
  return i < 0 ? `${t}\n${sezione}` : `${t.slice(0, i + 1)}${sezione}\n${t.slice(i + 1)}`;
};

// ------------------------------------------------------------ il lavoro
const t0 = Date.now();
const lettura = (f) => { if (!existsSync(f)) { errore(`manca ${f}`); process.exit(1); } return leggi(f); };
const en = {
  blocchi: leggiBlocchi(lettura(join(TESTI, 'en/site.md'))),
  seo: JSON.parse(lettura(join(TESTI, 'en/seo.json'))),
  llms: lettura(join(TESTI, 'en/llms.txt')),
  nuovi: leggiBlocchi(lettura(join(TESTI, 'blocchi-nuovi.md'))),
};
// il testo di site.md vince sul file dei blocchi nuovi
for (const id of [...en.nuovi.keys()]) if (en.blocchi.has(id)) en.nuovi.delete(id);
const x_en = { blocchi: en.blocchi, seo: en.seo, llms: en.llms, mtime: Math.max(...['site.md', 'seo.json', 'llms.txt', '../blocchi-nuovi.md'].map((f) => statSync(join(TESTI, 'en', f)).mtimeMs)) };

const esami = new Map();
for (const k of CODICI) {
  if (k === 'en') continue;
  if (SOLO.length && !SOLO.includes(k)) { rapporto.lingue[k] = { stato: 'saltata (--lingue)' }; continue; }
  const e = esaminaLingua(k, en);
  esami.set(k, e);
  rapporto.lingue[k] = e.motivi.length ? { stato: 'non pubblicata', motivi: e.motivi, avvisi: e.avvisi } : { stato: 'pubblicata', avvisi: e.avvisi };
}
// l'elenco di ciò che si pubblica: nel percorso solo l'inglese e la pagina di prova tedesca (che non è una traduzione)
const pubblicate = MODO_PERCORSO ? ['en'] : ['en', ...[...esami.values()].filter((e) => !e.motivi.length).map((e) => e.codice)];
rapporto.lingue.en = { stato: 'pubblicata' };
const href = (da, a) => {
  if (MODO_PERCORSO) return a === 'en' ? './' : 'prova-de.html';
  if (da === a) return './';
  return da === 'en' ? `${a}/` : a === 'en' ? '../' : `../${a}/`;
};
const hrefLingua = (da) => { const m = new Map(); for (const k of CODICI) { if (pubblicate.includes(k)) m.set(k, href(da, k)); else if (MODO_PERCORSO && k === 'de') m.set(k, 'prova-de.html'); } return m; };
const hreflangTutte = new Map(pubblicate.map((k) => [k, true]));

const assetFile = (n) => join(PERCORSO, n);
const assetUrl = (da, n, hash = true) => {
  if (MODO_PERCORSO) return n;
  const dir = da === 'en' ? 'assets/' : '../assets/';
  const f = n === 'favicon.svg' || n === 'apple-touch-icon.png' || n === 'og.png' ? join(USCITA, 'assets', n) : assetFile(n);
  return `${dir}${n}${hash && existsSync(f) && !n.startsWith('font/') ? `?v=${impronta(f)}` : ''}`;
};

if (MODO_PERCORSO) scrivi(join(USCITA, 'favicon.svg'), GATTO_SVG);
if (!MODO_PERCORSO) {
  // gli asset: i file del percorso, com'è
  for (const f of FILE_PAGINA) copia(assetFile(f), join(USCITA, 'assets', f));
  for (const f of readdirSync(join(PERCORSO, 'font'))) copia(join(PERCORSO, 'font', f), join(USCITA, 'assets/font', f));
  scrivi(join(USCITA, 'assets/favicon.svg'), GATTO_SVG);
  scrivi(join(USCITA, '.nojekyll'), '');
}
const T_en = costruisciT({ ...x_en }, en, 'en');
// I numeri del benchmark (incarico 20): un file solo, generato da dati-benchmark.py; la pagina li disegna, nessun numero nei testi.
const FILE_BANCO = resolve(arg('banco', join(REPO, 'site/assets/benchmark.json')));
const BANCO = existsSync(FILE_BANCO) ? JSON.parse(leggi(FILE_BANCO)) : null;
if (!BANCO) errore(`manca ${FILE_BANCO}: la sezione del benchmark resta vuota`);
if (BANCO) {
  // La tabella di benchmark.results (Codex) non si mostra: la pagina disegna i numeri da benchmark.json. Se i due non dicono la stessa cosa il testo
  // che resta nella fonte (e nei lettori che la leggono) è di un'altra serie: lo dice la build.
  const tab = en.blocchi.get('benchmark.results')?.find((p) => p.k === 'tab')?.righe.slice(1) ?? [];
  const attesi = BANCO.agents.map((a) => `${a.grade.toFixed(1)}|${a.place.toFixed(1)}`);
  const visti = tab.map((r) => `${r[1].replace(',', '.')}|${r[2].replace(',', '.')}`);
  if (JSON.stringify(attesi) !== JSON.stringify(visti)) avviso(`benchmark.results (testi/en/site.md) ha voti e posti ${visti.join(' ')}, benchmark.json ${attesi.join(' ')}: il testo è di un'altra serie`);
  const dest = join(USCITA, 'assets/benchmark.json');
  if (!MODO_PERCORSO && resolve(dest) !== resolve(FILE_BANCO)) copia(FILE_BANCO, dest);
  else if (!MODO_PERCORSO) rapporto.file.push('assets/benchmark.json');
}
const mancaImmagine = !existsSync(join(USCITA, 'assets/og.png')) || !existsSync(join(USCITA, 'assets/apple-touch-icon.png'));
if (!MODO_PERCORSO && (flag('og') || mancaImmagine)) {
  try { await rifaiImmagini(T_en); console.log('immagine OG e icona: rifatte'); } catch (e) { errore(`immagine OG: ${e.message} (serve PLAYWRIGHT=/…/playwright/index.mjs)`); }
}

let n = 0;
for (const k of pubblicate) {
  const x = k === 'en' ? x_en : esami.get(k);
  const T = k === 'en' ? T_en : costruisciT(x, en, k);
  const pubbl = hrefLingua(k);
  const html = renderPagina({
    T, lang: k, versione: VERSIONE, pubbl, banco: BANCO,
    head: capo({ lang: k, seo: x.seo, pubbl: hreflangTutte, T, aiuto: (nome) => assetUrl(k, nome), mtime: x.mtime }),
    asset: (nome) => assetUrl(k, nome),
  });
  scrivi(join(USCITA, k === 'en' ? 'index.html' : `${k}/index.html`), html);
  if (!MODO_PERCORSO) scrivi(join(USCITA, k === 'en' ? 'llms.txt' : `${k}/llms.txt`), BANCO ? conStato(x.llms, sezioneLlms({ T, lang: k, banco: BANCO, versione: VERSIONE, url: `${BASE}${k === 'en' ? '' : k + '/'}` })) : (x.llms.endsWith('\n') ? x.llms : x.llms + '\n'));
  // gli stati della roadmap che i dati usano e i testi non dicono: la riga resta con il solo segno (pagina.mjs) e la build lo scrive
  if (k === 'en' && BANCO) for (const st of new Set((BANCO.roadmap || []).map((t) => t.status))) if (!T.ha(`benchmark.roadmap.state.${st}`)) avviso(`manca il testo benchmark.roadmap.state.${st} (1-2 parole, in 24 lingue): benchmark.json ha almeno una tappa «${st}» e la riga ha solo il segno`);
  // i blocchi di site.md che la pagina non legge (non è un errore: restano nella fonte)
  if (k === 'en') rapporto.blocchiNonLetti = [...en.blocchi.keys()].filter((id) => !T.letti.has(id));
  if (T.mancanti.size && k !== 'en') rapporto.lingue[k].blocchiMancanti = [...T.mancanti];
  n++;
}

if (!MODO_PERCORSO) {
  scrivi(join(USCITA, '404.html'), pagina404(T_en, hreflangTutte));
  const giorno = (ms) => new Date(ms).toISOString().slice(0, 10);
  const voce = (k) => {
    const x = k === 'en' ? x_en : esami.get(k);
    return `  <url>\n    <loc>${BASE}${k === 'en' ? '' : k + '/'}</loc>\n    <lastmod>${giorno(Math.max(x.mtime, BANCO ? statSync(FILE_BANCO).mtimeMs : 0))}</lastmod>\n${pubblicate.map((a) => `    <xhtml:link rel="alternate" hreflang="${a}" href="${BASE}${a === 'en' ? '' : a + '/'}"/>`).join('\n')}\n    <xhtml:link rel="alternate" hreflang="x-default" href="${BASE}"/>\n  </url>`;
  };
  scrivi(join(USCITA, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${pubblicate.map(voce).join('\n')}\n</urlset>\n`);
  scrivi(join(USCITA, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${BASE}sitemap.xml\n`);
  // file di troppo (la build non cancella)
  const ora = new Set(rapporto.file.map((f) => f.split('\\').join('/')));
  const tutti = (d) => readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? tutti(join(d, e.name)) : [relative(USCITA, join(d, e.name))]));
  rapporto.diTroppo = existsSync(USCITA) ? tutti(USCITA).filter((f) => !ora.has(f)) : [];
  if (rapporto.diTroppo.length) avviso(`file in ${relative(REPO, USCITA) || USCITA} che questa build non produce (non cancellati): ${rapporto.diTroppo.join(', ')}`);
}

// I testi portano la versione per cui sono scritti: nel sito va quella che il sito racconta.
if (!MODO_PERCORSO && VERSIONE !== VERSIONE_TESTI) {
  const v = sostituisciVersione(USCITA, VERSIONE_TESTI, VERSIONE);
  console.log(`versione dei testi ${VERSIONE_TESTI} → ${VERSIONE} (${v.sostituzioni} sostituzioni in ${v.file} file)`);
}
mkdirSync(dirname(RAPPORTO), { recursive: true });
writeFileSync(RAPPORTO, JSON.stringify(rapporto, null, 1));
const non = Object.entries(rapporto.lingue).filter(([, v]) => v.stato === 'non pubblicata');
console.log(`\nSito: ${n} lingue scritte (${pubblicate.join(' ')}) in ${relative(process.cwd(), USCITA) || '.'} · ${rapporto.file.length} file · ${((Date.now() - t0) / 1000).toFixed(1)} s`);
for (const [k, v] of non) console.log(`  non pubblicata ${k}: ${v.motivi.slice(0, 3).join('; ')}${v.motivi.length > 3 ? `; … (${v.motivi.length} motivi)` : ''}`);
if (T_en.daNuovi.size) console.log(`  blocchi presi da blocchi-nuovi.md (non ancora in en/site.md): ${[...T_en.daNuovi].join(', ')}`);
console.log(`Rapporto: ${RAPPORTO}`);
process.exit(rapporto.errori.length || (flag('severo') && non.length) ? 1 : 0);
