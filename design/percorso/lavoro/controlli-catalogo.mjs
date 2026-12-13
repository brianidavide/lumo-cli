// Il catalogo si apre e si prova (incarico 11): senza errori, con tutte le voci, con i pezzi vivi, a più larghezze.
// Uso: node lavoro/controlli-catalogo.mjs <motore>
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
const SKILL = '/home/dev/.claude/plugins/cache/swissknife/swissknife/0.56.2/skills/design-system-generator/scripts';
const {servi} = await import(pathToFileURL(`${SKILL}/lib/servi.mjs`).href);
const {avvia, pagina: avvolgi} = await import(pathToFileURL(`${SKILL}/lib/comune.mjs`).href);
const motore = process.argv[2] || 'chromium';
const s = await servi(resolve('.'), {fresco: true}); const base = `http://127.0.0.1:${s.address().port}/catalogo.html`;
const b = await avvia(motore); const esiti = [];
const prova = async (nome, fn) => { let r; try { r = await fn(); } catch (e) { r = e.message.split('\n')[0]; } const ok = r === true; esiti.push(ok); console.log(`${ok ? 'ok ' : 'NO '} ${nome}${ok ? '' : ' — ' + r}`); };
for (const [w, h] of [[390, 844], [820, 1180], [1440, 900]]) {
  await prova(`catalogo ${w}: si apre senza errori e senza scorrere di lato, con le quindici voci e la matrice`, async () => {
    const ctx = await b.newContext({viewport: {width: w, height: h}, locale: 'it', reducedMotion: 'reduce', ...(motore !== 'firefox' && w < 900 ? {hasTouch: true} : {})});
    const err = []; const p = avvolgi(await ctx.newPage(), err);
    await p.goto(base, {waitUntil: 'networkidle'}); await p.waitForTimeout(800);
    const r = await p.evaluate(() => ({lato: [document.documentElement.scrollWidth, innerWidth], voci: document.querySelectorAll('.dispositivi__voce').length, righe: document.querySelectorAll('[data-matrice] tbody tr').length, riep: document.querySelectorAll('[data-riepilogo] tbody tr').length, token: document.querySelectorAll('[data-token] tbody tr').length, tratti: document.querySelectorAll('#tratti article.scheda').length, schede: [...document.querySelectorAll('.scheda')].length}));
    // il catalogo ha tabelle larghe dentro riquadri che scorrono: la pagina no
    const cosa = [];
    if (r.lato[0] > r.lato[1]) cosa.push(`scorre di lato ${r.lato[0]}/${r.lato[1]}`);
    if (r.voci !== 15 || r.righe !== 15) cosa.push(`voci ${r.voci}, righe della matrice ${r.righe}`);
    if (r.tratti !== 9) cosa.push(`tratti ${r.tratti} invece di 9`);
    if (r.token < 80) cosa.push(`token ${r.token}`);
    // «ResizeObserver loop completed with undelivered notifications» (solo WebKit, con il movimento ridotto): lo dice WebKit per la pagina caricata nelle cornici dei dispositivi del catalogo
    // (provato il 13/12/2026: la stessa pagina caricata da sola a ognuna delle quindici misure, con movimento ridotto e tocco, non lo dice mai; non viene da pagina.js: con un richiamo rimandato a un timer lo dice lo stesso). Non è un errore: lo spec lo chiama notifica e non è un'eccezione.
    const vere = err.filter((x) => !/Blocked script execution|sandboxed/.test(x) && !(motore === 'webkit' && /ResizeObserver loop completed with undelivered notifications/.test(x))); if (vere.length) cosa.push('errori: ' + vere.slice(0, 2).join(' | '));
    await ctx.close(); return cosa.length ? cosa.join('; ') : true;
  });
}
await prova('catalogo: la copia non riuscita simulata mostra l\'avviso, i dispositivi cambiano la cornice, i titoli rientrano', async () => {
  const ctx = await b.newContext({viewport: {width: 1440, height: 900}, locale: 'it', reducedMotion: 'reduce'}); const p = await ctx.newPage();
  await p.goto(base, {waitUntil: 'networkidle'}); await p.waitForTimeout(500);
  const cosa = [];
  await p.click('[data-copia="c2"]'); await p.waitForTimeout(300);
  const a = await p.evaluate(() => [!!document.querySelector('#c2')?.closest('.riga-comando')?.nextElementSibling?.classList.contains('copia__esito'), document.querySelector('[data-copia="c2"]').dataset.errore]);
  if (!a[0] || a[1] !== 'true') cosa.push('avviso di copia simulato: ' + a);
  await p.click('.dispositivi__voce >> nth=2'); await p.waitForTimeout(300);
  const f = await p.evaluate(() => [document.querySelector('.dispositivi__cornice').style.getPropertyValue('--l'), document.querySelector('[data-dispositivi-didascalia]').textContent.slice(0, 20)]);
  if (f[0] !== '844') cosa.push('cornice: ' + f);
  await p.click('[data-azione="titoli"]'); await p.waitForTimeout(700);
  const t = await p.evaluate(() => [...document.querySelectorAll('#tratti [data-tratto]')].every((x) => x.dataset.visto === 'true'));
  if (!t) cosa.push('i titoli non sono rientrati');
  await ctx.close(); return cosa.length ? cosa.join('; ') : true;
});
await b.close(); s.close();
console.log(`${motore}: ${esiti.filter(Boolean).length} su ${esiti.length}`);
process.exitCode = esiti.every(Boolean) ? 0 : 1;
