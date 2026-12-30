// Lumo's Markdown drawn as nodes. Text never becomes markup: every character goes in as a text node, links only
// with http, https or mailto, images as links (nothing is loaded from elsewhere).
import { T } from './testi.js';

const nodo = (tag, cls) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    return e;
};

const SICURI = new Set(['http:', 'https:', 'mailto:']);
/** The address if it may be followed, else undefined. Relative addresses would point into this window: refused. */
export function indirizzo(t) {
    try {
        const u = new URL(t.trim());
        return SICURI.has(u.protocol) ? u.href : undefined;
    } catch {
        return undefined;
    }
}

function collegamento(href, figli) {
    const a = nodo('a');
    a.href = href;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    a.append(...figli);
    return a;
}

// ---- inside a line ---------------------------------------------------------------------------------

const PUNTEGGIATURA = /[!-/:-@[-`{-~\p{P}]/u;
const SPAZIO = /\s/;

/** The position of the `]` or `)` that closes the one opened just before `i`, or -1. */
function chiusura(t, i, apre, chiude) {
    let livello = 1;
    for (; i < t.length; i++) {
        if (t[i] === '\\') i++;
        else if (t[i] === '`') {
            const n = /^`+/.exec(t.slice(i))[0].length;
            const f = t.indexOf('`'.repeat(n), i + n);
            i = f < 0 ? i + n - 1 : f + n - 1;
        } else if (t[i] === apre) livello++;
        else if (t[i] === chiude && !--livello) return i;
        else if (t[i] === '\n' && apre === '(') return -1;
    }
    return -1;
}

/** Where a run of `c` of at least `n` can close emphasis, after `da`. */
function chiudeEnfasi(t, da, c, n) {
    for (let i = da; i < t.length; i++) {
        if (t[i] === '\\') {
            i++;
            continue;
        }
        if (t[i] === '`') {
            const q = /^`+/.exec(t.slice(i))[0].length;
            const f = t.indexOf('`'.repeat(q), i + q);
            i = (f < 0 ? i + q : f + q) - 1;
            continue;
        }
        if (t[i] !== c) continue;
        let k = 1;
        while (t[i + k] === c) k++;
        const prima = t[i - 1];
        const dopo = t[i + k] ?? ' ';
        const destra = i > da && !SPAZIO.test(prima) && !(c === '_' && !SPAZIO.test(dopo) && !PUNTEGGIATURA.test(dopo));
        // a run of 1 must not be taken from a `**` that belongs to the inside
        if (destra && k >= n && !(n === 1 && k === 2)) return i + k - n;
        i += k - 1;
    }
    return -1;
}

