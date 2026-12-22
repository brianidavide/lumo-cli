#!/usr/bin/env node
// Le misure del giro di correzioni dal giudizio (incarico 25, ruolo build). Un modo alla volta; ogni modo esce con 1 se trova un difetto.
//   node giro2.mjs <modo> <sito> <uscita.json> [larghezze] [lingue]
// modi:
//   testata       la testata di ogni lingua a ogni larghezza: UNA RIGA vera. Conta le righe dei comandi (i rettangoli di ogni voce, raggruppati per altezza), vede una voce
//                 il cui testo va su due righe e un comando che esce dalla testata (a destra o sopra il marchio); altezza ≤ 72 px. Con --ingrandito 2 (testo al 200 %: Page.setFontSizes)
//                 «capo» è ammesso, ma niente scorrimento di lato, niente comando fuori dallo schermo, niente comandi sovrapposti.
//   striscia      striscia di stato: bordo destro e sinistro uguali a quelli del comando d'installazione; righe della striscia (≤ 3 al computer, ≤ 2 al telefono dove possibile); niente scorrimento di lato.
//   modelli       sezione Modelli: le due colonne finiscono a meno di 160 px una dall'altra (a 1440: la sinistra non resta vuota); la scena non copre la tabella.
//   integrazioni  Integrazioni al telefono: i due richiudibili chiusi distano al massimo 16 px (il giudizio vedeva 48).
//   ripiego       primo schermo quando sessione.js (o pagina.js) non arriva o va in errore: dopo 4 s titolo, comando, striscia e testata si vedono (opacità 1, dentro lo schermo).
//   primoschermo  a 390×844 il file README.md sta nel primo schermo e la striscia sta sotto la sessione.
import {resolve} from 'node:path';
import {writeFileSync, mkdirSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
const SKILL = '/home/dev/.claude/plugins/cache/swissknife/swissknife/0.56.2/skills/design-system-generator/scripts';
const {servi} = await import(pathToFileURL(`${SKILL}/lib/servi.mjs`).href);
const {avvia, fontiCarattere} = await import(pathToFileURL(`${SKILL}/lib/comune.mjs`).href);
const args = process.argv.slice(2).filter((x, i, v) => !x.startsWith('--') && !(i > 0 && v[i - 1].startsWith('--'))); // i valori dei flag (--ingrandito 2) non sono argomenti
const flag = (n, d) => { const i = process.argv.indexOf(`--${n}`); return i > -1 ? process.argv[i + 1] : d; };
const [modo, radice, uscita, larg, lingueArg] = args;
const TUTTE = 'bg,cs,da,de,el,en,es,et,fi,fr,ga,hr,hu,it,lt,lv,mt,nl,pl,pt,ro,sk,sl,sv';
const lingue = (lingueArg || TUTTE).split(',');
const ingrandito = +flag('ingrandito', 1);
const s = await servi(resolve(radice), {fresco: true});
const b = await avvia('chromium');
const url = (k) => `http://127.0.0.1:${s.address().port}/${k === 'en' ? '' : k + '/'}`;
const out = []; let guasti = 0;
const dif = (k, w, d) => { guasti++; console.log(`${modo.toUpperCase()} ${k} ${w}: ${d}`); };

async function pagina(ctx, k, {js = true, prima} = {}) {
  const p = await ctx.newPage();
  if (prima) await prima(p);
  await p.goto(url(k), {waitUntil: 'load'});
  await p.evaluate(() => document.fonts.ready).catch(() => {});
  return p;
}
async function contesto(w, h, extra = {}) {
  const ctx = await b.newContext({viewport: {width: w, height: h}, reducedMotion: 'reduce', ...(w < 700 ? {hasTouch: true} : {}), ...extra});
  if (ingrandito !== 1) { /* il carattere si imposta per pagina con CDP, dopo l'apertura */ }
  return ctx;
}
async function ingrandisci(ctx, p) { if (ingrandito === 1) return; const cdp = await ctx.newCDPSession(p); await cdp.send('Page.setFontSizes', {fontSizes: fontiCarattere(ingrandito * 100)}); }

if (modo === 'testata') {
  for (const w of (larg || '1920,1600,1440,1280,1180,1100,1024,900,820,700,640,600,520,480,440,412,390,360,340,320').split(',').map(Number)) {
    const ctx = await contesto(w, 800);
    for (const k of lingue) {
      const p = await ctx.newPage(); const cdp = ingrandito !== 1 ? await ctx.newCDPSession(p) : null;
      if (cdp) await cdp.send('Page.setFontSizes', {fontSizes: fontiCarattere(ingrandito * 100)});
      await p.goto(url(k), {waitUntil: 'load'}); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(350);
      const r = await p.evaluate(() => {
        const righeDi = (v) => { const o = [...v].sort((x, y) => x - y); let n = 0, ult = -1e9; for (const x of o) { if (x - ult > 8) n++; ult = x; } return n; }; // centri a più di 8 px = un'altra riga
        const t = document.querySelector('header.testata'); const tr = t.getBoundingClientRect();
        const voci = [...t.querySelectorAll('.marchio, .testata__fisse a, .menu__pulsante, .lingua__pulsante')].filter((e) => e.getClientRects().length && e.offsetWidth > 0);
        const rig = []; const male = [];
        for (const e of voci) {
          const c = e.getBoundingClientRect();
          // le righe del testo dentro la voce: i rettangoli del suo testo, raggruppati per altezza
          // solo i nodi di testo che si vedono: niente icone (le tre barre del menu) né il testo per i lettori di schermo (1 px)
          const tops = new Set(); const cam = document.createTreeWalker(e, NodeFilter.SHOW_TEXT);
          for (let n = cam.nextNode(); n; n = cam.nextNode()) {
            if (!n.textContent.trim() || n.parentElement.closest('[aria-hidden="true"]')) continue;
            let nascosto = false; for (let x = n.parentElement; x && x !== e.parentElement; x = x.parentElement) { const cx = x.getBoundingClientRect(); if (cx.width <= 2 && cx.height <= 2) nascosto = true; } // il testo solo per i lettori di schermo (1 × 1 px) non è una riga
            if (nascosto) continue;
            const range = document.createRange(); range.selectNodeContents(n);
            for (const q of range.getClientRects()) if (q.width > 3 && q.height > 3) tops.add((q.top + q.bottom) / 2);
          }
          const nome = (e.getAttribute('aria-label') || e.textContent).trim().replace(/\s+/g, ' ').slice(0, 24);
          // la riga della voce: il centro del suo rettangolo; un'icona e un testo accanto sono la stessa riga
          rig.push((c.top + c.bottom) / 2);
          if (c.right > innerWidth + 0.5 || c.left < -0.5) male.push(`«${nome}» esce dallo schermo (${Math.round(c.left)}..${Math.round(c.right)})`);
          if (righeDi(tops) > 1 && !e.classList.contains('marchio')) male.push(`«${nome}» va su ${righeDi(tops)} righe`);
        }
        const marchio = t.querySelector('.marchio').getBoundingClientRect();
        // sovrapposizioni fra voci
        for (let i = 0; i < voci.length; i++) for (let j = i + 1; j < voci.length; j++) { const a = voci[i].getBoundingClientRect(), c = voci[j].getBoundingClientRect(); if (a.left < c.right - 1 && c.left < a.right - 1 && a.top < c.bottom - 1 && c.top < a.bottom - 1) male.push(`«${(voci[i].textContent || voci[i].className).trim().slice(0, 12)}» e «${(voci[j].textContent || voci[j].className).trim().slice(0, 12)}» si sovrappongono`); }
        return {alta: Math.round(tr.height), righe: righeDi(rig), senza: t.dataset.senza || '', voci: voci.length, male, sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth, marchioTop: Math.round(marchio.top - tr.top)};
      });
      const token = 72;
      const capo = / capo/.test(` ${r.senza}`);
      const difetti = [...r.male];
      if (ingrandito === 1) { if (r.righe !== 1) difetti.push(`${r.righe} righe di comandi (senza: «${r.senza}»)`); if (r.alta > token + 1) difetti.push(`alta ${r.alta} px`); }
      else if (!capo && r.righe !== 1) difetti.push(`${r.righe} righe senza passare a «capo» (${r.senza})`);
      if (r.sw > r.cw) difetti.push(`la pagina scorre di lato (${r.sw}/${r.cw})`);
      if (difetti.length) dif(k, w, difetti.join(' | '));
      out.push({lingua: k, larghezza: w, ...r, difetti});
      await p.close();
    }
    await ctx.close();
  }
}

if (modo === 'testo200') {
  // la pagina intera con il testo al 200 % (Page.setFontSizes): nessuno scorrimento di lato e nessun elemento visibile oltre il bordo, fuori da un riquadro che scorre apposta
  for (const w of (larg || '320,390,640,1024').split(',').map(Number)) {
    const ctx = await contesto(w, 800);
    for (const k of lingue) {
      const p = await ctx.newPage(); const cdp = await ctx.newCDPSession(p);
      await cdp.send('Page.setFontSizes', {fontSizes: fontiCarattere(ingrandito * 100)});
      await p.goto(url(k), {waitUntil: 'load'}); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300);
      const r = await p.evaluate(() => {
        const sw = document.documentElement.scrollWidth, cw = document.documentElement.clientWidth;
        const scorre = (e) => { for (let x = e.parentElement; x && x !== document.body; x = x.parentElement) { const o = getComputedStyle(x).overflowX; if (o === 'auto' || o === 'scroll' || o === 'hidden' || o === 'clip') return true; } return false; };
        const fuori = [...document.querySelectorAll('body *')].filter((e) => e.getClientRects().length && !scorre(e) && e.getBoundingClientRect().width > 0 && (e.getBoundingClientRect().right > cw + 1 || e.getBoundingClientRect().left < -1) && getComputedStyle(e).position !== 'fixed').slice(0, 4).map((e) => `${e.tagName.toLowerCase()}.${String(e.className).split(' ')[0]} ${Math.round(e.getBoundingClientRect().left)}..${Math.round(e.getBoundingClientRect().right)}`);
        // un comando o un collegamento tagliato da un genitore con overflow nascosto non fa scorrere la pagina ma non si può usare (il tasto ↻ del viaggio a 360 px)
        const tagliati = [...document.querySelectorAll('a[href], button, summary, input, select, textarea')].filter((e) => e.getClientRects().length && !scorre(e) && getComputedStyle(e).position !== 'fixed' && (e.getBoundingClientRect().right > cw + 1 || e.getBoundingClientRect().left < -1) && !e.closest('[aria-hidden="true"], .solo-lettori, .saltare')).slice(0, 4).map((e) => `${e.tagName.toLowerCase()}.${String(e.className).split(' ')[0]} ${Math.round(e.getBoundingClientRect().left)}..${Math.round(e.getBoundingClientRect().right)}`);
        return {sw, cw, fuori, tagliati};
      });
      const difetti = [];
      if (r.sw > r.cw || r.fuori.length) difetti.push(`scorre di lato ${r.sw}/${r.cw}; fuori: ${r.fuori.join(', ')}`);
      if (r.tagliati.length) difetti.push(`comandi fuori dallo schermo: ${r.tagliati.join(', ')}`);
      if (difetti.length) dif(k, w, difetti.join(' | '));
      out.push({lingua: k, larghezza: w, ...r, difetti});
      await p.close();
    }
    await ctx.close();
  }
}

