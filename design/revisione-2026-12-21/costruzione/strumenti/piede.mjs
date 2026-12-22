#!/usr/bin/env node
// Il piede a larghezze strette: un collegamento più largo della sua cella (o che esce dalla cella senza uscire dallo schermo, e perciò
// non lo vede sfora.mjs) è un difetto. Uso: node piede.mjs <cartella del sito> <uscita.json> [larghezze] [fattore del testo, 1 = 100%]
import {resolve} from 'node:path';
import {writeFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
const SKILL = '/home/dev/.claude/plugins/cache/swissknife/swissknife/0.56.2/skills/design-system-generator/scripts';
const {servi} = await import(pathToFileURL(`${SKILL}/lib/servi.mjs`).href);
const {avvia} = await import(pathToFileURL(`${SKILL}/lib/comune.mjs`).href);
const [radice, uscita, larg = '320,340,360,390,430', fattore = '1'] = process.argv.slice(2);
const LINGUE = 'bg,cs,da,de,el,en,es,et,fi,fr,ga,hr,hu,it,lt,lv,mt,nl,pl,pt,ro,sk,sl,sv'.split(',');
const s = await servi(resolve(radice), {fresco: true});
const b = await avvia('chromium');
const out = []; let guasti = 0;
for (const w of larg.split(',').map(Number)) {
  const ctx = await b.newContext({viewport: {width: w, height: 800}, reducedMotion: 'reduce'});
  for (const k of LINGUE) {
    const p = await ctx.newPage();
    await p.goto(`http://127.0.0.1:${s.address().port}/${k === 'en' ? '' : k + '/'}`, {waitUntil: 'load'});
    if (fattore !== '1') await p.evaluate((f) => { document.documentElement.style.fontSize = `${16 * f}px`; }, +fattore);
    await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(200);
    const r = await p.evaluate(() => [...document.querySelectorAll('.piede__collegamenti li a')].map((a) => {
      const li = a.closest('li').getBoundingClientRect();
      // la larghezza che il testo vuole davvero: il rettangolo più largo fra i suoi pezzi
      const pezzi = [...a.querySelectorAll('*'), a].map((e) => e.getBoundingClientRect());
      const destra = Math.max(...pezzi.map((c) => c.right)), sinistra = Math.min(...pezzi.map((c) => c.left));
      const range = document.createRange(); range.selectNodeContents(a);
      const testo = [...range.getClientRects()].reduce((m, c) => Math.max(m, c.right), 0);
      return {testo: a.textContent.trim(), cella: [Math.round(li.left), Math.round(li.right)], destra: Math.round(Math.max(destra, testo)), sinistra: Math.round(sinistra), fuori: Math.max(destra, testo) > li.right + 0.5, scorre: a.scrollWidth > a.clientWidth + 1};
    }));
    // il gattino sta accanto ai collegamenti (a sinistra), non sopra: se la griglia del piede non si legge (una dichiarazione non valida torna a una colonna sola) cade sopra
    const posto = await p.evaluate(() => { const g = document.querySelector('.piede__collegamenti .piede__gatto')?.getBoundingClientRect(); const a = document.querySelector('.piede__collegamenti li a')?.getBoundingClientRect(); return g && a ? {sopra: g.bottom <= a.top + 1, adestra: g.right > a.left + 1} : null; });
    if (w < 640 && posto && (posto.sopra || posto.adestra)) r.push({testo: 'gattino', cella: [0, 0], destra: 0, sinistra: 0, fuori: true, scorre: false, nota: posto.sopra ? 'il gattino sta sopra i collegamenti' : 'il gattino sta a destra del primo collegamento'});
    const cattivi = r.filter((x) => x.fuori || x.scorre);
    if (cattivi.length) { guasti++; console.log(`PIEDE ${k} ${w}: ${cattivi.map((x) => x.nota ? x.nota : `«${x.testo}» cella ${x.cella.join('..')} testo fino a ${x.destra}`).join(' | ')}`); }
    out.push({lingua: k, larghezza: w, collegamenti: r, guasto: cattivi.length > 0});
    await p.close();
  }
  await ctx.close();
}
await b.close(); s.close();
writeFileSync(resolve(uscita), JSON.stringify(out, null, 1));
console.log(`\npiede: ${out.length} pagine, ${guasti} con un collegamento che esce dalla sua cella`);
process.exit(guasti ? 1 : 0);
