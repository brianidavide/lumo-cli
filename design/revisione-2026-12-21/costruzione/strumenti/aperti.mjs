#!/usr/bin/env node
// Ciò che un gesto apre si vede davvero (incarico 22, presidi: «lo stato si guarda come lo vede la persona»): il menu delle sezioni e l'elenco delle lingue, aperti con il
// mouse (clic) e con la tastiera (Invio), in ogni lingua e a più larghezze. Per ogni voce dell'elenco aperto prova che il punto al suo centro, nello schermo, colpisce quella voce (se
// un ritaglio o un altro strato la copre, colpisce altro: era il caso della testata con un clip-path, che nascondeva l'elenco delle lingue a ogni larghezza), che la voce sta
// dentro lo schermo, e che dopo Esc l'elenco si richiude e il fuoco torna al pulsante. Uso: node aperti.mjs <sito> <uscita.json> [larghezze] [lingue]
import {resolve} from 'node:path';
import {writeFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
const SKILL = '/home/dev/.claude/plugins/cache/swissknife/swissknife/0.56.2/skills/design-system-generator/scripts';
const {servi} = await import(pathToFileURL(`${SKILL}/lib/servi.mjs`).href);
const {avvia} = await import(pathToFileURL(`${SKILL}/lib/comune.mjs`).href);
const [radice, uscita, larg = '1920,1440,1024,820,600,390,320', lingue = 'bg,cs,da,de,el,en,es,et,fi,fr,ga,hr,hu,it,lt,lv,mt,nl,pl,pt,ro,sk,sl,sv'] = process.argv.slice(2);
const s = await servi(resolve(radice), {fresco: true});
const b = await avvia('chromium');
const out = []; let guasti = 0;
const COSE = [
  {nome: 'elenco delle lingue', pulsante: '.lingua__pulsante', pannello: '.lingua__elenco', voci: '.lingua__elenco a[href]'},
  {nome: 'menu delle sezioni', pulsante: '.menu__pulsante', pannello: '.testata__sezioni', voci: '.testata__sezioni a'},
];
for (const w of larg.split(',').map(Number)) {
  const ctx = await b.newContext({viewport: {width: w, height: w > 600 ? 900 : 700}, reducedMotion: 'reduce', ...(w < 700 ? {hasTouch: true} : {})});
  for (const k of lingue.split(',')) {
    const p = await ctx.newPage();
    await p.goto(`http://127.0.0.1:${s.address().port}/${k === 'en' ? '' : k + '/'}`, {waitUntil: 'load'});
    await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(200);
    for (const c of COSE) {
      if (!(await p.isVisible(c.pulsante))) continue; // il menu al computer non c'è: le voci sono in riga
      for (const modo of ['mouse', 'tastiera']) {
        await p.evaluate(() => window.scrollTo(0, 1200)); await p.waitForTimeout(100); // la testata è fissa: si prova anche dopo aver scorso
        if (modo === 'mouse') await p.click(c.pulsante); else { await p.focus(c.pulsante); await p.keyboard.press('Enter'); }
        await p.waitForTimeout(500);
        const r = await p.evaluate(({pannello, voci}) => {
          const pan = document.querySelector(pannello); const el = [...document.querySelectorAll(voci)].filter((a) => a.getClientRects().length);
          const male = [];
          for (const a of el) {
            const r = a.getBoundingClientRect(); const x = r.left + r.width / 2, y = r.top + Math.min(r.height / 2, 12);
            if (x < 0 || y < 0 || x > innerWidth || y > innerHeight || r.right > innerWidth + 0.5 || r.left < -0.5) { male.push(`«${a.textContent.trim().slice(0, 14)}» fuori dallo schermo`); continue; }
            const t = document.elementFromPoint(x, y);
            if (!t || !(a === t || a.contains(t))) male.push(`«${a.textContent.trim().slice(0, 14)}» coperta da ${t ? t.tagName.toLowerCase() + '.' + String(t.className).split(' ')[0] : 'niente'}`);
          }
          return {voci: el.length, male};
        }, c);
        const chiusa = [];
        await p.keyboard.press('Escape'); await p.waitForTimeout(500);
        const dopo = await p.evaluate(({pulsante, pannello}) => ({aperto: document.querySelector(pulsante).getAttribute('aria-expanded'), fuoco: document.activeElement === document.querySelector(pulsante), visibile: getComputedStyle(document.querySelector(pannello)).visibility}), c);
        if (dopo.aperto !== 'false') chiusa.push('dopo Esc è ancora aperto');
        if (!dopo.fuoco && modo === 'tastiera') chiusa.push('dopo Esc il fuoco non torna al pulsante');
        const difetti = [...(r.voci === 0 ? ['nessuna voce visibile'] : []), ...r.male.slice(0, 3), ...chiusa];
        if (difetti.length) { guasti++; console.log(`APERTO ${k} ${w} ${c.nome} (${modo}): ${difetti.join(' | ')}`); }
        out.push({lingua: k, larghezza: w, cosa: c.nome, modo, voci: r.voci, difetti});
      }
    }
    await p.close();
  }
  await ctx.close();
}
await b.close(); s.close();
writeFileSync(resolve(uscita), JSON.stringify(out, null, 1));
console.log(`\naperti: ${out.length} prove (${lingue.split(',').length} lingue × ${larg.split(',').length} larghezze × elenco e menu × mouse e tastiera), ${guasti} con difetti`);
process.exit(guasti ? 1 : 0);