if (modo === 'metodo') {
  // «How we measure»: quando la riga è larga al massimo 17 em (testo ingrandito o schermo stretto) il titolo sta sopra il valore; sopra le 17 em la colonna del titolo non è più stretta della sua parola più lunga (nessuna parola spezzata a metà)
  for (const [w, z] of [[320, 1], [360, 1], [360, 1.25], [360, 1.5], [390, 1.25], [390, 2], [320, 2], [820, 2]]) {
    const ctx = await contesto(w, 800);
    for (const k of lingue) {
      const p = await ctx.newPage(); const cdp = await ctx.newCDPSession(p);
      await cdp.send('Page.setFontSizes', {fontSizes: fontiCarattere(z * 100)});
      await p.goto(url(k), {waitUntil: 'load'}); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(250);
      const r = await p.evaluate(() => {
        const m = document.querySelector('.metodo'); if (!m) return {manca: true};
        const larg = m.getBoundingClientRect().width, fs = parseFloat(getComputedStyle(m).fontSize);
        const righe = [...m.querySelectorAll(':scope > div')].filter((d) => d.getClientRects().length).map((d) => {
          const dt = d.querySelector('dt'), dd = d.querySelector('dd'); const a = dt.getBoundingClientRect(), b = dd.getBoundingClientRect();
          const parole = (e) => Math.max(0, ...e.textContent.split(/\s+/).map((x) => { const sp = document.createElement('span'); sp.style.cssText = 'position:absolute;visibility:hidden;white-space:nowrap;font:inherit'; sp.textContent = x; e.appendChild(sp); const w = sp.getBoundingClientRect().width; sp.remove(); return w; }));
          const pt = parole(dt), pd = parole(dd); // una parola più larga di tutta la riga si spezza per forza: non è un difetto di impaginazione
          return {sopra: b.top >= a.bottom - 1, dtLargo: a.width, parolaDt: pt, spezzata: (a.width + 1 < pt && pt <= larg) || (b.width + 1 < pd && pd <= larg), fuori: (dt.scrollWidth > dt.clientWidth + 1 && pt <= larg) || (dd.scrollWidth > dd.clientWidth + 1 && pd <= larg), nome: dt.textContent.trim().slice(0, 18)};
        });
        return {larg: Math.round(larg), em: +(larg / fs).toFixed(1), righe};
      });
      const difetti = [];
      if (r.manca) difetti.push('manca .metodo');
      else for (const x of r.righe) {
        if (r.em <= 17 && !x.sopra) difetti.push(`«${x.nome}»: la riga è larga ${r.em} em (≤ 17) e il titolo non sta sopra il valore`);
        if (x.spezzata || x.fuori) difetti.push(`«${x.nome}»: una parola è spezzata a metà o esce dalla sua cella (titolo largo ${Math.round(x.dtLargo)} px, parola ${Math.round(x.parolaDt)} px)`);
      }
      if (difetti.length) dif(k, `${w}×${z * 100}%`, [...new Set(difetti)].slice(0, 3).join(' | '));
      out.push({lingua: k, larghezza: w, testo: z, ...r, difetti});
      await p.close();
    }
    await ctx.close();
  }
}

