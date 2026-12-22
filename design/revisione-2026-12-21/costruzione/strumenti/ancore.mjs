#!/usr/bin/env node
// L'arrivo a un'ancora (incarico 22): aprendo la pagina con #sezione (o con un collegamento del menu) il titolo della sezione, a movimento finito, deve stare sotto la testata
// fissa e dentro lo schermo. Il titolo entra con uno spostamento (translateY) che il salto non conta: senza un margine di scorrimento restava 12 px sotto la testata.
// Uso: node ancore.mjs <sito> <uscita.json> [larghezze=1440,390] [lingue]
import {resolve} from 'node:path';
import {writeFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
const SKILL = '/home/dev/.claude/plugins/cache/swissknife/swissknife/0.56.2/skills/design-system-generator/scripts';
const {servi} = await import(pathToFileURL(`${SKILL}/lib/servi.mjs`).href);
const {avvia} = await import(pathToFileURL(`${SKILL}/lib/comune.mjs`).href);
const [radice, uscita, larg = '1440,390', lingue = 'bg,cs,da,de,el,en,es,et,fi,fr,ga,hr,hu,it,lt,lv,mt,nl,pl,pt,ro,sk,sl,sv'] = process.argv.slice(2);
const ANCORE = ['installtitle', 'benchmarktitle', 'starttitle', 'permissionstitle', 'quotatitle', 'datatitle', 'integrationstitle', 'faqtitle'];
const s = await servi(resolve(radice), {fresco: true});
const b = await avvia('chromium');
const out = []; let guasti = 0;
for (const w of larg.split(',').map(Number)) {
  const ctx = await b.newContext({viewport: {width: w, height: w > 600 ? 900 : 844}, reducedMotion: 'no-preference'});
  for (const k of lingue.split(',')) {
    const base = `http://127.0.0.1:${s.address().port}/${k === 'en' ? '' : k + '/'}`;
    const male = [];
    for (const a of ANCORE) {
      const p = await ctx.newPage();
      await p.goto(`${base}#${a}`, {waitUntil: 'load'}); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(1400);
      const r = await p.evaluate((id) => { const h = document.getElementById(id); const t = document.querySelector('.testata').getBoundingClientRect(); const c = h.getBoundingClientRect(); return {top: Math.round(c.top), sotto: Math.round(t.bottom), fondo: Math.round(c.bottom), alto: innerHeight}; }, a);
      if (r.top < r.sotto || r.fondo > r.alto) male.push(`#${a}: titolo a ${r.top} (testata fino a ${r.sotto})`);
      await p.close();
    }
    if (male.length) { guasti++; console.log(`ANCORA ${k} ${w}: ${male.length} su ${ANCORE.length} · ${male.slice(0, 2).join(' | ')}`); }
    out.push({lingua: k, larghezza: w, male});
  }
  await ctx.close();
}
await b.close(); s.close();
writeFileSync(resolve(uscita), JSON.stringify(out, null, 1));
console.log(`\nancore: ${out.length} pagine × ${ANCORE.length} sezioni, ${guasti} pagine con un titolo sotto la testata`);
process.exit(guasti ? 1 : 0);
