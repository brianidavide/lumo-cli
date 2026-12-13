// Le foto dei difetti d'aspetto che non spettano a chi costruisce (scelte per il proprietario). Uso: node lavoro/foto-scelte.mjs
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
const SKILL = '/home/dev/.claude/plugins/cache/swissknife/swissknife/0.56.2/skills/design-system-generator/scripts';
const {servi} = await import(pathToFileURL(`${SKILL}/lib/servi.mjs`).href);
const {avvia} = await import(pathToFileURL(`${SKILL}/lib/comune.mjs`).href);
const s = await servi(resolve('.'), {fresco: true}); const base = `http://127.0.0.1:${s.address().port}/index.html`;
const b = await avvia('chromium'); const out = 'prove/completamento/scelte';
const apri = async (w, h, ridotto = true) => { const ctx = await b.newContext({viewport: {width: w, height: h}, locale: 'en', reducedMotion: ridotto ? 'reduce' : 'no-preference', hasTouch: w < 900}); const p = await ctx.newPage(); await p.goto(base, {waitUntil: 'networkidle'}); await p.waitForTimeout(900); return [ctx, p]; };
for (const [w, h, nome] of [[360, 740, 'telefono-piccolo'], [750, 832, 'fold-aperto'], [844, 390, 'telefono-girato'], [421, 616, 'pura-x-max-chiuso'], [390, 844, 'telefono']]) {
  const [ctx, p] = await apri(w, h);
  await p.screenshot({path: `${out}/primo-schermo-${nome}-${w}x${h}.png`});
  if (w === 390 || w === 360) { await p.keyboard.press('y'); await p.waitForTimeout(500); await p.screenshot({path: `${out}/dopo-y-${nome}-${w}x${h}.png`}); }
  await ctx.close();
}
{ const [ctx, p] = await apri(390, 844); await p.evaluate(() => document.querySelector('#benchmarktitle').scrollIntoView({block: 'start'})); await p.waitForTimeout(400); await p.screenshot({path: `${out}/benchmark-390x844.png`}); await ctx.close(); }
{ const [ctx, p] = await apri(1440, 900, false); await p.evaluate(() => document.querySelector('#starttitle').scrollIntoView({block: 'start'})); await p.waitForTimeout(1200); await p.screenshot({path: `${out}/terminale-vuoto-avvio-1440x900.png`}); await ctx.close(); }
{ const [ctx, p] = await apri(390, 844); await p.evaluate(() => document.querySelector('[data-permessi]').scrollIntoView({block: 'start'})); await p.waitForTimeout(400); await p.screenshot({path: `${out}/permessi-390x844.png`}); await ctx.close(); }
await b.close(); s.close();
