// Small pieces every part of the page uses: nodes, the one state, preferences, announcements, movement.
import { T } from './testi.js';

export const $ = (s, r = document) => r.querySelector(s);
export const $$ = (s, r = document) => [...r.querySelectorAll(s)];
export const radice = document.documentElement;

export const largo = matchMedia('(min-width: 72rem)');
export const basso = matchMedia('(max-height: 35rem), (max-width: 30rem)');
export const ridotto = matchMedia('(prefers-reduced-motion: reduce)');
export const dito = matchMedia('(pointer: coarse)');

const leggi = (chiave) => {
    try {
        return JSON.parse(sessionStorage.getItem(chiave) || 'null');
    } catch {
        return null;
    }
};
const scrivi = (chiave, valore) => {
    try {
        sessionStorage.setItem(chiave, JSON.stringify(valore));
    } catch {
        /* storage off or full: the window goes on without remembering */
    }
};
/** What outlives a reload of this tab: the key, what was seen, the draft, the sheet. */
export const scheda = { leggi, scrivi };
/** The choices of View: lumo-cli keeps them (they outlive this window), app.js sends them. */
export const pref = { ...window.lumoVista };

/** The one state of the window, rebuilt from the events. */
export const st = {
    chiave: null,
    /** The last state lumo-cli sent. */
    stato: null,
    /** True while the events being applied happened before this page was looking: no movement, nothing announced. */
    replica: true,
    /** Number of the event being applied. */
    n: 0,
    /** When it happened. */
    quando: 0,
    lavora: false,
    /** Open questions by id, oldest first. */
    domande: new Map(),
};

export const el = (tag, cls, ...figli) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    e.append(...figli.filter((f) => f !== null && f !== undefined && f !== false));
    return e;
};
export const bottone = (cls, ...figli) => {
    const b = el('button', cls, ...figli);
    b.type = 'button';
    return b;
};
export const icona = (nome) => {
    const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    const u = document.createElementNS('http://www.w3.org/2000/svg', 'use');
    s.setAttribute('class', 'icona');
    s.setAttribute('aria-hidden', 'true');
    u.setAttribute('href', `#${nome}`);
    s.append(u);
    return s;
};
export const lettori = (t) => el('span', 'solo-lettori', t);
export const segno = (t, cls = '') => {
    const s = el('span', `segno ${cls}`, t);
    s.setAttribute('aria-hidden', 'true');
    return s;
};

/** A paragraph of testi.js: strings, { b } strong, { k } a key, { c } code. */
export const componi = (parti) =>
    [parti].flat().map((p) => (typeof p === 'string' ? p : p.b !== undefined ? el('b', '', p.b) : p.k !== undefined ? el('kbd', '', p.k) : el('code', '', p.c)));

/** Put the texts where the page names them: data-t (content), data-t-label, data-t-title, data-t-placeholder. */
export function testi(radiceNodi = document) {
    const di = (nome) => nome.split('.').reduce((o, k) => o?.[k], T);
    for (const e of $$('[data-t]', radiceNodi)) {
        const v = di(e.dataset.t);
        if (typeof v === 'string') e.textContent = v;
        else if (Array.isArray(v)) e.replaceChildren(...componi(v));
    }
    for (const [dato, attributo] of [['tLabel', 'aria-label'], ['tTitle', 'title'], ['tPlaceholder', 'placeholder']]) {
        for (const e of $$(`[data-${dato.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`)}]`, radiceNodi)) e.setAttribute(attributo, di(e.dataset[dato]));
    }
}

/** Say it to screen readers. Nothing that happened before the page was looking is said. */
let attesaVoce = [];
let voceInCorso = 0;
export function voce(t) {
    if (st.replica || !t) return;
    const v = $('[data-voce]');
    // Several facts in the same instant are read together: the last one alone would hide the others.
    attesaVoce.push(t);
    v.textContent = '';
    clearTimeout(voceInCorso);
    voceInCorso = setTimeout(() => {
        v.textContent = attesaVoce.join(' ');
        attesaVoce = [];
    }, 60);
}

export const sposta = () => !st.replica && !document.hidden && radice.dataset.moto !== 'no' && !ridotto.matches;
export const curva = (n) => getComputedStyle(radice).getPropertyValue(n).trim();
export const durata = (n) => parseFloat(curva(n)) || 0;

/** A movement cut short is removed at once and what had to follow it happens before the next one. */
const inMoto = new Map();
export const chiudiMoti = () => {
    const m = [...inMoto];
    inMoto.clear();
    m.forEach(([a, dopo]) => {
        a.cancel();
        dopo?.();
    });
};
export const muovi = (e, fotogrammi, opzioni, dopo) => {
    const a = e.animate(fotogrammi, { fill: 'both', ...opzioni });
    inMoto.set(a, dopo);
    a.finished.then(
        () => {
            if (inMoto.delete(a)) {
                a.cancel();
                dopo?.();
            }
        },
        () => {}
    );
};
export const entra = (e) => {
    if (sposta()) e.animate([{ opacity: 0, transform: 'translateY(0.25rem)' }, { opacity: 1, transform: 'none' }], { duration: durata('--durata-breve'), easing: curva('--curva-entrata') });
};
