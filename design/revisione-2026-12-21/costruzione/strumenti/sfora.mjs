#!/usr/bin/env node
// Scorrimento orizzontale: per ogni lingua e larghezza dice la larghezza del documento e gli elementi che escono a destra o a sinistra
// dello schermo (incarico 22). Uso: node sfora.mjs <cartella del sito> <uscita.json> [larghezze separate da virgola] [lingue]
// Esce con 1 se una pagina scorre di lato o un elemento visibile esce dallo schermo (esclusi quelli dentro un riquadro che scorre apposta).
import {resolve} from 'node:path';
import {writeFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
const SKILL = '/home/dev/.claude/plugins/cache/swissknife/swissknife/0.56.2/skills/design-system-generator/scripts';
const {servi} = await import(pathToFileURL(`${SKILL}/lib/servi.mjs`).href);
const {avvia} = await import(pathToFileURL(`${SKILL}/lib/comune.mjs`).href);
const [radice, uscita, larg = '320,360,390,412,600,768', lingue = 'bg,cs,da,de,el,en,es,et,fi,fr,ga,hr,hu,it,lt,lv,mt,nl,pl,pt,ro,sk,sl,sv'] = process.argv.slice(2);
const s = await servi(resolve(radice), {fresco: true});
const b = await avvia('chromium');
const risultati = [];
let guasti = 0;
for (const w of larg.split(',').map(Number)) {
  const ctx = await b.newContext({viewport: {width: w, height: 800}, reducedMotion: 'reduce'});
  for (const k of lingue.split(',')) {
    const p = await ctx.newPage();
    await p.goto(`http://127.0.0.1:${s.address().port}/${k === 'en' ? '' : k + '/'}`, {waitUntil: 'load'});
    await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(250);
    // apre tutto ciò che si richiude (il telefono lo chiude all'inizio), per misurare anche il contenuto nascosto di default
    await p.evaluate(() => { document.querySelectorAll('details').forEach((d) => { d.open = true; }); document.querySelectorAll('[data-richiudi]').forEach((e) => { if (e.getAttribute('aria-expanded') === 'false') e.click(); }); });
    await p.waitForTimeout(500);
    const r = await p.evaluate((w) => {
      const doc = document.documentElement;
      const fuori = [];
      for (const e of document.querySelectorAll('body *')) {
        const c = e.getBoundingClientRect();
        if (!c.width || !c.height) continue;
        const cs = getComputedStyle(e);
        if (cs.visibility === 'hidden' || cs.display === 'none') continue;
        if (c.right <= w + 0.5 && c.left >= -0.5) continue;
        // dentro un riquadro che scorre apposta (overflow auto/scroll) non conta
        let su = e.parentElement, dentro = false;
        while (su && su !== document.body) { const o = getComputedStyle(su); if (/(auto|scroll|hidden|clip)/.test(o.overflowX) && su.getBoundingClientRect().right <= w + 0.5) { dentro = true; break; } su = su.parentElement; }
        if (dentro) continue;
        if (e.closest('.solo-lettori')) continue;
        fuori.push(`${e.tagName.toLowerCase()}${e.className && typeof e.className === 'string' ? '.' + e.className.trim().split(/\s+/).join('.') : ''} [${Math.round(c.left)}..${Math.round(c.right)}] «${(e.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 40)}»`);
      }
      return {scrollWidth: doc.scrollWidth, clientWidth: doc.clientWidth, fuori: fuori.slice(0, 12), n: fuori.length};
    }, w);
    const guasto = r.scrollWidth > w || r.n > 0;
    if (guasto) guasti++;
    risultati.push({lingua: k, larghezza: w, ...r, guasto});
    if (guasto) console.log(`SFORA ${k} ${w}: documento ${r.scrollWidth}, ${r.n} elementi fuori · ${r.fuori.slice(0, 4).join(' | ')}`);
    await p.close();
  }
  await ctx.close();
}
await b.close(); s.close();
writeFileSync(resolve(uscita), JSON.stringify(risultati, null, 1));
console.log(`\nsfora: ${risultati.length} pagine misurate, ${guasti} con scorrimento o elementi fuori`);
process.exit(guasti ? 1 : 0);
