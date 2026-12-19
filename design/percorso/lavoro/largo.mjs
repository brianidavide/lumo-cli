// Quali elementi escono dalla larghezza dello schermo, con il carattere del browser al 125/150/200%. Uso: node lavoro/largo.mjs <pagina> <percento> <larghezza> [altezza]
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
const SKILL = '/home/dev/.claude/plugins/cache/swissknife/swissknife/0.56.2/skills/design-system-generator/scripts';
const {servi} = await import(pathToFileURL(`${SKILL}/lib/servi.mjs`).href);
const {avvia, fontiCarattere} = await import(pathToFileURL(`${SKILL}/lib/comune.mjs`).href);
const [pagina = 'index.html', pc = '125', w = '360', h = '760'] = process.argv.slice(2);
const s = await servi(resolve('.'), {fresco: true});
const b = await avvia('chromium');
const ctx = await b.newContext({viewport: {width: +w, height: +h}, reducedMotion: 'reduce', hasTouch: +w < 900});
const p = await ctx.newPage();
const c = await ctx.newCDPSession(p); await c.send('Page.setFontSizes', {fontSizes: fontiCarattere(+pc)});
await p.goto(`http://127.0.0.1:${s.address().port}/${pagina}`, {waitUntil: 'networkidle'}); await p.waitForTimeout(800);
const alto = await p.evaluate(() => document.documentElement.scrollHeight);
for (let y = 0; y < alto; y += 300) { await p.evaluate((y) => scrollTo(0, y), y); await p.waitForTimeout(250); const sw = await p.evaluate(() => document.documentElement.scrollWidth); if (sw > +w) { console.log('scorre di lato a y =', y, 'larghezza', sw); break; } }
const r = await p.evaluate(() => {
  const L = innerWidth, out = [];
  const nome = (e) => e.tagName.toLowerCase() + (e.id ? '#' + e.id : '') + (typeof e.className === 'string' && e.className ? '.' + e.className.trim().split(/\s+/)[0] : '');
  for (const e of document.querySelectorAll('body *')) {
    if (e.closest('.solo-lettori, script, style')) continue;
    const q = e.getBoundingClientRect(); if (q.width === 0 || q.height === 0) continue;
    const s = getComputedStyle(e); if (s.display === 'none') continue;
    if (q.right > L + 1 || q.left < -1) out.push([nome(e), Math.round(q.left), Math.round(q.right), (e.textContent || '').trim().slice(0, 24)]);
  }
  return {sw: document.documentElement.scrollWidth, L, out: out.slice(0, 40)};
});
console.log(r.sw, '/', r.L); for (const o of r.out) console.log(o.join(' | '));
await b.close(); s.close();