if (modo === 'striscia') {
  for (const w of (larg || '1920,1440,1280,1024,820,700,640,600,520,440,412,390,360,340,320').split(',').map(Number)) {
    const ctx = await contesto(w, 900);
    for (const k of lingue) {
      const p = await pagina(ctx, k); await p.waitForTimeout(300);
      const r = await p.evaluate(() => {
        const a = document.querySelector('.azioni').getBoundingClientRect(), t = document.querySelector('.stato-progetto').getBoundingClientRect();
        const voci = [...document.querySelectorAll('.stato-progetto__dentro > *')].filter((e) => e.getClientRects().length && e.offsetWidth > 0);
        const righe = new Set(voci.map((e) => Math.round(e.getBoundingClientRect().top / 6))).size;
        const rombo = document.querySelector('.stato-progetto__rombo').getBoundingClientRect(); const prima = voci.find((e) => e.classList.contains('stato-progetto__voce')); const sotto = prima ? Math.round(rombo.right - prima.getBoundingClientRect().left) : 0; // la prima voce sta dopo il rombo, non sopra
        const riga = document.querySelector('.azioni .riga-comando').getBoundingClientRect(), copia = document.querySelector('.azioni .copia').getBoundingClientRect();
        const guida = document.querySelector('.guida').getBoundingClientRect();
        return {sottoRombo: sotto, copiaDalBordo: Math.round(riga.right - copia.right), azioni: [Math.round(a.left), Math.round(a.right)], striscia: [Math.round(t.left), Math.round(t.right)], righe, sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth, guida: [Math.round(guida.left), Math.round(guida.right)], altezza: Math.round(t.height)};
      });
      const difetti = [];
      if (Math.abs(r.azioni[0] - r.striscia[0]) > 1 || Math.abs(r.azioni[1] - r.striscia[1]) > 1) difetti.push(`la striscia (${r.striscia.join('..')}) non è in squadra con i comandi (${r.azioni.join('..')})`);
      if (r.sottoRombo > 1) difetti.push(`la prima voce della striscia copre il rombo per ${r.sottoRombo} px`);
      if (r.copiaDalBordo > 16) difetti.push(`il tasto per copiare sta a ${r.copiaDalBordo} px dal bordo destro del comando (deve stare al bordo)`);
      if (r.righe > (w >= 1024 ? 3 : w >= 390 ? 2 : 3)) difetti.push(`${r.righe} righe`); // da 390 px in su al massimo due righe (il giudizio vedeva tre in ungherese); sotto i 390 px (360, 340, 320) tre, perché «Eredmények ↓» non sta più accanto alle altre voci
      if (r.sw > r.cw) difetti.push(`scorre di lato ${r.sw}/${r.cw}`);
      if (difetti.length) dif(k, w, difetti.join(' | '));
      out.push({lingua: k, larghezza: w, ...r, difetti});
      await p.close();
    }
    await ctx.close();
  }
}

