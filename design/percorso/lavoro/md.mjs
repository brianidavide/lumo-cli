// Il formato dei testi di Codex (testi/<lingua>/site.md) e il suo sottoinsieme di Markdown, senza dipendenze.
// Un blocco è «## identificatore» e ciò che segue fino al blocco dopo. Dentro un blocco ci sono parti, in ordine:
//   {k: 'p', md}                       un paragrafo (le righe vanno unite con uno spazio)
//   {k: 'code', lang, testo}           una recinzione ``` (il testo com'è, senza l'a capo finale)
//   {k: 'tab', righe: [[cella…]…]}     una tabella: la prima riga è l'intestazione; la riga dei trattini si salta
// Nel testo corrente: `codice`, [testo](indirizzo), **forte**. I commenti <!-- --> sono note e si tolgono.
// Uso: import {leggiBlocchi, inline, semplice, esc} from './md.mjs'

export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export function leggiBlocchi(testo) {
  const blocchi = new Map();
  const righe = String(testo).replace(/<!--[\s\S]*?-->/g, '').replace(/\r\n?/g, '\n').split('\n');
  let id = null; let parti = []; let par = []; let tab = null; let fence = null;
  const chiudiPar = () => { if (par.length) { parti.push({k: 'p', md: par.join(' ').trim()}); par = []; } };
  const chiudiTab = () => { if (tab) { parti.push({k: 'tab', righe: tab}); tab = null; } };
  const chiudiBlocco = () => { chiudiPar(); chiudiTab(); if (id) { if (blocchi.has(id)) throw new Error(`blocco doppio: ${id}`); blocchi.set(id, parti); } parti = []; };
  const celle = (r) => r.trim().replace(/^\|/, '').replace(/\|$/, '').split(/(?<!\\)\|/).map((c) => c.trim().replace(/\\\|/g, '|'));
  for (const r of righe) {
    if (fence) {
      if (/^```\s*$/.test(r)) { parti.push({k: 'code', lang: fence.lang, testo: fence.righe.join('\n')}); fence = null; } else fence.righe.push(r);
      continue;
    }
    const h = /^##\s+([\w.-]+)\s*$/.exec(r);
    if (h) { chiudiBlocco(); id = h[1]; continue; }
    if (!id) continue;
    const f = /^```(\w*)\s*$/.exec(r);
    if (f) { chiudiPar(); chiudiTab(); fence = {lang: f[1], righe: []}; continue; }
    if (/^\s*\|/.test(r)) {
      chiudiPar();
      if (/^\s*\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)*\|?\s*$/.test(r)) continue;
      (tab ||= []).push(celle(r));
      continue;
    }
    chiudiTab();
    if (!r.trim()) { chiudiPar(); continue; }
    par.push(r.trim());
  }
  if (fence) throw new Error(`recinzione non chiusa nel blocco ${id}`);
  chiudiBlocco();
  return blocchi;
}

// Il testo corrente di un paragrafo come HTML. Le parole con il trattino (sub-agents, AES-GCM, sign-in) e le date («12 December
// 2026») non vanno a capo nel mezzo: restano unite finché ci stanno (.intero in componenti.css, incarico 11). Con {intero: false} no.
const PAROLA = /(?<![\p{L}\p{N}-])[\p{L}\p{N}]+(?:-[\p{L}\p{N}]+)+(?![\p{L}\p{N}-])|(?<![\p{L}\p{N}])\d{1,2}\.? \p{L}{3,12} 20\d{2}(?![\p{L}\p{N}])/gu;
const testo = (t, intero) => {
  t = t.replace(/(\d) (%|h|min|ms|s)(?![\p{L}\p{N}])/gu, '$1\u00a0$2'); // «85 %», «9 h» (da, fr, lt, sk, sl…): il numero e il segno o l'unità non si separano a fine riga
  if (!intero) return esc(t);
  let out = ''; let da = 0;
  for (const m of t.matchAll(PAROLA)) {
    out += esc(t.slice(da, m.index)) + `<span class="intero">${esc(m[0])}</span>`; da = m.index + m[0].length;
  }
  return out + esc(t.slice(da));
};
export function inline(s, {intero = true} = {}) {
  let out = ''; let i = 0; let corsa = '';
  const sciacqua = () => { out += testo(corsa, intero); corsa = ''; };
  while (i < s.length) {
    const c = s[i];
    if (c === '`') { const j = s.indexOf('`', i + 1); if (j > i) { sciacqua(); out += `<code>${esc(s.slice(i + 1, j))}</code>`; i = j + 1; continue; } }
    if (c === '[') {
      const m = /^\[((?:[^[\]`]|`[^`]*`)+)\]\(([^()\s]+)\)/.exec(s.slice(i));
      if (m) { sciacqua(); out += `<a href="${esc(m[2])}">${inline(m[1], {intero})}</a>`; i += m[0].length; continue; }
    }
    if (c === '*' && s[i + 1] === '*') { const j = s.indexOf('**', i + 2); if (j > i) { sciacqua(); out += `<strong>${inline(s.slice(i + 2, j), {intero})}</strong>`; i = j + 2; continue; } }
    corsa += c; i++;
  }
  sciacqua();
  return out;
}

// Lo stesso testo senza segni, per attributi, dati strutturati e confronti
export const semplice = (s) => s.replace(/\[((?:[^[\]`]|`[^`]*`)+)\]\([^()\s]+\)/g, '$1').replace(/\*\*/g, '').replace(/`/g, '');

// I collegamenti di un paragrafo: [{testo, href}]
export const collegamenti = (s) => [...s.matchAll(/\[((?:[^[\]`]|`[^`]*`)+)\]\(([^()\s]+)\)/g)].map((m) => ({testo: semplice(m[1]), href: m[2]}));
