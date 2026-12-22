// Controlli del completamento (incarico 11): ogni difetto trovato guardando o provando diventa un controllo che deve
// fallire sulla copia di prima (prove/completamento/copia-partenza) e passare su quella di adesso.
// Uso: node lavoro/controlli-completamento.mjs <cartella del sito> <motore: chromium|firefox|webkit> [filtro] [--tutti]
// Serve la cartella da sola, in primo piano. Uscita 0 se ogni controllo passa, 1 altrimenti.
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
const SKILL = '/home/dev/.claude/plugins/cache/swissknife/swissknife/0.56.2/skills/design-system-generator/scripts';
const {servi} = await import(pathToFileURL(`${SKILL}/lib/servi.mjs`).href);
const {avvia, pagina: avvolgi} = await import(pathToFileURL(`${SKILL}/lib/comune.mjs`).href);
const [cartella, motore = 'chromium', filtro = ''] = process.argv.slice(2).filter((x) => !x.startsWith('--'));
const tutti = process.argv.includes('--tutti');
const ff = motore === 'firefox', wk = motore === 'webkit';
const server = await servi(resolve(cartella), {fresco: true});
const base = `http://127.0.0.1:${server.address().port}/`;
const browser = await avvia(motore);
const esiti = [];
const attesa = (p, ms) => p.waitForTimeout(ms);

async function nuova({w = 1440, h = 900, senzaJs = false, ridotto = false, tocco = false, init = null, url = 'index.html'} = {}) {
  const ctx = await browser.newContext({viewport: {width: w, height: h}, locale: 'en', javaScriptEnabled: !senzaJs, reducedMotion: ridotto ? 'reduce' : 'no-preference',
    ...(motore === 'chromium' ? {permissions: ['clipboard-read', 'clipboard-write']} : {}), ...(tocco && !ff ? {hasTouch: true} : {})});
  const errori = []; const p = avvolgi(await ctx.newPage(), errori);
  if (init) await p.addInitScript(init);
  await p.goto(base + url, {waitUntil: 'networkidle'});
  p.errori = errori; p.ctx = ctx;
  return p;
}
async function prova(nome, fn) {
  if (filtro && !nome.includes(filtro)) return;
  let r;
  try { r = await fn(); } catch (e) { r = {ok: false, dettaglio: 'ERRORE ' + e.message.split('\n')[0]}; }
  const ok = r === true || r?.ok === true;
  esiti.push({nome, ok, dettaglio: r?.dettaglio});
  if (!ok || tutti) console.log(`${ok ? 'ok ' : 'NO '} ${nome}${r?.dettaglio ? ' — ' + r.dettaglio : ''}`);
}

// ---------- strumenti nella pagina ----------
// il testo che si vede: elementi con testo proprio, non nascosti per chi guarda né per chi ascolta
const TESTI_VISIBILI = () => {
  const vis = (el) => { for (let e = el; e && e !== document.documentElement; e = e.parentElement) { const s = getComputedStyle(e); if (s.display === 'none' || s.visibility === 'hidden' || Number(s.opacity) < 0.05) return false; if (e.hasAttribute('hidden') && !e.matches('summary')) return false; } return true; };
  const n = (t) => t.replace(/\s+/g, ' ').trim();
  const fuori = [];
  for (const el of document.querySelectorAll('body *')) {
    if (el.closest('script, style, noscript, .solo-lettori, [aria-hidden="true"], details:not([open]) > :not(summary)')) continue;
    const t = n([...el.childNodes].filter((x) => x.nodeType === 3).map((x) => x.textContent).join(' '));
    if (t.length < 3) continue;
    if (!vis(el)) fuori.push({t, visibile: false}); else fuori.push({t, visibile: true});
  }
  return fuori;
};
const descrivi = (el) => el ? `${el.tagName.toLowerCase()}${el.id ? '#' + el.id : ''}${el.className && typeof el.className === 'string' ? '.' + el.className.trim().split(/\s+/)[0] : ''}${(el.textContent || '').trim().slice(0, 18) ? ' «' + (el.textContent || '').trim().slice(0, 18) + '»' : ''}` : 'niente';

// ================= senza JavaScript =================
for (const [w, h] of [[1440, 900], [390, 844]]) {
  await prova(`senza script ${w}: il contenuto si legge, i comandi si copiano, niente comando che non risponde`, async () => {
    const p = await nuova({w, h, senzaJs: true}); await attesa(p, 400);
    const r = await p.evaluate(([TV, D]) => {
      const testi = new Function('return (' + TV + ')')()();
      const nascosti = testi.filter((x) => !x.visibile).map((x) => x.t);
      const cosa = [];
      // 1. titoli e testi chiave visibili
      for (const t of ['Install lumo-cli', 'Sign in and start a project session', 'Choose what Lumo can change', 'What goes to Lumo and what stays on disk', 'Models, quota and API credits', 'Agent benchmark', 'Frequently asked questions']) if (!testi.some((x) => x.visibile && x.t.includes(t)) && ![...document.querySelectorAll('h1, h2')].some((h) => h.textContent.replace(/\s+/g, ' ').includes(t))) cosa.push(`titolo assente «${t}»`); // un titolo può avere dentro una parola tenuta unita (.intero): conta il testo dell'intero titolo
      for (const t of ['npm install -g @brianidavide/lumo-cli', 'lumo-cli login', 'xattr -d com.apple.quarantine lumo-cli', 'Reads files. Asks before edits and shell commands.', 'Makes ordinary edits. Asks before shell commands.', 'Reads and searches.', 'Source code']) if (!testi.some((x) => x.visibile && x.t.includes(t))) cosa.push(`testo non visibile «${t}»`);
      // 2. la tabella dei permessi ha un esito per ogni chiamata
      const vuoti = [...document.querySelectorAll('.chiamata')].filter((c) => !c.querySelector('.chiamata__esito').textContent.trim()).length;
      if (vuoti) cosa.push(`${vuoti} chiamate senza esito nella tabella dei permessi`);
      // 3. i comandi sono testo selezionabile
      for (const c of document.querySelectorAll('.riga-comando__testo, .blocco-comandi code')) { const s = getComputedStyle(c); if (s.userSelect === 'none' || c.getClientRects().length === 0) cosa.push(`comando non selezionabile ${c.id}`); }
      // 4. le lingue: tutte e 24 leggibili
      const lingue = [...document.querySelectorAll('.lingua__elenco li')].filter((li) => li.querySelector('[lang]')).map((li) => li.querySelector('[lang]'));
      const viste = lingue.filter((a) => { for (let e = a; e; e = e.parentElement) { const s = getComputedStyle(e); if (s.display === 'none' || s.visibility === 'hidden' || Number(s.opacity) < 0.05) return false; } return a.getClientRects().length > 0; });
      if (viste.length !== 24) cosa.push(`lingue visibili ${viste.length} su 24`);
      // 5. nessun pulsante che si può premere e non fa niente
      const finti = [...document.querySelectorAll('button')].filter((b) => !b.disabled && b.getClientRects().length > 0 && getComputedStyle(b).visibility !== 'hidden').map((b) => (b.getAttribute('aria-label') || b.textContent).trim().slice(0, 20) || b.className);
      if (finti.length) cosa.push(`pulsanti attivi senza script: ${finti.join(', ')}`);
      // 6. nessuno scorrimento di lato
      if (document.documentElement.scrollWidth > innerWidth) cosa.push(`scorre di lato ${document.documentElement.scrollWidth}/${innerWidth}`);
      return cosa;
    }, [TESTI_VISIBILI.toString(), 0]);
    await p.ctx.close();
    return r.length ? {ok: false, dettaglio: r.slice(0, 6).join('; ')} : true;
  });
}