if (modo === 'modelli') {
  for (const w of (larg || '1920,1600,1440,1280,1100,1024').split(',').map(Number)) {
    const ctx = await contesto(w, 900);
    for (const k of lingue) {
      const p = await pagina(ctx, k); await p.waitForTimeout(200);
      const r = await p.evaluate(() => {
        const q = (e) => { const c = e.getBoundingClientRect(); return {t: c.top + scrollY, b: c.bottom + scrollY, l: c.left, r: c.right}; };
        const col = q(document.querySelector('.quota__colonna') || document.querySelector('.quota__scena')), te = q(document.querySelector('.quota__testo')), sc = q(document.querySelector('.quota__scena')), ta = q(document.querySelector('.modelli')); // la copia di prima non ha .quota__colonna: la colonna di sinistra era la sola scena
        return {sinistra: Math.round(col.b - col.t), destra: Math.round(te.b - te.t), vuoto: Math.round(Math.max(col.b, te.b) - Math.min(col.b, te.b)), copre: sc.b > ta.t + 1, due: te.l > col.r - 1};
      });
      const difetti = [];
      if (r.due && r.vuoto > 160) difetti.push(`una colonna finisce ${r.vuoto} px prima dell'altra (${r.sinistra} e ${r.destra})`);
      if (r.copre) difetti.push('la scena copre la tabella');
      if (!r.due) difetti.push('le colonne non sono affiancate a questa larghezza');
      if (difetti.length) dif(k, w, difetti.join(' | '));
      out.push({lingua: k, larghezza: w, ...r, difetti});
      await p.close();
    }
    await ctx.close();
  }
}

