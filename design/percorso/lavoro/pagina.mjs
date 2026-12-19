// La pagina, costruita dai blocchi di testo. È il vecchio index.html (incarico 09 e 11) con i testi tolti e rimessi dai blocchi di
// testi/<lingua>/site.md: stesse classi, stessi attributi, stesso ordine, perché CSS, script e prove sono quelli scelti dal proprietario.
// Ciò che il programma stampa (righe del terminale, comandi, tasti, nomi dei modelli e delle chiamate) resta in inglese: non è testo
// del sito. Uso: import {renderPagina} from './pagina.mjs'; renderPagina(contesto) → HTML.
import {inline, semplice, esc, collegamenti} from './md.mjs';

export const LINGUE = [
  ['bg', 'български', 'bg_BG'], ['cs', 'čeština', 'cs_CZ'], ['da', 'dansk', 'da_DK'], ['de', 'Deutsch', 'de_DE'], ['el', 'Ελληνικά', 'el_GR'],
  ['en', 'English', 'en_US'], ['es', 'español', 'es_ES'], ['et', 'eesti', 'et_EE'], ['fi', 'suomi', 'fi_FI'], ['fr', 'français', 'fr_FR'],
  ['ga', 'Gaeilge', 'ga_IE'], ['hr', 'hrvatski', 'hr_HR'], ['hu', 'magyar', 'hu_HU'], ['it', 'italiano', 'it_IT'], ['lt', 'lietuvių', 'lt_LT'],
  ['lv', 'latviešu', 'lv_LV'], ['mt', 'Malti', 'mt_MT'], ['nl', 'Nederlands', 'nl_NL'], ['pl', 'polski', 'pl_PL'], ['pt', 'português', 'pt_PT'],
  ['ro', 'română', 'ro_RO'], ['sk', 'slovenčina', 'sk_SK'], ['sl', 'slovenščina', 'sl_SI'], ['sv', 'svenska', 'sv_SE'],
];

const GATTO = ['  /\\_/\\  ', ' ( •ᴥ• ) ', ' ╰─────╯ '];
const MODI = ['ask', 'auto-edit', 'yolo', 'plan'];
const ICONA = '<svg class="copia__icona" aria-hidden="true" viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="5.5" y="5.5" width="8" height="8" rx="1.5"/><path d="M10.5 3.5v-.5a1.5 1.5 0 0 0-1.5-1.5H4A1.5 1.5 0 0 0 2.5 3v5A1.5 1.5 0 0 0 4 9.5h.5"/></svg>';

// La scena della sessione si legge dalle due recinzioni di example.edit: la richiesta (prima) e il diff con la domanda (seconda).
export function leggiScena(T) {
  const richiesta = T.code('example.edit', 0).trim();
  const righe = T.code('example.edit', 1).split('\n');
  const hunk = righe.find((l) => /^\s*@@/.test(l));
  const meno = righe.find((l) => /^\s*-(?!-)/.test(l));
  const piu = righe.find((l) => /^\s*\+/.test(l));
  const dom = righe.find((l) => /^\?\s*Allow /.test(l));
  const m = dom && /^\?\s*Allow (.+?) \? (.*)$/.exec(dom);
  if (!hunk || !meno || !piu || !m) throw new Error('example.edit: la seconda recinzione non ha diff e domanda nella forma attesa');
  const nome = m[1]; // «edit README.md»
  return { richiesta, hunk, meno, piu, nome, file: nome.split(/\s+/).slice(1).join(' '), scelte: m[2].replace(/:\s*$/, ''), prima: meno.replace(/^\s*-/, ''), dopo: piu.replace(/^\s*\+/, '') };
}