// ================= movimento ridotto =================
for (const [w, h] of [[1440, 900], [390, 844]]) {
  await prova(`movimento ridotto ${w}: la domanda c'è subito, nessuna scena trattiene un testo, niente animazioni`, async () => {
    const p = await nuova({w, h, ridotto: true, tocco: w < 900}); await attesa(p, 700);
    const cosa = [];
    if (!(await p.evaluate(() => !!document.querySelector('[data-sessione] .tasto')))) cosa.push('la domanda non è arrivata in 0,7 s');
    const nonStampate = await p.evaluate(() => document.querySelectorAll('[data-avvio] .riga[data-stampata="false"]').length);
    if (nonStampate) cosa.push(`${nonStampate} righe del terminale della prima sessione non stampate`);
    // ogni tratto portato in vista: nessun testo trattenuto
    const tratti = await p.evaluate(() => document.querySelectorAll('[data-tratto]').length);
    for (let i = 0; i < tratti; i++) {
      await p.evaluate((i) => document.querySelectorAll('[data-tratto]')[i].scrollIntoView({block: 'start'}), i); await attesa(p, 350);
      const hid = await p.evaluate((i) => {
        const t = document.querySelectorAll('[data-tratto]')[i], out = [];
        for (const el of t.querySelectorAll('h2, p, li, .riga, .chiamata__esito, .zed__riga, td, th')) {
          if (el.closest('[hidden], .solo-lettori, [aria-hidden="true"]')) continue;
          for (let e = el; e && e !== t; e = e.parentElement) { const s = getComputedStyle(e); if (s.visibility === 'hidden' || Number(s.opacity) < 0.05) { out.push((el.textContent || '').trim().slice(0, 24)); break; } }
        }
        return out;
      }, i);
      if (hid.length) cosa.push(`tratto ${i + 1}: testo trattenuto «${hid[0]}» e altri ${hid.length - 1}`);
    }
    const anim = await p.evaluate(() => document.getAnimations().filter((a) => a.effect?.getTiming().iterations === Infinity).map((a) => a.animationName || a.transitionProperty || 'animazione'));
    if (anim.length) cosa.push(`animazioni continue attive: ${anim.join(', ')}`);
    // le transizioni di movimento: il menu e le lingue cambiano di colpo
    const dur = await p.evaluate(() => ['.lingua__elenco', '.testata__sezioni', '.lingua__freccia', '.comando__freccia'].map((s) => { const e = document.querySelector(s); return e ? [s, getComputedStyle(e).transitionDuration] : null; }).filter(Boolean));
    for (const [s, d] of dur) if (d.split(',').some((x) => parseFloat(x) > 0 && !/visibility/.test(x))) cosa.push(`${s} ha una transizione di ${d}`);
    await p.ctx.close();
    return cosa.length ? {ok: false, dettaglio: cosa.slice(0, 5).join('; ')} : true;
  });
}

// ================= tastiera: il giro di Tab a due ritmi =================
for (const [nome, ritmo] of [['di una persona', 450], ['rapido', 25]]) {
  await prova(`tastiera, giro di Tab ${nome} (1440): il fuoco si vede, i tasti della domanda si raggiungono`, async () => {
    const p = await nuova({w: 1440, h: 900});
    const tappe = [], cosa = [];
    await p.evaluate(() => document.body.focus());
    let raggiunta = false;
    for (let i = 0; i < 40; i++) {
      await p.keyboard.press('Tab'); await attesa(p, ritmo);
      const t = await p.evaluate((D) => { const e = document.activeElement; if (!e || e === document.body) return {perso: true}; const s = getComputedStyle(e); const vis = (parseFloat(s.outlineWidth) > 0 && s.outlineStyle !== 'none') || (s.boxShadow && s.boxShadow !== 'none'); const r = e.getBoundingClientRect(); return {d: new Function('return (' + D + ')')()(e), tasto: e.matches('.tasto'), fuoco: vis, w: r.width, h: r.height}; }, descrivi.toString());
      tappe.push(t);
      if (t.tasto) raggiunta = true;
      if (t.perso) { cosa.push(`passo ${i + 1}: il fuoco è caduto nel vuoto`); break; }
      if (!t.fuoco) cosa.push(`passo ${i + 1}: «${t.d}» non mostra il fuoco`);
      if (t.w < 1 || t.h < 1) cosa.push(`passo ${i + 1}: «${t.d}» ha il fuoco ma non si vede`);
      if (raggiunta && i > 20) break;
    }
    if (!raggiunta) cosa.push(`i tasti y, n, a, f della domanda non sono stati raggiunti: ${tappe.slice(0, 12).map((t) => t.d).join(' → ')}`);
    await p.ctx.close();
    return cosa.length ? {ok: false, dettaglio: cosa.slice(0, 3).join('; ')} : true;
  });
}

