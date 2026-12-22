#!/usr/bin/env node
// Testo spezzato in pezzi da un contenitore a griglia o flessibile (incarico 22): una frase con dentro un <code>, un collegamento o una parola intera
// (.intero) diventa tanti elementi della griglia e si legge a pezzi («lumo-/cli» sopra «took»). Cerca ogni contenitore grid/flex che ha fra i figli
// diretti almeno tre pezzi con testo, fra cui un pezzo di testo e un elemento in linea: quella frase non è un elemento solo.
// Uso: node frammenti.mjs <cartella del sito> <uscita.json> [larghezze] [lingue]   (esce con 1 se ne trova)
import {resolve} from 'node:path';
import {writeFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
const SKILL = '/home/dev/.claude/plugins/cache/swissknife/swissknife/0.56.2/skills/design-system-generator/scripts';
const {servi} = await import(pathToFileURL(`${SKILL}/lib/servi.mjs`).href);
const {avvia} = await import(pathToFileURL(`${SKILL}/lib/comune.mjs`).href);
const [radice, uscita, larg = '390,1440', lingue = 'bg,cs,da,de,el,en,es,et,fi,fr,ga,hr,hu,it,lt,lv,mt,nl,pl,pt,ro,sk,sl,sv'] = process.argv.slice(2);
const s = await servi(resolve(radice), {fresco: true});
const b = await avvia('chromium');
const out = []; const visti = new Set(); let guasti = 0;
for (const w of larg.split(',').map(Number)) {
  const ctx = await b.newContext({viewport: {width: w, height: 900}, reducedMotion: 'reduce'});
  for (const k of lingue.split(',')) {
    const p = await ctx.newPage();
    await p.goto(`http://127.0.0.1:${s.address().port}/${k === 'en' ? '' : k + '/'}`, {waitUntil: 'load'});
    await p.evaluate(() => document.fonts.ready);
    await p.evaluate(() => { document.querySelectorAll('details').forEach((d) => { d.open = true; }); document.querySelectorAll('[data-richiudi]').forEach((e) => { if (e.getAttribute('aria-expanded') === 'false') e.click(); }); });
    await p.waitForTimeout(500);
    const r = await p.evaluate(() => {
      const trovati = [];
      for (const e of document.querySelectorAll('body *')) {
        if (!e.getClientRects().length || e.closest('.solo-lettori, [aria-hidden="true"], pre, svg, .stato')) continue;
        const d = getComputedStyle(e).display;
        if (!/^(grid|flex|inline-grid|inline-flex)$/.test(d)) continue;
        const figli = [...e.childNodes];
        const testi = figli.filter((n) => n.nodeType === 3 && n.textContent.trim());
        const inLinea = figli.filter((n) => n.nodeType === 1 && /^(a|abbr|b|bdi|bdo|cite|code|data|dfn|em|i|kbd|mark|q|s|samp|small|span|strong|sub|sup|time|u|var)$/i.test(n.tagName)); // un elemento in linea fra i figli diventa un elemento della griglia (il suo display calcolato è «block»)
        // la frase è spezzata in tre o più elementi della griglia (testo, parola in linea, testo): due pezzi sono un'etichetta e il suo segno o numero
        const conTesto = figli.filter((n) => (n.nodeType === 3 ? n.textContent.trim() : n.nodeType === 1 && n.textContent.trim() && !n.hasAttribute('hidden')));
        // oppure un pezzo di testo che ha uno spazio verso un elemento in linea con testo: in una griglia o in un contenitore flessibile quello spazio si perde
        const spazioPerso = figli.some((n, i) => n.nodeType === 3 && n.textContent.trim() && ((/\s$/.test(n.textContent) && figli[i + 1]?.nodeType === 1 && figli[i + 1].textContent.trim() && !figli[i + 1].hasAttribute('aria-hidden') && inLinea.includes(figli[i + 1])) || (/^\s/.test(n.textContent) && figli[i - 1]?.nodeType === 1 && figli[i - 1].textContent.trim() && !figli[i - 1].hasAttribute('aria-hidden') && inLinea.includes(figli[i - 1]))));
        if (testi.length && inLinea.length && (conTesto.length >= 3 || spazioPerso)) trovati.push(`${e.tagName.toLowerCase()}.${String(e.className).split(' ')[0]}${e.tagName === 'LI' ? ` (en ${e.parentElement.className.split(' ')[0]})` : ''} «${e.textContent.trim().replace(/\s+/g, ' ').slice(0, 50)}»`);
      }
      return trovati;
    });
    for (const t of r) { const chiave = `${w}|${t}`; if (!visti.has(chiave)) { visti.add(chiave); guasti++; console.log(`FRAMMENTO ${k} ${w}: ${t}`); } }
    out.push({lingua: k, larghezza: w, frammenti: r});
    await p.close();
  }
  await ctx.close();
}
await b.close(); s.close();
writeFileSync(resolve(uscita), JSON.stringify(out, null, 1));
console.log(`\nframmenti: ${out.length} pagine, ${guasti} contenitori con testo spezzato`);
process.exit(guasti ? 1 : 0);