if (modo === 'integrazioni') {
  for (const w of (larg || '639,600,520,440,412,390,360,340,320').split(',').map(Number)) {
    const ctx = await contesto(w, 900);
    for (const k of lingue) {
      const p = await pagina(ctx, k); await p.waitForTimeout(300);
      const r = await p.evaluate(() => {
        const bt = [...document.querySelectorAll('.integra .richiudi__pulsante')].map((e) => ({c: e.getBoundingClientRect(), a: e.getAttribute('aria-expanded')}));
        if (bt.length !== 2) return {n: bt.length};
        return {n: 2, chiusi: bt.every((x) => x.a === 'false'), vuoto: Math.round(bt[1].c.top - bt[0].c.bottom)};
      });
      const difetti = [];
      if (r.n !== 2) difetti.push(`${r.n} richiudibili`); else if (r.chiusi && r.vuoto > 16) difetti.push(`vuoto di ${r.vuoto} px fra i due richiudibili chiusi (al massimo 16: il giudizio vedeva 48)`);
      if (difetti.length) dif(k, w, difetti.join(' | '));
      out.push({lingua: k, larghezza: w, ...r, difetti});
      await p.close();
    }
    await ctx.close();
  }
}

if (modo === 'ripiego') {
  const SCENARI = {
    'sessione.js non arriva': async (p) => p.route('**/sessione.js*', (r) => r.abort()),
    'sessione.js va in errore': async (p) => p.route('**/sessione.js*', (r) => r.fulfill({contentType: 'text/javascript', body: 'throw new Error("sessione guasta");'})),
    'pagina.js non arriva': async (p) => p.route('**/pagina.js*', (r) => r.abort()),
    'pagina.js va in errore': async (p) => p.route('**/pagina.js*', (r) => r.fulfill({contentType: 'text/javascript', body: 'throw new Error("pagina guasta");'})),
    'nessuno dei tre script arriva': async (p) => p.route(/\/(sessione|pagina|copia)\.js/, (r) => r.abort()),
  };
  mkdirSync(resolve(uscita, '..', 'ripiego-foto'), {recursive: true});
  for (const w of (larg || '1440,390').split(',').map(Number)) {
    for (const [nome, prima] of Object.entries(SCENARI).filter(([n]) => !flag('solo') || flag('solo').split('|').includes(n))) {
      const ctx = await b.newContext({viewport: {width: w, height: w > 700 ? 900 : 844}, reducedMotion: 'no-preference', ...(w < 700 ? {hasTouch: true} : {})});
      for (const k of lingue) {
        const p = await ctx.newPage(); await prima(p);
        await p.goto(url(k), {waitUntil: 'load'}); await p.waitForTimeout(4200);
        const r = await p.evaluate(() => {
          const vis = (sel, primo) => { const e = document.querySelector(sel); if (!e) return `${sel} manca`; let o = 1; for (let x = e; x && x !== document.documentElement; x = x.parentElement) o *= parseFloat(getComputedStyle(x).opacity); const c = e.getBoundingClientRect(); return o >= 0.99 && c.width > 0 && (!primo || c.top < innerHeight) ? null : `${sel} non si vede (opacità ${o.toFixed(2)}, top ${Math.round(c.top)})`; };
          return [...['header.testata', '#titolo', '.azioni'].map((x) => vis(x, true)), ...['.guida', '.stato-progetto', '[data-sessione]'].map((x) => vis(x, false))].filter(Boolean); /* titolo, comando e testata devono stare nel primo schermo; il resto si vede anche più sotto */
        });
        if (r.length) dif(k, w, `${nome}: ${r.join('; ')}`);
        out.push({lingua: k, larghezza: w, scenario: nome, difetti: r});
        if (k === 'en' && w === 1440 || k === 'en' && w === 390) await p.screenshot({path: resolve(uscita, '..', 'ripiego-foto', `${k}-${w}-${nome.replace(/[^a-z]+/gi, '-')}.png`)});
        await p.close();
      }
      await ctx.close();
    }
  }
}