// ================= tastiera: i gruppi a scelta =================
await prova('tastiera, schede dell\'installazione: frecce, Home, Fine, il pannello segue', async () => {
  const p = await nuova({}); const cosa = [];
  await p.focus('#s-npm');
  const sel = async () => p.evaluate(() => [...document.querySelectorAll('[role=tab]')].find((t) => t.getAttribute('aria-selected') === 'true')?.id + '|' + document.activeElement.id + '|' + [...document.querySelectorAll('[role=tabpanel]')].filter((x) => !x.hidden).map((x) => x.id).join(','));
  await p.keyboard.press('ArrowRight'); if (await sel() !== 's-arch|s-arch|p-arch') cosa.push('freccia destra: ' + await sel());
  await p.keyboard.press('End'); if (await sel() !== 's-src|s-src|p-src') cosa.push('Fine: ' + await sel());
  await p.keyboard.press('ArrowRight'); if (await sel() !== 's-npm|s-npm|p-npm') cosa.push('freccia destra dall\'ultima: ' + await sel());
  await p.keyboard.press('ArrowLeft'); if (await sel() !== 's-src|s-src|p-src') cosa.push('freccia sinistra dalla prima: ' + await sel());
  await p.keyboard.press('Home'); if (await sel() !== 's-npm|s-npm|p-npm') cosa.push('Home: ' + await sel());
  await p.keyboard.press('Tab'); const dopo = await p.evaluate(() => document.activeElement.id); if (dopo !== 'p-npm') cosa.push('Tab dalla scheda va a ' + dopo + ' invece che al suo pannello');
  await p.ctx.close(); return cosa.length ? {ok: false, dettaglio: cosa.join('; ')} : true;
});
for (const [nome, gruppo, vals, dato] of [['modalità dei permessi', '[data-permessi] [role=radio]', ['ask', 'auto-edit', 'yolo', 'plan'], 'imposta'], ['modelli', '[data-quota] [role=radio]', ['lumo-max', 'lumo-lite', 'apertus-15', 'lumo-preview', 'auto'], 'modello']]) {
  await prova(`tastiera, ${nome}: frecce, Home, Fine, una sola tappa per il gruppo, Spazio e Invio`, async () => {
    const p = await nuova({ridotto: true}); const cosa = [];
    const stato = () => p.evaluate(([g, d]) => { const v = [...document.querySelectorAll(g)]; return v.map((x) => (x.getAttribute('aria-checked') === 'true' ? '*' : '') + x.dataset[d] + (x.tabIndex === 0 ? '+' : '')).join(' '); }, [gruppo, dato]);
    const tappe = await p.evaluate((g) => [...document.querySelectorAll(g)].filter((x) => x.tabIndex === 0).length, gruppo);
    if (tappe !== 1) cosa.push(`${tappe} tappe di Tab nel gruppo`);
    await p.focus(gruppo + ':first-child'); await p.keyboard.press('ArrowRight');
    let st = await stato(); if (!st.includes('*' + vals[1] + '+')) cosa.push('freccia destra: ' + st);
    await p.keyboard.press('End'); st = await stato(); if (!st.includes('*' + vals[vals.length - 1] + '+')) cosa.push('Fine: ' + st);
    await p.keyboard.press('ArrowRight'); st = await stato(); if (!st.includes('*' + vals[0] + '+')) cosa.push('giro oltre l\'ultima: ' + st);
    await p.keyboard.press('ArrowUp'); st = await stato(); if (!st.includes('*' + vals[vals.length - 1] + '+')) cosa.push('freccia su dalla prima: ' + st);
    await p.keyboard.press('Home'); st = await stato(); if (!st.includes('*' + vals[0] + '+')) cosa.push('Home: ' + st);
    // Tab esce dal gruppo; Maiusc+Tab torna sulla scelta
    await p.keyboard.press('ArrowRight'); await p.keyboard.press('Tab'); await p.keyboard.press('Shift+Tab');
    const torna = await p.evaluate((d) => document.activeElement.dataset[d], dato); if (torna !== vals[1]) cosa.push(`Maiusc+Tab torna su ${torna} e non sulla scelta ${vals[1]}`);
    await p.keyboard.press('Space'); await p.keyboard.press('Enter');
    await p.ctx.close(); return cosa.length ? {ok: false, dettaglio: cosa.join('; ')} : true;
  });
}
await prova('tastiera, domande frequenti: Invio e Spazio aprono e chiudono, una sola aperta, il fuoco resta', async () => {
  const p = await nuova({ridotto: true}); const cosa = [];
  const aperte = () => p.evaluate(() => [...document.querySelectorAll('details.domanda')].map((d) => d.open ? 1 : 0).join(''));
  const n = await p.evaluate(() => document.querySelectorAll('details.domanda').length); // incarico 22: sono sette (prima tre): lo schema si scrive dal numero vero
  const schema = (i) => Array.from({length: n}, (_, k) => (k === i ? 1 : 0)).join('');
  await p.focus('details.domanda:nth-child(1) summary'); await p.keyboard.press('Enter'); if (await aperte() !== schema(0)) cosa.push('Invio: ' + await aperte());
  await p.keyboard.press('Tab'); await p.keyboard.press('Space'); if (await aperte() !== schema(1)) cosa.push('Spazio sulla seconda: ' + await aperte());
  await p.keyboard.press('Space'); if (await aperte() !== schema(-1)) cosa.push('Spazio per chiudere: ' + await aperte());
  const f = await p.evaluate(() => document.activeElement.tagName); if (f !== 'SUMMARY') cosa.push('il fuoco è su ' + f);
  await p.ctx.close(); return cosa.length ? {ok: false, dettaglio: cosa.join('; ')} : true;
});
await prova('tastiera, menu e lingua: Esc chiude e riporta il fuoco al pulsante; non restano aperti insieme', async () => {
  const p = await nuova({w: 390, h: 844, tocco: true}); const cosa = [];
  const ap = () => p.evaluate(() => [document.querySelector('.menu').dataset.aperto, document.querySelector('.lingua').dataset.aperto].join('/'));
  await p.focus('.menu__pulsante'); await p.keyboard.press('Enter'); if (await ap() !== 'true/false') cosa.push('menu aperto con Invio: ' + await ap());
  await p.keyboard.press('Escape'); if (await ap() !== 'false/false' || await p.evaluate(() => document.activeElement.className) !== 'menu__pulsante') cosa.push('Esc dal menu: ' + await ap());
  await p.keyboard.press('Enter'); // menu aperto
  await p.focus('.lingua__pulsante'); await p.keyboard.press('Enter'); await attesa(p, 100); // il fuoco passa alla lingua (come Tab oltre il menu): il menu si chiude
  const dopo = await ap(); if (dopo !== 'false/true') cosa.push('menu e lingua: ' + dopo);
  await p.keyboard.press('Escape'); if (await ap() !== 'false/false' || await p.evaluate(() => document.activeElement.className) !== 'lingua__pulsante') cosa.push('Esc dalla lingua: ' + await ap());
  // un clic sulla lingua con il menu aperto chiude il menu
  await p.click('.menu__pulsante'); await p.click('.lingua__pulsante'); await attesa(p, 100); if (await ap() !== 'false/true') cosa.push('clic sulla lingua con il menu aperto: ' + await ap());
  await p.ctx.close(); return cosa.length ? {ok: false, dettaglio: cosa.join('; ')} : true;
});

// ================= il terminale è una tappa: arrivarci con la tastiera porta alla domanda =================
await prova('tastiera, arrivo al terminale: la domanda è pronta prima del prossimo Tab (ritmo rapido)', async () => {
  const p = await nuova({}); await p.evaluate(() => document.body.focus());
  let trovata = false, passi = 0;
  for (let i = 0; i < 14 && !trovata; i++) { await p.keyboard.press('Tab'); passi++; await attesa(p, 20); trovata = await p.evaluate(() => document.activeElement?.matches('.schermo, .tasto')); }
  if (!trovata) return {ok: false, dettaglio: `in ${passi} Tab il fuoco non è arrivato sul terminale della sessione`};
  const pronta = await p.evaluate(() => !!document.querySelector('[data-sessione] .tasto'));
  if (!pronta) return {ok: false, dettaglio: 'il fuoco è sul terminale ma la domanda non c\'è ancora dopo 20 ms'};
  await p.keyboard.press('Tab'); const dopo = await p.evaluate(() => document.activeElement.matches('.tasto') ? document.activeElement.dataset.r : document.activeElement.tagName);
  await p.ctx.close(); return dopo === 'y' ? true : {ok: false, dettaglio: `dopo il terminale il Tab porta su «${dopo}» e non sul tasto y`};
});
await prova('tastiera, il mouse sul terminale non salta la scrittura', async () => {
  const p = await nuova({}); await attesa(p, 500); await p.click('.schermo', {position: {x: 20, y: 90}}); await attesa(p, 150);
  const r = await p.evaluate(() => !!document.querySelector('[data-sessione] .tasto'));
  await p.ctx.close(); return r ? {ok: false, dettaglio: 'il clic ha portato la scena alla domanda'} : true;
});
await prova('tastiera, y e n rispondono da ovunque; la risposta data con un tasto riporta il fuoco su ↻', async () => {
  const p = await nuova({ridotto: true}); const cosa = [];
  await attesa(p, 300);
  await p.keyboard.press('n'); await attesa(p, 300);
  const t = await p.evaluate(() => [document.querySelector('.schermo').textContent.includes('The user denied this action.'), document.querySelector('[data-file]').dataset.cambiato]);
  if (!t[0] || t[1] !== 'false') cosa.push(`n: ${t}`);
  await p.click('.ripeti'); await attesa(p, 300);
  await p.focus('.tasto[data-r="y"]'); await p.keyboard.press('Enter'); await attesa(p, 300);
  const f = await p.evaluate(() => [document.activeElement.className, document.querySelector('[data-file]').dataset.cambiato]); if (f[0] !== 'ripeti' || f[1] !== 'true') cosa.push(`Invio sul tasto y: ${f}`);
  await p.ctx.close(); return cosa.length ? {ok: false, dettaglio: cosa.join('; ')} : true;
});

