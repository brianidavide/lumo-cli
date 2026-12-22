#!/usr/bin/env node
// La testata in una riga (incarico 25): per ogni lingua e larghezza conta le righe delle cose che si vedono (marchio, voci fisse, Sections, lingua),
// controlla che nessuna si sovrapponga a un'altra e che la testata resti alta quanto il token; dice che cosa la pagina ha tolto (data-senza).
// Uso: node testata-righe.mjs <sito> <uscita.json> [larghezze] [lingue]
import {resolve} from 'node:path';
import {writeFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
const SKILL = '/home/dev/.claude/plugins/cache/swissknife/swissknife/0.56.2/skills/design-system-generator/scripts';
const {servi} = await import(pathToFileURL(`${SKILL}/lib/servi.mjs`).href);
const {avvia} = await import(pathToFileURL(`${SKILL}/lib/comune.mjs`).href);
const [radice, uscita, larg = '320,340,360,390,414,480,600,640,768,820,900,1023,1024,1100,1180,1280,1366,1440,1600,1920', lingue = 'bg,cs,da,de,el,en,es,et,fi,fr,ga,hr,hu,it,lt,lv,mt,nl,pl,pt,ro,sk,sl,sv'] = process.argv.slice(2);
const s = await servi(resolve(radice), {fresco: true});
const b = await avvia('chromium');
const out = []; let guasti = 0;
for (const w of larg.split(',').map(Number)) {
  const ctx = await b.newContext({viewport: {width: w, height: 800}, reducedMotion: 'reduce'});
  for (const k of lingue.split(',')) {
    const p = await ctx.newPage();
    await p.goto(`http://127.0.0.1:${s.address().port}/${k === 'en' ? '' : k + '/'}`, {waitUntil: 'load'});
    await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(200);
    const r = await p.evaluate(() => {
      const t = document.querySelector('.testata');
      const cose = [...t.querySelectorAll('.marchio, .testata__fissa, .menu__pulsante, .lingua__pulsante')].filter((e) => e.getClientRects().length && e.getBoundingClientRect().width > 0);
      const R = cose.map((e) => e.getBoundingClientRect());
      const centri = R.map((r) => r.top + r.height / 2);
      const righe = Math.round((Math.max(...centri) - Math.min(...centri)) / 20) + 1;
      let sovrapposte = 0;
      for (let i = 0; i < R.length; i++) for (let j = i + 1; j < R.length; j++) { const a = R[i], c = R[j]; if (a.left < c.right - 1 && c.left < a.right - 1 && a.top < c.bottom - 1 && c.top < a.bottom - 1) sovrapposte++; }
      const fuori = R.filter((r) => r.left < -0.5 || r.right > innerWidth + 0.5).length;
      const token = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--altezza-testata')) * 16 || 72;
      return {h: Math.round(t.getBoundingClientRect().height), token, righe, sovrapposte, fuori, senza: t.dataset.senza || '', voci: cose.map((e) => e.className.split(' ')[0]).join(' ')};
    });
    const guasto = r.righe > 1 || r.sovrapposte > 0 || r.fuori > 0 || r.h > r.token + 1;
    if (guasto) { guasti++; console.log(`TESTATA ${k} ${w}: righe ${r.righe}, sovrapposte ${r.sovrapposte}, fuori ${r.fuori}, alta ${r.h}, senza «${r.senza}»`); }
    out.push({lingua: k, larghezza: w, ...r, guasto});
    await p.close();
  }
  await ctx.close();
}
await b.close(); s.close();
writeFileSync(resolve(uscita), JSON.stringify(out, null, 1));
const conta = (f) => out.filter(f).length;
console.log(`\ntestata: ${out.length} pagine, ${guasti} guaste; con Install e benchmark entrambe visibili: ${conta((x) => !/install|benchmark/.test(x.senza))}; solo il benchmark: ${conta((x) => /install/.test(x.senza) && !/benchmark/.test(x.senza))}; nessuna: ${conta((x) => /benchmark/.test(x.senza))}; a capo («capo»): ${conta((x) => /capo/.test(x.senza))}`);
process.exit(guasti ? 1 : 0);
