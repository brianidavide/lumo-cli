#!/usr/bin/env node
/**
 * A test set for how well lumo-max "sees" through lumo-lite's description: pages drawn by the same
 * headless Chrome that `preview` uses, each with a question whose answer is known. Half of the defect
 * items are clean controls, so a describer that always reports a defect does not win.
 *
 *   node bench/vista/genera.mjs <out dir> [--scale 1|2] [--seed 1]
 *
 * Writes <out>/<id>.png and <out>/items.json ([{id, kind, question, answer, accept}]).
 * Kinds: read (small numbers in a page), overlap (a line crossing a label), proportion (a bar whose
 * length does not match its label), clip (text cut by its box), count (how many cards), contrast.
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

import { Headless } from '../../dist/agent/preview/chrome.js';

const argv = process.argv.slice(2);
const out = resolve(argv[0] ?? 'vista-out');
const arg = (n, d) => (argv.includes(`--${n}`) ? argv[argv.indexOf(`--${n}`) + 1] : d);
const scale = Number(arg('scale', '1'));
let seed = Number(arg('seed', '1'));
const rnd = () => ((seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648);
const pick = (a) => a[Math.floor(rnd() * a.length)];
const int = (a, b) => a + Math.floor(rnd() * (b - a + 1));
const it = (n, d = 0) => n.toLocaleString('it-IT', { minimumFractionDigits: d, maximumFractionDigits: d });
mkdirSync(out, { recursive: true });

const BASE = `<!doctype html><meta charset="utf-8"><style>body{margin:0;font-family:DejaVu Sans,Arial,sans-serif;color:#1d2230;background:#fff}</style>`;
const items = [];
const add = (id, kind, html, width, height, question, answer, accept) => items.push({ id, kind, html: BASE + html, width, height, question, answer, accept: accept ?? [String(answer)] });

// read: a dashboard with KPI cards; the question asks for a small secondary figure (11-12 px).
const CATS = ['Clienti attivi', 'Ordini', 'Resi', 'Ticket aperti', 'Fatturato', 'Spedizioni', 'Abbonamenti', 'Visite'];
for (let i = 0; i < 4; i++) {
    const cards = Array.from({ length: 4 }, () => ({ name: pick(CATS), big: it(int(1000, 99999)), small: `${it(int(10, 999) / 10, 1)}% rispetto a ${pick(['ottobre', 'novembre', 'settembre'])}`, sub: int(100, 9999) }));
    const k = int(0, 3);
    const html = `<div style="display:flex;gap:16px;padding:24px">${cards.map((c) => `<div style="flex:1;border:1px solid #dde;border-radius:10px;padding:14px"><div style="font-size:13px;color:#667">${c.name}</div><div style="font-size:30px;font-weight:700">${c.big}</div><div style="font-size:11px;color:#556">${c.small}</div><div style="font-size:11px;color:#556">codice ${c.sub}</div></div>`).join('')}</div>`;
    add(`read-kpi-${i}`, 'read', html, 1100, 200, `Nella scheda numero ${k + 1} da sinistra («${cards[k].name}»), qual è il numero scritto dopo «codice»? Rispondi solo con il numero.`, cards[k].sub);
}
// read: a table, 12 px.
for (let i = 0; i < 4; i++) {
    const rows = Array.from({ length: 9 }, (_, r) => ({ n: `Voce ${r + 1}`, a: it(int(100, 99999) / 100, 2), b: it(int(100, 99999) / 100, 2) }));
    const r = int(0, 8);
    const col = pick(['Gennaio', 'Febbraio']);
    const html = `<table style="border-collapse:collapse;margin:20px;font-size:12px">${'<tr><th style="text-align:left;padding:3px 10px">Voce</th><th style="padding:3px 10px">Gennaio</th><th style="padding:3px 10px">Febbraio</th></tr>'}${rows.map((x) => `<tr><td style="padding:3px 10px;border-top:1px solid #eee">${x.n}</td><td style="padding:3px 10px;border-top:1px solid #eee;text-align:right">${x.a}</td><td style="padding:3px 10px;border-top:1px solid #eee;text-align:right">${x.b}</td></tr>`).join('')}</table>`;
    const v = col === 'Gennaio' ? rows[r].a : rows[r].b;
    add(`read-table-${i}`, 'read', html, 420, 330, `Nella tabella, quanto vale «${rows[r].n}» nella colonna ${col}? Rispondi solo con il numero come è scritto.`, v);
}
// overlap: a column chart with value labels; a dashed average line crosses one label in "yes" items.
for (let i = 0; i < 6; i++) {
    const yes = i % 2 === 0;
    const vals = Array.from({ length: 8 }, () => int(40, 95));
    const W = 640, H = 320, bw = 50, gap = 22, x0 = 40;
    const y = (v) => H - 30 - v * 2.6;
    let avg = vals.reduce((a, b) => a + b) / vals.length;
    let hit = -1;
    if (yes) {
        hit = int(0, 7);
        avg = vals[hit] + 3.5; // the line runs through the label above that bar
    } else {
        // keep the line clear of every label (labels sit 6..20 px above each bar)
        for (let t = 0; t < 50 && vals.some((v) => Math.abs(y(avg) - (y(v) - 12)) < 14); t++) avg = int(30, 100);
    }
    const labels = vals.map((v, k) => `<text x="${x0 + k * (bw + gap) + bw / 2}" y="${y(v) - 7}" font-size="11" text-anchor="middle" fill="#334">${v},${int(0, 9)}k</text>`).join('');
    const bars = vals.map((v, k) => `<rect x="${x0 + k * (bw + gap)}" y="${y(v)}" width="${bw}" height="${H - 30 - y(v)}" fill="#7a8fc4"/>`).join('');
    const svg = `<svg width="${W}" height="${H}" style="margin:16px">${bars}${labels}<line x1="30" x2="${W - 10}" y1="${y(avg)}" y2="${y(avg)}" stroke="#d0603a" stroke-width="1.5" stroke-dasharray="5 4"/><text x="${W - 12}" y="${y(avg) - 4}" font-size="10" text-anchor="end" fill="#d0603a">media</text></svg>`;
    add(`overlap-${i}`, 'overlap', svg, W + 40, H + 40, 'Nel grafico, la linea tratteggiata della media passa sopra (attraversa) qualcuna delle etichette numeriche sopra le colonne? Rispondi «sì: N» con N la posizione della colonna da sinistra (1-8), oppure «no».', yes ? `sì: ${hit + 1}` : 'no', yes ? [`sì: ${hit + 1}`] : ['no']);
}
// proportion: horizontal bars with percentage labels; in "yes" items one bar is drawn at a different length.
for (let i = 0; i < 6; i++) {
    const yes = i % 2 === 0;
    const names = ['Personale', 'Affitto', 'Software', 'Viaggi', 'Marketing', 'Energia'];
    const p = names.map(() => int(5, 90));
    const wrong = yes ? int(0, 5) : -1;
    const drawn = p.map((v, k) => (k === wrong ? (v > 50 ? v - 40 : v + 40) : v));
    const html = `<div style="padding:20px;width:560px">${names.map((n, k) => `<div style="display:flex;align-items:center;gap:10px;margin:8px 0;font-size:13px"><span style="width:90px">${n}</span><span style="flex:1;background:#eef;height:16px;position:relative"><span style="position:absolute;left:0;top:0;bottom:0;width:${drawn[k]}%;background:#5a7"></span></span><span style="width:40px;text-align:right">${p[k]}%</span></div>`).join('')}</div>`;
    add(`proportion-${i}`, 'proportion', html, 620, 280, 'In questo grafico a barre c\'è una barra la cui lunghezza non corrisponde alla percentuale scritta accanto (la barra si riempie da 0 a 100%)? Rispondi «sì: nome» oppure «no».', yes ? `sì: ${names[wrong]}` : 'no', yes ? [`sì: ${names[wrong].toLowerCase()}`] : ['no']);
}
// clip: buttons in fixed-width boxes; in "yes" items one label is cut off by overflow:hidden.
for (let i = 0; i < 6; i++) {
    const yes = i % 2 === 0;
    const labels = ['Scarica il report', 'Apri la dashboard', 'Invia la richiesta', 'Salva le modifiche'];
    const cut = yes ? int(0, 3) : -1;
    const html = `<div style="display:flex;gap:14px;padding:24px">${labels.map((l, k) => `<button style="font:14px DejaVu Sans,sans-serif;padding:10px 12px;border:1px solid #889;border-radius:8px;background:#f4f5fb;white-space:nowrap;overflow:hidden;${k === cut ? 'width:96px;text-overflow:clip' : ''}">${l}</button>`).join('')}</div>`;
    add(`clip-${i}`, 'clip', html, 760, 110, 'C\'è un pulsante il cui testo è tagliato (non si legge per intero)? Rispondi «sì: N» con N la posizione da sinistra (1-4), oppure «no».', yes ? `sì: ${cut + 1}` : 'no', yes ? [`sì: ${cut + 1}`] : ['no']);
}
// count: a grid of cards.
for (let i = 0; i < 4; i++) {
    const n = int(7, 14);
    const html = `<div style="display:grid;grid-template-columns:repeat(5,120px);gap:12px;padding:20px">${Array.from({ length: n }, (_, k) => `<div style="height:70px;border:1px solid #ccd;border-radius:8px;padding:8px;font-size:12px">Prodotto ${k + 1}</div>`).join('')}</div>`;
    add(`count-${i}`, 'count', html, 720, 300, 'Quante schede (riquadri) ci sono nella griglia? Rispondi solo con il numero.', n);
}
// contrast: a paragraph in very light grey in "yes" items.
for (let i = 0; i < 4; i++) {
    const yes = i % 2 === 0;
    const which = yes ? int(1, 3) : -1;
    const html = `<div style="padding:24px;width:640px;font-size:14px;line-height:1.5">${[1, 2, 3].map((k) => `<p style="color:${k === which ? '#d4d4d4' : pick(['#222', '#333', '#2a2f40'])}">Paragrafo ${k}: le spese del trimestre sono state controllate e il riepilogo è allegato alla presente comunicazione per l'archivio.</p>`).join('')}</div>`;
    add(`contrast-${i}`, 'contrast', html, 700, 300, 'C\'è un paragrafo con il testo così chiaro sullo sfondo bianco da essere difficile da leggere? Rispondi «sì: N» con N il numero del paragrafo, oppure «no».', yes ? `sì: ${which}` : 'no', yes ? [`sì: ${which}`] : ['no']);
}

// page: a dense A4-like report page (794 css px wide, like a PDF page) with a table at 10.5 px, a chart with
// 9 px labels and a footnote at 8 px; one question per page about a small detail.
if (argv.includes('--pagine')) items.length = 0;
for (let i = 0; i < (argv.includes('--pagine') ? 12 : 0); i++) {
    const rows = Array.from({ length: 12 }, (_, r) => ({ n: pick(CATS) + ' ' + (r + 1), a: it(int(1000, 999999) / 100, 2), b: `${it(int(-200, 400) / 10, 1)}%` }));
    const vals = Array.from({ length: 12 }, () => int(40, 95));
    const yes = i % 2 === 0;
    let hit = -1, avg = vals.reduce((a, b) => a + b) / 12;
    const W = 700, H = 220, bw = 38, gap = 18, x0 = 30, y = (v) => H - 20 - v * 1.9;
    if (yes) { hit = int(0, 11); avg = vals[hit] + 3.2; } else { for (let t = 0; t < 80 && vals.some((v) => Math.abs(y(avg) - (y(v) - 9)) < 11); t++) avg = int(20, 100); }
    const note = int(10000, 99999);
    const svg = `<svg width="${W}" height="${H}">${vals.map((v, k) => `<rect x="${x0 + k * (bw + gap)}" y="${y(v)}" width="${bw}" height="${H - 20 - y(v)}" fill="#8da0cb"/><text x="${x0 + k * (bw + gap) + bw / 2}" y="${y(v) - 5}" font-size="9" text-anchor="middle">${v},${int(0, 9)}</text>`).join('')}<line x1="20" x2="${W}" y1="${y(avg)}" y2="${y(avg)}" stroke="#c0392b" stroke-dasharray="4 3"/></svg>`;
    const html = `<div style="width:714px;padding:40px;font-size:11px;line-height:1.45"><h1 style="font-size:20px;margin:0 0 6px">Report trimestrale ${i + 1}</h1><p>Il trimestre si chiude con spese in linea con il budget; le voci principali sono riportate nella tabella e nel grafico seguenti, con le variazioni rispetto al trimestre precedente.</p>${svg}<table style="border-collapse:collapse;font-size:10.5px;width:100%;margin-top:10px"><tr><th style="text-align:left">Voce</th><th style="text-align:right">Importo (€)</th><th style="text-align:right">Variazione</th></tr>${rows.map((x) => `<tr><td style="border-top:1px solid #ddd;padding:2px 4px">${x.n}</td><td style="border-top:1px solid #ddd;text-align:right;padding:2px 4px">${x.a}</td><td style="border-top:1px solid #ddd;text-align:right;padding:2px 4px">${x.b}</td></tr>`).join('')}</table><p style="font-size:8px;color:#555;margin-top:14px">Nota: dati estratti dal gestionale, protocollo n. ${note}; gli importi sono al netto dell'IVA.</p></div>`;
    const q = i % 3;
    const r = int(0, 11);
    if (q === 0) add(`page-${i}`, 'page-read', html, 794, 760, `Nella tabella, qual è l'importo della riga «${rows[r].n}»? Rispondi solo con il numero come è scritto.`, rows[r].a);
    else if (q === 1) add(`page-${i}`, 'page-note', html, 794, 760, 'Qual è il numero di protocollo scritto nella nota in fondo alla pagina? Rispondi solo con il numero.', note);
    else add(`page-${i}`, 'page-overlap', html, 794, 760, 'Nel grafico a colonne, la linea tratteggiata rossa attraversa qualcuna delle etichette numeriche sopra le colonne? Rispondi «sì: N» con N la posizione della colonna da sinistra (1-12), oppure «no».', yes ? `sì: ${hit + 1}` : 'no', yes ? [`sì: ${hit + 1}`] : ['no']);
}

// web: a whole dashboard page (full-page screenshot at 1 device pixel per CSS pixel, like a browser tool's),
// at computer (1440) or phone (390) width, with the detail asked about somewhere down the page.
if (argv.includes('--web')) items.length = 0;
for (let i = 0; i < (argv.includes('--web') ? 12 : 0); i++) {
    const phone = i % 4 >= 2;
    const W = phone ? 390 : 1440;
    const yes = i % 2 === 0;
    const kpi = Array.from({ length: 4 }, () => ({ n: pick(CATS), v: it(int(1000, 99999)), c: int(1000, 9999) }));
    const vals = Array.from({ length: 12 }, () => int(40, 95));
    const cw = phone ? 350 : 900, ch = 220, bw = phone ? 20 : 52, gap = phone ? 8 : 20, x0 = 10;
    const y = (v) => ch - 20 - v * 1.9;
    let hit = -1, avg = vals.reduce((a, b) => a + b) / 12;
    if (yes) { hit = int(0, 11); avg = vals[hit] + 3.2; } else { for (let t = 0; t < 80 && vals.some((v) => Math.abs(y(avg) - (y(v) - 8)) < 11); t++) avg = int(20, 100); }
    const chart = `<svg width="${cw}" height="${ch}">${vals.map((v, k) => `<rect x="${x0 + k * (bw + gap)}" y="${y(v)}" width="${bw}" height="${ch - 20 - y(v)}" fill="#8da0cb"/><text x="${x0 + k * (bw + gap) + bw / 2}" y="${y(v) - 4}" font-size="${phone ? 8 : 10}" text-anchor="middle">${v}</text>`).join('')}<line x1="0" x2="${cw}" y1="${y(avg)}" y2="${y(avg)}" stroke="#c0392b" stroke-dasharray="4 3"/></svg>`;
    const rows = Array.from({ length: 14 }, (_, r) => ({ n: `Ordine ${int(1000, 9999)}`, a: it(int(1000, 99999) / 100, 2) }));
    const r = int(8, 13);
    const html = `<div style="width:${W}px;font-size:${phone ? 13 : 14}px"><header style="padding:16px 20px;background:#1d2a44;color:#fff;font-size:18px">Vendite 2026</header><div style="display:grid;grid-template-columns:repeat(${phone ? 2 : 4},1fr);gap:12px;padding:16px">${kpi.map((k) => `<div style="border:1px solid #dde;border-radius:8px;padding:10px"><div style="font-size:12px;color:#667">${k.n}</div><div style="font-size:24px;font-weight:700">${k.v}</div><div style="font-size:10px;color:#667">rif. ${k.c}</div></div>`).join('')}</div><section style="padding:0 16px"><h2 style="font-size:16px">Fatturato per mese (migliaia di €)</h2>${chart}</section><section style="padding:0 16px 30px"><h2 style="font-size:16px">Ultimi ordini</h2><table style="border-collapse:collapse;width:100%;font-size:11px">${rows.map((x) => `<tr><td style="border-top:1px solid #eee;padding:4px">${x.n}</td><td style="border-top:1px solid #eee;padding:4px;text-align:right">${x.a} €</td></tr>`).join('')}</table></section></div>`;
    const q = Math.floor(i / 2) % 3;
    if (q === 0) add(`web-${i}`, 'web-overlap', html, W, phone ? 1300 : 1000, 'Nel grafico «Fatturato per mese», la linea tratteggiata rossa attraversa qualcuna delle etichette numeriche sopra le colonne? Rispondi «sì: N» con N la posizione della colonna da sinistra (1-12), oppure «no».', yes ? `sì: ${hit + 1}` : 'no', yes ? [`sì: ${hit + 1}`] : ['no']);
    else if (q === 1) add(`web-${i}`, 'web-read', html, W, phone ? 1300 : 1000, `Nella tabella «Ultimi ordini», qual è l'importo dell'«${rows[r].n}»? Rispondi solo con il numero come è scritto, senza €.`, rows[r].a);
    else { const k = int(0, 3); add(`web-${i}`, 'web-small', html, W, phone ? 1300 : 1000, `Nella scheda «${kpi[k].n}» in alto, qual è il numero scritto dopo «rif.»? Rispondi solo con il numero.`, kpi[k].c); }
}

const h = await Headless.start();
try {
    for (const item of items) {
        const file = join(out, `${item.id}.html`);
        writeFileSync(file, item.html);
        await h.viewport(item.width, item.height, false, scale);
        await h.open(pathToFileURL(file).href);
        writeFileSync(join(out, `${item.id}.png`), Buffer.from(await h.screenshot(item.kind.startsWith('web-')), 'base64'));
        delete item.html;
    }
} finally {
    await h.close();
}
writeFileSync(join(out, 'items.json'), JSON.stringify(items, null, 1));
console.log(`${items.length} items, scale ${scale} → ${out}`);