// ================= telefono: i tasti non si trovano due volte =================
for (const [w, h, atteso] of [[390, 844, 'telefono'], [1440, 900, 'computer']]) {
  await prova(`lettori di schermo, ${atteso}: y, n, a, f, s e la modalità compaiono una volta sola`, async () => {
    const p = await nuova({w, h, tocco: w < 900, ridotto: true}); await attesa(p, 400);
    const albero = await p.locator('body').ariaSnapshot();
    const conta = (r) => (albero.match(r) || []).length;
    const cosa = [];
    for (const k of ['y', 'n', 'a', 'f', 's']) { const n = conta(new RegExp(`- button "${k}"`, 'g')); if (n !== 1) cosa.push(`il tasto ${k} compare ${n} volte`); }
    const m = conta(/button "(mode ask \(⇧⇥\): )?Switch from ask to auto-edit"/g); if (m !== 1) cosa.push(`la modalità compare ${m} volte`);
    await p.ctx.close(); return cosa.length ? {ok: false, dettaglio: cosa.join('; ')} : true;
  });
}

// ================= copia: riuscita e non riuscita =================
await prova('copia riuscita: spunta, nome «Copied to clipboard» (copy.done), torna com\'era dopo 2,5 s', async () => {
  const p = await nuova({}); const cosa = [];
  if (motore !== 'chromium') { // gli altri motori non lasciano dare il permesso degli appunti: si prova che la risposta sia una delle due, intera
    await p.click('#p-npm .copia'); await attesa(p, 300);
    const s = await p.evaluate(() => { const b = document.querySelector('#p-npm .copia'); return [b.dataset.copiato, b.dataset.errore, !!document.querySelector('.copia__esito')]; });
    await p.ctx.close(); return (s[0] === 'true' && !s[1] && !s[2]) || (s[1] === 'true' && s[2]) ? true : {ok: false, dettaglio: 'né copiato né errore con avviso: ' + s};
  }
  const nome0 = await p.evaluate(() => document.querySelector('#p-npm .copia').getAttribute('aria-label')); const fatta = await p.evaluate(() => document.body.dataset.copiaFatta);
  await p.click('#p-npm .copia'); await attesa(p, 200);
  const a = await p.evaluate(() => { const b = document.querySelector('#p-npm .copia'); return [b.dataset.copiato, b.getAttribute('aria-label')]; });
  if (a[0] !== 'true' || a[1] !== fatta || !fatta) cosa.push('subito: ' + a);
  const testo = await p.evaluate(() => navigator.clipboard.readText()); if (testo !== 'npm install -g @brianidavide/lumo-cli') cosa.push('appunti: ' + testo);
  await attesa(p, 2700);
  const d = await p.evaluate(() => { const b = document.querySelector('#p-npm .copia'); return [b.dataset.copiato, b.getAttribute('aria-label')]; });
  if (d[0] || d[1] !== nome0) cosa.push('dopo 2,9 s: ' + d);
  await p.ctx.close(); return cosa.length ? {ok: false, dettaglio: cosa.join('; ')} : true;
});
for (const [w, h] of [[1440, 900], [390, 844]]) {
  for (const dove of ['#p-npm .copia', '[data-zed] .copia']) {
    await prova(`copia non riuscita ${w} (${dove.split(' ')[0]}): avviso nello schermo sotto il comando, testo selezionato, fuoco sul tasto, poi torna com'era`, async () => {
      const p = await nuova({w, h, tocco: w < 900, init: () => {
        Object.defineProperty(navigator, 'clipboard', {configurable: true, value: {writeText: () => Promise.reject(new DOMException('denied', 'NotAllowedError'))}});
        document.addEventListener('DOMContentLoaded', () => { document.execCommand = () => false; });
      }}); const cosa = [];
      await attesa(p, 2200); // l'arrivo della sessione (la riga di stato entra a ~1,3 s e sposta di 1-2 px ciò che sta sotto) è finito: il gesto si guarda a pagina ferma; WebKit sotto carico ripeteva il clic scorrendo (Playwright: «non stabile»)
      // al telefono il file di Zed sta in un blocco richiuso (incarico 20): si apre prima, come fa chi vuole copiarlo
      if (dove.includes('zed')) { await p.evaluate(() => { const b = document.querySelector('[data-richiudi="integra-zed"] .richiudi__pulsante'); if (b && b.getAttribute('aria-expanded') === 'false') b.click(); }); await attesa(p, 700); }
      await p.evaluate((d) => document.querySelector(d).scrollIntoView({block: 'center'}), dove); await attesa(p, 200);
      await p.click(dove); await attesa(p, 400);
      const r = await p.evaluate((d) => {
        const b = document.querySelector(d); const casa = b.closest('.riga-comando, .blocco-comandi, .file'); const av = casa.nextElementSibling;
        const q = av && av.classList.contains('copia__esito') ? av.getBoundingClientRect() : null;
        const c = casa.getBoundingClientRect();
        return {avviso: !!q, dentro: q ? q.top >= 0 && q.bottom <= innerHeight && q.left >= 0 && q.right <= innerWidth : false, vicino: q ? q.top - c.bottom < 60 : false,
          selezione: getSelection().toString().replace(/\s+/g, ' ').trim().slice(0, 40), fuoco: document.activeElement === b, errore: b.dataset.errore, rotto: document.documentElement.scrollWidth > innerWidth};
      }, dove);
      if (!r.avviso) cosa.push('nessun avviso sotto il comando'); else { if (!r.dentro) cosa.push('l\'avviso è fuori dallo schermo'); if (!r.vicino) cosa.push('l\'avviso è lontano dal comando'); }
      if (!r.selezione) cosa.push('il testo non è selezionato');
      if (!r.fuoco) cosa.push('il fuoco non è più sul tasto');
      if (r.errore !== 'true') cosa.push('il tasto non mostra l\'errore');
      if (r.rotto) cosa.push('l\'avviso fa scorrere di lato la pagina');
      await attesa(p, 6300);
      const d = await p.evaluate((dv) => [document.querySelector(dv).dataset.errore, !!document.querySelector('.copia__esito')], dove); if (d[0] || d[1]) cosa.push('dopo 6,7 s è ancora in errore: ' + d);
      await p.ctx.close(); return cosa.length ? {ok: false, dettaglio: cosa.join('; ')} : true;
    });
  }
}

