#!/usr/bin/env node
// Il giro di tastiera (incarico 22, presidi): Tab dal primo comando all'ultimo, a due ritmi (di una persona: 120 ms fra un tasto e l'altro; in fretta: nessuna attesa),
// in ogni lingua alle larghezze date. Per ogni tappa guarda: il fuoco c'è (non finisce sul corpo), si vede (rettangolo nello schermo dopo lo scorrimento, non dentro
// un elemento nascosto o chiuso), ha un segno di fuoco, e il nome accessibile non è vuoto. Il giro in fretta deve fare le stesse tappe di quello piano.
// Uso: node tastiera.mjs <cartella del sito> <uscita.json> [larghezze=1440,390] [lingue] [ritmi=piano,fretta]
import {resolve} from 'node:path';
import {writeFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
const SKILL = '/home/dev/.claude/plugins/cache/swissknife/swissknife/0.56.2/skills/design-system-generator/scripts';
const {servi} = await import(pathToFileURL(`${SKILL}/lib/servi.mjs`).href);
const {avvia} = await import(pathToFileURL(`${SKILL}/lib/comune.mjs`).href);
const [radice, uscita, larg = '1440,390', lingue = 'bg,cs,da,de,el,en,es,et,fi,fr,ga,hr,hu,it,lt,lv,mt,nl,pl,pt,ro,sk,sl,sv', ritmi = 'piano,fretta'] = process.argv.slice(2);
const s = await servi(resolve(radice), {fresco: true});
const b = await avvia('chromium');
const risultati = []; let guasti = 0;
for (const w of larg.split(',').map(Number)) {
  const ctx = await b.newContext({viewport: {width: w, height: w > 600 ? 900 : 844}, reducedMotion: 'reduce'});
  for (const k of lingue.split(',')) {
    const tappe = {};
    for (const ritmo of ritmi.split(',')) {
      const p = await ctx.newPage();
      await p.goto(`http://127.0.0.1:${s.address().port}/${k === 'en' ? '' : k + '/'}`, {waitUntil: 'load'});
      await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300);
      const lista = [];
      for (let i = 0; i < 400; i++) {
        await p.keyboard.press('Tab');
        if (ritmo === 'piano') await p.waitForTimeout(120);
        const r = await p.evaluate(() => {
          const e = document.activeElement;
          if (!e || e === document.body) return {corpo: true};
          const c = e.getBoundingClientRect(); const cs = getComputedStyle(e);
          const nascosto = !!e.closest('[hidden], details:not([open]) > :not(summary)') || cs.visibility === 'hidden' || cs.display === 'none';
          const nome = (e.getAttribute('aria-label') || e.textContent || e.getAttribute('title') || '').trim().replace(/\s+/g, ' ').slice(0, 40);
          const segno = (cs.outlineStyle !== 'none' && parseFloat(cs.outlineWidth) > 0) || (cs.boxShadow && cs.boxShadow !== 'none');
          const dentro = c.bottom > 0 && c.top < innerHeight && c.right > 0 && c.left < innerWidth;
          // sotto la testata fissa: il fuoco non deve stare dietro di lei
          const testata = document.querySelector('.testata'); const th = testata && getComputedStyle(testata).position === 'sticky' ? testata.getBoundingClientRect().bottom : 0;
          return {nome, tag: e.tagName.toLowerCase(), id: e.id || '', nascosto, segno: !!segno, dentro, sotto: !e.closest('.testata, .salta') && c.top < th - 1 && c.bottom > 0, w: Math.round(c.width), h: Math.round(c.height), cima: Math.round(c.top)};
        });
        if (r.corpo) { // il giro è finito quando il fuoco esce dalla pagina e ricomincia dal primo comando
          if (i > 3) break; else continue;
        }
        if (lista.length && r.id && r.id === lista[0].id && r.nome === lista[0].nome && i > 3) break;
        lista.push(r);
      }
      tappe[ritmo] = lista;
      await p.close();
    }
    const difetti = [];
    for (const [ritmo, lista] of Object.entries(tappe)) {
      lista.forEach((t, i) => {
        if (t.nascosto) difetti.push(`${ritmo} ${i}: il fuoco è su un elemento nascosto «${t.nome}»`);
        if (!t.dentro) difetti.push(`${ritmo} ${i}: «${t.nome}» è fuori dallo schermo`);
        if (t.sotto) difetti.push(`${ritmo} ${i}: «${t.nome}» sta sotto la testata fissa`);
        if (!t.segno) difetti.push(`${ritmo} ${i}: «${t.nome}» non ha un segno di fuoco`);
        if (!t.nome && !['input', 'select'].includes(t.tag)) difetti.push(`${ritmo} ${i}: ${t.tag} senza nome`);
      });
    }
    const [a, f] = [tappe.piano, tappe.fretta];
    if (a && f && JSON.stringify(a.map((t) => t.nome)) !== JSON.stringify(f.map((t) => t.nome))) difetti.push(`il giro in fretta (${f.length} tappe) non fa le tappe di quello piano (${a.length})`);
    if (difetti.length) { guasti++; console.log(`TASTIERA ${k} ${w}: ${difetti.length} · ${difetti.slice(0, 3).join(' | ')}`); }
    risultati.push({lingua: k, larghezza: w, tappe: Object.fromEntries(Object.entries(tappe).map(([r, l]) => [r, l.length])), difetti, nomi: tappe.piano?.map((t) => t.nome)});
  }
  await ctx.close();
}
await b.close(); s.close();
writeFileSync(resolve(uscita), JSON.stringify(risultati, null, 1));
console.log(`\ntastiera: ${risultati.length} pagine, ${guasti} con difetti; tappe ${[...new Set(risultati.map((r) => r.tappe.piano))].join('/')}`);
process.exit(guasti ? 1 : 0);
