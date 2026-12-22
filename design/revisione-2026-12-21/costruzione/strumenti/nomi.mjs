#!/usr/bin/env node
// I nomi accessibili dei comandi e dei collegamenti (incarico 22), dall'albero di accessibilità di Chrome: un segno di disegno (│ ─ ◆ ↓ ▸ ●) che finisce nel nome è un rumore
// per chi ascolta (la striscia di stato leggeva «│» fra le voci quando il separatore era un ::before senza testo alternativo). Controlla anche che nessun nome sia vuoto.
// Uso: node nomi.mjs <cartella del sito> <uscita.json> [larghezze=1440,390] [lingue]
import {resolve} from 'node:path';
import {writeFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
const SKILL = '/home/dev/.claude/plugins/cache/swissknife/swissknife/0.56.2/skills/design-system-generator/scripts';
const {servi} = await import(pathToFileURL(`${SKILL}/lib/servi.mjs`).href);
const {avvia} = await import(pathToFileURL(`${SKILL}/lib/comune.mjs`).href);
const [radice, uscita, larg = '1440,390', lingue = 'bg,cs,da,de,el,en,es,et,fi,fr,ga,hr,hu,it,lt,lv,mt,nl,pl,pt,ro,sk,sl,sv'] = process.argv.slice(2);
const s = await servi(resolve(radice), {fresco: true});
const b = await avvia('chromium');
const out = []; let guasti = 0;
for (const w of larg.split(',').map(Number)) {
  const ctx = await b.newContext({viewport: {width: w, height: 900}, reducedMotion: 'reduce'});
  for (const k of lingue.split(',')) {
    const p = await ctx.newPage();
    await p.goto(`http://127.0.0.1:${s.address().port}/${k === 'en' ? '' : k + '/'}`, {waitUntil: 'load'});
    await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300);
    const cdp = await ctx.newCDPSession(p);
    const {nodes} = await cdp.send('Accessibility.getFullAXTree');
    const comandi = nodes.filter((n) => !n.ignored && ['link', 'button', 'radio', 'tab', 'checkbox'].includes(n.role?.value)).map((n) => ({ruolo: n.role.value, nome: (n.name?.value || '').trim()}));
    const cattivi = comandi.filter((c) => !c.nome || /[│─╭╰╮╯▸▰▱]/.test(c.nome));
    for (const c of cattivi) { guasti++; console.log(`NOME ${k} ${w}: ${c.ruolo} «${c.nome}»`); }
    out.push({lingua: k, larghezza: w, comandi: comandi.length, cattivi});
    await cdp.detach(); await p.close();
  }
  await ctx.close();
}
await b.close(); s.close();
writeFileSync(resolve(uscita), JSON.stringify(out, null, 1));
console.log(`\nnomi: ${out.length} pagine, ${out.reduce((a, x) => a + x.comandi, 0)} comandi, ${guasti} con un nome vuoto o con segni di disegno`);
process.exit(guasti ? 1 : 0);