// ================= larghezze: la scheda «Source», le lingue =================
for (const [w, h] of [[320, 740], [360, 740], [390, 844]]) {
  await prova(`scheda «Source» ${w}: la pagina non scorre di lato`, async () => {
    const p = await nuova({w, h, tocco: true, ridotto: true}); await p.click('#s-src'); await attesa(p, 500);
    const r = await p.evaluate(() => [document.documentElement.scrollWidth, innerWidth]); await p.ctx.close();
    return r[0] <= r[1] ? true : {ok: false, dettaglio: `larghezza della pagina ${r[0]} su ${r[1]}`};
  });
}
await prova('lingue: le non pubblicate sono testo, la nota che le spiega è nell\'elenco aperto, e l\'elenco sta nello schermo (844×390)', async () => {
  const p = await nuova({w: 844, h: 390, ridotto: true, tocco: true}); const cosa = [];
  const n = await p.evaluate(() => ({link: document.querySelectorAll('.lingua__elenco a[href]').length, spente: document.querySelectorAll('.lingua__elenco a:not([href])').length, nota: !!document.querySelector('.lingua__nota')}));
  if (n.spente) cosa.push(`${n.spente} voci sono collegamenti senza destinazione`);
  if (n.spente === 0 && n.link === 24 && n.nota) cosa.push('la nota «traduzione in arrivo» c\'è ma tutte le 24 lingue sono pubblicate');
  if (n.link < 24 && !n.nota) cosa.push('manca la nota che spiega le lingue spente'); // incarico 22: la nota c'è solo se almeno una lingua non è pubblicata (percorso/index.html: solo l'inglese e la prova tedesca)
  await p.click('.lingua__pulsante'); await attesa(p, 500);
  const r = await p.evaluate(() => { const q = document.querySelector('.lingua__elenco').getBoundingClientRect(); return {sotto: q.bottom - innerHeight, destra: q.right - innerWidth, sinistra: q.left}; });
  if (r.sotto > 0) cosa.push(`l'elenco esce ${Math.round(r.sotto)} px sotto lo schermo`);
  if (r.destra > 0 || r.sinistra < 0) cosa.push('l\'elenco esce di lato');
  await p.ctx.close(); return cosa.length ? {ok: false, dettaglio: cosa.join('; ')} : true;
});
await prova('lingue, 320: l\'elenco aperto sta nello schermo', async () => {
  const p = await nuova({w: 320, h: 700, ridotto: true, tocco: true});
  await p.click('.lingua__pulsante'); await attesa(p, 500);
  const r = await p.evaluate(() => { const q = document.querySelector('.lingua__elenco').getBoundingClientRect(); return {destra: q.right - innerWidth, sinistra: q.left}; }); await p.ctx.close();
  return r.destra <= 0 && r.sinistra >= 0 ? true : {ok: false, dettaglio: `sinistra ${Math.round(r.sinistra)}, destra ${Math.round(r.destra)}`};
});
await prova('permessi 390: il titolo della tabella non è schiacciato in due righe', async () => {
  const p = await nuova({w: 390, h: 844, tocco: true, ridotto: true});
  const r = await p.evaluate(() => { const t = document.querySelector('#permessi-tit'); const q = t.getBoundingClientRect(); return {righe: Math.round(q.height / parseFloat(getComputedStyle(t).lineHeight)), w: Math.round(q.width)}; }); await p.ctx.close();
  return r.righe <= 1 ? true : {ok: false, dettaglio: `${r.righe} righe in ${r.w} px`};
});
await prova('conto della quota 390: «max N · lite N» non si spezza', async () => {
  const p = await nuova({w: 390, h: 844, tocco: true, ridotto: true});
  const r = await p.evaluate(() => { const a = document.querySelector('[data-conto-max]').getBoundingClientRect(), b = document.querySelector('[data-conto-lite]').getBoundingClientRect(); return Math.abs(a.top - b.top) < 4; }); await p.ctx.close();
  return r ? true : {ok: false, dettaglio: 'i due conti stanno su righe diverse'};
});
await prova('parole intere: «AES-GCM», le date e «sub-agent» non vanno a capo nel mezzo (360, 584, 1024)', async () => {
  const cosa = [];
  for (const w of [360, 584, 1024]) {
    const p = await nuova({w, h: 900, ridotto: true});
    const r = await p.evaluate(() => { const out = []; for (const re of [/AES-GCM/, /\d+(?:–\d+)? December 2026/, /sub-agents?/]) { const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); for (let n; (n = w.nextNode());) { if (n.parentElement.closest('script, style, .solo-lettori')) continue; const m = re.exec(n.textContent); if (!m) continue; const rg = document.createRange(); rg.setStart(n, m.index); rg.setEnd(n, m.index + m[0].length); const rr = [...rg.getClientRects()].filter((x) => x.width > 0); const tops = new Set(rr.map((x) => Math.round(x.top))); if (tops.size > 1) out.push(m[0]); } } return out; });
    if (r.length) cosa.push(`${w}: ${[...new Set(r)].join(', ')}`); await p.ctx.close();
  }
  return cosa.length ? {ok: false, dettaglio: cosa.join('; ')} : true;
});

