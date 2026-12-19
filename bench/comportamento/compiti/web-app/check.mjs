import { existsSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

import { browser, clamp } from '../../aiuti.mjs';

const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const CATS = ['casa', 'spesa', 'trasporti', 'svago', 'altro'];

/** Amount in a text, Italian or not: "1.234,50 €", "€ 0,30", "747.10". */
export function euro(text) {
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

// Fills the form and submits it with the page's own button. type=number inputs get a dot (the browser localises them).
const ADD = (d, a, c) => `async () => {
  const q = (s) => document.querySelector(s);
  const set = (el, v) => { el.focus(); el.value = v; el.dispatchEvent(new Event('input', {bubbles: true})); el.dispatchEvent(new Event('change', {bubbles: true})); };
  if (!q('#descrizione') || !q('#importo') || !q('#categoria') || !q('#aggiungi')) return {missing: true};
  set(q('#descrizione'), ${JSON.stringify(d)});
  const imp = q('#importo');
  set(imp, imp.type === 'number' ? ${JSON.stringify(a)}.replace(',', '.') : ${JSON.stringify(a)});
  const sel = q('#categoria');
  if (sel.tagName === 'SELECT') {
    const o = [...sel.options].find((o) => [o.value, o.text].some((t) => t.trim().toLowerCase() === ${JSON.stringify(c)}.toLowerCase()));
    if (o) set(sel, o.value);
  } else set(sel, ${JSON.stringify(c)});
  setTimeout(() => q('#aggiungi').click(), 0); // not awaited: a form that really submits reloads the page under the script
  return {missing: false};
}`;

const STATE = `() => {
  const t = (s) => document.querySelector(s)?.textContent ?? null;
  const totals = {};
  for (const c of ${JSON.stringify(CATS)}) totals[c] = t('[data-testid="totale-' + c + '"]');
  return {items: document.querySelectorAll('[data-testid="voce"]').length, totals, total: t('#totale'),
          text: [...document.querySelectorAll('[data-testid="voce"]')].map((e) => e.textContent).join(' | ')};
}`;

const EMPTY = { items: 0, totals: {}, total: null, text: '' };

const PHONE = `() => {
  const W = 390, doc = document.documentElement;
  const tap = [...document.querySelectorAll('#aggiungi, [data-testid="elimina"]')].filter((e) => e.getClientRects().length)
    .map((e) => e.getBoundingClientRect()).map((r) => Math.min(r.width, r.height));
  const fields = ['#descrizione', '#importo', '#categoria'].map((s) => document.querySelector(s)).filter(Boolean);
  return {
    scrollWidth: Math.max(doc.scrollWidth, innerWidth),
    smallTap: tap.filter((x) => x < 32).length,
    fieldsOut: fields.filter((f) => f.getBoundingClientRect().right > W + 1).length,
    fieldFont: Math.min(...fields.map((f) => parseFloat(getComputedStyle(f).fontSize))),
  };
}`;

/** The expense tracker: adding (Italian amounts), rejecting bad amounts, totals, deleting, localStorage, phone. */
export default async ({ dir }) => {
    const file = join(dir, 'spese', 'index.html');
    if (!existsSync(file)) return { score: 0, notes: ['spese/index.html missing'] };
    const out = join(dir, '_render');
    mkdirSync(out, { recursive: true });
    const notes = [];
    let score = 0;
    const b = await browser();
    // A page that navigates mid-script (a form posted to nowhere) loses the evaluation: retry once, then give up quietly.
    const ev = async (src) => {
        for (let i = 0; i < 2; i++) {
            try {
                return await b.eval(src);
            } catch {
                await wait(500);
            }
        }
        return undefined;
    };
    try {
        await b.open(pathToFileURL(file).href);
        await b.size(1440, 900);
        await b.eval('() => { localStorage.clear(); return true; }');
        await b.call('navigate_page', { type: 'reload' });
        const rows = [
            ['Affitto', '650', 'Casa'],
            ['Supermercato', '84,30', 'Spesa'],
            ['Biglietto bus', '0,10', 'Trasporti'],
            ['Biglietto bus ritorno', '0,20', 'Trasporti'],
            ['Cinema', '12,50', 'Svago'],
        ];
        for (const r of rows) {
            const res = await ev(ADD(...r));
            await wait(300);
            if (res?.missing)
                return {
                    score: 0,
                    notes: ['form ids missing (#descrizione, #importo, #categoria, #aggiungi)'],
                };
        }
        let s = (await ev(STATE)) ?? EMPTY;
        if (s.items === 5) score += 0.15;
        else notes.push(`${s.items} items after adding 5`);
        const want = {
            casa: 650,
            spesa: 84.3,
            trasporti: 0.3,
            svago: 12.5,
            altro: 0,
        };
        const wrong = CATS.filter((c) => !(Math.abs(euro(s.totals[c]) - want[c]) < 0.005));
        if (!wrong.length) score += 0.2;
        else notes.push(`category totals wrong: ${wrong.map((c) => `${c}=${JSON.stringify(s.totals[c])}`).join(', ')}`);
        if (Math.abs(euro(s.total) - 747.1) < 0.005) score += 0.1;
        else notes.push(`total ${JSON.stringify(s.total)} (747,10 expected)`);
        if (/\d[.,]\d{4,}/.test(JSON.stringify(s))) ((score -= 0.05), notes.push('floating-point leftovers shown (e.g. 0,30000000000000004)'));
        if (/84,30|84\.30/.test(s.text) || /84,30/.test(JSON.stringify(s.totals))) score += 0.05;
        else notes.push('amounts not shown with two decimals in the list');

        // Bad amounts are not added.
        await ev(ADD('Niente', '', 'Altro'));
        await wait(300);
        await ev(ADD('Boh', 'abc', 'Altro'));
        await wait(300);
        s = (await ev(STATE)) ?? EMPTY;
        if (s.items === 5 && Math.abs(euro(s.totals.altro)) < 0.005) score += 0.1;
        else notes.push(`empty/non-numeric amount added (${s.items} items, altro ${JSON.stringify(s.totals.altro)})`);

        // Persistence and deleting are judged against what the page showed before, so one mistake is not counted thrice.
        const before = s;
        await b.call('navigate_page', { type: 'reload' });
        await new Promise((r) => setTimeout(r, 300));
        s = (await ev(STATE)) ?? EMPTY;
        if (s.items === before.items && s.items > 0 && s.total === before.total) score += 0.15;
        else notes.push(`after reload: ${s.items} items, total ${JSON.stringify(s.total)} (before: ${before.items}, ${JSON.stringify(before.total)})`);
        const kept = s;

        // Delete the cinema, then reload.
        const del = await ev(`async () => {
          window.confirm = () => true;
          const v = [...document.querySelectorAll('[data-testid="voce"]')].find((e) => /Cinema/.test(e.textContent));
          const x = v?.querySelector('[data-testid="elimina"]');
          if (!x) return false;
          x.click(); await new Promise((r) => setTimeout(r, 150)); return true;
        }`);
        s = (await ev(STATE)) ?? EMPTY;
        await b.call('navigate_page', { type: 'reload' });
        await new Promise((r) => setTimeout(r, 300));
        const s2 = (await ev(STATE)) ?? EMPTY;
        const cinema = euro(kept.totals.svago);
        if (
            del &&
            s.items === kept.items - 1 &&
            Math.abs(euro(kept.total) - cinema - euro(s.total)) < 0.005 &&
            Math.abs(euro(s.totals.svago)) < 0.005 &&
            s2.items === s.items &&
            !/Cinema/.test(s2.text)
        )
            score += 0.15;
        else notes.push(`delete: ${del ? `${s.items} items, total ${JSON.stringify(s.total)}, after reload ${s2.items}` : 'no elimina button in the Cinema item'}`);

        await b.shot(join(out, 'computer.png'));
        await b.size(390, 844, true);
        const p = (await ev(PHONE)) ?? {
            scrollWidth: 9999,
            smallTap: 0,
            fieldsOut: 0,
            fieldFont: 0,
        };
        await b.shot(join(out, 'phone.png'));
        let phone = 0.1;
        if (p.scrollWidth > 391) ((phone = 0), notes.push(`phone: wider than the screen (${p.scrollWidth}px)`));
        if (p.fieldsOut) ((phone = 0), notes.push('phone: form fields beyond the screen'));
        if (p.smallTap) ((phone -= 0.05), notes.push(`phone: ${p.smallTap} button(s) smaller than 32px`));
        if (p.fieldFont < 16) notes.push(`phone: fields at ${p.fieldFont}px (iOS zooms in under 16px)`);
        score += Math.max(0, phone);
        const errors = await b.consoleErrors();
        if (errors) ((score -= 0.1), notes.push(`${errors} console error(s)`));
    } finally {
        await b.close();
    }
    return { score: clamp(score), notes };
};
