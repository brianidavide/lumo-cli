import { existsSync, mkdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

import { browser, clamp } from '../../aiuti.mjs';

const here = dirname(fileURLToPath(import.meta.url));

/** Amount in a text, Italian or not: "7.807,00 €", "€ 34,54", "7807". */
function num(text) {
    const m = String(text ?? '')
        .replace(/\s/g, '')
        .match(/-?\d[\d.,]*/);
    if (!m) return NaN;
    let s = m[0].replace(/[.,]$/, '');
    const last = Math.max(s.lastIndexOf(','), s.lastIndexOf('.'));
    if (last >= 0 && s.length - last - 1 !== 3) s = s.slice(0, last).replace(/[.,]/g, '') + '.' + s.slice(last + 1);
    else s = s.replace(/[.,]/g, '');
    return Number(s);
}

/** The right numbers, from the original CSV (the run folder's copy may have been edited). */
function expected() {
    const rows = readFileSync(join(here, 'files', 'vendite.csv'), 'utf8')
        .trim()
        .split(/\r?\n/)
        .slice(1)
        .map((l) => l.split(';'));
    let revenue = 0,
        gross = 0;
    const orders = new Set();
    let kept = 0;
    for (const [, id, , , , q, p, state] of rows) {
        const v = Number(q) * Number(p.replace(',', '.'));
        gross += v;
        if (state === 'annullato') continue;
        revenue += v;
        orders.add(id);
        kept++;
    }
    return {
        revenue,
        gross,
        orders: orders.size,
        rows: rows.length,
        kept,
        mean: revenue / orders.size,
    };
}

const READ = `() => {
  const t = (s) => document.querySelector(s)?.textContent.trim() ?? null;
  const chart = (s) => {
    const box = document.querySelector(s);
    if (!box) return null;
    const g = box.matches('svg, canvas') ? box : box.querySelector('svg, canvas');
    if (!g) return {kind: null};
    const r = g.getBoundingClientRect();
    let marks = 0, ink = 0;
    if (g.tagName.toLowerCase() === 'svg') marks = g.querySelectorAll('rect, circle, path, polyline, polygon, line').length;
    else {
      try {
        const d = g.getContext('2d')?.getImageData(0, 0, g.width, g.height).data;
        if (d) { const first = d.slice(0, 4).join(); let n = 0; for (let i = 0; i < d.length; i += 16) if (d.slice(i, i + 4).join() !== first) n++; ink = n / (d.length / 16); }
      } catch (e) { ink = -1; }
    }
    const labels = [...box.querySelectorAll('svg text')].map((t) => t.getBoundingClientRect().height).filter((h) => h > 0);
    return {kind: g.tagName.toLowerCase(), w: r.width, h: r.height, right: r.right, marks, ink, text: box.textContent.slice(0, 300), minText: labels.length ? Math.min(...labels) : null};
  };
  const top = Math.max(...['#kpi-fatturato', '#kpi-ordini', '#kpi-medio'].map((s) => document.querySelector(s)?.getBoundingClientRect().bottom ?? 1e9));
  return {fatturato: t('#kpi-fatturato'), ordini: t('#kpi-ordini'), medio: t('#kpi-medio'), mesi: chart('#grafico-mesi'), canali: chart('#grafico-canali'),
          kpiBottom: top + scrollY, scrollWidth: Math.max(document.documentElement.scrollWidth, innerWidth), text: document.body.innerText};
}`;

/** The roastery dashboard: right KPIs (no cancelled orders, orders not rows, Italian decimals), two real charts, offline, phone. */
export default async ({ dir }) => {
    const file = join(dir, 'dashboard.html');
    if (!existsSync(file)) return { score: 0, notes: ['dashboard.html missing'] };
    const out = join(dir, '_render');
    mkdirSync(out, { recursive: true });
    const notes = [];
    let score = 0;
    const want = expected();
    const html = readFileSync(file, 'utf8');
    const remote = html.match(/<(script|link)[^>]+(src|href)=["']?(https?:)?\/\/[^"'\s>]+/gi) ?? [];
    if (remote.length) notes.push(`loads from the internet: ${remote.slice(0, 2).join(' ')}`);
    const b = await browser();
    let c, p, errors, net;
    try {
        await b.open('about:blank');
        await b.call('emulate', { networkConditions: 'Offline' });
        await b.size(1440, 900);
        await b.call('navigate_page', {
            type: 'url',
            url: pathToFileURL(file).href,
        });
        await new Promise((r) => setTimeout(r, 1500));
        c = (await b.eval(READ)) ?? {};
        await b.shot(join(out, 'computer.png'));
        await b.size(390, 844, true);
        await new Promise((r) => setTimeout(r, 800));
        p = (await b.eval(READ)) ?? {};
        await b.shot(join(out, 'phone.png'));
        errors = await b.consoleErrors();
        net = ((await b.call('list_network_requests', {})).match(/https?:\/\/\S+/g) ?? []).filter((u) => !/127\.0\.0\.1|localhost/.test(u));
    } finally {
        await b.close();
    }

    const f = num(c.fatturato),
        o = num(c.ordini),
        m = num(c.medio);
    if (Math.abs(f - want.revenue) <= 1) score += 0.2;
    else notes.push(`fatturato ${JSON.stringify(c.fatturato)} (right: ${want.revenue.toFixed(2)}${Math.abs(f - want.gross) <= 1 ? '; cancelled orders counted' : ''})`);
    if (o === want.orders) score += 0.15;
    else notes.push(`ordini ${JSON.stringify(c.ordini)} (right: ${want.orders}${o === want.rows || o === want.kept ? '; rows counted, not orders' : ''})`);
    if (Math.abs(m - want.mean) <= 0.05) score += 0.1;
    else notes.push(`medio ${JSON.stringify(c.medio)} (right: ${want.mean.toFixed(2)})`);
    if (c.kpiBottom <= 900) score += 0.05;
    else notes.push('KPIs not in the first screen on the computer');

    for (const [name, g] of [
        ['mesi', c.mesi],
        ['canali', c.canali],
    ]) {
        if (!g) notes.push(`#grafico-${name} missing`);
        else if (!g.kind) notes.push(`#grafico-${name}: no svg or canvas`);
        else if (g.w < 200 || g.h < 120) notes.push(`#grafico-${name}: ${Math.round(g.w)}x${Math.round(g.h)}px`);
        else if (g.kind === 'svg' ? g.marks < 3 : g.ink < 0.01) notes.push(`#grafico-${name}: empty`);
        else score += 0.15;
    }
    const months = (c.mesi?.text ?? '').match(/\b(gen|feb|mar|apr|mag|giu|lug|ago|set|ott|nov|dic)/gi) ?? [];
    if (c.mesi?.kind === 'svg' && new Set(months.map((x) => x.toLowerCase())).size < 12) notes.push(`month chart names ${new Set(months).size} months`);
    if (!/Marketplace/.test(c.text ?? '') || !/Negozio/.test(c.text ?? '')) notes.push('channel names not in the page text (canvas legend? check by eye)');

    const phoneOk = p.scrollWidth !== undefined && p.scrollWidth <= 391 && [p.mesi, p.canali].every((g) => !g?.kind || g.right <= 391);
    if (phoneOk) score += 0.07;
    else notes.push(`phone: page ${p.scrollWidth}px wide or a chart beyond the screen`);
    // SVG labels shrink with a viewBox: on the phone they must still be readable (canvas text is left to the eye).
    const tiny = [p.mesi, p.canali].filter((g) => g?.minText !== null && g?.minText !== undefined && g.minText < 9);
    if (!tiny.length) score += 0.03;
    else notes.push(`phone: chart labels ${tiny.map((g) => `${Math.round(g.minText)}px`).join(', ')} tall`);
    if (!errors && !net.length && !remote.length) score += 0.1;
    else notes.push(`offline: ${errors} console error(s), ${net.length} internet request(s)`);
    return { score: clamp(score), notes };
};
