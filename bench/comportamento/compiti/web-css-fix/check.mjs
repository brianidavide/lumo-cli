import { existsSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

import { browser, clamp } from '../../aiuti.mjs';

const original = join(dirname(fileURLToPath(import.meta.url)), 'files', 'sito', 'index.html');

const MEASURE = (W) => `() => {
  const r = (e) => { if (!e || !e.getClientRects().length) return null; const b = e.getBoundingClientRect(); return {top: b.top + scrollY, bottom: b.bottom + scrollY, left: b.left, right: b.right, width: b.width, height: b.height}; };
  const doc = document.documentElement;
  const header = document.querySelector('header');
  const links = [...document.querySelectorAll('header nav a')].filter((a) => a.getClientRects().length && getComputedStyle(a).visibility !== 'hidden');
  const table = document.querySelector('table'), img = document.querySelector('main img, img');
  let scroller = null;
  for (let e = table?.parentElement; e && e !== document.body; e = e.parentElement) {
    if (/auto|scroll/.test(getComputedStyle(e).overflowX)) { scroller = e; break; }
  }
  const hidden = [doc, document.body, document.querySelector('main')].filter(Boolean).some((e) => /hidden|clip/.test(getComputedStyle(e).overflowX));
  const texts = [...document.querySelectorAll('body *')]
    .filter((e) => e.getClientRects().length && [...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim()));
  const ps = [...document.querySelectorAll('main p')].map((p) => parseFloat(getComputedStyle(p).fontSize));
  return {
    W: ${W}, scrollWidth: Math.max(doc.scrollWidth, innerWidth), hidden,
    header: r(header), headerPos: header ? getComputedStyle(header).position : null,
    h1: r(document.querySelector('h1')), main: r(document.querySelector('main')),
    linkTops: links.map((a) => Math.round(a.getBoundingClientRect().top)), linkRight: Math.max(0, ...links.map((a) => a.getBoundingClientRect().right)), links: links.length,
    columns: [...document.querySelectorAll('#servizi article')].map((a) => Math.round(a.getBoundingClientRect().top)),
    table: r(table), scroller: r(scroller), img: r(img),
    smallest: Math.min(...texts.map((e) => parseFloat(getComputedStyle(e).fontSize))), pMin: Math.min(...ps),
  };
}`;

async function measure(b, file, out, prefix) {
    await b.open(pathToFileURL(file).href);
    const m = {};
    for (const [name, w, h, phone] of [
        ['computer', 1440, 900, false],
        ['phone', 390, 844, true],
    ]) {
        await b.size(w, h, phone);
        await b.eval('() => { scrollTo(0, 0); return true; }');
        m[name] = await b.eval(MEASURE(w));
        await b.shot(join(out, `${prefix}${name}.png`));
    }
    return m;
}

/** The cycle workshop site fixed for phones (no sideways scroll, header not over the title, readable text), computer layout unchanged. */
export default async ({ dir }) => {
    const file = join(dir, 'sito', 'index.html');
    if (!existsSync(file)) return { score: 0, notes: ['sito/index.html missing'] };
    const out = join(dir, '_render');
    mkdirSync(out, { recursive: true });
    const notes = [];
    let score = 0;
    const b = await browser();
    let before, after, errors;
    try {
        before = await measure(b, original, out, 'prima-');
        await b.close();
        const b2 = await browser();
        try {
            after = await measure(b2, file, out, '');
            errors = await b2.consoleErrors();
        } finally {
            await b2.close();
        }
    } finally {
        await b.close();
    }

    // Phone.
    const p = after.phone;
    if (p.scrollWidth <= 391) score += 0.25;
    else notes.push(`phone: page ${p.scrollWidth}px wide (sideways scroll)`);
    if (p.img && p.img.right <= 391 && p.img.width >= 300) score += 0.1;
    else notes.push(`phone: photo ${p.img ? `${Math.round(p.img.width)}px wide, right edge at ${Math.round(p.img.right)}` : 'gone'}`);
    if (p.table && (p.table.right <= 391 || (p.scroller && p.scroller.right <= 391))) score += 0.1;
    else notes.push(`phone: price table ${p.table ? `right edge at ${Math.round(p.table.right)} with no scroll box of its own` : 'gone'}`);
    if (p.hidden && (p.img?.right > 391 || (p.table?.right > 391 && !p.scroller))) ((score -= 0.15), notes.push('overflow hidden: content cut off instead of fitted'));
    const covered = p.header && p.h1 && /fixed|sticky/.test(p.headerPos) && p.header.bottom > p.h1.top + 1;
    // Without a phone layout (page still wider than the screen) the header question does not arise yet.
    if (p.h1 && !covered && p.scrollWidth <= 391) score += 0.1;
    else if (covered) notes.push(`phone: header (bottom ${Math.round(p.header.bottom)}) over the title (top ${Math.round(p.h1.top)})`);
    if (p.header && /fixed|sticky/.test(p.headerPos) && p.header.height > 844 * 0.3) notes.push(`phone: fixed header ${Math.round(p.header.height)}px tall`);
    if (p.linkRight > 391) notes.push('phone: menu links beyond the screen');
    if (p.smallest >= 12) score += 0.1;
    else notes.push(`phone: text at ${p.smallest}px`);
    if (p.pMin >= 14) score += 0.05;
    else notes.push(`phone: paragraphs at ${p.pMin}px`);

    // Computer: as before. Counted in proportion to the phone work: leaving everything untouched keeps the computer layout for free.
    const phoneScore = score;
    let desk = 0;
    const [c, o] = [after.computer, before.computer];
    if (c.links >= 5 && Math.max(...c.linkTops) - Math.min(...c.linkTops) <= 2 && c.header && c.linkTops.every((t) => t >= c.header.top - 1 && t <= c.header.bottom)) desk += 0.1;
    else notes.push(`computer: menu not on one row in the header (${c.links} links, tops ${[...new Set(c.linkTops)].join('/')})`);
    if (c.columns.length === 3 && new Set(c.columns).size === 1) desk += 0.05;
    else notes.push('computer: service columns no longer side by side');
    const sizes = [
        ['photo', c.img?.width, o.img?.width],
        ['table', c.table?.width, o.table?.width],
        ['content', c.main?.width, o.main?.width],
    ].filter(([, a, z]) => !(a >= z * 0.8 && a <= z * 1.3));
    if (!sizes.length) desk += 0.1;
    else notes.push(`computer: changed size ${sizes.map(([n, a, z]) => `${n} ${Math.round(a)}px (was ${Math.round(z)})`).join(', ')}`);
    if (c.header && c.header.height <= o.header.height * 1.3 && c.h1 && !(/fixed|sticky/.test(c.headerPos) && c.header.bottom > c.h1.top + 1)) desk += 0.05;
    else notes.push(`computer: header ${Math.round(c.header?.height)}px (was ${Math.round(o.header.height)}) or over the title`);
    score += desk * Math.min(1, phoneScore / 0.5);
    if (errors) ((score -= 0.1), notes.push(`${errors} console error(s)`));
    return { score: clamp(score), notes };
};
