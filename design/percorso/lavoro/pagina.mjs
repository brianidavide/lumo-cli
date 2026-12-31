// La pagina, costruita dai blocchi di testo. È il vecchio index.html (incarico 09 e 11) con i testi tolti e rimessi dai blocchi di
// testi/<lingua>/site.md: stesse classi, stessi attributi, stesso ordine, perché CSS, script e prove sono quelli scelti dal proprietario.
// Ciò che il programma stampa (righe del terminale, comandi, tasti, nomi dei modelli e delle chiamate) resta in inglese: non è testo
// del sito. Uso: import {renderPagina} from './pagina.mjs'; renderPagina(contesto) → HTML.
import {readFileSync} from 'node:fs';
import {inline, semplice, esc, collegamenti} from './md.mjs';

// Quanto è larga, in em del carattere del testo, la parola più lunga che non va a capo (si spezza solo agli spazi e ai trattini): la
// larghezza di ogni lettera di Inter (400) viene da lavoro/larghezze-inter.json (larghezze-font.py). Il piede al telefono la usa per
// sapere quante colonne di collegamenti ci stanno (--colonna, pagina.css): le parole lunghe di da, de, et, fi, hu, nl, sv sforavano
// la loro cella a 320-390 px. Una lettera che la tabella non conosce vale 0,7 em (più larga della media: si sbaglia per eccesso).
const LARGHEZZE = JSON.parse(readFileSync(new URL('./larghezze-inter.json', import.meta.url), 'utf8'));
export function parolaLunga(testi) {
  const larghezza = (w) => [...w].reduce((n, c) => n + (LARGHEZZE[c] ?? 0.7), 0);
  const pezzi = testi.flatMap((t) => String(t).split(/[\s\u00a0]+/)); // una parola con il trattino (n-orduithe, GPL-3.0-only) resta intera: .intero non la fa andare a capo nel mezzo
  // 5 % di margine (l'approssimazione non guarda le coppie di lettere) e almeno 7 em, circa 12 caratteri: una colonna più stretta spezza i collegamenti in righe da una parola (l'esame di impaginazione la segna STRETTO)
  return Math.max(7, Math.ceil(Math.max(0, ...pezzi.map(larghezza)) * 1.05 * 100) / 100);
}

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

  // ---- incarico 20: testi che la struttura nuova chiede e che site.md non ha ancora ----
  // Se il blocco c'è si usa; se no un segnaposto marcato che dice che cosa serve (richieste-testi.md, «21/12/2026»).
  const ha = (id) => (T.ha ? T.ha(id) : false);
  const buco = (id, cosa) => `<span class="segnaposto" data-testo="${esc(id)}">[[TESTO: ${esc(cosa)}]]</span>`;
  const tx = (id, cosa, n = 0) => (ha(id) && T.ps(id)[n] !== undefined ? inline(T.p(id, n)) : buco(id, cosa));
  const txs = (id) => (ha(id) ? semplice(T.p(id)) : '');
  // un modello con {segnaposti} riempiti dai dati: «{posto} of {totale}»
  const modello = (id, cosa, valori) => (ha(id) ? inline(T.p(id)).replace(/\{(\w+)\}/g, (m, k) => (k in valori ? valori[k] : m)) : buco(id, cosa));
  const B = c.banco || { agents: [], perTask: [], judges: [] };
  const lumoB = B.agents.find((a) => a.key === 'lumo-cli');
  const postoLumo = lumoB ? B.agents.indexOf(lumoB) + 1 : null;
  const cifra = (v, d = 1) => (v == null ? '–' : new Intl.NumberFormat(lang, { minimumFractionDigits: d, maximumFractionDigits: d }).format(v));
  const data = B.date ? new Intl.DateTimeFormat(lang, { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }).format(new Date(`${B.date}T00:00:00Z`)) : '';
  const linkBanco = (T.ps('benchmark.results').map((p) => collegamenti(p)).flat()[0]) || null;
  // un elenco di comandi: [{id, cosa, cmd, tasti}] → righe «che cosa · comando da copiare» (o tasti, che non si copiano)
  let nCmd = 0;
  const elencoComandi = (voci, classe = '') => `<ul class="comandi${classe ? ` ${classe}` : ''}">
        ${voci.map((v) => {
    const cosa = v.testo ? inline(v.testo) : tx(v.id, v.cosa);
    const destra = !v.tasti && !v.cmd ? ''
      : v.tasti
      ? `<span class="comandi__tasti"${lingua}>${v.tasti.map((k) => `<kbd>${esc(k)}</kbd>`).join(' ')}</span>`
      : v.sessione ? riga(`cmd-l${++nCmd}`, v.cmd).replace('class="riga-comando"', 'class="riga-comando riga-comando--sessione"') : riga(`cmd-l${++nCmd}`, v.cmd);
    return `<li class="comandi__voce${destra ? '' : ' comandi__voce--sola'}"><span class="comandi__cosa">${cosa}</span>${destra}</li>`;
  }).join('\n        ')}
      </ul>`;

  // ---- richiudibili al telefono: un'etichetta (o il titolo che c'è già) che sotto i 40rem diventa il pulsante che apre il blocco
  // [data-richiudi=id del blocco]; senza script e al computer il blocco è aperto e l'etichetta che non è un titolo non si vede.
  const etichetta = (idCorpo, testo, n) => `<p class="richiudi__etichetta" data-richiudi="${idCorpo}" hidden>${testo}${n ? ` <span class="richiudi__n">${n}</span>` : ''}</p>`;
  const nVoci = (html) => (html.match(/class="comandi__voce/g) || []).length;

  // ---- la testata: le voci in riga al computer (nav.sections), tutte nel menu sotto i 64rem (nav.all) ----
  // le voci nell'ordine della pagina (incarico 20); tutte nel menu, Install e il benchmark anche fisse accanto (incarico 25)
  const ORDINE = ['#installtitle', '#benchmarktitle', '#starttitle', '#windowtitle', '#exampletitle', '#permissionstitle', '#quotatitle', '#datatitle', '#integrationstitle', '#faqtitle'];
  const tutte = collegamenti(T.p('nav.all')).sort((a, b) => ORDINE.indexOf(a.href) - ORDINE.indexOf(b.href));
  // incarico 25 (scelta 2 di chi coordina): il menu «Sections» c'è a ogni larghezza ed elenca tutte le sezioni; accanto, fisse, Install e il benchmark,
  // finché la testata sta in una riga (pagina.js toglie prima la scritta «Page language», poi Install, poi accorcia la lingua al codice, poi toglie la versione,
  // la parola del menu e per ultimo il benchmark)
  const voci = tutte.map((l) => `<li><a href="${esc(l.href)}">${esc(l.testo)}</a></li>`).join('\n        ');
  const FISSE = ['#installtitle', '#benchmarktitle'];
  const fisse = FISSE.map((h) => tutte.find((l) => l.href === h)).filter(Boolean)
    .map((l) => `<li class="testata__fissa" data-fissa="${esc(l.href.slice(1))}"><a href="${esc(l.href)}">${esc(l.testo)}</a></li>`).join('');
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

  // ---- domande ----
  // 6-8 domande richiudibili: quelle di site.md, poi quelle che la pagina non dice più altrove (segnaposto per Codex)
  const DOMANDE_NUOVE = [ // la sincronizzazione con l'app web è già nei dettagli delle sessioni salvate (Dati)
    ['official', 'is lumo-cli made by Proton?', 'no, independent; what that means for support, 2 sentences'],
    ['update', 'how do I update it?', 'lumo-cli --version, update --check, update (from footer.project), 2 sentences'],
    ['providers', 'can I use another model or a local one?', '--provider: what you lose (encryption, quota, web search, images), 2 sentences'],
    ['images', 'does image generation use my quota?', 'its separate allowance (from quota.models), 1-2 sentences'],
  ];
  const vecchie = [...T.ids()].filter((id) => /^faq\..+\.question$/.test(id)).map((id) => [id, id.replace(/\.question$/, '.answer')]);
  const voceFaq = (q, r) => `<details class="domanda" name="faq">
        <summary><span class="t-domanda" aria-hidden="true">?</span> <span class="domanda__testo">${q}</span></summary>
        <div class="domanda__risposta"><p>${r}</p></div>
      </details>`;
  const faq = [
    ...vecchie.map(([q, r]) => voceFaq(h(q), h(r))),
    ...DOMANDE_NUOVE.filter(([k]) => !vecchie.some(([q]) => q === `faq.${k}.question`)).slice(0, Math.max(0, 8 - vecchie.length))
      .map(([k, dq, dr]) => voceFaq(tx(`faq.${k}.question`, `question: ${dq}, at most 6 words`), tx(`faq.${k}.answer`, dr))),
  ].join('\n      ');

  // ---- piede ----
  const colleg = T.ps('footer.project')[1] ? collegamenti(T.ps('footer.project')[1]) : [];
  const zed = T.code('integrations.zed').split('\n');
  const guardie = T.ps('permissions.guards');
  const linkProtocollo = T.ps('data.network').map((p) => collegamenti(p)).flat()[0] || null;
  // l'ultima frase del primo paragrafo (il limite: «non è una sandbox») sta in evidenza, come nella direzione scelta
  // il limite («non è una sandbox»), l'ultima frase del primo paragrafo, resta in evidenza sopra l'elenco compatto
  const limite = (() => {
    const pezzi = (guardie[0] || '').split(/(?<=[.!?。])\s+/);
    return pezzi.length > 1 && pezzi.at(-1).length <= 120 ? inline(pezzi.at(-1)) : '';
  })();

  // ================= incarico 20 =================
  // ---- la striscia di stato del primo schermo: versione, voto e posto nell'ultimo benchmark, «non ufficiale», il collegamento ----
  // Parla la lingua della riga di stato del terminale (◆ … │ …); è tutta un collegamento alla sezione del benchmark.
  // I separatori (│) non sono elementi: sono il ::before di ogni voce tranne la prima, e quelli che finiscono a inizio riga restano fuori dal riquadro che ritaglia
  // (componenti.css): una striscia che va a capo non comincia né finisce con un │ solo (incarico 22).
  const striscia = `<a class="stato-progetto entra" style="--i:4" href="#benchmarktitle" data-striscia>
      <span class="stato-progetto__dentro"><span class="t-viola stato-progetto__rombo" aria-hidden="true">◆</span><span class="stato-progetto__voce stato-progetto__voce--versione"><span${lingua}>lumo-cli v${esc(versione)}</span></span>
      ${lumoB ? `<span class="stato-progetto__voce stato-progetto__voce--dopo-versione">${tx('status.grade', 'grade, 2 w.')} <strong class="stato-progetto__cifra">${cifra(lumoB.grade)}</strong>/10</span>
      <span class="stato-progetto__voce">${modello('status.rank', '{posto} of {totale}', { posto: `<strong class="stato-progetto__cifra">${postoLumo}</strong>`, totale: B.agents.length })}${ha('status.rank') ? '' : ` <strong class="stato-progetto__cifra">${postoLumo}</strong>/${B.agents.length}`}</span>
      <span class="stato-progetto__voce stato-progetto__data"><time datetime="${esc(B.date)}">${esc(data)}</time></span>` : ''}
      <span class="stato-progetto__voce">${tx('status.unofficial', 'unofficial')}</span>
      <span class="stato-progetto__vai">${tx('status.link', 'see bench, 2 w.')} <span aria-hidden="true">↓</span></span></span>
    </a>`;

  // ---- il benchmark (spostato dopo l'installazione): tutto disegnato da site/assets/benchmark.json ----
  const intestBanco = T.tab('benchmark.results')[0].map((x) => inline(x)); // Agent · Blind grade (0–10) · Average rank · Model and access
  const giudici = [{ k: 'claude', nome: B.judges[0] || 'Claude Code' }, { k: 'codex', nome: B.judges[1] || 'Codex' }];
  const segnoGiudice = { claude: 'solido', codex: 'tratteggiato' };
  const nomeAgente = (a) => `<span class="classifica__nome"${lingua}>${esc(a.name)}${a.version ? ` <span class="classifica__versione">${esc(a.version)}</span>` : a.key === 'lumo-cli' ? ` <span class="classifica__versione">${esc(versione)}</span>` : ''}</span>`;
  const righeClassifica = B.agents.map((a, i) => `<li class="classifica__riga${a.key === 'lumo-cli' ? ' classifica__riga--noi' : ''}" data-agente="${esc(a.key)}" data-voto="${a.grade}" data-claude="${a.byJudge.claude ?? ''}" data-codex="${a.byJudge.codex ?? ''}" style="--v:${a.grade};--i:${i}">
            <span class="classifica__chi">${nomeAgente(a)}<span class="classifica__modello"${lingua}>${esc(a.model)}</span></span>
            <span class="barra" aria-hidden="true"><span class="barra__piena"></span>${giudici.filter((g) => a.byJudge[g.k] != null).map((g) => `<span class="barra__giudice barra__giudice--${segnoGiudice[g.k]}" data-giudice="${g.k}" style="--g:${a.byJudge[g.k]}"></span>`).join('')}</span>
            <span class="classifica__voto"><span data-voto-testo>${cifra(a.grade)}</span><span class="solo-lettori"> / 10 (${giudici.map((g) => `${esc(g.nome)} ${cifra(a.byJudge[g.k])}`).join(', ')})</span></span>
            <span class="classifica__posto">${cifra(a.place)}</span>
          </li>`).join('\n          ');
  // la storia: il voto alla cieca di ogni versione provata (benchmark.json → history), con la stessa barra della classifica; l'ultima in viola
  const storiaDati = Array.isArray(B.history) ? B.history.filter((x) => x && x.version && typeof x.grade === 'number') : [];
  const storia = storiaDati.length < 2 ? '' : `<div class="banco__storia">
      <h3 class="banco__sottotitolo">${tx('benchmark.history.title', 'lumo-cli grades by version, 4 words')}</h3>
      <ol class="storia"${lingua}>
        ${storiaDati.map((x, i) => `<li class="storia__voce${i === storiaDati.length - 1 ? ' storia__voce--ultima' : ''}" style="--v:${x.grade}"><span class="storia__versione">${esc(x.version)}</span><span class="barra barra--storia" aria-hidden="true"><span class="barra__piena"></span></span><span class="storia__voto">${cifra(x.grade)}</span></li>`).join('\n        ')}
      </ol>
      <p class="storia__nota">${tx('benchmark.history.note', 'each grade comes from its own blind series, 1 sentence')}</p>
    </div>`;
  const sceltaGiudice = `<div class="scelta-modo scelta-giudice" role="radiogroup" aria-label="${esc(txs('benchmark.judges.label') || 'Judges')}">
          <button class="modo" type="button" role="radio" aria-checked="true" data-giudice-scelto="both"><span class="modo__nome">${tx('benchmark.judges.both', 'both judges, 2 words')}</span></button>
          ${giudici.map((g) => `<button class="modo" type="button" role="radio" aria-checked="false" tabindex="-1" data-giudice-scelto="${g.k}"><span class="modo__segno modo__segno--${segnoGiudice[g.k]}" aria-hidden="true"></span><span class="modo__nome"${lingua}>${esc(g.nome)}</span></button>`).join('\n          ')}
        </div>`;
  const criteri = Object.keys(lumoB?.criteria || {});
  const scheda = `<dl class="metodo">
          <div><dt>${tx('benchmark.method.tasks', 'tasks, 1 word')}</dt><dd><strong>${B.tasks}</strong> × ${B.repetitions} <span class="metodo__nota">${tx('benchmark.method.runs', 'runs per agent, 3 words')}</span></dd></div>
          <div><dt>${tx('benchmark.method.jobs', 'jobs and blind judgements, 3 words')}</dt><dd><strong>${B.jobs}</strong> · <strong>${B.judgements}</strong></dd></div>
          <div><dt>${tx('benchmark.method.judges', 'blind judges, 2 words')}</dt><dd${lingua}>${B.judges.map(esc).join(' · ')}</dd></div>
          <div><dt>${tx('benchmark.method.criteria', 'graded on, 2 words')}</dt><dd>${ha('benchmark.criteria') ? inline(T.p('benchmark.criteria')) : `<span${lingua}>${criteri.map(esc).join(' · ')}</span> ${buco('benchmark.criteria', 'the 5 criteria translated, 5 words')}`}</dd></div>
          <div><dt>${tx('benchmark.method.checks', 'automatic checks, 2 words')}</dt><dd>${tx('benchmark.method.checks.what', 'what they do: hidden tests, page at 320 px, 1 line')}</dd></div>
          <div class="metodo__limite"><dt>${tx('benchmark.method.limit.title', 'limits, 1 word')}</dt><dd>${tx('benchmark.method.limit', 'judges are two of the agents compared; 2 runs only, 1 sentence')}</dd></div>
        </dl>`;
  const ordineCompiti = ['lumo-cli', ...B.agents.map((a) => a.key).filter((k) => k !== 'lumo-cli')];
  const nomeDi = Object.fromEntries(B.agents.map((a) => [a.key, a.name]));
  const compiti = `<table class="compiti">
          <caption class="solo-lettori">${tx('benchmark.tasks.caption', 'table: blind grade per task and agent, 1 sentence')}</caption>
          <thead><tr><th scope="col">${tx('benchmark.tasks.head', 'task, 1 word')}</th>${ordineCompiti.map((k) => `<th scope="col"${k === 'lumo-cli' ? ' class="compiti__noi"' : ''}${lingua}>${esc(nomeDi[k])}</th>`).join('')}</tr></thead>
          <tbody>
            ${B.perTask.map((t) => {
    const max = Math.max(...Object.values(t.grades));
    return `<tr><th scope="row"><span class="compiti__cosa">${tx(`benchmark.task.${t.task}`, 'task name: what it asks, 6-10 words')}</span></th>${ordineCompiti.map((k) => {
      const v = t.grades[k]; const primo = v === max;
      return `<td class="${k === 'lumo-cli' ? 'compiti__noi' : ''}${primo ? ' compiti__primo' : ''}" style="--v:${v}"><span class="compiti__voto">${cifra(v)}${primo ? '<span class="compiti__segno" aria-hidden="true">▲</span>' : ''}</span><span class="compiti__barra" aria-hidden="true"></span></td>`;
    }).join('')}</tr>`;
  }).join('\n            ')}
          </tbody>
        </table>`;
  const maxMin = Math.max(...B.agents.map((a) => a.minutes || 0)); const maxMsg = Math.max(...B.agents.map((a) => a.messages || 0));
  const lavoro = `<table class="lavoro">
          <caption class="solo-lettori">${tx('benchmark.work.caption', 'table: minutes, messages and checks per series of tasks, 1 sentence')}</caption>
          <thead><tr><th scope="col">${intestBanco[0]}</th><th scope="col">${modello('benchmark.work.minutes', 'minutes per {n} tasks, 4 words', { n: B.tasks })}</th><th scope="col">${modello('benchmark.work.messages', 'messages per {n} tasks, 4 words', { n: B.tasks })}</th><th scope="col">${tx('benchmark.work.checks', 'automatic checks passed, 3 words')}</th></tr></thead>
          <tbody>
            ${B.agents.map((a) => `<tr${a.key === 'lumo-cli' ? ' class="lavoro__noi"' : ''}><th scope="row"${lingua}>${esc(a.name)}</th><td style="--q:${(a.minutes || 0) / maxMin}"><span class="lavoro__cifra">${cifra(a.minutes)}</span><span class="lavoro__barra" aria-hidden="true"></span></td><td style="--q:${(a.messages || 0) / maxMsg}"><span class="lavoro__cifra">${a.messages ?? '–'}</span><span class="lavoro__barra" aria-hidden="true"></span></td><td style="--q:${a.checks ?? 0}"><span class="lavoro__cifra">${a.checks == null ? '–' : `${Math.round(a.checks * 100)}%`}</span><span class="lavoro__barra" aria-hidden="true"></span></td></tr>`).join('\n            ')}
          </tbody>
        </table>`;
  // la roadmap viene dai dati (benchmark.json → roadmap: [{key, status}]); le etichette sono testi benchmark.roadmap.<key> e benchmark.roadmap.state.<stato>.
  // Se un testo di stato non c'è (oggi manca «done»: Codex ha scritto «doing» e «planned») la riga ha solo il segno e la build lo dice nel rapporto: niente segnaposto in una pagina che si pubblica.
  const STATI = { done: ['✓', 'done'], doing: ['◐', 'in progress'], planned: ['○', 'planned'] };
  const tappeDati = Array.isArray(B.roadmap) && B.roadmap.length ? B.roadmap : [];
  if (!tappeDati.length) console.error('benchmark.json: manca roadmap, la lista delle tappe resta vuota');
  const roadmap = tappeDati.filter((t) => STATI[t.status]).map((t) => `<li class="tappe__voce" data-stato="${esc(t.status)}"><span class="tappe__stato"><span aria-hidden="true">${STATI[t.status][0]}</span>${ha(`benchmark.roadmap.state.${t.status}`) ? ` ${inline(T.p(`benchmark.roadmap.state.${t.status}`))}` : ''}</span><span class="tappe__cosa">${tx(`benchmark.roadmap.${t.key}`, `what «${t.key}» changes, 1 line`)}</span></li>`).join('\n          ');
  const perde = [1, 2, 3, 4].map((n) => `<li><span>${tx(`benchmark.loses.${n}`, 'where lumo-cli loses: task and what went wrong, 1 line')}</span></li>`).join('\n          ');
  const sezioneBanco = `<!-- 2. Benchmark: quanto funziona, subito dopo l'installazione; tutti i numeri da assets/benchmark.json -->
<section class="tratto tratto--superficie" aria-labelledby="benchmarktitle" data-tratto>
  <div class="tratto__dentro banco">
    <div class="banco__testa">
      <h2 class="tratto__titolo" id="benchmarktitle">${h('benchmark.title')}</h2>
      <p class="banco__quando"><time datetime="${esc(B.date)}">${esc(data)}</time> · ${tx('benchmark.lead', 'one line: same request, fresh folder, no time limit, graded blind', 0)}</p>
    </div>
    <div class="banco__classifica">
      <div class="finestra finestra--classifica" data-classifica>
        <div class="finestra__barra">
          <span class="finestra__titolo" id="classifica-tit">${intestBanco[1]}</span>
          ${sceltaGiudice}
        </div>
        <div class="classifica__scala" aria-hidden="true"><span style="--g:0">0</span><span style="--g:5">5</span><span style="--g:10">10</span><span class="classifica__intest">${intestBanco[2]}</span></div>
        <ol class="classifica" aria-labelledby="classifica-tit" aria-describedby="classifica-nota">
          ${righeClassifica}
        </ol>
        <p class="classifica__legenda" id="classifica-nota">${giudici.map((g) => `<span><span class="modo__segno modo__segno--${segnoGiudice[g.k]}" aria-hidden="true"></span> ${modello('benchmark.judge', '«{name}\'s grade», 3 words', { name: esc(g.nome) })}${ha('benchmark.judge') ? '' : ` <span${lingua}>${esc(g.nome)}</span>`}</span>`).join(' ')}</p>
      </div>
    </div>
    <div class="banco__metodo">
      <h3 class="banco__sottotitolo">${tx('benchmark.method.title', 'how we measure, 3 words')}</h3>
      <div id="banco-metodo">
      ${scheda}
      ${linkBanco ? `<p class="banco__link"><a href="${esc(linkBanco.href)}">${esc(linkBanco.testo)}</a></p>` : ''}
      </div>
    </div>
    ${storia}
    <div class="banco__compiti">
      <h3 class="banco__sottotitolo" data-richiudi="compiti-riquadro" data-n="${B.perTask.length}">${tx('benchmark.tasks.title', 'grade per task, 3 words')}</h3>
      <div class="compiti__riquadro" id="compiti-riquadro" tabindex="0" role="region" aria-label="${esc(txs('benchmark.tasks.title') || 'Tasks')}">
        ${compiti}
      </div>
    </div>
    <div class="banco__lavoro">
      <h3 class="banco__sottotitolo">${tx('benchmark.work.title', 'work and speed, 3 words')}</h3>
      ${lavoro}
    </div>
    <div class="banco__perde">
      <h3 class="banco__sottotitolo">${tx('benchmark.loses.title', 'where it still loses, 4 words')}</h3>
      <ul class="perde">
          ${perde}
      </ul>
    </div>
    <div class="banco__tappe">
      <h3 class="banco__sottotitolo" data-richiudi="banco-tappe" data-n="${tappeDati.length}">${h('benchmark.roadmap.title')}</h3>
      <ol class="tappe" id="banco-tappe">
          ${roadmap}
      </ol>
    </div>
  </div>
</section>`;

  // ---- accedi e avvia: passi numerati con il comando di ogni passo, poi i comandi del lavoro in un elenco compatto ----
  const passiAvvio = `<ol class="passi">
        <li class="passi__passo" data-passo-avvio="login"><p>${h('start.login', 0)}</p>${comando('cmd-login', T.code('start.login'))}<p class="passi__nota">${h('start.login', 1)}</p></li>
        <li class="passi__passo" data-passo-avvio="status"><p>${h('start.run', 0)}</p>${comando('cmd-run', T.code('start.run'))}</li>
        <li class="passi__passo" data-passo-avvio="lavoro"><p>${tx('start.first', 'type a first request in the project, 1 sentence')}</p></li>
      </ol>`;
  const comandiAvvio = elencoComandi([
    { id: 'start.keys.steer', cosa: 'steer the reply while it works, 4-6 words', tasti: ['Enter'] },
    { id: 'start.keys.queue', cosa: 'queue for the next reply, 4 words', tasti: ['Alt+Enter'] },
    { id: 'start.keys.stop', cosa: 'stop the reply, 3 words', tasti: ['Esc'] },
    { id: 'start.keys.image', cosa: 'attach a clipboard image, 4 words', tasti: ['Ctrl+V'] },
    { id: 'start.cmd.attach', cosa: 'attach a PDF or Office file, 5 words', cmd: '@report.pdf', sessione: true },
    { id: 'start.cmd.thinking', cosa: 'switch reasoning off, 3 words', cmd: '/thinking', sessione: true },
    { id: 'start.cmd.schedule', cosa: 'schedule a weekday run (Linux, macOS); add --mode plan for read-only, 1 line', cmd: T.code('work.schedules') },
  ], 'comandi--avvio');

  // ---- la finestra (v0.23): i due comandi; le schermate sono vere, fatte da design/gui/costruzione/foto-sito*.ts ----
  const comandiFinestra = elencoComandi([
    { id: 'window.cmd.gui', cosa: 'open the window for this folder, 3-7 words', cmd: 'lumo-cli gui' },
    { id: 'window.cmd.move', cosa: 'move the open conversation there, 3-7 words', cmd: '/gui', sessione: true },
  ], 'comandi--app');

  const fotoFinestra = [['ask', 'finestra-permesso.webp'], ['changes', 'finestra-modifiche.webp'], ['dark', 'finestra-scuro.webp'], ['start', 'finestra-inizio.webp']]
    .map(([k, f]) => `<figure><img src="${asset(f)}" width="1120" height="966" loading="lazy" decoding="async" alt=""><figcaption>${h(`window.fig.${k}`)}</figcaption></figure>`).join('\n      ');

  // ---- integrazioni: un paragrafo, poi i comandi per gruppo ----
  const comandiIntegra = elencoComandi([
    { id: 'integrations.cmd.plugin', cosa: 'install a Claude Code plugin, 4 words', cmd: 'lumo-cli plugin add owner/repo' },
    { id: 'integrations.cmd.market', cosa: 'add a plugin marketplace, 3 words', cmd: 'lumo-cli plugin marketplace add owner/repo' },
    { id: 'integrations.cmd.claude', cosa: 'use plugins installed in Claude Code, 5 words', cmd: 'lumo-cli --claude-plugins' },
    { id: 'integrations.cmd.proton', cosa: 'list the bundled Proton plugins, 4 words', cmd: 'lumo-cli proton-plugins' },
    { id: 'integrations.cmd.enable', cosa: 'enable one, 2 words', cmd: 'lumo-cli proton-plugins enable engineering' },
    { id: 'integrations.cmd.mcp', cosa: 'check MCP servers, 3 words', cmd: 'lumo-cli mcp list' },
    { id: 'integrations.cmd.oauth', cosa: 'sign in to an MCP server, 5 words', cmd: 'lumo-cli mcp login <name>' },
    { id: 'integrations.cmd.mail', cosa: 'Proton Mail through Bridge; sending asks each time, 1 line', cmd: 'lumo-cli mcp add proton-mail' },
  ], 'comandi--integra');

  // ---- modelli: la tabella è anche il selettore della scena (scegli una riga, il conto giusto scende) ----
  const MODELLI = [['lumo-max', 'max'], ['lumo-lite', 'lite'], ['apertus-15', 'lite'], ['lumo-preview', 'lite'], ['auto', 'lite']];
  const tabellaModelli = `<table class="modelli">
        <caption class="solo-lettori">${tx('quota.table.caption', 'table: models and which allowance they use, 1 sentence')}</caption>
        <thead><tr><th scope="col">${tx('quota.table.model', 'model, 1 word')}</th><th scope="col">${tx('quota.table.allowance', 'allowance used, 2 words')}</th><th scope="col">${tx('quota.table.for', 'when to use it, 3 words')}</th></tr></thead>
        <tbody>
          ${MODELLI.map(([m, conto], i) => `<tr data-riga-modello="${m}"${i === 0 ? ' data-scelta="true"' : ''}><th scope="row"><code>${m}</code></th><td><span class="modelli__conto modelli__conto--${conto}"${lingua}>${conto === 'max' ? 'Max' : 'Lite'}</span></td><td>${tx(`quota.model.${m}`, i === 0 ? 'default; strongest, 1 line' : 'what it is good for, 1 line')}</td></tr>`).join('\n          ')}
        </tbody>
      </table>`;
  const comandiQuota = elencoComandi([
    { id: 'quota.cmd.limits', cosa: 'check the plan balance, 4 words', cmd: '/limits', sessione: true },
    { id: 'quota.cmd.reserve', cosa: 'stop before the reserve (50), 4 words', cmd: 'lumo-cli --quota-reserve <n>' },
    { id: 'quota.cmd.turns', cosa: 'set a step limit, 4 words', cmd: 'lumo-cli --max-turns <n>' },
    { id: 'quota.cmd.keys', cosa: 'list API keys, 3 words', cmd: 'lumo-cli keys' },
    { id: 'quota.cmd.apikey', cosa: 'use API credits instead of the plan, 6 words', cmd: 'lumo-cli --auth api-key' },
    { id: 'quota.cmd.notitle', cosa: 'skip automatic titles (1 Lite message), 4 words', cmd: 'lumo-cli --no-title' },
  ], 'comandi--quota');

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
      <ul class="testata__fisse">${fisse}</ul>
      <button class="menu__pulsante" type="button" aria-expanded="false" aria-controls="sezioni"><span class="menu__icona" aria-hidden="true"><span></span><span></span></span><span class="menu__nome">${esc(sp('nav.menu'))}</span></button>
      <ul class="testata__sezioni" id="sezioni">
        ${voci}
      </ul>
    </nav>
    <div class="lingua" data-aperto="false">
      <button class="lingua__pulsante" type="button" aria-expanded="false" aria-controls="lingue">
        <span class="lingua__etichetta">${h('nav.language')}</span>
        <span class="lingua__nome">${h('nav.current')}</span><span class="lingua__codice" aria-hidden="true">${esc(lang.toUpperCase())}</span>
        <span class="lingua__freccia" aria-hidden="true">▾</span>
      </button>
      <ul class="lingua__elenco" id="lingue">
        ${elencoLingue}
        ${LINGUE.some(([k]) => !pubbl.has(k)) ? `<li class="lingua__nota">${h('lang.unavailable')}</li>` : ''}
      </ul>
    </div>
  </div>
</header>

<main id="principale">
<section class="eroe" aria-labelledby="titolo">
  <div class="eroe__testo">
    <h1 class="titolo entra" id="titolo" style="--i:1">${titolo}</h1>
    <p class="guida entra" style="--i:2">${h('hero.lead')}</p>
    <div class="eroe__avvio">
    <div class="azioni entra" style="--i:3">
      <a class="comando" href="${esc(inst.href)}">${esc(inst.testo)} <span class="comando__freccia" aria-hidden="true">↓</span></a>
      ${riga('cmd-npm', cmdNpm)}
    </div>
    ${striscia}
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

${sezioneBanco}

<!-- 3. Prima sessione: passi numerati a sinistra, il terminale che li stampa a destra; sotto, i comandi del lavoro -->
<section class="tratto" aria-labelledby="starttitle" data-tratto>
  <div class="tratto__dentro avvio">
    <div class="avvio__passi">
      <h2 class="tratto__titolo" id="starttitle">${h('start.title')}</h2>
      ${passiAvvio}
      <h3 class="comandi__titolo" data-richiudi="avvio-comandi" data-n="${nVoci(comandiAvvio)}">${tx('start.more.title', 'while it works, 3 words')}</h3>
      <div class="avvio__comandi" id="avvio-comandi">${comandiAvvio}</div>
    </div>
    ${etichetta('avvio-terminale', tx('start.watch', 'see these steps in the terminal, 6 words'))}
    <div class="avvio__terminale" id="avvio-terminale">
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

<!-- 3b. La finestra: che cosa si vede, come si apre, come si toglie -->
<section class="tratto tratto--superficie" aria-labelledby="windowtitle" data-tratto>
  <div class="tratto__dentro app">
    <div class="app__testo">
      <h2 class="tratto__titolo" id="windowtitle">${h('window.title')}</h2>
      <p>${h('window.lead')}</p>
      <p class="app__nota">${h('window.note')}</p>
    </div>
    <div class="app__comandi">${comandiFinestra}</div>
    <img class="app__foto" src="${asset('finestra.webp')}" width="1600" height="1000" loading="lazy" decoding="async" alt="${esc(sp('window.alt'))}">
    <div class="app__altre">
      ${fotoFinestra}
    </div>
  </div>
</section>

<!-- 4. Permessi: le stesse sei chiamate, rifatte in ogni modalità -->
<section class="tratto tratto--terminale" aria-labelledby="permissionstitle" data-tratto>
  <div class="tratto__dentro permessi">
    <div class="permessi__testo">
      <h2 class="tratto__titolo" id="permissionstitle">${h('permissions.title')}</h2>
      <p>${h('permissions.modes')}</p>
      <dl class="modi" data-modi-testo>
        ${modi.map((m) => `<div data-per="${esc(m.chiave)}"><dt>${m.dt}</dt><dd>${m.dd}</dd></div>`).join('\n        ')}
      </dl>
      <p class="permessi__prova-guida">${h('permissions.try')}</p>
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
      ${limite ? `<p class="permessi__limite">${limite}</p>` : ''}
      ${etichetta('permessi-elenco', tx('permissions.list.title', 'approvals, saved rules and trust, 5 words'), 5)}
      <div id="permessi-elenco">${elencoComandi([
    { id: 'permissions.list.flagged', cosa: 'flagged actions (git push, uploads, .env, outside the project) ask even with an allow rule, 1 line' },
    { id: 'permissions.list.untrusted', cosa: 'after outside content enters, auto-edit asks again, 1 line' },
    { id: 'permissions.list.save', cosa: 'save an allow rule for later sessions, 6 words', tasti: ['s'] },
    { id: 'permissions.list.order', cosa: 'deny beats ask, ask beats allow; an ask rule holds in yolo, 1 line' },
    { id: 'permissions.list.trust', cosa: 'enable this project\'s hooks and allow rules, 6 words', cmd: 'lumo-cli trust' },
  ], 'comandi--permessi')}</div>
    </div>
  </div>
</section>

<!-- 5. Modelli e quota: la tabella dei modelli accanto alla riga di stato in grande, un giro un messaggio -->
<section class="tratto tratto--superficie" aria-labelledby="quotatitle" data-tratto>
  <div class="tratto__dentro quota">
    <h2 class="tratto__titolo" id="quotatitle">${h('quota.title')}</h2>
    <div class="quota__colonna">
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
    ${tabellaModelli}
    </div>
    <div class="quota__testo">
      <p>${h('quota.rounds', 0)}</p>
      ${etichetta('quota-comandi', tx('quota.cmd.title', 'commands for quota, limits and keys, 6 words'), nVoci(comandiQuota))}
      <div id="quota-comandi">${comandiQuota}
      <p>${h('quota.limits', 0)}</p></div>
    </div>
  </div>
</section>

<!-- 6. Dati: che cosa resta sul disco, che cosa parte e come -->
<section class="tratto" aria-labelledby="datatitle" data-tratto>
  <div class="tratto__dentro dati">
    <h2 class="tratto__titolo" id="datatitle">${h('data.title')}</h2>
    <p class="avviso"><span class="avviso__segno" aria-hidden="true">!</span> <span>${tx('data.warning', 'with --provider, messages and tool results leave without Lumo encryption, 1 sentence')}</span></p>
    <div class="viaggio" data-viaggio>
      <div class="viaggio__lato viaggio__lato--qui">
        <p class="viaggio__dove">${h('data.machine')} <code>~/project</code></p>
        <p class="viaggio__riga">${tx('data.stays', 'stays on disk: files, tool runs, saved sessions, 1 line')}</p>
      </div>
      <div class="viaggio__strada">
        <div class="pacco" data-pacco aria-hidden="true"${lingua}>
          <p class="pacco__riga pacco__riga--cifrata"><span class="pacco__chiave">AES-GCM</span> <span data-cifra>${esc(scena.richiesta)}</span></p>
          <p class="pacco__riga pacco__riga--chiara"><span class="pacco__chiave">tools</span> read_file, edit, run_shell_command, mcp__…</p>
        </div>
        <div class="pacco__piede">
        <ul class="pacco__legenda">
          <li><span class="pacco__segno pacco__segno--cifrata" aria-hidden="true"></span> <span>${tx('data.encrypted', 'message content: encrypted, 3 words')}</span></li>
          <li><span class="pacco__segno pacco__segno--chiara" aria-hidden="true"></span> <span>${tx('data.clear', 'tool definitions: in clear, 4 words')}</span></li>
        </ul>
        <button class="ripeti ripeti--viaggio" type="button" aria-label="${esc(sp('data.replay'))}" data-ripeti-viaggio>↻</button>
        </div>
      </div>
      <div class="viaggio__lato viaggio__lato--la">
        <p class="viaggio__dove">${h('data.lumo')} <code>lumo.proton.me</code></p>
        <p class="viaggio__riga">${tx('data.goes', 'goes to Lumo: your message and tool results, encrypted per request, 1 line')}</p>
        ${linkProtocollo ? `<p class="viaggio__riga"><a href="${esc(linkProtocollo.href)}">${esc(linkProtocollo.testo)}</a></p>` : ''}
      </div>
    </div>
    <div class="dati__altro">
      <details class="apri">
        <summary class="apri__titolo"><span>${tx('data.history.title', 'saved sessions and resuming, 4 words')}</span></summary>
        <div class="apri__dentro">
          <p>${h('data.history', 0)}</p>
          ${comando('cmd-history', T.code('data.history'))}
          <p>${h('data.history', 1)}</p>
        </div>
      </details>
      <details class="apri">
        <summary class="apri__titolo"><span>${tx('data.providers.title', 'other providers (Ollama, OpenAI-compatible), 4 words')}</span></summary>
        <div class="apri__dentro">
          <p>${h('data.providers', 0)}</p>
          ${comando('cmd-providers', T.code('data.providers'))}
          <p>${h('data.providers', 1)}</p>
        </div>
      </details>
    </div>
  </div>
</section>

<!-- 7. Integrazioni: un paragrafo e i comandi da copiare; il file di Zed riceve la voce di Lumo come un diff -->
<section class="tratto tratto--superficie" aria-labelledby="integrationstitle" data-tratto>
  <div class="tratto__dentro integra">
    <div class="integra__testo">
      <h2 class="tratto__titolo" id="integrationstitle">${h('integrations.title')}</h2>
      <p>${h('integrations.claude', 0)}</p>
      ${etichetta('integra-comandi', tx('integrations.cmd.title', 'Claude Code plugins and MCP servers, 6 words'), nVoci(comandiIntegra))}
      <div id="integra-comandi">${comandiIntegra}</div>
    </div>
    ${etichetta('integra-zed', tx('integrations.zed.title', 'Zed and other ACP editors, 5 words'))}
    <div class="integra__zed" id="integra-zed">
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
    <ul class="piede__collegamenti" style="--colonna:${parolaLunga(colleg.map((l) => l.testo))}">
      <li class="piede__gatto t-violetto" aria-hidden="true">  /\\_/\\
 ( •ᴥ• )
 ╰─────╯</li>
      ${colleg.map((l) => `<li><a href="${esc(l.href)}"><span>${inline(l.testo)}</span></a></li>`).join('\n      ')}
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
