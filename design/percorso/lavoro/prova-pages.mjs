#!/usr/bin/env node
// Il sito costruito, servito sotto /lumo-cli/ come lo serve GitHub Pages (lavoro/servi-pages.mjs), aperto in un browser vero (incarico 13).
// Uso: PLAYWRIGHT=… node lavoro/prova-pages.mjs <chromium|firefox|webkit> [cartella del sito = site/] [--tutti]
// Per ognuna delle lingue pubblicate: la pagina si apre, nessuna richiesta fallita, nessun errore in console, i fogli di stile e i caratteri
// arrivano (greco e cirillico solo dove servono), la sessione parte; poi il cambio di lingua con la sezione, l'indirizzo senza «/»,
// la 404 a profondità diverse, i file di accompagnamento. Esce con 1 se un controllo non passa.
import {resolve, join, dirname} from 'node:path';
import {existsSync} from 'node:fs';
import {fileURLToPath, pathToFileURL} from 'node:url';
const aqui = dirname(fileURLToPath(import.meta.url));
const SKILL = '/home/dev/.claude/plugins/cache/swissknife/swissknife/0.56.2/skills/design-system-generator/scripts';
const {avvia, pagina: avvolgi} = await import(pathToFileURL(`${SKILL}/lib/comune.mjs`).href);
const {servi} = await import(pathToFileURL(join(aqui, 'servi-pages.mjs')).href);
const args = process.argv.slice(2).filter((x) => !x.startsWith('--'));
const [motore = 'chromium', cartella = join(aqui, '../../../site')] = args;
const tutti = process.argv.includes('--tutti');
const PREFISSO = '/lumo-cli/';
const CODICI = ['bg', 'cs', 'da', 'de', 'el', 'en', 'es', 'et', 'fi', 'fr', 'ga', 'hr', 'hu', 'it', 'lt', 'lv', 'mt', 'nl', 'pl', 'pt', 'ro', 'sk', 'sl', 'sv'];
const pubblicate = CODICI.filter((k) => existsSync(join(resolve(cartella), k === 'en' ? 'index.html' : `${k}/index.html`)));
const server = await servi(cartella, PREFISSO);
const base = `http://127.0.0.1:${server.address().port}`;
const browser = await avvia(motore);
let ok = 0, no = 0;
const prova = (nome, vero, dettaglio = '') => { if (vero) { ok++; if (tutti) console.log(`ok  ${nome}`); } else { no++; console.log(`NO  ${nome}${dettaglio ? ' — ' + dettaglio : ''}`); } };

async function apri(percorso, {w = 1440, h = 900, ridotto = false} = {}) {
  const ctx = await browser.newContext({viewport: {width: w, height: h}, reducedMotion: ridotto ? 'reduce' : 'no-preference', locale: 'en'});
  const errori = []; const p = avvolgi(await ctx.newPage(), errori);
  const richieste = []; const fallite = [];
  p.on('response', (r) => { richieste.push(new URL(r.url()).pathname); if (r.status() >= 400 && !r.url().endsWith('/favicon.ico')) fallite.push(`${r.status()} ${new URL(r.url()).pathname}`); });
  p.on('requestfailed', (r) => fallite.push(`fallita ${new URL(r.url()).pathname}`));
  const risposta = await p.goto(base + percorso, {waitUntil: 'networkidle'});
  return {p, ctx, errori, richieste, fallite, risposta};
}