export function inRiga(t, profondita = 0) {
    const fuori = [];
    let testo = '';
    const sputa = () => {
        if (testo) fuori.push(document.createTextNode(testo));
        testo = '';
    };
    const metti = (e) => {
        sputa();
        fuori.push(e);
    };
    for (let i = 0; i < t.length; ) {
        const c = t[i];
        if (c === '\\' && i + 1 < t.length && (PUNTEGGIATURA.test(t[i + 1]) || t[i + 1] === '\n')) {
            if (t[i + 1] === '\n') metti(nodo('br'));
            else testo += t[i + 1];
            i += 2;
            continue;
        }
        if (c === '\n') {
            testo = testo.replace(/ +$/, '');
            metti(nodo('br'));
            i++;
            continue;
        }
        if (c === '`') {
            const q = /^`+/.exec(t.slice(i))[0].length;
            let f = i + q;
            for (;;) {
                f = t.indexOf('`'.repeat(q), f);
                if (f < 0 || (t[f + q] !== '`' && t[f - 1] !== '`')) break;
                f += 1;
            }
            if (f >= 0) {
                const e = nodo('code');
                let d = t.slice(i + q, f).replace(/\n/g, ' ');
                if (d.length > 2 && d.startsWith(' ') && d.endsWith(' ') && d.trim()) d = d.slice(1, -1);
                e.textContent = d;
                metti(e);
                i = f + q;
                continue;
            }
            testo += '`'.repeat(q);
            i += q;
            continue;
        }
        if (profondita < 8 && (c === '[' || (c === '!' && t[i + 1] === '['))) {
            const immagine = c === '!';
            const apre = i + (immagine ? 2 : 1);
            const f = chiusura(t, apre, '[', ']');
            if (f >= 0 && t[f + 1] === '(') {
                const g = chiusura(t, f + 2, '(', ')');
                if (g >= 0) {
                    const dentro = t.slice(f + 2, g).trim();
                    const url = indirizzo((/^<([^>]*)>/.exec(dentro)?.[1] ?? dentro.split(/\s+["']/)[0]).trim());
                    const etichetta = t.slice(apre, f);
                    if (url) metti(collegamento(url, etichetta ? inRiga(etichetta, profondita + 1) : [url]));
                    else testo += t.slice(i, g + 1); // an address that may not be followed stays as written
                    i = g + 1;
                    continue;
                }
            }
            testo += immagine ? '![' : '[';
            i = apre;
            continue;
        }
        if (c === '<') {
            const m = /^<((?:https?:\/\/|mailto:)[^\s<>]+)>/i.exec(t.slice(i));
            const url = m && indirizzo(m[1]);
            if (url) {
                metti(collegamento(url, [m[1]]));
                i += m[0].length;
                continue;
            }
        }
        if ((c === 'h' || c === 'H') && !/[\w/]/.test(t[i - 1] ?? '')) {
            const m = /^https?:\/\/[^\s<>`"]+/i.exec(t.slice(i));
            if (m) {
                let s = m[0].replace(/[.,;:!?'"*_~]+$/, '');
                while (/[)\]]$/.test(s) && (s.match(/[([]/g)?.length ?? 0) < (s.match(/[)\]]/g)?.length ?? 0)) s = s.slice(0, -1);
                const url = indirizzo(s);
                if (url) {
                    metti(collegamento(url, [s]));
                    i += s.length;
                    continue;
                }
            }
        }
        if (profondita < 8 && (c === '*' || c === '_' || c === '~')) {
            let k = 1;
            while (t[i + k] === c) k++;
            const prima = t[i - 1] ?? ' ';
            const dopo = t[i + k] ?? ' ';
            const sinistra = !SPAZIO.test(dopo) && !(c === '_' && /[\p{L}\p{N}]/u.test(prima));
            const n = c === '~' ? 2 : Math.min(k, 3);
            if (sinistra && k >= n && (c !== '~' || k === 2)) {
                const f = chiudeEnfasi(t, i + n, c, n);
                if (f > i + n - 1) {
                    const dentro = inRiga(t.slice(i + n, f), profondita + 1);
                    let e;
                    if (c === '~') {
                        e = nodo('del');
                        e.append(...dentro);
                    } else if (n === 1) {
                        e = nodo('em');
                        e.append(...dentro);
                    } else {
                        e = nodo('strong');
                        if (n === 3) {
                            const em = nodo('em');
                            em.append(...dentro);
                            e.append(em);
                        } else e.append(...dentro);
                    }
                    metti(e);
                    i = f + n;
                    continue;
                }
            }
            testo += c.repeat(k);
            i += k;
            continue;
        }
        testo += c;
        i++;
    }
    sputa();
    return fuori;
}

// ---- blocks ------------------------------------------------------------------------------------------

const RECINTO = /^( {0,3})(`{3,}|~{3,})\s*([^`]*)$/;
const TITOLO = /^ {0,3}(#{1,6})(?:\s+|$)(.*?)(?:\s+#+)?\s*$/;
const RIGA = /^ {0,3}([-*_])(?:\s*\1){2,}\s*$/;
const CITA = /^ {0,3}>/;
const VOCE = /^( {0,9})([-*+]|\d{1,9}[.)])(\s+|$)(.*)$/;
const SEPARA = /^\s*\|?\s*:?-+:?\s*(\|\s*:?-+:?\s*)*\|?\s*$/;

const celle = (r) => {
    const out = [''];
    const t = r.trim().replace(/^\|/, '').replace(/\|$/, '');
    for (let i = 0; i < t.length; i++) {
        if (t[i] === '\\' && t[i + 1] === '|') {
            out[out.length - 1] += '|';
            i++;
        } else if (t[i] === '|') out.push('');
        else out[out.length - 1] += t[i];
    }
    return out.map((c) => c.trim());
};

const interrompe = (r) => RECINTO.test(r) || TITOLO.test(r) || RIGA.test(r) || CITA.test(r) || (VOCE.test(r) && /^ {0,3}([-*+]|1[.)])\s+\S/.test(r));

function blocchi(righe, profondita) {
    const out = [];
    let i = 0;
    while (i < righe.length) {
        const r = righe[i];
        if (!r.trim()) {
            i++;
            continue;
        }
        let m;
        if ((m = RECINTO.exec(r))) {
            const [, rientro, recinto] = m;
            const dentro = [];
            const fine = new RegExp(`^ {0,3}${recinto[0]}{${recinto.length},}\\s*$`);
            for (i++; i < righe.length && !fine.test(righe[i]); i++) dentro.push(righe[i].replace(new RegExp(`^ {0,${rientro.length}}`), ''));
            i++;
            out.push(codice(dentro.join('\n')));
            continue;
        }
        if ((m = TITOLO.exec(r))) {
            // the page's headings are the folder (1) and what the person asked (2): Lumo's start at 3
            const h = nodo(`h${Math.min(6, m[1].length + 2)}`);
            h.append(...inRiga(m[2]));
            out.push(h);
            i++;
            continue;
        }
        if (RIGA.test(r)) {
            out.push(nodo('hr'));
            i++;
            continue;
        }
        if (CITA.test(r) && profondita < 8) {
            const dentro = [];
            for (; i < righe.length && righe[i].trim() && (CITA.test(righe[i]) || !interrompe(righe[i])); i++) dentro.push(righe[i].replace(/^ {0,3}> ?/, ''));
            const q = nodo('blockquote');
            q.append(...blocchi(dentro, profondita + 1));
            out.push(q);
            continue;
        }
        if ((m = VOCE.exec(r)) && profondita < 8) {
            const ordinata = /\d/.test(m[2]);
            const lista = nodo(ordinata ? 'ol' : 'ul');
            if (ordinata && parseInt(m[2], 10) !== 1) lista.start = parseInt(m[2], 10);
            const base = m[1].length;
            const voci = [];
            let larga = false;
            let vuota = false;
            while (i < righe.length) {
                const v = VOCE.exec(righe[i]);
                if (v && v[1].length >= base && v[1].length < base + 2 && /\d/.test(v[2]) === ordinata) {
                    if (vuota) larga = true;
                    voci.push({ dentro: [v[4]], rientro: v[1].length + v[2].length + Math.min(v[3].length, 4) || 2 });
                    vuota = false;
                    i++;
                    continue;
                }
                const s = righe[i];
                if (!s.trim()) {
                    vuota = true;
                    i++;
                    continue;
                }
                const spazi = /^ */.exec(s)[0].length;
                const ultima = voci.at(-1);
                if (spazi >= Math.min(ultima.rientro, base + 2)) {
                    if (vuota) {
                        ultima.dentro.push('');
                        larga = true;
                    }
                    ultima.dentro.push(s.slice(Math.min(spazi, ultima.rientro)));
                } else if (!vuota && !interrompe(s) && !v) ultima.dentro.push(s.trim());
                else break;
                vuota = false;
                i++;
            }
            for (const v of voci) {
                const li = nodo('li');
                const fatto = /^\[([ xX])\]\s+/.exec(v.dentro[0]);
                if (fatto) {
                    v.dentro[0] = `${fatto[1] === ' ' ? '☐' : '☑'} ${v.dentro[0].slice(fatto[0].length)}`;
                    li.className = 'voce-fatto';
                }
                const figli = blocchi(v.dentro, profondita + 1);
                if (!larga) for (const f of figli.splice(0)) figli.push(...(f.nodeName === 'P' ? f.childNodes : [f]));
                li.append(...figli);
                lista.append(li);
            }
            out.push(lista);
            continue;
        }
        if (r.includes('|') && i + 1 < righe.length && SEPARA.test(righe[i + 1]) && righe[i + 1].includes('-') && celle(r).length === celle(righe[i + 1]).length) {
            const testa = celle(r);
            const allinea = celle(righe[i + 1]).map((c) => (c.startsWith(':') && c.endsWith(':') ? 'centro' : c.endsWith(':') ? 'destra' : ''));
            const tabella = nodo('table');
            const riga = (valori, tag) => {
                const tr = nodo('tr');
                testa.forEach((_, k) => {
                    const c = nodo(tag, allinea[k]);
                    if (tag === 'th') c.scope = 'col';
                    c.append(...inRiga(valori[k] ?? ''));
                    tr.append(c);
                });
                return tr;
            };
            const su = nodo('thead');
            su.append(riga(testa, 'th'));
            const giu = nodo('tbody');
            for (i += 2; i < righe.length && righe[i].trim() && righe[i].includes('|'); i++) giu.append(riga(celle(righe[i]), 'td'));
            tabella.append(su, giu);
            const scorre = nodo('div', 'tabella');
            scorre.tabIndex = 0;
            scorre.setAttribute('role', 'region');
            scorre.setAttribute('aria-label', T.tabella);
            scorre.append(tabella);
            out.push(scorre);
            continue;
        }
        if (/^ {4}/.test(r)) {
            const dentro = [];
            for (; i < righe.length && (/^ {4}/.test(righe[i]) || !righe[i].trim()); i++) dentro.push(righe[i].slice(4));
            out.push(codice(dentro.join('\n').replace(/\s+$/, '')));
            continue;
        }
        const p = [r.trim()];
        for (i++; i < righe.length && righe[i].trim() && !interrompe(righe[i]) && !(righe[i].includes('|') && i + 1 < righe.length && SEPARA.test(righe[i + 1])); i++) p.push(righe[i].replace(/^\s+/, ''));
        const par = nodo('p');
        par.append(...inRiga(p.join('\n').replace(/\s+$/, '')));
        out.push(par);
    }
    return out;
}

function codice(testo) {
    const pre = nodo('pre', 'codice');
    const c = nodo('code');
    c.textContent = testo;
    pre.append(c);
    return pre;
}

/** The nodes of a whole reply. */
export const markdown = (testo) => blocchi(testo.replace(/\r\n?/g, '\n').replace(/\t/g, '    ').split('\n'), 0);
