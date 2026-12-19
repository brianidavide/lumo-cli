// Che cosa sta nel primo schermo di ogni dispositivo di dispositivi.mjs: dove finiscono il titolo, la domanda di permesso, la riga dei
// tasti (al telefono), il comando principale e il file che cambia con la risposta. Misure, non giudizi: dicono su quali schermi la
// decisione 7 (la domanda nel primo schermo) vale e su quali no. Uso: node lavoro/primo-schermo-dispositivi.mjs <motore> > file.json
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
const SKILL = '/home/dev/.claude/plugins/cache/swissknife/swissknife/0.56.2/skills/design-system-generator/scripts';
const {servi} = await import(pathToFileURL(`${SKILL}/lib/servi.mjs`).href);
const {avvia} = await import(pathToFileURL(`${SKILL}/lib/comune.mjs`).href);
const {DISPOSITIVI} = await import(pathToFileURL(`${SKILL}/dispositivi.mjs`).href);
const motore = process.argv[2] || 'chromium';
const s = await servi(resolve('.'), {fresco: true});
const b = await avvia(motore);
const out = [];
for (const d of DISPOSITIVI) {
  const ctx = await b.newContext({viewport: {width: d.w, height: d.h}, reducedMotion: 'reduce', locale: 'en', ...(motore !== 'firefox' && d.w < 900 ? {hasTouch: true} : {})});
  const p = await ctx.newPage();
  await p.goto(`http://127.0.0.1:${s.address().port}/index.html`, {waitUntil: 'networkidle'}); await p.waitForTimeout(600);
  const r = await p.evaluate(() => {
    const giu = (sel) => { const e = document.querySelector(sel); if (!e || e.getClientRects().length === 0) return null; return Math.round(e.getBoundingClientRect().bottom); };
    const su = (sel) => { const e = document.querySelector(sel); if (!e || e.getClientRects().length === 0) return null; return Math.round(e.getBoundingClientRect().top); };
    const k = [...document.querySelectorAll('[data-sessione] .tasto')].map((e) => Math.round(e.getBoundingClientRect().bottom));
    return {domandaFine: k.length ? Math.max(...k) : null, rigaTasti: giu('[data-tasti]'), stato: giu('[data-sessione] .stato'), fileInizio: su('[data-file]'), fileFine: giu('[data-file]'), comando: giu('.azioni .comando')};
  });
  out.push({dispositivo: d.nome, w: d.w, h: d.h, ...r, domandaInVista: r.domandaFine !== null && r.domandaFine <= d.h, fileInVista: r.fileFine !== null && r.fileFine <= d.h, comandoInVista: r.comando !== null && r.comando <= d.h});
  await ctx.close();
}
console.log(JSON.stringify({motore, generato: new Date().toISOString(), dispositivi: out}, null, 1));
await b.close(); s.close();