for (const k of pubblicate) {
  const percorso = `${PREFISSO}${k === 'en' ? '' : k + '/'}`;
  const {p, ctx, errori, richieste, fallite, risposta} = await apri(percorso);
  await p.waitForSelector('html.pronta', {state: 'attached', timeout: 10000}).catch(() => {});
  const info = await p.evaluate(async () => {
    await document.fonts.ready;
    const css = getComputedStyle(document.body);
    return {lang: document.documentElement.lang, titolo: document.title, h1: document.querySelector('h1')?.textContent.trim(), fogli: document.styleSheets.length, fontTesto: css.fontFamily, sfondo: css.backgroundColor,
      caricati: [...document.fonts].filter((f) => f.status === 'loaded').map((f) => `${f.family}`.replace(/"/g, '')), larghezza: document.documentElement.scrollWidth, finestra: innerWidth};
  });
  prova(`${k}: risposta 200 a ${percorso}`, risposta.status() === 200, String(risposta.status()));
  prova(`${k}: nessuna richiesta fallita`, fallite.length === 0, fallite.join(', '));
  prova(`${k}: nessun errore in console`, errori.length === 0, errori.join(' | ').slice(0, 200));
  prova(`${k}: lang, titolo e h1`, info.lang === k && info.titolo.startsWith('lumo-cli') && !!info.h1, `${info.lang} «${info.titolo}»`);
  prova(`${k}: i quattro fogli di stile sono applicati (fondo scuro, Inter)`, info.fogli >= 4 && info.sfondo === 'rgb(24, 23, 22)' && /Inter/.test(info.fontTesto), `${info.fogli} fogli, ${info.sfondo}`);
  prova(`${k}: nessuno scorrimento laterale a 1440`, info.larghezza <= info.finestra, `${info.larghezza} > ${info.finestra}`);
  const greco = richieste.some((r) => r.includes('inter-greek')), cirillico = richieste.some((r) => r.includes('inter-cyrillic-wght'));
  // l'elenco delle lingue scrive «български» e «Ελληνικά» nelle loro lettere in ogni pagina: i due sottinsiemi di Inter arrivano sempre (38 KB)
  prova(`${k}: arrivano i caratteri greci e cirillici (servono ai nomi delle lingue, e al testo in el e bg)`, greco && cirillico, `greco ${greco}, cirillico ${cirillico}`);
  prova(`${k}: caratteri latini e del terminale caricati`, info.caricati.includes('Inter') && info.caricati.includes('JetBrains Mono'), info.caricati.join(','));
  const domanda = await p.waitForSelector('[data-sessione] .riga .tasto:not([disabled])', {state: 'attached', timeout: 15000}).then(() => true, () => false);
  prova(`${k}: la sessione arriva alla domanda con le lettere y n a f s`, domanda && (await p.$$eval('[data-sessione] .riga .tasto', (b) => b.map((x) => x.dataset.r).join(''))) === 'ynafs');
  await ctx.close();
}

// ---- l'indirizzo senza «/» finale: Pages porta a «cartella/» ----
{
  const {p, ctx, errori, fallite} = await apri(`${PREFISSO}de`);
  prova('/lumo-cli/de porta a /lumo-cli/de/ e si apre', new URL(p.url()).pathname === `${PREFISSO}de/` && (await p.title()).startsWith('lumo-cli') && !fallite.length && !errori.length, p.url());
  await ctx.close();
}

// ---- il cambio di lingua tiene la sezione, in entrambi i versi, con mouse (computer) ----
if (pubblicate.includes('de')) {
  const {p, ctx} = await apri(`${PREFISSO}#permissionstitle`);
  await p.click('.lingua__pulsante'); await p.waitForTimeout(450);
  await p.click('.lingua__elenco a[lang="de"]');
  await p.waitForURL(`**${PREFISSO}de/#permissionstitle`, {timeout: 8000}).catch(() => {});
  prova('dall\'inglese al tedesco: l\'indirizzo è /lumo-cli/de/#permissionstitle', new URL(p.url()).pathname === `${PREFISSO}de/` && new URL(p.url()).hash === '#permissionstitle', p.url());
  prova('la pagina tedesca è quella corrente (lang e voce segnata)', (await p.evaluate(() => document.documentElement.lang)) === 'de' && (await p.$eval('.lingua__elenco a[aria-current="true"]', (a) => a.lang)) === 'de');
  await p.waitForTimeout(500);
  await p.click('.lingua__pulsante'); await p.waitForTimeout(450);
  await p.click('.lingua__elenco a[lang="en"]');
  await p.waitForURL(`**${PREFISSO}#permissionstitle`, {timeout: 8000}).catch(() => {});
  prova('dal tedesco all\'inglese: /lumo-cli/#permissionstitle', new URL(p.url()).pathname === PREFISSO && new URL(p.url()).hash === '#permissionstitle', p.url());
  await ctx.close();
}

// ---- le lingue non pubblicate sono testo, non collegamenti ----
{
  const {p, ctx} = await apri(PREFISSO);
  const spente = await p.$$eval('.lingua__spenta', (e) => e.map((x) => x.lang));
  const attese = CODICI.filter((k) => !pubblicate.includes(k));
  prova(`le lingue non pubblicate (${attese.length}) sono testo spento`, JSON.stringify(spente.sort()) === JSON.stringify(attese), spente.join(','));
  const nonRispondono = await p.$$eval('.lingua__elenco a', async (a) => { const r = []; for (const x of a) { const res = await fetch(x.href, {method: 'HEAD'}); r.push(res.status); } return r; });
  prova('ogni collegamento dell\'elenco delle lingue risponde 200', nonRispondono.every((s) => s === 200), nonRispondono.join(','));
  await ctx.close();
}

// ---- la 404, a profondità diverse ----
for (const percorso of [`${PREFISSO}nope`, `${PREFISSO}nope/deep/er/path.html`, `${PREFISSO}de/niente/`]) {
  const {p, ctx, richieste, risposta} = await apri(percorso);
  const stile = await p.evaluate(() => ({h1: getComputedStyle(document.querySelector('h1')).fontSize, fondo: getComputedStyle(document.body).backgroundColor, lingue: [...document.querySelectorAll('.piede__collegamenti a')].map((a) => new URL(a.href).pathname), meta: document.querySelector('meta[name=robots]')?.content}));
  prova(`404 a ${percorso}: codice 404, pagina con stile e collegamenti dalla radice del sito`, risposta.status() === 404 && parseFloat(stile.h1) >= 30 && stile.fondo === 'rgb(24, 23, 22)' && stile.meta === 'noindex' && stile.lingue.length === pubblicate.length && stile.lingue.every((l) => l.startsWith(PREFISSO)), JSON.stringify(stile));
  await ctx.close();
}

// ---- i file di accompagnamento ----
{
  const ctx = await browser.newContext(); const p = await ctx.newPage();
  const prendi = async (percorso) => { const r = await p.request.get(base + percorso); return {s: r.status(), t: await r.text(), tipo: r.headers()['content-type']}; };
  const rb = await prendi(`${PREFISSO}robots.txt`), sm = await prendi(`${PREFISSO}sitemap.xml`), ll = await prendi(`${PREFISSO}llms.txt`);
  prova('robots.txt, sitemap.xml e llms.txt rispondono 200', rb.s === 200 && sm.s === 200 && ll.s === 200);
  prova('la sitemap è XML e elenca ogni lingua pubblicata', /xml/.test(sm.tipo) && pubblicate.every((k) => sm.t.includes(`<loc>https://brianidavide.github.io/lumo-cli/${k === 'en' ? '' : k + '/'}</loc>`)));
  for (const k of pubblicate.filter((x) => x !== 'en')) { const r = await prendi(`${PREFISSO}${k}/llms.txt`); if (!(r.s === 200 && /^#\s/.test(r.t))) prova(`${k}/llms.txt`, false, String(r.s)); else ok++; }
  const og = await p.request.get(`${base}${PREFISSO}assets/og.png`);
  prova('assets/og.png risponde come PNG', og.status() === 200 && og.headers()['content-type'] === 'image/png');
  await ctx.close();
}

await browser.close(); server.close();
console.log(`\n${motore}: ${ok} controlli passano, ${no} no · ${pubblicate.length} lingue sotto ${PREFISSO}`);
process.exit(no ? 1 : 0);