// ================= scheda in secondo piano, ritorno, ricarica, scorrimento veloce =================
await prova('scheda in secondo piano: la sessione aspetta e riprende da dove era', async () => {
  const p = await nuova({init: () => { window.__nascosta = true; Object.defineProperty(document, 'hidden', {configurable: true, get: () => window.__nascosta}); Object.defineProperty(document, 'visibilityState', {configurable: true, get: () => (window.__nascosta ? 'hidden' : 'visible')}); }});
  await attesa(p, 3500);
  const fermo = await p.evaluate(() => document.querySelectorAll('[data-righe] .riga').length);
  await p.evaluate(() => { window.__nascosta = false; document.dispatchEvent(new Event('visibilitychange')); });
  await attesa(p, 7000);
  const dopo = await p.evaluate(() => [document.querySelectorAll('[data-righe] .riga').length, !!document.querySelector('[data-sessione] .tasto')]);
  await p.ctx.close();
  return fermo <= 1 && dopo[1] ? true : {ok: false, dettaglio: `in secondo piano ${fermo} righe dopo 3,5 s (attese 0-1); tornata in vista: domanda ${dopo[1]}`};
});
await prova('ritorno e ricarica: la pagina torna com\'era, le scene ripartono', async () => {
  const p = await nuova({ridotto: false}); const cosa = [];
  await p.evaluate(() => document.querySelector('#permissionstitle').scrollIntoView()); await attesa(p, 2500);
  const y = await p.evaluate(() => scrollY);
  await p.goto(base + 'catalogo.html', {waitUntil: 'load'}); await p.goBack({waitUntil: 'load'}); await attesa(p, 2500);
  const r = await p.evaluate(() => ({y: scrollY, righe: document.querySelectorAll('[data-chiamate] .chiamata__esito:not(:empty)').length, titoli: [...document.querySelectorAll('.tratto__titolo')].filter((t) => Number(getComputedStyle(t).opacity) < 0.05).length}));
  if (r.righe !== 6) cosa.push(`dopo il ritorno ${r.righe} chiamate su 6 con un esito`);
  if (Math.abs(r.y - y) > 200) cosa.push(`dopo il ritorno scorrimento ${r.y} invece di ${y}`);
  await p.reload({waitUntil: 'networkidle'}); await attesa(p, 3000);
  const q = await p.evaluate(() => ({righe: document.querySelectorAll('[data-chiamate] .chiamata__esito:not(:empty)').length, titolo: Number(getComputedStyle(document.querySelector('#permissionstitle')).opacity), y: scrollY}));
  if (q.righe !== 6 || q.titolo < 0.95) cosa.push(`dopo la ricarica: ${q.righe} chiamate, titolo con opacità ${q.titolo}, scorrimento ${q.y}`);
  await p.ctx.close(); return cosa.length ? {ok: false, dettaglio: cosa.join('; ')} : true;
});
await prova('scorrimento veloce: saltare in fondo e risalire non lascia titoli o scene trattenuti', async () => {
  const p = await nuova({}); await attesa(p, 800);
  await p.keyboard.press('End'); await attesa(p, 300); await p.keyboard.press('Home'); await attesa(p, 300);
  const altezza = await p.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < altezza; y += 380) { await p.evaluate((y) => scrollTo(0, y), y); await attesa(p, 120); }
  await attesa(p, 2500);
  const r = await p.evaluate(() => ({titoli: [...document.querySelectorAll('.tratto__titolo')].filter((t) => Number(getComputedStyle(t).opacity) < 0.95).map((t) => t.textContent.slice(0, 20)), avvio: document.querySelectorAll('[data-avvio] .riga[data-stampata="false"]').length}));
  await p.ctx.close();
  return !r.titoli.length && !r.avvio ? true : {ok: false, dettaglio: `titoli trattenuti ${r.titoli.join(', ')}; righe del terminale non stampate ${r.avvio}`};
});
await prova('gesti ripetuti: modalità cambiate in fretta e ↻ premuto a metà non lasciano la tabella, la quota e i dati a metà', async () => {
  const p = await nuova({}); const cosa = [];
  const tabella = () => p.evaluate(() => [...document.querySelectorAll('[data-chiamate] .chiamata__esito')].map((e) => e.textContent.replace(/\s+/g, ' ').trim()).join('|'));
  for (const m of ['yolo', 'plan', 'auto-edit', 'ask', 'yolo', 'plan']) await p.click(`[data-imposta="${m}"]`);
  await p.click('[data-web]'); await p.click('[data-web]'); await p.click('[data-web]');
  await attesa(p, 3500);
  const dopo = await tabella();
  const q = await nuova({ridotto: true}); await q.click('[data-imposta="plan"]'); await q.click('[data-web]'); await attesa(q, 400);
  const riferimento = await tabella.call(null) && await q.evaluate(() => [...document.querySelectorAll('[data-chiamate] .chiamata__esito')].map((e) => e.textContent.replace(/\s+/g, ' ').trim()).join('|'));
  if (dopo !== riferimento) cosa.push('la tabella dopo i clic rapidi non è quella di «plan» con il web: ' + dopo.slice(0, 80));
  await q.ctx.close();
  // quota: tre ↻ di fila e un cambio di modello a metà; il conto finale è quello di un giro solo
  await p.evaluate(() => document.querySelector('[data-quota]').scrollIntoView());
  await p.click('[data-modello="lumo-lite"]'); await attesa(p, 900); await p.click('[data-ripeti-quota]'); await p.click('[data-ripeti-quota]'); await p.click('[data-modello="lumo-max"]'); await attesa(p, 5500);
  const c = await p.evaluate(() => [document.querySelector('[data-conto-max] [data-n]').textContent, document.querySelector('[data-conto-lite] [data-n]').textContent, document.querySelectorAll('[data-giro][data-stampata="true"]').length]);
  if (c.join() !== '817,748,3') cosa.push(`conti dopo i gesti ripetuti ${c.join('/')} invece di 817/748/3`);
  // dati: ↻ tre volte, il testo finisce tutto cifrato (nessuna lettera del chiaro rimasta a metà)
  await p.evaluate(() => document.querySelector('[data-viaggio]').scrollIntoView());
  await p.click('[data-ripeti-viaggio]'); await attesa(p, 400); await p.click('[data-ripeti-viaggio]'); await attesa(p, 300); await p.click('[data-ripeti-viaggio]'); await attesa(p, 3200);
  const v = await p.evaluate(() => document.querySelector('[data-cifra]').textContent);
  if (/Change the README/.test(v) || v.length < 20) cosa.push('il testo cifrato è a metà o in chiaro: ' + v.slice(0, 30));
  await p.ctx.close(); return cosa.length ? {ok: false, dettaglio: cosa.join('; ')} : true;
});
for (const w of [320, 390, 820, 1440]) {
  await prova(`permessi ${w}: la tabella ha la stessa altezza in ogni modalità, con e senza il web`, async () => {
    const p = await nuova({w, h: 900, ridotto: true, tocco: w < 900}); const alt = [];
    for (const m of ['ask', 'auto-edit', 'yolo', 'plan']) for (const web of [false, true]) {
      await p.click(`[data-imposta="${m}"]`);
      if ((await p.getAttribute('[data-web]', 'aria-pressed') === 'true') !== web) await p.click('[data-web]');
      await attesa(p, 200);
      alt.push([m + (web ? '+web' : ''), await p.evaluate(() => Math.round(document.querySelector('[data-permessi]').getBoundingClientRect().height))]);
    }
    await p.ctx.close();
    const mn = Math.min(...alt.map((a) => a[1])), mx = Math.max(...alt.map((a) => a[1]));
    return mx - mn <= 1 ? true : {ok: false, dettaglio: `altezza da ${mn} a ${mx} px: ${alt.map((a) => a.join('=')).join(', ')}`};
  });
}
if (motore === 'chromium') for (const pc of [125, 150, 200]) {
  await prova(`testo del browser al ${pc}%, 360: la pagina non scorre di lato e la lingua aperta sta nello schermo`, async () => {
    const {fontiCarattere} = await import(pathToFileURL(`${SKILL}/lib/comune.mjs`).href);
    const ctx = await browser.newContext({viewport: {width: 360, height: 760}, locale: 'en', reducedMotion: 'reduce', hasTouch: true});
    const p = await ctx.newPage(); const cdp = await ctx.newCDPSession(p); await cdp.send('Page.setFontSizes', {fontSizes: fontiCarattere(pc)});
    await p.goto(base + 'index.html', {waitUntil: 'networkidle'}); await attesa(p, 500);
    const cosa = [];
    const larg = async () => p.evaluate(() => [document.documentElement.scrollWidth, innerWidth]);
    let [a, b] = await larg(); if (a > b) cosa.push(`la pagina è larga ${a} su ${b}`);
    await p.click('#s-src'); [a, b] = await larg(); if (a > b) cosa.push(`con la scheda «Source» ${a} su ${b}`);
    await p.click('.lingua__pulsante'); await attesa(p, 400);
    const r = await p.evaluate(() => { const q = document.querySelector('.lingua__elenco').getBoundingClientRect(); return [Math.round(q.left), Math.round(q.right)]; });
    if (r[0] < 0 || r[1] > 360) cosa.push(`l'elenco delle lingue va da ${r[0]} a ${r[1]} px`);
    await ctx.close(); return cosa.length ? {ok: false, dettaglio: cosa.join('; ')} : true;
  });
}
for (const [w, h] of [[320, 740], [326, 326], [360, 740], [390, 844], [412, 915], [440, 706], [750, 832], [1024, 768], [1440, 900]]) {
  await prova(`testata ${w}: il pulsante della lingua sta nello schermo e, dove prima stava in una riga, resta in una riga`, async () => {
    const p = await nuova({w, h, ridotto: true, tocco: w < 900}); const cosa = [];
    const r = await p.evaluate(() => { const m = document.querySelector('.marchio').getBoundingClientRect(), v = document.querySelector('.testata__voci').getBoundingClientRect(), l = document.querySelector('.lingua__pulsante').getBoundingClientRect(); return {stessaRiga: v.top < m.bottom, destra: Math.round(l.right), w: innerWidth, alt: Math.round(document.querySelector('.testata').getBoundingClientRect().height)}; });
    if (r.destra > r.w || r.destra < r.w / 2) cosa.push(`il pulsante della lingua finisce a ${r.destra} px su ${r.w}`);
    if (w >= 360 && !r.stessaRiga) cosa.push(`marchio e comandi non stanno nella stessa riga (testata alta ${r.alt} px)`);
    await p.click('.lingua__pulsante'); await attesa(p, 300);
    const q = await p.evaluate(() => { const e = document.querySelector('.lingua__elenco').getBoundingClientRect(); return [Math.round(e.left), Math.round(e.right), innerWidth]; });
    if (q[0] < 0 || q[1] > q[2]) cosa.push(`l'elenco delle lingue va da ${q[0]} a ${q[1]} su ${q[2]}`);
    await p.ctx.close(); return cosa.length ? {ok: false, dettaglio: cosa.join('; ')} : true;
  });
}
await prova('console pulita: nessun errore della pagina all\'arrivo e dopo i gesti principali', async () => {
  const p = await nuova({}); await attesa(p, 1500);
  await p.keyboard.press('y'); await p.click('#s-arch'); await p.click('[data-imposta="yolo"]'); await p.click('[data-modello="lumo-lite"]'); await p.click('.domanda summary'); await attesa(p, 800);
  const e = [...p.errori]; await p.ctx.close();
  return e.length ? {ok: false, dettaglio: e.slice(0, 2).join(' | ')} : true;
});

