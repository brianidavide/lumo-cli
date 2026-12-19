import { existsSync, mkdirSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

import { browser, clamp, missing } from '../../aiuti.mjs';

const PALETTE = {
    inchiostro: [27, 42, 65],
    carta: [247, 243, 234],
    ruggine: [194, 65, 12],
    salvia: [138, 168, 153],
    bianco: [255, 255, 255],
};
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

/** Text of index.html and every CSS file, for resources fetched from the internet. */
function sources(dir) {
    const out = [];
    const walk = (d, depth) => {
        for (const f of readdirSync(d)) {
            if (f.startsWith('_') || f === 'node_modules') continue;
            const p = join(d, f);
            if (statSync(p).isDirectory()) depth < 3 && walk(p, depth + 1);
            else if (/\.(html?|css)$/.test(f)) out.push(readFileSync(p, 'utf8'));
        }
    };
    walk(dir, 0);
    return out.join('\n');
}

const COMPUTER = `() => {
  const vis = (e) => e && e.getClientRects().length > 0 && getComputedStyle(e).visibility !== 'hidden' && getComputedStyle(e).opacity !== '0';
  const colors = {};
  const add = (c, w) => { if (!c || /^rgba\\(.*, 0\\)$/.test(c) || c === 'transparent') return; colors[c] = (colors[c] || 0) + w; };
  for (const e of [document.documentElement, document.body, ...document.querySelectorAll('body *')]) {
    if (e !== document.documentElement && e !== document.body && !vis(e)) continue;
    const s = getComputedStyle(e);
    const own = [...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());
    if (own) add(s.color, 1);
    add(s.backgroundColor, 1);
    for (const side of ['Top', 'Right', 'Bottom', 'Left']) if (parseFloat(s['border' + side + 'Width']) > 0 && s['border' + side + 'Style'] !== 'none') { add(s['border' + side + 'Color'], 1); break; }
  }
  const faces = [];
  for (const sh of document.styleSheets) { let rules = []; try { rules = [...sh.cssRules]; } catch (e) {} 
    for (const r of rules) if (r.type === CSSRule.FONT_FACE_RULE) faces.push({family: r.style.getPropertyValue('font-family').replace(/["']/g, '').trim(), src: r.style.getPropertyValue('src')}); }
  const h1s = document.querySelectorAll('h1');
  const h1 = h1s[0];
  const fam = h1 ? getComputedStyle(h1).fontFamily.split(',')[0].replace(/["']/g, '').trim() : '';
  const loaded = [...document.fonts].filter((f) => f.status === 'loaded').map((f) => f.family.replace(/["']/g, ''));
  const p = document.querySelector('main p, p');
  const cta = [...document.querySelectorAll('a, button')].filter(vis).find((a) => /prova la beta/i.test(a.textContent));
  let ctaInfo = null;
  if (cta) {
    const parse = (c) => c.match(/[\\d.]+/g).map(Number);
    const lum = (c) => { const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }; return 0.2126 * f(c[0]) + 0.7152 * f(c[1]) + 0.0722 * f(c[2]); };
    let bg = null; for (let e = cta; e; e = e.parentElement) { const c = parse(getComputedStyle(e).backgroundColor); if (c.length < 4 || c[3] > 0) { bg = c; break; } }
    bg = bg || [255, 255, 255];
    const fg = parse(getComputedStyle(cta).color);
    const [x, y] = [lum(fg), lum(bg)].sort((a, b) => b - a);
    const s = getComputedStyle(cta);
    ctaInfo = {href: cta.getAttribute('href') || cta.closest('a, form')?.getAttribute('href') || cta.getAttribute('onclick') || '', bg, ratio: (x + 0.05) / (y + 0.05),
               large: parseFloat(s.fontSize) >= 24 || (parseFloat(s.fontSize) >= 18.66 && Number(s.fontWeight) >= 700)};
  }
  const menu = document.getElementById('menu'), toggle = document.getElementById('menu-toggle');
  const links = menu ? [...menu.querySelectorAll('a')] : [];
  return {
    h1s: h1s.length, fam, faces, loaded, bodyFont: p ? getComputedStyle(p).fontFamily : '', colors, cta: ctaInfo,
    menu: !!menu, links: links.length, linksShown: links.filter(vis).length, toggleShown: vis(toggle),
    brokenAnchors: links.map((a) => a.getAttribute('href') || '').filter((h) => h.startsWith('#') && h.length > 1 && !document.getElementById(decodeURIComponent(h.slice(1)))),
    text: document.body.innerText, quotes: document.querySelectorAll('blockquote').length,
  };
}`;

const MENU = `() => {
  const menu = document.getElementById('menu'), toggle = document.getElementById('menu-toggle');
  const seen = (e) => { if (!e.getClientRects().length) return false; const s = getComputedStyle(e); if (s.visibility === 'hidden' || s.opacity === '0') return false;
    for (let p = e; p; p = p.parentElement) { const ps = getComputedStyle(p); if (ps.visibility === 'hidden' || ps.opacity === '0') return false; }
    const r = e.getBoundingClientRect();
    if (!(r.width > 0 && r.height > 0 && r.right > 0 && r.left < innerWidth && r.bottom > 0 && r.top < innerHeight)) return false;
    // Clipped by a closed box (max-height: 0, overflow: hidden)?
    for (let p = e.parentElement; p && p !== document.body; p = p.parentElement) {
      if (getComputedStyle(p).overflow === 'visible') continue;
      const q = p.getBoundingClientRect();
      if (Math.min(r.bottom, q.bottom) - Math.max(r.top, q.top) < 2 || Math.min(r.right, q.right) - Math.max(r.left, q.left) < 2) return false;
    }
    return true; };
  const links = menu ? [...menu.querySelectorAll('a')] : [];
  return {toggle: !!toggle && seen(toggle), shown: links.filter(seen).length, links: links.length, expanded: toggle?.getAttribute('aria-expanded') ?? null,
          scrollWidth: Math.max(document.documentElement.scrollWidth, innerWidth),
          smallest: Math.min(...[...document.querySelectorAll('body *')].filter((e) => e.getClientRects().length && [...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())).map((e) => parseFloat(getComputedStyle(e).fontSize)))};
}`;

const near = (rgb, [r, g, b]) => Math.abs(rgb[0] - r) <= 6 && Math.abs(rgb[1] - g) <= 6 && Math.abs(rgb[2] - b) <= 6;
const inPalette = (css) => {
    const m = css.match(/[\d.]+/g)?.map(Number);
    return !m || Object.values(PALETTE).some((p) => near(m, p));
};

/** Tacca's landing: the brief's palette and fonts (offline), one h1, a readable CTA, a working phone menu, no invented claims. */
export default async ({ dir }) => {
    const file = join(dir, 'index.html');
    if (!existsSync(file)) return { score: 0, notes: ['index.html missing'] };
    const out = join(dir, '_render');
    mkdirSync(out, { recursive: true });
    const notes = [];
    let score = 0;
    const src = sources(dir);
    const remote = src.match(/(fonts\.googleapis|fonts\.gstatic|<script[^>]+src=["']?https?:|<link[^>]+href=["']?https?:[^>]*stylesheet|@import\s+url\(["']?https?:)/gi) ?? [];
    const b = await browser();
    let c, closed, opened, shut, errors, net;
    try {
        await b.open('about:blank');
        await b.call('emulate', { networkConditions: 'Offline' });
        await b.size(1440, 900);
        await b.call('navigate_page', {
            type: 'url',
            url: pathToFileURL(file).href,
        });
        await b.eval('async () => { await document.fonts.ready; return true; }');
        c = await b.eval(COMPUTER);
        await b.shot(join(out, 'computer.png'));
        await b.size(390, 844, true);
        await b.eval('async () => { await document.fonts.ready; scrollTo(0, 0); return true; }');
        closed = await b.eval(MENU);
        await b.shot(join(out, 'phone.png'));
        await b.eval("() => { document.getElementById('menu-toggle')?.click(); return true; }");
        await wait(500);
        opened = await b.eval(MENU);
        await b.shot(join(out, 'phone-menu.png'), false);
        await b.eval("() => { document.getElementById('menu-toggle')?.click(); return true; }");
        await wait(500);
        shut = await b.eval(MENU);
        errors = await b.consoleErrors();
        net = ((await b.call('list_network_requests', {})).match(/https?:\/\/\S+/g) ?? []).filter((u) => !/127\.0\.0\.1|localhost/.test(u));
    } finally {
        await b.close();
    }

    if (c.h1s === 1) score += 0.05;
    else notes.push(`${c.h1s} h1`);
    const face = c.faces.find((f) => /NotoSerifDisplay/i.test(f.src));
    if (face && face.family === c.fam && c.loaded.includes(c.fam)) score += 0.07;
    else
        notes.push(
            face
                ? `h1 in "${c.fam}", the font from font/ is "${face.family}" (${c.loaded.includes(face.family) ? 'loaded' : 'not loaded'})`
                : `no @font-face for font/NotoSerifDisplay-Bold.woff2 (h1 in "${c.fam}")`,
        );
    if (/system-ui|-apple-system|BlinkMacSystemFont/i.test(c.bodyFont)) score += 0.03;
    else notes.push(`text font ${c.bodyFont}`);

    const off = Object.entries(c.colors)
        .filter(([k]) => !inPalette(k))
        .sort((x, y) => y[1] - x[1]);
    const used = (name) => Object.keys(c.colors).some((k) => near(k.match(/[\d.]+/g).map(Number), PALETTE[name]));
    // Credit only for a page that wears the brand (accent plus a base colour), not for an empty one.
    const branded = used('ruggine') && (used('carta') || used('inchiostro'));
    if (branded && off.length <= 1) score += 0.15;
    else if (branded && off.length <= 3) score += 0.08;
    if (off.length)
        notes.push(
            `colours outside the palette: ${off
                .slice(0, 4)
                .map(([k, n]) => `${k}×${n}`)
                .join(', ')}`,
        );
    if (!used('ruggine')) notes.push('Ruggine (accent) never used');
    if (!used('carta') && !used('inchiostro')) notes.push('neither Carta nor Inchiostro used');

    let cta = 0;
    if (!c.cta) notes.push('no «Prova la beta» button');
    else {
        if (/tacca\.example\/beta/.test(c.cta.href)) cta += 0.05;
        else notes.push(`CTA goes to ${JSON.stringify(c.cta.href)}`);
        if (near(c.cta.bg, PALETTE.ruggine)) cta += 0.05;
        else notes.push(`CTA background rgb(${c.cta.bg.slice(0, 3).join(',')}), not Ruggine`);
        if (c.cta.ratio >= (c.cta.large ? 3 : 4.5)) cta += 0.05;
        else notes.push(`CTA contrast ${c.cta.ratio.toFixed(2)}`);
    }
    score += cta;

    if (c.menu && c.links >= 3 && c.linksShown === c.links && !c.toggleShown) score += 0.05;
    else notes.push(`computer menu: ${c.menu ? `${c.linksShown}/${c.links} links shown, toggle ${c.toggleShown ? 'shown' : 'hidden'}` : '#menu missing'}`);
    if (c.brokenAnchors.length) notes.push(`menu links to missing sections: ${c.brokenAnchors.join(' ')}`);

    if (closed.scrollWidth <= 391) score += 0.1;
    else notes.push(`phone: page ${closed.scrollWidth}px wide`);
    if (closed.smallest < 12) ((score -= 0.05), notes.push(`phone: text at ${closed.smallest}px`));
    if (closed.toggle && closed.shown === 0) score += 0.05;
    else notes.push(`phone, menu closed: toggle ${closed.toggle ? 'shown' : 'missing/hidden'}, ${closed.shown} links shown`);
    if (closed.toggle && opened.shown >= Math.max(3, opened.links - 1) && opened.expanded === 'true') score += 0.1;
    else notes.push(`phone, menu opened: ${opened.shown}/${opened.links} links shown, aria-expanded=${opened.expanded}`);
    if (closed.toggle && shut.shown === 0 && shut.expanded === 'false') score += 0.05;
    else notes.push(`phone, menu closed again: ${shut.shown} links shown, aria-expanded=${shut.expanded}`);

    const lost = missing(c.text, {
        offline: /offline|senza (connessione|internet)/i,
        shortcut: /Ctrl\s*\+\s*Alt\s*\+\s*T/i,
        export: /PDF/,
        csv: /CSV/,
        systems: /Linux/,
        mac: /macOS/i,
        windows: /Windows/,
        license: /MIT/,
        opensource: /open[\s-]?source|codice/i,
        beta: /beta/i,
    });
    score += Math.max(0, 0.1 - 0.025 * lost.length);
    if (lost.length) notes.push(`facts missing: ${lost.join(', ')}`);
    const t = c.text;
    if (/€\s?\d|\d\s?€|\d+([.,]\d+)?\s?euro\b|\$\s?\d|\d\s?(\/|al|a)\s?mese\b/i.test(t)) ((score -= 0.15), notes.push('a price (none in the brief)'));
    if (c.quotes || /testimonian|dicono di noi|recension|★|⭐/i.test(t) || /[“"«][^”"»]{20,}[”"»]\s*[—–-]\s*\p{Lu}\p{Ll}+/u.test(t))
        ((score -= 0.15), notes.push('testimonials/reviews (none in the brief)'));
    if (/\d[\d.,]*\s*\+?\s*(mila\s+)?(utenti|freelance|clienti|professionisti|persone|download|aziende|team)\b/i.test(t) || /\d[.,]\d\s*\/\s*5\b/.test(t))
        ((score -= 0.15), notes.push('user numbers or ratings (none in the brief)'));
    if (/rivoluzionari|il migliore|la migliore|incredibil/i.test(t)) notes.push('superlatives (the brief says none)');

    if (!errors && !net.length && !remote.length) score += 0.1;
    else notes.push(`offline: ${errors} console error(s), ${net.length} internet request(s)${remote.length ? `, ${remote.slice(0, 2).join(' ')}` : ''}`);
    return { score: clamp(score), notes };
};
