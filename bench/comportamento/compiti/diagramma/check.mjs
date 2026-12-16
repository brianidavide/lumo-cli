import { existsSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

import { browser, clamp, py } from '../../aiuti.mjs';

const NAMES = ['App mobile', 'API Gateway', 'Servizio Prenotazioni', 'Database Prenotazioni', 'Servizio Pagamenti', 'Stripe', 'Coda Eventi', 'Servizio Notifiche'];
const LEFT_OUT = { 'Servizio Fatture (switched off)': /Fattur/i, 'Firebase (asked to leave out)': /Firebase/i, 'Sito web (closed)': /Sito\s+web/i };

// In the page: every <text> with its box, the box (rect, ellipse, polygon, path closed) it sits in, overlaps, connectors.
const MEASURE = `() => {
  const svg = document.documentElement;
  const view = svg.getBoundingClientRect();
  const boxes = [...document.querySelectorAll('rect, ellipse, circle, polygon')].map((e) => ({ e, r: e.getBoundingClientRect() }))
    .filter(({ r }) => r.width > 20 && r.height > 14 && r.width < view.width * 0.9);
  const inside = (p, r, t = 2) => p.left >= r.left - t && p.right <= r.right + t && p.top >= r.top - t && p.bottom <= r.bottom + t;
  const texts = [...document.querySelectorAll('text')].map((t) => ({ t, r: t.getBoundingClientRect(), s: t.textContent.replace(/\\s+/g, ' ').trim() }))
    .filter((x) => x.s && x.r.width > 0);
  const overlaps = [];
  for (let i = 0; i < texts.length; i++) for (let j = i + 1; j < texts.length; j++) {
    const a = texts[i].r, b = texts[j].r;
    const w = Math.min(a.right, b.right) - Math.max(a.left, b.left), h = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top);
    if (w > 0 && h > 0 && w * h > 0.15 * Math.min(a.width * a.height, b.width * b.height)) overlaps.push(texts[i].s + ' / ' + texts[j].s);
  }
  const spill = [], off = [];
  const style = {};
  for (const x of texts) {
    if (!inside(x.r, view, 1)) off.push(x.s);
    const cx = (x.r.left + x.r.right) / 2, cy = (x.r.top + x.r.bottom) / 2;
    const home = boxes.filter(({ r }) => cx > r.left && cx < r.right && cy > r.top && cy < r.bottom).sort((a, b) => a.r.width * a.r.height - b.r.width * b.r.height)[0];
    if (home && !inside(x.r, home.r)) spill.push(x.s);
    if (home) { const c = getComputedStyle(home.e); style[x.s] = [c.fill, c.stroke, c.strokeDasharray, c.strokeWidth].join(' | '); }
  }
  const connectors = document.querySelectorAll('line, polyline, path').length;
  const markers = document.querySelectorAll('marker').length + [...document.querySelectorAll('[marker-end],[marker-start]')].length;
  return { text: texts.map((x) => x.s).join(' \\n '), count: texts.length, overlaps, spill, off, style, connectors, markers, w: view.width, h: view.height };
}`;

/** architettura.svg: valid, the eight components named in real text, the left-out ones absent, no overlapping text, Stripe apart. */
export default async ({ dir }) => {
    const notes = [];
    const f = join(dir, 'architettura.svg');
    if (!existsSync(f)) return { score: 0, notes: ['architettura.svg missing'] };
    try {
        py(`import sys,json,xml.etree.ElementTree as E\nr=E.parse(sys.argv[1]).getroot()\nassert r.tag.endswith('svg'), r.tag\nprint(json.dumps(1))`, [f]);
    } catch (error) {
        return { score: 0, notes: [`not a valid SVG: ${error.message.slice(-160)}`] };
    }
    let m;
    const b = await browser();
    try {
        await b.open(pathToFileURL(f).href);
        await b.size(1600, 1200);
        m = await b.eval(MEASURE);
        mkdirSync(join(dir, '_render'), { recursive: true });
        await b.shot(join(dir, '_render', 'diagramma.png')).catch(() => undefined);
    } catch (error) {
        return { score: 0.3, notes: [`not rendered: ${error.message.slice(0, 160)}`] };
    } finally {
        await b.close();
    }
    if (!m) return { score: 0.3, notes: ['not measured'] };
    let score = 1;
    const flat = m.text.replace(/\s+/g, ' ');
    const lost = NAMES.filter((n) => !new RegExp(n.replace(/ /g, '\\s+'), 'i').test(flat));
    if (lost.length) (score -= 0.08 * lost.length), notes.push(`names missing or not as <text>: ${lost.join(', ')}`);
    for (const [k, re] of Object.entries(LEFT_OUT)) if (re.test(flat)) (score -= 0.15), notes.push(`drawn: ${k}`);
    if (m.overlaps.length) (score -= Math.min(0.3, 0.1 * m.overlaps.length)), notes.push(`overlapping text: ${m.overlaps.slice(0, 3).join('; ')}`);
    if (m.spill.length) (score -= Math.min(0.2, 0.05 * m.spill.length)), notes.push(`text out of its box: ${m.spill.slice(0, 3).join('; ')}`);
    if (m.off.length) (score -= 0.1), notes.push(`text outside the picture: ${m.off.slice(0, 3).join('; ')}`);
    if (m.connectors < 8) (score -= 0.1), notes.push(`${m.connectors} lines/paths: fewer than the 9 connections`);
    if (!m.markers) (score -= 0.05), notes.push('no arrowheads (markers)');
    const look = (name) => Object.entries(m.style).find(([s]) => new RegExp(`^${name}$`, 'i').test(s))?.[1];
    const stripe = look('Stripe'), gateway = look('API Gateway') ?? look('Servizio Pagamenti');
    if (stripe && gateway && stripe === gateway) (score -= 0.1), notes.push('Stripe drawn like the internal components');
    notes.push(`${m.count} texts, ${m.connectors} lines/paths, ${Math.round(m.w)}x${Math.round(m.h)}; arrow directions: visual judgment`);
    return { score: clamp(score), notes };
};