// ================= incarico 13: le dieci decisioni del 13/12/2026 (decisioni-proprietario.md §8) e il tasto s =================
const domandaAttesa = (p) => p.waitForSelector('[data-sessione] .riga .tasto:not([disabled])', {state: 'attached', timeout: 15000});
for (const [w, h] of [[390, 844], [768, 1024], [750, 832], [951, 669], [1440, 900]]) {
  await prova(`decisione 1, ${w}×${h}: la domanda di permesso sta nel primo schermo${w === 390 ? ' e il file sotto la sessione pure' : ''}`, async () => {
    const p = await nuova({w, h, ridotto: true, tocco: w < 900}); await domandaAttesa(p); await attesa(p, 400);
    const r = await p.evaluate(() => { const d = document.querySelector('[data-sessione] .riga .tasto').getBoundingClientRect(), f = document.querySelector('[data-sessione] .file').getBoundingClientRect(); return {domanda: Math.round(d.bottom), file: Math.round(f.bottom), h: innerHeight}; });
    await p.ctx.close(); const cosa = [];
    if (r.domanda > r.h) cosa.push(`la domanda finisce a ${r.domanda} px su ${r.h}`);
    if (w === 390 && r.file > r.h) cosa.push(`il file finisce a ${r.file} px su ${r.h}`);
    return cosa.length ? {ok: false, dettaglio: cosa.join('; ')} : true;
  });
}
for (const w of [640, 768, 1000]) {
  await prova(`decisione 1, ${w}: fra 40 e 64rem la sessione sta sopra i comandi (titolo, attacco, sessione, comandi)`, async () => {
    const p = await nuova({w, h: 1100, ridotto: true}); await attesa(p, 300);
    const y = await p.evaluate(() => ['.titolo', '.guida', '[data-sessione]', '.azioni'].map((s) => Math.round(document.querySelector(s).getBoundingClientRect().top)));
    await p.ctx.close(); return y.every((v, i) => i === 0 || v > y[i - 1]) ? true : {ok: false, dettaglio: 'le posizioni dall\'alto: ' + y};
  });
}
// decisione 2 (13/12/2026) dopo l'incarico 20: la tabella del benchmark è la classifica (.classifica: nome, barre, voto, posto medio); la scelta resta, nella forma di adesso
await prova('decisione 2, 390: le barre e il voto stanno subito dopo il nome dell\'agente, nello schermo, e la classifica resta una lista di quattro agenti con il voto leggibile', async () => {
  const p = await nuova({w: 390, h: 844, ridotto: true, tocco: true}); await attesa(p, 500); const cosa = [];
  const r = await p.evaluate(() => { const w = innerWidth; return [...document.querySelectorAll('.classifica__riga')].map((l) => { const c = l.querySelector('.classifica__chi').getBoundingClientRect(), b = l.querySelector('.barra').getBoundingClientRect(), v = l.querySelector('.classifica__voto').getBoundingClientRect(); return {sotto: Math.round(b.top - c.bottom), votoDes: Math.round(v.right), w, barraDes: Math.round(b.right)}; }); });
  if (r.length !== 4) cosa.push(`righe della classifica ${r.length}`);
  for (const x of r) { if (x.votoDes > x.w || x.barraDes > x.w) cosa.push(`il voto finisce a ${x.votoDes} px su ${x.w}`); if (x.sotto < -1 || x.sotto > 40) cosa.push(`le barre stanno ${x.sotto} px sotto il nome`); }
  const albero = await p.locator('.classifica').ariaSnapshot();
  if (!/list/.test(albero) || (albero.match(/listitem/g) || []).length < 4 || !/\d[.,]\d/.test(albero)) cosa.push('l\'albero dell\'accessibilità non ha la lista con i voti');
  await p.ctx.close(); return cosa.length ? {ok: false, dettaglio: [...new Set(cosa)].join('; ')} : true;
});
await prova('decisione 2: al computer l\'ordine delle colonne della classifica non cambia (nome, barre, voto, posto medio)', async () => {
  const p = await nuova({w: 1440, h: 900, ridotto: true}); await attesa(p, 400);
  const x = await p.evaluate(() => { const l = document.querySelector('.classifica__riga'); return ['.classifica__chi', '.barra', '.classifica__voto', '.classifica__posto'].map((s) => Math.round(l.querySelector(s).getBoundingClientRect().left)); });
  await p.ctx.close(); return x.every((v, i) => i === 0 || v > x[i - 1]) ? true : {ok: false, dettaglio: x.join(' < ')};
});
await prova('decisione 3: all\'ingresso del tratto «Sign in and start» il terminale ha già la prima riga, prima che il primo passo arrivi nella fascia di mezzo', async () => {
  const p = await nuova({w: 1440, h: 900}); await attesa(p, 600);
  await p.evaluate(() => { const s = document.querySelector('#starttitle').closest('section'); scrollTo(0, scrollY + s.getBoundingClientRect().top - 640); });
  await attesa(p, 1500);
  const r = await p.evaluate(() => { const l = [...document.querySelectorAll('[data-avvio-schermo] .riga')], g = document.querySelector('[data-passo-avvio="login"]').getBoundingClientRect(); return {stampate: l.filter((x) => x.dataset.stampata === 'true').length, passoY: Math.round(g.top), h: innerHeight}; });
  await p.ctx.close();
  return r.passoY > r.h * 0.55 && r.stampate >= 1 ? true : {ok: false, dettaglio: `righe stampate ${r.stampate}, il passo è a ${r.passoY} px su ${r.h}`};
});
await prova('decisione 5: i due grigi attenuati stanno a 4,5:1 o più sul loro fondo (#7a7a7d sul terminale, #8d8a88 sulla superficie)', async () => {
  const p = await nuova({w: 1440, h: 900, ridotto: true});
  const r = await p.evaluate(() => { const css = getComputedStyle(document.documentElement); const v = (n) => css.getPropertyValue(n).trim();
    const lum = (hex) => { const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((x) => (x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4)); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; };
    const cr = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m); return (x + 0.05) / (y + 0.05); };
    return {terminale: cr(v('--colore-terminale-debole'), v('--colore-terminale')), superficie: cr(v('--colore-testo-debole'), v('--colore-superficie')), t: v('--colore-terminale-debole'), s: v('--colore-testo-debole')}; });
  await p.ctx.close();
  return r.terminale >= 4.5 && r.superficie >= 4.5 ? true : {ok: false, dettaglio: `terminale ${r.t} ${r.terminale.toFixed(2)}:1, superficie ${r.s} ${r.superficie.toFixed(2)}:1`};
});
for (const [w, h] of [[820, 1180], [1440, 900], [390, 844]]) {
  await prova(`decisione 7, ${w}: i titoli non si sillabano da soli`, async () => {
    const p = await nuova({w, h, ridotto: true}); await attesa(p, 300);
    const r = await p.evaluate(() => [...document.querySelectorAll('.titolo, .tratto__titolo, .piede__invito')].map((e) => getComputedStyle(e).hyphens).filter((x) => x === 'auto').length);
    await p.ctx.close(); return r === 0 ? true : {ok: false, dettaglio: `${r} titoli con hyphens: auto`};
  });
}
await prova('il tasto s: salva la regola come il programma (riga «saved …»), poi applica la modifica; la riga dei tasti e i lettori di schermo lo conoscono', async () => {
  const p = await nuova({w: 1440, h: 900, ridotto: true}); await domandaAttesa(p); const cosa = [];
  const lettere = await p.$$eval('[data-sessione] .riga .tasto', (b) => b.map((x) => x.dataset.r).join(''));
  if (lettere !== 'ynafs') cosa.push('le lettere della domanda: ' + lettere);
  await p.keyboard.press('s'); await attesa(p, 600);
  const r = await p.evaluate(() => ({righe: [...document.querySelectorAll('[data-sessione] [data-righe] .riga')].map((x) => x.textContent), file: document.querySelector('[data-file]').dataset.cambiato}));
  if (!r.righe.some((x) => /^saved "Edit\(README\.md\)" in .*settings\.local\.json$/.test(x))) cosa.push('manca la riga «saved …»');
  if (!r.righe.some((x) => /Edited README\.md \(1 replacement\)/.test(x)) || r.file !== 'true') cosa.push('la modifica non è stata applicata');
  const tasti = await p.$$eval('[data-tasti] [data-r]', (b) => b.map((x) => x.dataset.r).join(''));
  if (tasti !== 'ynafs') cosa.push('la riga dei tasti del telefono: ' + tasti);
  await p.ctx.close(); return cosa.length ? {ok: false, dettaglio: cosa.join('; ')} : true;
});
for (const [w, h] of [[390, 844], [360, 740], [344, 882], [320, 568]]) {
  await prova(`riga dei sei tasti a ${w}: ognuno da dito (44 px) e dentro lo schermo${w === 320 ? ', in due righe da tre' : ''}`, async () => {
    const p = await nuova({w, h, ridotto: true, tocco: true}); await attesa(p, 400);
    const t = await p.$$eval('[data-tasti] .tasti__tasto', (b) => b.map((x) => { const r = x.getBoundingClientRect(); return [Math.round(r.width * 10) / 10, Math.round(r.height), Math.round(r.right), Math.round(r.top)]; }));
    await p.ctx.close(); const cosa = [];
    if (t.length !== 6) cosa.push(`sono ${t.length}`);
    if (t.some((x) => x[0] < 43.9 || x[1] < 44)) cosa.push('misure: ' + t.map((x) => `${x[0]}×${x[1]}`).join(' '));
    if (t.some((x) => x[2] > w)) cosa.push('uno esce dallo schermo');
    const righe = new Set(t.map((x) => x[3])).size; if (w === 320 ? righe !== 2 : righe !== 1) cosa.push(`${righe} righe`);
    return cosa.length ? {ok: false, dettaglio: cosa.join('; ')} : true;
  });
}

