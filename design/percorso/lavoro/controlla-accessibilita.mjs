#!/usr/bin/env node
// Le due regole di Lighthouse (axe) che avevano trovato difetti nella pagina, provate su tutte le lingue del sito a tre larghezze:
// niente di focalizzabile dentro un elemento aria-hidden; il nome accessibile di ogni comando con aria-label contiene il testo che si vede (WCAG 2.5.3).
// Uso: PLAYWRIGHT=… node lavoro/controlla-accessibilita.mjs [cartella del sito = site/]   (esce con 1 se qualcosa non torna)
import {resolve, join, dirname} from 'node:path';
import {existsSync} from 'node:fs';
import {fileURLToPath, pathToFileURL} from 'node:url';
const aqui = dirname(fileURLToPath(import.meta.url));
const SK = '/home/dev/.claude/plugins/cache/swissknife/swissknife/0.56.2/skills/design-system-generator/scripts';
const {servi} = await import(pathToFileURL(`${SK}/lib/servi.mjs`).href);
const {avvia} = await import(pathToFileURL(`${SK}/lib/comune.mjs`).href);
const sito = resolve(process.argv[2] ?? join(aqui, '../../../site'));
const CODICI = ['bg', 'cs', 'da', 'de', 'el', 'en', 'es', 'et', 'fi', 'fr', 'ga', 'hr', 'hu', 'it', 'lt', 'lv', 'mt', 'nl', 'pl', 'pt', 'ro', 'sk', 'sl', 'sv'].filter((k) => existsSync(join(sito, k === 'en' ? 'index.html' : `${k}/index.html`)));
const s = await servi(sito, {fresco: true}); const b = await avvia('chromium'); let no = 0, n = 0;
for (const k of CODICI) for (const [w, h] of [[1440, 900], [390, 844], [820, 1180]]) {
  const ctx = await b.newContext({viewport: {width: w, height: h}, reducedMotion: 'reduce', ...(w < 900 ? {hasTouch: true} : {})}); const p = await ctx.newPage();
  await p.goto(`http://127.0.0.1:${s.address().port}/${k === 'en' ? '' : k + '/'}`, {waitUntil: 'networkidle'}); await p.waitForTimeout(500);
  const r = await p.evaluate(() => {
    const norm = (t) => t.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
    const visibile = (e) => e.getClientRects().length > 0 && getComputedStyle(e).visibility !== 'hidden';
    const focalizzabile = (e) => !e.disabled && e.tabIndex >= 0 && visibile(e);
    const dentro = [...document.querySelectorAll('[aria-hidden="true"]')].flatMap((c) => [...c.querySelectorAll('a[href], button, input, select, textarea, [tabindex]')].filter(focalizzabile).map((e) => `${e.tagName.toLowerCase()}.${String(e.className).split(' ')[0]}`));
    const nomi = [...document.querySelectorAll('a[aria-label], button[aria-label]')].filter((e) => visibile(e) && !e.closest('[aria-hidden="true"]')).flatMap((e) => {
      const c = e.cloneNode(true); c.querySelectorAll('[aria-hidden="true"], .solo-lettori').forEach((x) => x.remove());
      const t = norm(c.textContent); return t && !norm(e.getAttribute('aria-label')).includes(t) ? [`«${t}» non è nel nome «${e.getAttribute('aria-label')}»`] : [];
    });
    return [...(dentro.length ? [`dentro aria-hidden: ${dentro.join(', ')}`] : []), ...nomi];
  });
  n++; if (r.length) { no++; console.log(`NO  ${k} ${w}: ${r.join('; ')}`); }
  await ctx.close();
}
await b.close(); s.close();
console.log(`${n - no} su ${n} pagine a posto (${CODICI.length} lingue × 3 larghezze)`);
process.exit(no ? 1 : 0);