if (modo === 'senzajs') {
  // JavaScript spento del tutto (nemmeno la classe «js»): testata, titolo, comando, striscia e sessione si vedono; le sezioni sono un elenco di collegamenti nel landmark; nessuno scorrimento di lato
  mkdirSync(resolve(uscita, '..', 'senzajs-foto'), {recursive: true});
  for (const w of (larg || '1440,1024,820,640,390,320').split(',').map(Number)) {
    const ctx = await b.newContext({viewport: {width: w, height: w > 700 ? 900 : 844}, javaScriptEnabled: false, ...(w < 700 ? {hasTouch: true} : {})});
    for (const k of lingue) {
      const p = await ctx.newPage(); await p.goto(url(k), {waitUntil: 'load'}); await p.waitForTimeout(300);
      const r = await p.evaluate(() => {
        const vis = (sel) => { const e = document.querySelector(sel); if (!e) return `${sel} manca`; let o = 1; for (let x = e; x && x !== document.documentElement; x = x.parentElement) o *= parseFloat(getComputedStyle(x).opacity); const c = e.getBoundingClientRect(); return o >= 0.99 && c.width > 0 && c.height > 0 ? null : `${sel} non si vede`; };
        const nav = document.querySelector('nav.menu'); const links = [...nav.querySelectorAll('a')].filter((a) => a.getClientRects().length);
        const fuori = links.filter((a) => a.getBoundingClientRect().right > innerWidth + 1 || a.getBoundingClientRect().left < -1).length;
        const t = document.querySelector('header.testata').getBoundingClientRect();
        const bottone = document.querySelector('.menu__pulsante'); const bv = bottone && bottone.getClientRects().length > 0;
        return {mancano: ['header.testata', '#titolo', '.azioni', '.stato-progetto', '[data-sessione]', 'nav.menu'].map(vis).filter(Boolean), voci: links.length, fuori, alta: Math.round(t.height), bottoneVisibile: bv, sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth, noscript: !!document.querySelector('noscript')};
      });
      const difetti = [...r.mancano];
      if (r.voci < 9) difetti.push(`solo ${r.voci} collegamenti alle sezioni visibili`);
      if (r.fuori) difetti.push(`${r.fuori} collegamenti fuori dallo schermo`);
      if (r.bottoneVisibile) difetti.push('il pulsante «Sezioni» c\'è ma senza JavaScript non fa nulla');
      if (r.sw > r.cw) difetti.push(`scorre di lato ${r.sw}/${r.cw}`);
      if (difetti.length) dif(k, w, difetti.join(' | '));
      out.push({lingua: k, larghezza: w, ...r, difetti});
      if (k === 'en' || k === 'fi') await p.screenshot({path: resolve(uscita, '..', 'senzajs-foto', `${k}-${w}.png`)});
      await p.close();
    }
    await ctx.close();
  }
}

