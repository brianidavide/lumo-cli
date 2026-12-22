#!/usr/bin/env node
// Quanti schermi è lunga la pagina a 390×844 in ogni lingua (incarico 22; obiettivo dell'incarico 20: meno di 10 schermi in inglese e nessuna sezione con
// più di 3 paragrafi di prosa di fila), allo stato iniziale: caratteri caricati, i blocchi richiudibili chiusi come li trova chi arriva. Misura anche la
// larghezza del documento a 320 e a 390, e il numero più alto di paragrafi <p> di prosa uno dopo l'altro (fratelli diretti, esclusi i testi per i lettori di schermo,
// le note e i comandi). Uso: node schermi.mjs <cartella del sito> <uscita.json> [lingue]
import {resolve} from 'node:path';
import {writeFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
const SKILL = '/home/dev/.claude/plugins/cache/swissknife/swissknife/0.56.2/skills/design-system-generator/scripts';
const {servi} = await import(pathToFileURL(`${SKILL}/lib/servi.mjs`).href);
const {avvia} = await import(pathToFileURL(`${SKILL}/lib/comune.mjs`).href);
const [radice, uscita, lingue = 'bg,cs,da,de,el,en,es,et,fi,fr,ga,hr,hu,it,lt,lv,mt,nl,pl,pt,ro,sk,sl,sv'] = process.argv.slice(2);
const s = await servi(resolve(radice), {fresco: true});
const b = await avvia('chromium');
const ctx390 = await b.newContext({viewport: {width: 390, height: 844}, deviceScaleFactor: 2, isMobile: true, hasTouch: true, reducedMotion: 'reduce'});
const ctx320 = await b.newContext({viewport: {width: 320, height: 640}, deviceScaleFactor: 2, isMobile: true, hasTouch: true, reducedMotion: 'reduce'});
const righe = [];
for (const k of lingue.split(',')) {
  const url = `http://127.0.0.1:${s.address().port}/${k === 'en' ? '' : k + '/'}`;
  const p = await ctx390.newPage(); await p.goto(url, {waitUntil: 'load'}); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(500);
  const r = await p.evaluate(() => {
    const H = document.documentElement.scrollHeight;
    let max = 0, dove = '';
    for (const sez of document.querySelectorAll('main section, footer')) {
      let corsa = 0;
      for (const f of sez.querySelectorAll(':scope p, :scope > * > p')) { void f; }
      const figli = [...sez.querySelectorAll('p')].filter((x) => x.getClientRects().length && !x.closest('.solo-lettori, .finestra, .schermo, .sessione, .file, .passi, .comandi, .avviso, .banco__quando') && !x.classList.contains('solo-lettori') && !x.classList.contains('classifica__legenda') && x.textContent.trim().length > 60);
      // di fila: nello stesso contenitore, senza altro elemento visibile in mezzo
      for (const p of figli) {
        let n = 1, e = p.nextElementSibling;
        while (e && e.tagName === 'P' && e.getClientRects().length && e.textContent.trim().length > 60) { n++; e = e.nextElementSibling; }
        if (n > max) { max = n; dove = (sez.getAttribute('aria-labelledby') || sez.className); }
      }
    }
    return {altezza: H, doc: document.documentElement.scrollWidth, pFila: max, dove};
  });
  await p.close();
  const q = await ctx320.newPage(); await q.goto(url, {waitUntil: 'load'}); await q.evaluate(() => document.fonts.ready); await q.waitForTimeout(400);
  const w320 = await q.evaluate(() => document.documentElement.scrollWidth); await q.close();
  righe.push({lingua: k, schermi: +(r.altezza / 844).toFixed(2), altezza: r.altezza, doc390: r.doc, doc320: w320, pFila: r.pFila, dove: r.dove});
  console.log(`${k.padEnd(3)} ${(r.altezza / 844).toFixed(2)} schermi  altezza ${r.altezza}  larghezza 390: ${r.doc}  320: ${w320}  paragrafi di fila: ${r.pFila} (${r.dove})`);
}
await b.close(); s.close();
writeFileSync(resolve(uscita), JSON.stringify(righe, null, 1));
const en = righe.find((x) => x.lingua === 'en');
console.log(`\nschermi a 390: ${righe.map((x) => x.schermi).sort((a, c) => a - c)[0]} … ${righe.map((x) => x.schermi).sort((a, c) => c - a)[0]}${en ? ` · inglese ${en.schermi}` : ''} · scorrimento di lato: ${righe.filter((x) => x.doc390 > 390 || x.doc320 > 320).map((x) => x.lingua).join(' ') || 'nessuno'}`);
