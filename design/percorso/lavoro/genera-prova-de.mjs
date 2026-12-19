// prova-de.html: la pagina intera con il testo allungato come lo allunga il tedesco (incarico 11). Non è una traduzione e non va
// pubblicata: serve a vedere se l'impaginazione regge righe più lunghe (+35%) e parole composte lunghe (due parole unite).
// Parte da index.html, quindi segue la pagina: si rifà dopo ogni modifica. Il terminale, i comandi, i nomi dei file e dei modelli
// restano come sono (il programma è in inglese), come le lingue dell'elenco.
// Uso (dalla cartella del percorso): node lavoro/genera-prova-de.mjs
import {writeFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
const SKILL = '/home/dev/.claude/plugins/cache/swissknife/swissknife/0.56.2/skills/design-system-generator/scripts';
const {servi} = await import(pathToFileURL(`${SKILL}/lib/servi.mjs`).href);
const {avvia} = await import(pathToFileURL(`${SKILL}/lib/comune.mjs`).href);
const s = await servi(resolve('.'), {fresco: true});
const b = await avvia('chromium');
const ctx = await b.newContext({javaScriptEnabled: false, viewport: {width: 1440, height: 900}});
const p = await ctx.newPage();
await p.goto(`http://127.0.0.1:${s.address().port}/index.html`, {waitUntil: 'load'});
const html = await p.evaluate(() => {
  const NO = 'script, style, code, pre, .schermo, .chiamate, .riga-comando, .blocco-comandi, .pacco, .file, .quota__giri, .stato, .banner, .tasti, .modo, .scelta-modo, .web, .lingua, .marchio, .segnaposto, .solo-lettori, .viaggio__dove, .finestra__titolo, .zed__riga, .schede__scheda, .archivi td, .tabella-banco td, .tabella-banco th[scope="row"]';
  const SUFFISSI = ['ungen', 'keit', 'lichen', 'schaft', 'ierung'];
  let k = 0;
  const allunga = (testo, titolo) => {
    const parole = testo.split(/(\s+)/);
    for (let i = 0; i < parole.length; i++) {
      const m = /^([A-Za-zÀ-ÿ]{5,})([.,;:]?)$/.exec(parole[i]);
      if (!m) continue;
      const extra = Math.max(2, Math.round(m[1].length * 0.35));
      let suf = ''; while (suf.length < extra) suf += SUFFISSI[k++ % SUFFISSI.length];
      parole[i] = m[1] + suf.slice(0, extra) + m[2];
    }
    // due parole alfabetiche di fila diventano un composto (la parte lunga del tedesco)
    let out = parole.join('');
    if (titolo) out = out.replace(/\b([A-Za-zÀ-ÿ]{4,})\s+([A-Za-zÀ-ÿ]{4,})\b/, (_, a, c) => a + c.toLowerCase());
    return out;
  };
  const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  const nodi = []; for (let n; (n = w.nextNode());) nodi.push(n);
  for (const n of nodi) {
    const el = n.parentElement;
    if (!el || el.closest(NO) || !/[A-Za-z]{5,}/.test(n.textContent)) continue;
    const titolo = !!el.closest('h1, h2, h3, .tratto__titolo, .piede__invito');
    n.textContent = allunga(n.textContent, titolo);
  }
  for (const h of document.querySelectorAll('h1, h2.tratto__titolo, .piede__invito')) h.insertBefore(document.createTextNode('[de] '), h.firstChild);
  document.title = '[de] prova di lunghezza · ' + document.title;
  for (const a of document.querySelectorAll('.testata__sezioni a')) a.insertBefore(document.createTextNode('[de] '), a.firstChild);
  return '<!DOCTYPE html>\n' + document.documentElement.outerHTML;
});
writeFileSync('prova-de.html', html.replace('<html lang="en">', '<html lang="en">'));
console.log('prova-de.html:', html.length, 'caratteri');
await b.close(); s.close();