if (modo === 'primoschermo') {
  const ctx = await contesto(390, 844);
  for (const k of lingue) {
    const p = await pagina(ctx, k); await p.waitForTimeout(500);
    const r = await p.evaluate(() => { const f = document.querySelector('[data-file]').getBoundingClientRect(), se = document.querySelector('[data-sessione]').getBoundingClientRect(), fi = document.querySelector('[data-sessione] .finestra').getBoundingClientRect(), st = document.querySelector('.stato-progetto').getBoundingClientRect(), c = document.querySelector('.azioni .riga-comando').getBoundingClientRect(); return {fileTop: Math.round(f.top), fileFine: Math.round(f.bottom), comandoFine: Math.round(c.bottom), strisciaTop: Math.round(st.top), sessioneFine: Math.round(se.bottom), finestraFine: Math.round(fi.bottom), alto: innerHeight}; });
    const difetti = [];
    if (r.finestraFine > r.alto) difetti.push(`la finestra della sessione finisce a ${r.finestraFine} su ${r.alto}`);
    if (r.fileTop > r.alto - 8) difetti.push(`la riga del file comincia a ${r.fileTop} su ${r.alto}`);
    if (r.comandoFine > r.alto) difetti.push(`il comando finisce a ${r.comandoFine}`);
    if (r.strisciaTop < r.sessioneFine) difetti.push(`la striscia (${r.strisciaTop}) non sta sotto la sessione (${r.sessioneFine})`);
    if (difetti.length) dif(k, 390, difetti.join(' | '));
    out.push({lingua: k, larghezza: 390, ...r, difetti});
    await p.close();
  }
  await ctx.close();
}

await b.close(); s.close();
writeFileSync(resolve(uscita), JSON.stringify(out, null, 1));
console.log(`\n${modo}: ${out.length} misure, ${guasti} con difetti`);
process.exit(guasti ? 1 : 0);
