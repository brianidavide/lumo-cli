// Foto della pagina schermata per schermata (senza foto «pagina intera», che rimette il carattere a 16 px e perde gli stati
// legati allo scorrimento). Serve la cartella da sola, in primo piano.
// Uso: node lavoro/foto-schermate.mjs <cartella del sito> <cartella di uscita> <LxA> [--motore chromium|firefox|webkit]
//        [--senza-js] [--ridotto] [--dpr 1] [--pagina index.html] [--prefisso nome] [--passo 0.85] [--carattere 125|150|200]
import {mkdirSync} from 'node:fs';
import {resolve, dirname} from 'node:path';
import {fileURLToPath, pathToFileURL} from 'node:url';
const SKILL = '/home/dev/.claude/plugins/cache/swissknife/swissknife/0.56.2/skills/design-system-generator/scripts';
const {servi} = await import(pathToFileURL(`${SKILL}/lib/servi.mjs`).href);
const {avvia, pagina: avvolgi, assesta, fontiCarattere} = await import(pathToFileURL(`${SKILL}/lib/comune.mjs`).href);
const a = process.argv.slice(2);
const opz = (n, d) => { const i = a.indexOf(n); return i < 0 ? d : a[i + 1]; };
const [cartella, uscita, misura] = a;
const [L, A] = misura.split('x').map(Number);
const motore = opz('--motore', 'chromium'), dpr = +opz('--dpr', 1), file = opz('--pagina', 'index.html'), passo = +opz('--passo', 0.85);
const prefisso = opz('--prefisso', `${motore}-${L}x${A}`), senzaJs = a.includes('--senza-js'), ridotto = a.includes('--ridotto');
const carattere = opz('--carattere', null);
mkdirSync(uscita, {recursive: true});
const s = await servi(resolve(cartella), {fresco: true});
const b = await avvia(motore, carattere ? {px: fontiCarattere(+carattere).standard} : {});
const ctx = await b.newContext({viewport: {width: L, height: A}, deviceScaleFactor: dpr, locale: 'en', javaScriptEnabled: !senzaJs, reducedMotion: ridotto ? 'reduce' : 'no-preference', ...(motore !== 'firefox' && L < 900 ? {hasTouch: true} : {})});
const err = [], p = avvolgi(await ctx.newPage(), err);
if (carattere && motore === 'chromium') { const c = await ctx.newCDPSession(p); await c.send('Page.setFontSizes', {fontSizes: fontiCarattere(+carattere)}); }
await p.goto(`http://127.0.0.1:${s.address().port}/${file}`, {waitUntil: 'networkidle'});
await p.waitForTimeout(ridotto || senzaJs ? 500 : 6500);
if (!senzaJs) await assesta(p).catch(() => {});
const alto = () => p.evaluate(() => document.documentElement.scrollHeight);
let n = 0, y = 0, h = await alto();
const nomi = [];
for (;;) {
  await p.evaluate((y) => window.scrollTo(0, y), y);
  await p.waitForTimeout(ridotto || senzaJs ? 150 : 1800);
  const f = `${uscita}/${prefisso}-${String(n).padStart(2, '0')}.png`;
  await p.screenshot({path: f}); nomi.push(f); n++;
  const h2 = await alto();
  if (y + A >= h2) break;
  y = Math.min(y + Math.round(A * passo), h2 - A); h = h2;
}
const lato = await p.evaluate(() => [document.documentElement.scrollWidth, innerWidth]);
console.log(`${n} schermate, altezza ${h}, larghezza scorrevole ${lato[0]}/${lato[1]}${lato[0] > lato[1] ? '  ← SCORRE DI LATO' : ''}${err.length ? '\nerrori: ' + err.join(' | ') : ''}`);
console.log(nomi.join('\n'));
await b.close(); s.close();