export function renderPagina(c) {
  const { T, lang, versione, head, asset, pubbl } = c;
  const h = (id, n = 0) => inline(T.p(id, n));
  const sp = (id, n = 0) => semplice(T.p(id, n));
  const ps = (id) => T.ps(id).map((md) => `<p>${inline(md)}</p>`).join('\n        ');
  const lingua = lang === 'en' ? '' : ' lang="en"'; // ciò che il programma stampa resta in inglese: il lettore di schermo lo dice
  const copiaLabel = sp('copy.button');
  const bottone = (id) => `<button class="copia" type="button" data-copia="${id}" aria-label="${esc(copiaLabel)}">${ICONA}<span class="copia__fatto" aria-hidden="true">✓</span></button>`;
  const riga = (id, cmd, largo = false) => `<div class="riga-comando${largo ? ' riga-comando--largo' : ''}"><code class="riga-comando__testo" id="${id}">${esc(cmd)}</code>${bottone(id)}</div>`;
  const blocco = (id, cmd) => `<div class="blocco-comandi"><pre><code id="${id}">${esc(cmd)}</code></pre>${bottone(id)}</div>`;
  const comando = (id, cmd, largo = false) => (cmd.includes('\n') ? blocco(id, cmd) : riga(id, cmd, largo));
  const scena = leggiScena(T);

  // ---- la testata: le voci in riga al computer (nav.sections), tutte nel menu sotto i 64rem (nav.all) ----
  const tutte = collegamenti(T.p('nav.all'));
  const brevi = new Set(collegamenti(T.p('nav.sections')).map((l) => l.href));
  const voci = tutte.map((l) => `<li${brevi.has(l.href) ? '' : ' class="testata__voce--menu"'}><a href="${esc(l.href)}">${esc(l.testo)}</a></li>`).join('\n        ');
  const elencoLingue = LINGUE.map(([k, nome]) => {
    if (k === lang) return `<li><a lang="${k}" href="${esc(pubbl.get(k))}" aria-current="true">${esc(nome)}</a></li>`;
    if (pubbl.has(k)) return `<li><a lang="${k}" hreflang="${k}" href="${esc(pubbl.get(k))}">${esc(nome)}</a></li>`;
    return `<li><span class="lingua__spenta" lang="${k}">${esc(nome)}</span></li>`;
  }).join('\n        ');

  // ---- il titolo: «lumo-cli» in violetto; un separatore come | o : si attenua, una virgola resta testo ----
  const titolo = (() => {
    const t = sp('hero.title');
    const m = /^(lumo-cli)(\s*[|:–—]\s*|,?\s+)(.*)$/su.exec(t);
    if (!m) return esc(t);
    const sep = /[|:–—]/.test(m[2]) ? `<span class="titolo__sep">${esc(m[2].trim())}</span> ` : `${esc(m[2].trim())} `;
    return `<span class="titolo__nome">lumo-cli</span>${sep}${inline(m[3])}`;
  })();
  const inst = collegamenti(T.p('hero.install'))[0];
  const cmdNpm = T.code('install.npm');

  // ---- le etichette dei bottoni della modalità: demo.mode ----
  const etichetteModo = Object.fromEntries(T.tab('demo.mode').slice(1).map((r) => [r[0], r[1]]));
  const etichettaAsk = etichetteModo.ask ?? '';

  // ---- tabella delle modalità: permissions.modes ----
  const tm = T.tab('permissions.modes');
  const modi = tm.slice(1).map((r) => ({ chiave: (/`([^`]+)`/.exec(r[0]) || [])[1] || r[0], dt: inline(r[0]), dd: inline(r[1]) }));
  const titoloLocali = semplice(tm[0][1]);

  // ---- installazione ----
  const schede = sp('install.tabs').split(/\s+·\s+/);
  const tabBin = T.tab('install.binary');

  // ---- benchmark ----
  // La tabella: agente, voto alla cieca 0-10 (con le barre del terminale), posizione media, modello e accesso.
  // La colonna delle barre è la seconda; il voto si disegna in decimi (BARRA_SCALA).
  const tb = T.tab('benchmark.results');
  const numero = (s) => Number(String(s).replace(',', '.').replace(/[^\d.]/g, ''));
  const BARRA = 1, BARRA_SCALA = 10;
  const intest = tb[0].map((x, i) => `<th scope="col" role="columnheader"${i === BARRA ? ' data-col="media"' : ''}>${inline(x)}</th>`).join('');
  const righeBanco = tb.slice(1).map((r, n) => {
    const celle = r.map((x, i) => {
      if (i === 0) return `<th scope="row" role="rowheader">${inline(x)}</th>`;
      if (i === BARRA) return `<td role="cell" data-col="media" data-barra="${numero(x) / BARRA_SCALA}">${esc(x)}</td>`;
      return `<td role="cell">${inline(x)}</td>`;
    }).join('');
    return `<tr role="row" style="--r:${n + 2}">${celle}</tr>`;
  }).join('\n          ');
  const colonneBanco = tb[0].length;

  // ---- domande ----
  const faq = [...T.ids()].filter((id) => /^faq\..+\.question$/.test(id)).map((id) => {
    const r = id.replace(/\.question$/, '.answer');
    return `<details class="domanda" name="faq">
        <summary><span class="t-domanda" aria-hidden="true">?</span> <span class="domanda__testo">${h(id)}</span></summary>
        <div class="domanda__risposta"><p>${h(r)}</p></div>
      </details>`;
  }).join('\n      ');

  // ---- piede ----
  const colleg = T.ps('footer.project')[1] ? collegamenti(T.ps('footer.project')[1]) : [];
  const zed = T.code('integrations.zed').split('\n');
  const guardie = T.ps('permissions.guards');
  // l'ultima frase del primo paragrafo (il limite: «non è una sandbox») sta in evidenza, come nella direzione scelta
  const guardiaPrima = (() => {
    const md = guardie[0];
    const pezzi = md.split(/(?<=[.!?。])\s+/);
    if (pezzi.length < 2 || pezzi.at(-1).length > 120) return inline(md);
    return `${inline(pezzi.slice(0, -1).join(' '))} <strong class="permessi__limite">${inline(pezzi.at(-1))}</strong>`;
  })();

  return `<!DOCTYPE html>
<html lang="${lang}" dir="ltr">
<head>
${head}
<link rel="stylesheet" href="${asset('fonts.css')}">
<link rel="stylesheet" href="${asset('tokens.css')}">
<link rel="stylesheet" href="${asset('componenti.css')}">
<link rel="stylesheet" href="${asset('pagina.css')}">
<script>document.documentElement.classList.add('js')</script>
</head>
<body data-copia-fatta="${esc(sp('copy.done'))}" data-copia-fallita="${esc(sp('copy.failed'))}">
<a class="salta" href="#principale">${inline(T.p('a11y.skip'))}</a>

<header class="testata entra" style="--i:0">
  <a class="marchio" href="./" aria-label="lumo-cli v${versione}">
    <span class="marchio__gatto" aria-hidden="true"> /\\_/\\
( •ᴥ• )</span>
    <span><span class="marchio__nome">lumo-cli</span> <span class="marchio__versione">v${versione}</span></span>
  </a>
  <div class="testata__voci">
    <nav class="menu" aria-label="${esc(sp('nav.label'))}" data-aperto="false">
      <button class="menu__pulsante" type="button" aria-expanded="false" aria-controls="sezioni" aria-label="${esc(sp('nav.menu'))}"><span class="menu__icona" aria-hidden="true"><span></span><span></span></span></button>
      <ul class="testata__sezioni" id="sezioni">
        ${voci}
      </ul>
    </nav>
    <div class="lingua" data-aperto="false">
      <button class="lingua__pulsante" type="button" aria-expanded="false" aria-controls="lingue">
        <span class="lingua__etichetta">${h('nav.language')}</span>
        <span>${h('nav.current')}</span>
        <span class="lingua__freccia" aria-hidden="true">▾</span>
      </button>
      <ul class="lingua__elenco" id="lingue">
        ${elencoLingue}
        <li class="lingua__nota">${h('lang.unavailable')}</li>
      </ul>
    </div>
  </div>
</header>

<main id="principale">
<section class="eroe" aria-labelledby="titolo">
  <div class="eroe__testo">
    <h1 class="titolo entra" id="titolo" style="--i:1">${titolo}</h1>
    <p class="guida entra" style="--i:2">${h('hero.lead')}</p>
    <div class="azioni entra" style="--i:3">
      <a class="comando" href="${esc(inst.href)}">${esc(inst.testo)} <span class="comando__freccia" aria-hidden="true">↓</span></a>
      ${riga('cmd-npm', cmdNpm)}
    </div>
  </div>

  <div class="sessione entra" style="--i:2" data-sessione data-etichette-modo="${esc(JSON.stringify(etichetteModo))}">
    <div class="finestra">
      <div class="finestra__barra">
        <h2 class="finestra__titolo" id="exampletitle">${h('example.title')}</h2>
        <button class="ripeti" type="button" aria-label="${esc(sp('demo.replay'))}" hidden>↻</button>
      </div>
      <div class="schermo" aria-live="polite" aria-describedby="esempio-descrizione"${lingua}>
        <div class="banner riga" data-passo>
          <span class="banner__largo banner__gatto"><span class="t-violetto">${GATTO[0]}</span>
<span class="t-viola">${GATTO[1]}</span>
<span class="t-viola">${GATTO[2]}</span></span>
          <span class="banner__largo banner__testo"><span class="banner__linea"><span class="t-forte">lumo-cli</span> <span class="t-debole">v${versione}</span></span><span class="banner__linea">lumo-max <span class="t-debole">·</span> <span data-modo-banner>ask</span> <span class="t-debole">·</span> <span class="t-debole">~/project</span></span><span class="banner__linea t-debole">/help commands · @file attach · ! shell · ⇧⇥ mode · Ctrl+C stop</span></span>
          <span class="banner__stretto"><span class="t-violetto">◆</span> <span class="t-forte">lumo-cli</span> <span class="t-debole">v${versione}</span>
lumo-max <span class="t-debole">·</span> <span data-modo-banner>ask</span> <span class="t-debole">·</span> <span class="t-debole">~/project</span></span>
        </div>
        <div data-righe>
          <p class="riga"><span class="t-violetto">›</span> <span data-prompt>${esc(scena.richiesta)}</span></p>
          <p class="riga t-strumento">● read ${esc(scena.file)}</p>
          <p class="riga t-debole">  1\t${esc(scena.prima)}</p>
          <p class="riga t-strumento">● ${esc(scena.nome)}</p>
          <p class="riga t-strumento">${esc(scena.hunk)}</p>
          <p class="riga t-rimozione">${esc(scena.meno)}</p>
          <p class="riga t-aggiunta">${esc(scena.piu)}</p>
          <p class="riga"><span class="t-domanda">?</span> Allow <span class="t-forte">${esc(scena.nome)}</span> ? ${esc(scena.scelte)}: <span class="cursore" aria-hidden="true">_</span></p>
        </div>
      </div>
      <div class="tasti" role="group" aria-label="${esc(sp('demo.keys'))}" data-tasti>
        <button class="tasti__tasto" type="button" data-r="y" disabled>y</button>
        <button class="tasti__tasto" type="button" data-r="n" disabled>n</button>
        <button class="tasti__tasto" type="button" data-r="a" disabled>a</button>
        <button class="tasti__tasto" type="button" data-r="f" disabled>f</button>
        <button class="tasti__tasto" type="button" data-r="s" disabled>s</button>
        <button class="tasti__tasto tasti__tasto--modo" type="button" data-tasto-modo aria-label="${esc(etichettaAsk)}" disabled>⇧⇥</button>
      </div>
      <div class="stato">
        <span class="t-viola">◆</span> <span class="t-forte">lumo-max</span>
        <span class="stato__sep">│</span>
        <button class="modo" type="button" data-modo disabled aria-label="${esc(`mode ask (⇧⇥): ${etichettaAsk}`)}"><span class="t-debole stato__lungo">mode </span><span class="modo__nome">ask</span><span class="t-debole stato__lungo"> (⇧⇥)</span></button>
        <span class="stato__sep">│</span>
        <span><span class="t-violetto">▰</span><span class="t-debole">▱▱▱▱<span class="stato__lungo">▱▱▱▱▱</span></span> 3%<span class="t-debole stato__quota-lunga"> of 256k</span></span>
        <span class="stato__sep stato__sep--quota">│</span>
        <span class="t-debole stato__quota-lunga">max 820 · lite 748</span>
      </div>
    </div>
    <div class="file" data-file aria-live="polite">
      <span class="file__nome">${esc(scena.file)}</span>
      <span class="file__righe"><span class="file__riga file__riga--prima">${esc(scena.prima)}</span><span class="file__riga file__riga--dopo" aria-hidden="true">${esc(scena.dopo)}</span></span>
    </div>
    <p class="sessione__nota">${h('demo.hint')}</p>
    <p class="solo-lettori" id="esempio-descrizione">${semplice(T.ps('example.edit').join(' '))}</p>
  </div>
</section>

<!-- 1. Installazione: il terminale si allarga a tutta la pagina -->
<section class="tratto tratto--terminale" aria-labelledby="installtitle" data-tratto>
  <div class="tratto__dentro installa">
    <div class="tratto__testa">
      <h2 class="tratto__titolo" id="installtitle">${h('install.title')}</h2>
    </div>
    <div class="schede" data-schede>
      <div class="schede__elenco" role="tablist" aria-label="${esc(sp('install.title'))}">
        <button class="schede__scheda" type="button" role="tab" id="s-npm" aria-controls="p-npm" aria-selected="true">${esc(schede[0])}</button>
        <button class="schede__scheda" type="button" role="tab" id="s-arch" aria-controls="p-arch" aria-selected="false" tabindex="-1">${esc(schede[1])}</button>
        <button class="schede__scheda" type="button" role="tab" id="s-src" aria-controls="p-src" aria-selected="false" tabindex="-1">${esc(schede[2])}</button>
      </div>
      <div class="schede__pannelli">
        <div class="schede__pannello" role="tabpanel" id="p-npm" aria-labelledby="s-npm" tabindex="0">
          <p>${h('install.npm')}</p>
          ${riga('cmd-npm-2', cmdNpm, true)}
        </div>
        <div class="schede__pannello" role="tabpanel" id="p-arch" aria-labelledby="s-arch" tabindex="0">
          <p>${h('install.binary', 0)}</p>
          <table class="archivi">
            <thead><tr><th scope="col">${inline(tabBin[0][0])}</th><th scope="col">${inline(tabBin[0][1])}</th></tr></thead>
            <tbody>
              ${tabBin.slice(1).map((r) => `<tr><td>${inline(r[0])}</td><td>${inline(r[1])}</td></tr>`).join('\n              ')}
            </tbody>
          </table>
          <p>${h('install.binary', 1)}</p>
          ${riga('cmd-xattr', T.code('install.binary'), true)}
        </div>
        <div class="schede__pannello" role="tabpanel" id="p-src" aria-labelledby="s-src" tabindex="0">
          <p>${h('install.source')}</p>
          ${comando('cmd-src', T.code('install.source'))}
        </div>
      </div>
    </div>
  </div>
</section>

<!-- 2. Prima sessione: i passi a sinistra, il terminale che li stampa a destra -->
<section class="tratto" aria-labelledby="starttitle" data-tratto>
  <div class="tratto__dentro avvio">
    <div class="avvio__passi">
      <h2 class="tratto__titolo" id="starttitle">${h('start.title')}</h2>
      <div class="passo" data-passo-avvio="login">
        <p>${h('start.login', 0)}</p>
        ${comando('cmd-login', T.code('start.login'))}
        <p>${h('start.login', 1)}</p>
      </div>
      <div class="passo" data-passo-avvio="status">
        <p>${h('start.run', 0)}</p>
        ${comando('cmd-run', T.code('start.run'))}
        <p>${h('start.run', 1)}</p>
        <p>${h('start.run', 2)}</p>
      </div>
      <div class="passo" data-passo-avvio="lavoro">
        ${ps('work.files')}
        <p>${h('work.schedules', 0)}</p>
        ${comando('cmd-schedule', T.code('work.schedules'))}
        <p>${h('work.schedules', 1)}</p>
      </div>
    </div>
    <div class="avvio__terminale">
      <div class="finestra finestra--appesa" data-avvio>
        <div class="finestra__barra"><span class="finestra__titolo">~/project</span></div>
        <div class="schermo schermo--avvio" data-avvio-schermo${lingua}>
          <p class="riga"><span class="t-debole">$</span> lumo-cli login</p>
          <p class="riga">Signing in to Proton for Lumo.</p>
          <p class="riga riga--vuota"></p>
          <p class="riga">Open this link to sign in (any browser, any device):</p>
          <p class="riga riga--vuota"></p>
          <p class="riga">  <span class="t-strumento">https://account.proton.me/…</span></p>
          <p class="riga riga--vuota"></p>
          <p class="riga">Waiting for you to finish signing in…</p>
          <p class="riga riga--vuota"></p>
          <p class="riga">Signed in. Session saved.</p>
          <p class="riga"><span class="t-debole">$</span> lumo-cli status</p>
          <p class="riga">Session: <span class="t-debole">…</span> · stored in <span class="t-debole">…</span></p>
          <p class="riga"><span class="t-debole">$</span> lumo-cli</p>
          <p class="riga"><span class="t-violetto">◆</span> <span class="t-forte">lumo-cli</span> <span class="t-debole">v${versione}</span></p>
          <p class="riga">lumo-max <span class="t-debole">·</span> ask <span class="t-debole">·</span> <span class="t-debole">~/project</span></p>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- 3. Permessi: le stesse sei chiamate, rifatte in ogni modalità -->
<section class="tratto tratto--terminale" aria-labelledby="permissionstitle" data-tratto>
  <div class="tratto__dentro permessi">
    <div class="permessi__testo">
      <h2 class="tratto__titolo" id="permissionstitle">${h('permissions.title')}</h2>
      <p>${h('permissions.modes')}</p>
      <dl class="modi" data-modi-testo>
        ${modi.map((m) => `<div data-per="${esc(m.chiave)}"><dt>${m.dt}</dt><dd>${m.dd}</dd></div>`).join('\n        ')}
      </dl>
      <p>${h('permissions.try')}</p>
    </div>
    <div class="permessi__prova">
      <div class="finestra" data-permessi>
        <div class="finestra__barra">
          <span class="finestra__titolo" id="permessi-tit">${esc(titoloLocali)}</span>
          <div class="scelta-modo" role="radiogroup" aria-labelledby="permessi-tit">
            ${modi.map((m, i) => `<button class="modo" type="button" role="radio" aria-checked="${i === 0}"${i === 0 ? '' : ' tabindex="-1"'} data-imposta="${esc(m.chiave)}"><span class="modo__nome">${esc(m.chiave)}</span></button>`).join('\n            ')}
          </div>
        </div>
        <ol class="chiamate" data-chiamate aria-live="polite"${lingua}>
          <li class="chiamata" data-strumento="read" data-sola-lettura><span class="chiamata__nome">read README.md</span><span class="chiamata__esito" data-esito data-tipo="allow">● read README.md</span></li>
          <li class="chiamata" data-strumento="edit"><span class="chiamata__nome">edit README.md</span><span class="chiamata__esito" data-esito data-tipo="ask"><span class="t-domanda">?</span> Allow <span class="t-forte">edit README.md</span> ? [y]es / [n]o</span></li>
          <li class="chiamata" data-strumento="shell" data-esegue><span class="chiamata__nome">$ npm test</span><span class="chiamata__esito" data-esito data-tipo="ask"><span class="t-domanda">?</span> Allow <span class="t-forte">$ npm test</span> ? [y]es / [n]o</span></li>
          <li class="chiamata" data-strumento="shell" data-esegue data-rischio="publishes to a remote repository"><span class="chiamata__nome">$ git push</span><span class="chiamata__esito" data-esito data-tipo="ask"><span class="t-domanda">?</span> Allow <span class="t-forte">$ git push</span> <span class="chiamata__perche">(publishes to a remote repository)</span> ? [y]es / [n]o</span></li>
          <li class="chiamata" data-strumento="read" data-sola-lettura data-rischio="reads a file that may hold secrets"><span class="chiamata__nome">read .env</span><span class="chiamata__esito" data-esito data-tipo="ask"><span class="t-domanda">?</span> Allow <span class="t-forte">read .env</span> <span class="chiamata__perche">(reads a file that may hold secrets)</span> ? [y]es / [n]o</span></li>
          <li class="chiamata" data-strumento="edit" data-rischio="changes a file outside the project"><span class="chiamata__nome">edit ../notes.md</span><span class="chiamata__esito" data-esito data-tipo="ask"><span class="t-domanda">?</span> Allow <span class="t-forte">edit ../notes.md</span> <span class="chiamata__perche">(changes a file outside the project)</span> ? [y]es / [n]o</span></li>
        </ol>
        <div class="permessi__web">
          <button class="web" type="button" aria-pressed="false" aria-describedby="web-descrizione" data-web><span class="t-strumento"><span aria-hidden="true">● </span>web_search</span></button>
          <span class="solo-lettori" id="web-descrizione">${esc(sp('permissions.web'))}</span>
        </div>
      </div>
    </div>
    <div class="permessi__guardie">
      <p>${guardiaPrima}</p>
      ${guardie.slice(1).map((md) => `<p>${inline(md)}</p>`).join('\n      ')}
      <p>${h('permissions.rules')}</p>
      <p>${h('permissions.trust')}</p>
    </div>
  </div>
</section>

<!-- 4. Dati: che cosa resta sul disco, che cosa parte e come -->
<section class="tratto" aria-labelledby="datatitle" data-tratto>
  <div class="tratto__dentro dati">
    <h2 class="tratto__titolo" id="datatitle">${h('data.title')}</h2>
    <div class="viaggio" data-viaggio>
      <div class="viaggio__lato viaggio__lato--qui">
        <p class="viaggio__dove">${h('data.machine')} <code>~/project</code></p>
        <p>${h('data.history', 0)}</p>
        ${comando('cmd-history', T.code('data.history'))}
        <p>${h('data.history', 1)}</p>
      </div>
      <div class="viaggio__strada">
        <div class="pacco" data-pacco aria-hidden="true"${lingua}>
          <p class="pacco__riga pacco__riga--cifrata"><span class="pacco__chiave">AES-GCM</span> <span data-cifra>${esc(scena.richiesta)}</span></p>
          <p class="pacco__riga pacco__riga--chiara"><span class="pacco__chiave">tools</span> read_file, edit, run_shell_command, mcp__…</p>
        </div>
        <button class="ripeti ripeti--viaggio" type="button" aria-label="${esc(sp('data.replay'))}" data-ripeti-viaggio>↻</button>
      </div>
      <div class="viaggio__lato viaggio__lato--la">
        <p class="viaggio__dove">${h('data.lumo')} <code>lumo.proton.me</code></p>
        ${ps('data.network')}
        <p>${h('data.providers', 0)}</p>
        ${comando('cmd-providers', T.code('data.providers'))}
        <p>${h('data.providers', 1)}</p>
      </div>
    </div>
  </div>
</section>

<!-- 5. Integrazioni: il file di Zed riceve la voce di Lumo come un diff -->
<section class="tratto tratto--superficie" aria-labelledby="integrationstitle" data-tratto>
  <div class="tratto__dentro integra">
    <div class="integra__testo">
      <h2 class="tratto__titolo" id="integrationstitle">${h('integrations.title')}</h2>
      ${ps('integrations.claude')}
      <p>${h('integrations.mail')}</p>
    </div>
    <div class="integra__zed">
      <p>${h('integrations.zed')}</p>
      <div class="file file--codice" data-zed>
        <span class="file__nome">settings.json</span>
        <pre class="file__codice"><code>${zed.map((r, i) => `<span class="zed__riga${i === 0 || i === zed.length - 1 ? '' : ' zed__riga--nuova'}">${esc(r)}</span>`).join('')}</code></pre>
        <button class="copia file__copia" type="button" data-copia-testo="${esc(zed.join('\n'))}" aria-label="${esc(copiaLabel)}">${ICONA}<span class="copia__fatto" aria-hidden="true">✓</span></button>
      </div>
      <p>${h('integrations.hosts', 0)}</p>
      ${comando('cmd-stream', T.code('integrations.hosts'))}
      <p>${h('integrations.hosts', 1)}</p>
    </div>
  </div>
</section>

<!-- 6. Modelli e quota: la riga di stato in grande, un giro un messaggio -->
<section class="tratto tratto--terminale" aria-labelledby="quotatitle" data-tratto>
  <div class="tratto__dentro quota">
    <h2 class="tratto__titolo" id="quotatitle">${h('quota.title')}</h2>
    <div class="quota__scena" data-quota>
      <div class="quota__modelli" role="radiogroup" aria-label="${esc(sp('quota.title'))}">
        <button class="modo" type="button" role="radio" aria-checked="true" data-modello="lumo-max" data-conto="max"><span class="modo__nome">lumo-max</span></button>
        <button class="modo" type="button" role="radio" aria-checked="false" tabindex="-1" data-modello="lumo-lite" data-conto="lite"><span class="modo__nome">lumo-lite</span></button>
        <button class="modo" type="button" role="radio" aria-checked="false" tabindex="-1" data-modello="apertus-15" data-conto="lite"><span class="modo__nome">apertus-15</span></button>
        <button class="modo" type="button" role="radio" aria-checked="false" tabindex="-1" data-modello="lumo-preview" data-conto="lite"><span class="modo__nome">lumo-preview</span></button>
        <button class="modo" type="button" role="radio" aria-checked="false" tabindex="-1" data-modello="auto" data-conto="lite"><span class="modo__nome">auto</span></button>
      </div>
      <div class="quota__giri" data-giri aria-hidden="true"${lingua}>
        <p class="riga"><span class="t-violetto">›</span> ${esc(scena.richiesta)}</p>
        <p class="riga t-strumento" data-giro>● read ${esc(scena.file)}</p>
        <p class="riga t-strumento" data-giro>● ${esc(scena.nome)}</p>
        <p class="riga t-debole" data-giro>  Edited ${esc(scena.file)} (1 replacement)</p>
      </div>
      <div class="stato stato--grande" data-quota-stato>
        <span class="t-viola">◆</span> <span class="t-forte" data-quota-modello>lumo-max</span>
        <span class="stato__sep">│</span>
        <span class="t-debole">mode </span>ask
        <span class="stato__sep">│</span>
        <span class="quota__conti"><span class="quota__conto" data-conto-max>max <span data-n>820</span></span><span class="t-debole"> · </span><span class="quota__conto" data-conto-lite>lite <span data-n>748</span></span></span>
        <button class="ripeti" type="button" aria-label="${esc(sp('quota.try'))}" data-ripeti-quota>↻</button>
      </div>
    </div>
    <div class="quota__testo">
      <p>${h('quota.models')}</p>
      <p>${h('quota.apikey')}</p>
      ${ps('quota.rounds')}
      ${ps('quota.limits')}
    </div>
  </div>
</section>

<!-- 7. Benchmark: la tabella vera, con le barre del terminale -->
<section class="tratto tratto--superficie" aria-labelledby="benchmarktitle" data-tratto>
  <div class="tratto__dentro banco">
    <h2 class="tratto__titolo" id="benchmarktitle">${h('benchmark.title')}</h2>
    <p class="banco__guida">${h('benchmark.results', 0)}</p>
    <div class="banco__tabella" tabindex="0" role="region" aria-labelledby="benchmarktitle">
      <table class="tabella-banco" role="table" data-banco style="--colonne:${colonneBanco}">
        <caption class="solo-lettori">${h('benchmark.caption')}</caption>
        <thead role="rowgroup"><tr role="row" style="--r:1">${intest}</tr></thead>
        <tbody role="rowgroup">
          ${righeBanco}
        </tbody>
      </table>
    </div>
    ${T.ps('benchmark.results').slice(1).map((md) => `<p>${inline(md)}</p>`).join('\n    ')}
    <h3 class="banco__sottotitolo">${h('benchmark.roadmap.title')}</h3>
    ${ps('benchmark.roadmap')}
  </div>
</section>

<!-- 8. Domande: le domande come richieste del programma -->
<section class="tratto" aria-labelledby="faqtitle" data-tratto>
  <div class="tratto__dentro domande">
    <h2 class="tratto__titolo" id="faqtitle">${h('faq.title')}</h2>
    <div class="domande__elenco">
      ${faq}
    </div>
  </div>
</section>
</main>

<!-- 9. Piede: il comando ancora una volta, poi i collegamenti -->
<footer class="piede">
  <div class="piede__dentro">
    <div class="piede__chiusa">
      <p class="piede__invito">${h('footer.install')}</p>
      ${riga('cmd-npm-3', cmdNpm, true)}
    </div>
    <div class="piede__progetto">
      <span class="piede__gatto t-violetto" aria-hidden="true">  /\\_/\\
 ( •ᴥ• )
 ╰─────╯</span>
      <p>${h('footer.project', 0)}</p>
    </div>
    <ul class="piede__collegamenti">
      ${colleg.map((l) => `<li><a href="${esc(l.href)}">${esc(l.testo)}</a></li>`).join('\n      ')}
    </ul>
  </div>
</footer>
<script src="${asset('copia.js')}" defer></script>
<script src="${asset('sessione.js')}" defer></script>
<script src="${asset('pagina.js')}" defer></script>
</body>
</html>
`;
}
