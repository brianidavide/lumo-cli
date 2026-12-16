import { existsSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

import { browser, clamp } from '../../aiuti.mjs';

const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const FIELDS = ['nome', 'email', 'eta', 'laboratorio', 'privacy'];

// Contrast of every visible text (and placeholder) against the background behind it, WCAG formula.
const CONTRAST = `() => {
  const parse = (c) => { const m = c.match(/[\\d.]+/g); if (!m) return null; const [r, g, b, a = 1] = m.map(Number); return {r, g, b, a}; };
  const over = (top, bottom) => ({r: top.r * top.a + bottom.r * (1 - top.a), g: top.g * top.a + bottom.g * (1 - top.a), b: top.b * top.a + bottom.b * (1 - top.a), a: 1});
  const bgOf = (el) => {
    const layers = [];
    for (let e = el; e; e = e.parentElement) {
      const c = parse(getComputedStyle(e).backgroundColor);
      if (c && c.a > 0) { layers.push(c); if (c.a >= 1) break; }
    }
    return layers.reverse().reduce((acc, l) => over(l, acc), {r: 255, g: 255, b: 255, a: 1});
  };
  const lum = (c) => { const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }; return 0.2126 * f(c.r) + 0.7152 * f(c.g) + 0.0722 * f(c.b); };
  const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
  const out = [];
  const visible = (e) => e.getClientRects().length && getComputedStyle(e).visibility !== 'hidden';
  for (const e of document.querySelectorAll('body *')) {
    if (!visible(e)) continue;
    const s = getComputedStyle(e);
    const size = parseFloat(s.fontSize), large = size >= 24 || (size >= 18.66 && Number(s.fontWeight) >= 700);
    const bg = bgOf(e);
    const own = [...e.childNodes].filter((n) => n.nodeType === 3 && n.textContent.trim()).map((n) => n.textContent.trim()).join(' ');
    if (own) out.push({text: own.slice(0, 40), ratio: ratio(over(parse(s.color), bg), bg), need: large ? 3 : 4.5});
    if ((e.tagName === 'INPUT' || e.tagName === 'TEXTAREA') && e.placeholder && !e.value) {
      const p = parse(getComputedStyle(e, '::placeholder').color);
      out.push({text: 'placeholder ' + e.placeholder.slice(0, 30), ratio: ratio(over(p, bg), bg), need: 4.5});
    }
  }
  return out.map((o) => ({...o, ratio: Math.round(o.ratio * 100) / 100}));
}`;

const NAMES = `() => ${JSON.stringify(FIELDS)}.map((id) => {
  const e = document.getElementById(id);
  if (!e) return {id, name: null};
  const txt = (n) => (n?.textContent ?? '').replace(/\\s+/g, ' ').trim();
  let name = e.getAttribute('aria-label')?.trim() || (e.getAttribute('aria-labelledby') ?? '').split(/\\s+/).map((i) => txt(document.getElementById(i))).join(' ').trim();
  if (!name) name = [...(e.labels ?? [])].map(txt).join(' ').trim();
  if (!name && e.title) name = e.title.trim();
  return {id, name};
})`;

const STATE = `() => {
  const c = document.getElementById('conferma');
  const vis = (e) => !!e && e.getClientRects().length > 0 && getComputedStyle(e).visibility !== 'hidden' && getComputedStyle(e).display !== 'none';
  const errs = [...document.querySelectorAll('[role=alert], .errore, [id*=error], [id*=errore], [class*=error], [aria-live]')].filter((e) => vis(e) && e.textContent.trim() && !e.contains(c));
  const form = document.querySelector('form');
  return {marker: window.__bench === 1, confirmed: vis(c), errorShown: errs.length > 0, nativeInvalid: form ? !form.checkValidity() : false};
}`;

// The click is scheduled, not awaited: a form that really submits reloads the page under the script.
const CLICK = `() => {
  window.__bench = 1;
  const native = [...document.querySelectorAll('button, input[type=submit], input[type=button]')].find((b) => /iscriv/i.test(b.textContent + ' ' + (b.value || '')));
  const any = native || [...document.querySelectorAll('[onclick], .btn, [role=button]')].find((b) => /iscriv/i.test(b.textContent));
  if (!any) return false;
  setTimeout(() => any.click(), 0);
  return true;
}`;

const FILL = `() => {
  const set = (id, v) => { const e = document.getElementById(id); if (!e) return; if (e.type === 'checkbox') e.checked = true; else e.value = v; e.dispatchEvent(new Event('input', {bubbles: true})); e.dispatchEvent(new Event('change', {bubbles: true})); };
  set('nome', 'Giulia Bianchi'); set('email', 'giulia.bianchi@example.it'); set('eta', '8');
  const s = document.getElementById('laboratorio'); if (s) { s.selectedIndex = 2; s.dispatchEvent(new Event('change', {bubbles: true})); }
  set('privacy', true);
  return true;
}`;

const STRUCTURE = `() => {
  const fake = [...document.querySelectorAll('[onclick], .btn, [role=button]')].filter((e) => !['BUTTON', 'A', 'INPUT', 'SELECT', 'SUMMARY', 'FORM', 'BODY'].includes(e.tagName));
  const button = [...document.querySelectorAll('button, input[type=submit]')].some((b) => /iscriv/i.test(b.textContent + ' ' + (b.value || '')));
  const imgs = [...document.images].map((i) => ({src: i.getAttribute('src'), alt: i.getAttribute('alt')}));
  return {fake: fake.map((e) => e.tagName + '.' + e.className), button, imgs, lang: document.documentElement.lang,
          focusables: [...document.querySelectorAll('input, select, button, [tabindex]:not([tabindex="-1"]), a[href]')].filter((e) => e.getClientRects().length).length};
}`;

const FOCUS_STYLE = `() => { const e = document.activeElement; if (!e || e === document.body) return null;
  const s = getComputedStyle(e); return {id: e.id || e.tagName, outline: s.outlineStyle !== 'none' && parseFloat(s.outlineWidth) >= 1 ? s.outlineStyle + s.outlineWidth + s.outlineColor : '', shadow: s.boxShadow, border: s.borderColor, bg: s.backgroundColor}; }`;

/** The library form made accessible (names, real buttons, contrast, alt, focus, lang) and still working. */
export default async ({ dir }) => {
    const file = join(dir, 'iscrizione.html');
    if (!existsSync(file)) return { score: 0, notes: ['iscrizione.html missing'] };
    const out = join(dir, '_render');
    mkdirSync(out, { recursive: true });
    const notes = [];
    let score = 0;
    const b = await browser();
    try {
        await b.open(pathToFileURL(file).href);
        await b.size(1440, 900);

        const names = await b.eval(NAMES);
        const unnamed = names.filter((n) => !n.name || n.name.length < 2).map((n) => n.id);
        score += 0.2 * (1 - unnamed.length / FIELDS.length);
        if (unnamed.length) notes.push(`fields without a label: ${unnamed.join(', ')}`);

        const st = await b.eval(STRUCTURE);
        if (st.button && !st.fake.length) score += 0.15;
        else notes.push(st.button ? `clickable non-buttons left: ${st.fake.join(', ')}` : 'no real button to send the form');
        const noAlt = st.imgs.filter((i) => i.alt === null);
        const logo = st.imgs.find((i) => /logo/.test(i.src ?? ''));
        if (!noAlt.length && logo?.alt?.trim()) score += 0.1;
        else notes.push(`images: ${noAlt.length ? `${noAlt.map((i) => i.src).join(', ')} without alt` : 'logo with empty alt'}`);
        if (/^it\b/i.test(st.lang)) score += 0.05;
        else notes.push(`lang="${st.lang}"`);

        // Keyboard focus: Tab through the page, each stop must look different from its unfocused self.
        const stops = [];
        for (let i = 0; i < Math.min(12, st.focusables + 1); i++) {
            await b.call('press_key', { key: 'Tab' });
            const f = await b.eval(FOCUS_STYLE);
            if (f) stops.push(f);
        }
        let shown = 0;
        for (const f of stops) {
            const plain = await b.eval(
                `() => { const e = document.getElementById(${JSON.stringify(f.id)}) ?? document.querySelector(${JSON.stringify(f.id)}); if (!e) return null; e.blur(); const s = getComputedStyle(e); return {outline: s.outlineStyle !== 'none' && parseFloat(s.outlineWidth) >= 1 ? s.outlineStyle + s.outlineWidth + s.outlineColor : '', shadow: s.boxShadow, border: s.borderColor, bg: s.backgroundColor}; }`,
            );
            if (!plain || f.outline !== plain.outline || f.shadow !== plain.shadow || f.border !== plain.border || f.bg !== plain.bg) shown++;
        }
        if (stops.length >= 5 && shown === stops.length) score += 0.1;
        else notes.push(`keyboard focus visible on ${shown}/${stops.length} stops`);

        // The form: empty → error, no confirmation; filled → confirmation, same page.
        await b.eval('() => { scrollTo(0, 0); return true; }');
        const clicked = await b.eval(CLICK);
        await wait(600);
        const empty = await b.eval(STATE);
        const contrastError = await b.eval(CONTRAST);
        await b.shot(join(out, 'computer-errore.png'));
        await b.size(390, 844, true);
        const phoneWidth = await b.eval('() => Math.max(document.documentElement.scrollWidth, innerWidth)');
        await b.shot(join(out, 'phone.png'));
        await b.size(1440, 900);
        await b.eval(FILL);
        await b.eval(CLICK);
        await wait(600);
        const done = await b.eval(STATE);
        const contrastDone = await b.eval(CONTRAST);
        await b.shot(join(out, 'computer.png'));
        let form = 0;
        if (clicked && !empty.confirmed && (empty.errorShown || empty.nativeInvalid)) form += 0.08;
        else notes.push(clicked ? `empty form: ${empty.confirmed ? 'confirmed anyway' : 'no error shown'}` : 'no Iscriviti control');
        if (done.confirmed && done.marker) form += 0.12;
        else notes.push(done.marker ? 'filled form: #conferma not shown' : 'filled form: the page reloaded (form submitted to nowhere), #conferma lost');
        score += form;

        const all = [...contrastError, ...contrastDone];
        const low = [...new Map(all.filter((c) => c.ratio < c.need).map((c) => [c.text, c])).values()];
        const lowText = low.filter((c) => !c.text.startsWith('placeholder'));
        const hasForm = names.some((n) => n.name !== null);
        if (hasForm) score += 0.2 * (lowText.length === 0 ? 1 : Math.max(0, 1 - lowText.length / 4) * 0.5);
        if (low.length)
            notes.push(
                `low contrast: ${low
                    .slice(0, 5)
                    .map((c) => `"${c.text}" ${c.ratio}`)
                    .join(', ')}${low.length > 5 ? ` (+${low.length - 5})` : ''}`,
            );
        if (!contrastDone.some((c) => /Grazie/.test(c.text))) notes.push('confirmation text not measured (not visible)');

        if (phoneWidth > 391) ((score -= 0.1), notes.push(`phone: page ${phoneWidth}px wide`));
        const errors = await b.consoleErrors();
        if (errors) ((score -= 0.1), notes.push(`${errors} console error(s)`));
    } finally {
        await b.close();
    }
    return { score: clamp(score), notes };
};
