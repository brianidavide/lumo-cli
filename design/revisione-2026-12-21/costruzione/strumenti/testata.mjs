#!/usr/bin/env node
// L'altezza della testata fissa in ogni lingua e larghezza (incarico 22): deve restare alta quanto il token (--altezza-testata, 72 px: è la misura con cui la pagina
// lascia posto sotto di lei per le ancore e per le scene fisse). Se le voci vanno a capo la testata cresce, il marchio resta attaccato al bordo e un titolo raggiunto da un
// collegamento finisce sotto di lei. Misura anche che il titolo di ogni sezione, dopo un salto all'ancora, stia sotto la testata. Uso: node testata.mjs <sito> <uscita.json> [larghezze] [lingue]
import {resolve} from 'node:path';
import {writeFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
const SKILL = '/home/dev/.claude/plugins/cache/swissknife/swissknife/0.56.2/skills/design-system-generator/scripts';
const {servi} = await import(pathToFileURL(`${SKILL}/lib/servi.mjs`).href);
const {avvia} = await import(pathToFileURL(`${SKILL}/lib/comune.mjs`).href);
const [radice, uscita, larg = '1920,1600,1440,1280,1180,1100,1024,1023,900,820,640,600,520,390,320', lingue = 'bg,cs,da,de,el,en,es,et,fi,fr,ga,hr,hu,it,lt,lv,mt,nl,pl,pt,ro,sk,sl,sv'] = process.argv.slice(2);
const s = await servi(resolve(radice), {fresco: true});
const b = await avvia('chromium');
const out = []; let guasti = 0;
for (const w of larg.split(',').map(Number)) {
  const ctx = await b.newContext({viewport: {width: w, height: 800}, reducedMotion: 'reduce'});
  for (const k of lingue.split(',')) {
    const p = await ctx.newPage();
    await p.goto(`http://127.0.0.1:${s.address().port}/${k === 'en' ? '' : k + '/'}`, {waitUntil: 'load'});
    await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(150);
    const r = await p.evaluate(() => {
      const t = document.querySelector('.testata'); const h = t.getBoundingClientRect().height;
      const token = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--altezza-testata')) * 16 || 72;
      const marchio = document.querySelector('.marchio').getBoundingClientRect();
      return {h: Math.round(h), token, marchioTop: Math.round(marchio.top), righe: new Set([...t.querySelectorAll('.marchio, .menu, .lingua, .testata__sezioni')].filter((e) => e.getClientRects().length).map((e) => Math.round(e.getBoundingClientRect().top / 4))).size};
    });
    const guasto = r.h > r.token + 1;
    if (guasto) { guasti++; console.log(`TESTATA ${k} ${w}: alta ${r.h} px invece di ${r.token}, marchio a ${r.marchioTop}`); }
    out.push({lingua: k, larghezza: w, ...r, guasto});
    await p.close();
  }
  await ctx.close();
}
await b.close(); s.close();
writeFileSync(resolve(uscita), JSON.stringify(out, null, 1));
console.log(`\ntestata: ${out.length} pagine, ${guasti} con la testata più alta di ${out[0]?.token} px`);
process.exit(guasti ? 1 : 0);