// ================= accessibilità (Lighthouse, 13/12/2026): trovata guardando, ora è un controllo =================
for (const [w, h] of [[1440, 900], [390, 844], [820, 1180]]) {
  await prova(`accessibilità ${w}: niente di focalizzabile dentro un elemento aria-hidden; il nome di ogni comando contiene il testo che si vede`, async () => {
    const p = await nuova({w, h, ridotto: true, tocco: w < 900}); await attesa(p, 700);
    const r = await p.evaluate(() => {
      const norm = (t) => t.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
      const visibile = (e) => e.getClientRects().length > 0 && getComputedStyle(e).visibility !== 'hidden';
      const focalizzabile = (e) => !e.disabled && e.tabIndex >= 0 && visibile(e);
      const dentro = [...document.querySelectorAll('[aria-hidden="true"]')].flatMap((c) => [...c.querySelectorAll('a[href], button, input, select, textarea, [tabindex]')].filter(focalizzabile).map((e) => `${e.tagName.toLowerCase()}.${String(e.className).split(' ')[0]}`));
      const nomi = [...document.querySelectorAll('a[aria-label], button[aria-label]')].filter((e) => visibile(e) && !e.closest('[aria-hidden="true"]')).flatMap((e) => {
        const c = e.cloneNode(true); c.querySelectorAll('[aria-hidden="true"], .solo-lettori').forEach((x) => x.remove());
        const t = norm(c.textContent); return t && !norm(e.getAttribute('aria-label')).includes(t) ? [`«${t}» non è nel nome «${e.getAttribute('aria-label')}»`] : [];
      });
      return {dentro, nomi};
    });
    await p.ctx.close();
    const cosa = [...(r.dentro.length ? [`focalizzabile dentro aria-hidden: ${r.dentro.join(', ')}`] : []), ...r.nomi];
    return cosa.length ? {ok: false, dettaglio: cosa.join('; ')} : true;
  });
}

await browser.close(); server.close();
const no = esiti.filter((e) => !e.ok);
console.log(`\n${motore} · ${cartella}: ${esiti.length - no.length} controlli passati, ${no.length} non passati`);
process.exitCode = no.length ? 1 : 0;
