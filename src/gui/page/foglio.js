// The sheet beside the conversation: the files Lumo changed, each with its preview and its differences,
// and the way back. The preview is another origin (src/gui/preview.ts): a new frame for every content.
import { $, $$, bottone, chiudiMoti, curva, durata, el, largo, muovi, pref, scheda, sposta, st, voce } from './comuni.js';
import { conta, nodiRighe } from './differenze.js';
import { inFondo, seguendo, ultimoChip } from './registro.js';
import { T } from './testi.js';

const app = $('.app');
const foglio = $('.foglio');
const registro = $('.registro');

/** Set by app.js. */
export const gancio = { annulla: () => {}, rifai: () => {}, misura: () => {} };

/** Lumo's pages run their scripts: the frame allows them, and they stay another origin. */
const SANDBOX = 'allow-scripts allow-same-origin allow-forms allow-modals allow-popups allow-popups-to-escape-sandbox allow-downloads';
/** Files a shown page may be made of: when one changes, the page is loaded again. */
const PARTI = /\.(css|m?js|cjs|json|svg|png|jpe?g|gif|webp|avif|ico|woff2?|ttf|otf|csv|txt|xml|wasm|mp4|webm|mp3|ogg|wav)$/i;

export const file = new Map();
let corrente = null;
/** A command changed files: undo does not reach those. */
let comandi = false;
let vista = 'anteprima';
let eraAperto = false;
let risorse = 0;
/** The person chose the file on show: what Lumo does next does not take its place. */
let scelto = false;
export const nuovoTurno = () => (scelto = false);
/** Files of the folder before those Lumo keeps elsewhere for its work, and what can be looked at before its parts. */
const peso = (f) => (f ? (/^([/\\]|[a-z]:)/i.test(f.name) ? 0 : 2) + (f.anteprima ? 1 : 0) : -1);
/** In the list a page comes before the pictures it is made of; what is on show follows `peso` alone. */
const ordine = (f) => peso(f) * 2 + (/\.html?$/i.test(f.name) ? 1 : 0);
/** Something was published: undo changes the folder only. */
export const pubblicato = () => {
    for (const f of file.values()) f.online = true;
    scriviUltima();
};

export const aperto = () => app.dataset.foglio === 'aperto';
export const copre = () => aperto() && !largo.matches;
const quanti = () => file.size;
// Nothing is remembered before what was remembered has been read back (the replay draws files into a closed sheet).
let ricordare = false;
const ricorda = () => ricordare && scheda.scrivi('lumo-foglio', { aperto: aperto(), corrente, vista, visti: [...file.values()].filter((f) => f.visto).map((f) => [f.path, f.versione]) });

/* ---------- the file lines, the button in the header, the list ---------- */
export function aggiornaFile() {
    for (const b of $$('.file', $('[data-turni]'))) {
        const f = file.get(b.dataset.path);
        if (!f) continue;
        const qui = aperto() && corrente === f.path;
        const stato = f.gone ? T.rimossoBreve : qui ? (largo.matches ? T.statoAccanto : T.statoAperto) : f.visto ? T.statoAperto : T.statoPronto;
        const s = $('.file__stato', b);
        if (s.textContent !== stato) s.textContent = stato;
        b.setAttribute('aria-expanded', String(qui));
    }
    const r = $('[data-riapri]');
    const nuovi = [...file.values()].filter((f) => !f.visto).length;
    r.hidden = !quanti() || aperto();
    r.classList.toggle('file-aperto--nuovo', nuovi > 0);
    const f = file.get(corrente);
    const nome = f?.name ?? '';
    $('[data-riapri-nome]').replaceChildren(quanti() > 1 ? T.quantiFile(quanti()) : nome, ...(nuovi ? [' ', el('span', 'file-aperto__segno', quanti() > 1 ? T.nuovi(nuovi) : T.cambiato)] : []));
    $('[data-foglio-nome]').textContent = quanti() > 1 ? T.cambiati(quanti()) : nome;
    $('[data-chiudi-nome]').textContent = quanti() > 1 ? T.chiudiFile : T.chiudiNome(nome);

    const l = $('[data-elenco]');
    const conFuoco = l.contains(document.activeElement) && document.activeElement.dataset.path;
    l.hidden = quanti() < 2;
    foglio.classList.toggle('foglio--elenco', quanti() > 1);
    $('ul', l).replaceChildren(
        ...[...file.values()].sort((x, y) => ordine(y) - ordine(x)).map((x) => {
            const b = bottone('scelta-file', el('span', 'scelta-file__nome', x.name), ' ', el('span', 'scelta-file__quante', x.gone ? T.rimossoBreve : conta(x, x.isNew)), ...(x.visto ? [] : [' ', el('span', 'scelta-file__nuovo', T.nuovo)]));
            b.dataset.path = x.path;
            if (x.path === corrente) b.setAttribute('aria-current', 'true');
            b.onclick = () => {
                scelto = true;
                mostraFile(x.path);
            };
            return el('li', '', b);
        })
    );
    if (conFuoco) $$('button', l).find((b) => b.dataset.path === conFuoco)?.focus({ preventScroll: true });
    mostraCorrente();
}
/** On a narrow window the files are one row that scrolls: the one on show is kept in sight. */
function mostraCorrente() {
    const ul = $('[data-elenco] ul');
    const c = $('[aria-current]', ul);
    if (!c || ul.scrollWidth <= ul.clientWidth) return;
    const a = c.getBoundingClientRect();
    const z = ul.getBoundingClientRect();
    // the beginning of its name, before all of it
    ul.scrollLeft += Math.min(a.left - z.left - 8, Math.max(0, a.right - z.right + 8));
}
new ResizeObserver(mostraCorrente).observe($('[data-elenco] ul'));

/* ---------- what the sheet shows ---------- */
export function mostraVista(v, tieni = true) {
    if (tieni) vista = v;
    const f = file.get(corrente);
    const senza = f && !f.anteprima;
    const r = senza ? 'differenze' : v;
    foglio.dataset.vista = r;
    foglio.dataset.senza = senza ? 'anteprima' : '';
    for (const t of $$('[role=tab]', foglio)) {
        const s = t.dataset.vista === r;
        t.setAttribute('aria-selected', String(s));
        t.tabIndex = s ? 0 : -1;
    }
    $('#t-anteprima').hidden = Boolean(senza); // a style sheet or a script has no preview
    ricorda();
}

/** What Lumo made runs only while the sheet is open: a page nobody opened must not run its scripts, nor one just closed
 *  go on playing. A new frame for every content: Chrome leaves blank one that changes page after being hidden. */
function riquadro(f) {
    const sezione = $('.vista--anteprima');
    let c = $('iframe', sezione);
    const chiave = aperto() && f && !f.gone && f.preview ? `${f.preview}|${f.versione}|${/\.html?$/i.test(f.path) ? risorse : 0}` : '';
    if (!chiave) return void c?.remove();
    if (c?.dataset.chiave === chiave) return;
    const n = el('iframe');
    n.setAttribute('sandbox', SANDBOX);
    // Chrome does not show a PDF in a sandboxed frame; a PDF runs no script of Lumo's and stays another origin.
    if (/\.pdf$/i.test(f.path)) n.removeAttribute('sandbox');
    n.title = T.anteprimaDi(f.name);
    n.dataset.chiave = chiave;
    n.src = f.preview;
    const dentro = document.activeElement === c;
    if (c) c.replaceWith(n);
    else sezione.prepend(n);
    if (dentro) n.focus({ preventScroll: true });
}

/** Under the last change, closed: everything that changed since the session began. */
function daInizio(f, nuovo) {
    const b = bottone('passo__riga', el('span', '', T.daInizio), el('span', 'passo__esito', conta(f, f.isNew)), el('span', 'passo__freccia', '▸'));
    b.lastChild.setAttribute('aria-hidden', 'true');
    b.setAttribute('aria-expanded', 'false');
    const tutte = el('div', `differenze${nuovo ? ' differenze--nuovo' : ''}`);
    tutte.hidden = true;
    b.onclick = () => {
        if (!tutte.childElementCount) tutte.append(...(f.diff.length ? nodiRighe(f.diff, nuovo) : [el('div', 'dif dif--tratto', T.nessunaDifferenza)]));
        tutte.hidden = !tutte.hidden;
        b.setAttribute('aria-expanded', String(!tutte.hidden));
    };
    return el('div', 'differenze__tutte', b, tutte);
}

function scriviFoglio(path) {
    const f = file.get(path);
    if (!f) return;
    const altro = corrente !== path || f.scritto !== f.versione;
    corrente = path;
    if (aperto()) f.visto = true;
    f.scritto = f.versione;
    if (altro || !$('[data-differenze]').childElementCount) {
        const d = $('[data-differenze]');
        // the last change first: it is the one just made, and the one Undo takes away
        const nuovo = f.isNew && !f.gone;
        const ora = f.last ?? f;
        d.replaceChildren(...(ora.diff.length ? nodiRighe(ora.diff, nuovo && !f.last) : [el('div', 'dif dif--tratto', ora.opaque ? T.senzaConfronto : T.nessunaDifferenza)]), ...(f.last ? [daInizio(f, nuovo)] : []));
        d.classList.toggle('differenze--nuovo', nuovo && !f.last);
        $('.vista--differenze').scrollTop = 0;
    }
    $('[data-conta]').textContent = conta(f.last ?? f, f.isNew && !f.last);
    riquadro(f);
    const vuoto = $('[data-vuoto]');
    vuoto.hidden = !f.gone;
    vuoto.textContent = f.gone ? (st.stato?.redo ? T.nonCe(f.name) : T.nonCePiu(f.name)) : '';
    const fuori = $('[data-fuori]');
    fuori.hidden = !f.preview || f.gone;
    // read aloud or listed among the links, the name says which file opens
    $('[data-fuori-file]').textContent = `: ${f.name}`;
    if (f.preview) fuori.href = f.preview;
    else fuori.removeAttribute('href');
    mostraVista(vista, false);
    aggiornaFile();
    scriviUltima();
}

export function mostraFile(path) {
    scriviFoglio(path);
    if (sposta()) $('.foglio__corpo').animate([{ opacity: 0.2 }, { opacity: 1 }], { duration: durata('--durata-media'), easing: curva('--curva-uscita') });
    voce(T.mostrato(file.get(path).name));
}

/* ---------- open and close ---------- */
const SFOGLIO = 'inset(0 0 0 0 round var(--raggio-foglio))';
const tempi = (d, c) => ({ duration: durata(d), easing: curva(c) });
/** Entering the sheet, the focus goes to the chosen tab, else to the button that closes it. */
const fuocoFoglio = () => (largo.matches ? [$('[role=tab][aria-selected=true]', foglio), $('.foglio__chiudi')] : [$('.foglio__indietro')]).find((e) => e.checkVisibility())?.focus();

/** The approved card leaves the conversation, grows to its place and the code becomes the page. */
export function apri(origine, { path = corrente, fuoco = true } = {}) {
    if (!file.has(path)) return;
    if (aperto()) return mostraFile(path);
    chiudiMoti();
    const da = origine?.r ?? origine?.getBoundingClientRect?.() ?? null;
    const prima = $('.banco').getBoundingClientRect();
    const comandi = $('.testata__comandi').getBoundingClientRect();
    foglio.hidden = foglio.inert = false;
    app.dataset.foglio = 'aperto';
    scriviFoglio(path);
    if (st.domande.size) gancio.misura();
    else inFondo();
    const vistaOra = foglio.dataset.vista;
    if (!largo.matches) $('.lato').inert = true;
    if (sposta()) {
        const a = foglio.getBoundingClientRect();
        const t = tempi('--durata-foglio', '--curva-foglio');
        if (da && da.width) {
            // a thread of page under the header from the first frame: a frame fully clipped is not drawn by Chrome until the end
            const alto = Math.max(da.height, $('.foglio__corpo').offsetTop + 8);
            muovi(
                foglio,
                [
                    { transform: `translate(${da.left - a.left}px, ${da.top - a.top}px)`, clipPath: `inset(0 ${Math.max(0, a.width - da.width)}px ${Math.max(0, a.height - alto)}px 0 round var(--raggio-foglio))` },
                    { transform: 'none', clipPath: SFOGLIO },
                ],
                t
            );
            const dif = $('.vista--differenze');
            if (vistaOra === 'anteprima' && origine.copia) {
                // the journey starts from the line being read in the card, also when the taller sheet could not scroll there
                const dentro = $('[data-differenze]');
                const riga = $$('.dif', dentro)[origine.riga];
                dentro.style.paddingBottom = 'var(--altezza-schermo)';
                if (riga) dif.scrollTop = riga.offsetTop - dif.offsetTop;
                // only after a yes: the approved code stays in view on the way and dissolves into the page
                muovi($('.vista--anteprima'), [{ opacity: 0 }, { opacity: 0, offset: 0.45 }, { opacity: 1 }], t);
                muovi(dif, [{ opacity: 1, visibility: 'visible' }, { opacity: 1, visibility: 'visible', offset: 0.6 }, { opacity: 0, visibility: 'visible' }], t, () => {
                    dentro.style.paddingBottom = '';
                    dif.scrollTop = 0;
                });
            }
        }
        if (largo.matches) {
            const dopo = $('.banco').getBoundingClientRect();
            const cd = $('.testata__comandi').getBoundingClientRect();
            const dx = prima.left - dopo.left;
            for (const e of [registro, $('.banco')]) muovi(e, [{ transform: `translateX(${dx}px)` }, { transform: 'none' }], t);
            muovi($('.testata__comandi'), [{ transform: `translateX(${comandi.right - cd.right}px)` }, { transform: 'none' }], t);
        }
    }
    // from the button in the header, which goes away, the focus enters the sheet; from the file line, which stays, it does not move
    if (fuoco && (!largo.matches || !origine?.isConnected || !origine.checkVisibility?.())) fuocoFoglio();
    voce(fuoco ? T.aperto(file.get(path).name) : T.apertoAccanto(file.get(path).name));
}

export function chiudi({ fuoco = true } = {}) {
    if (!aperto()) return;
    chiudiMoti();
    const resta = !seguendo(); // who is reading further up stays there
    const era = foglio.contains(document.activeElement);
    const prima = $('.banco').getBoundingClientRect();
    const comandi = $('.testata__comandi').getBoundingClientRect();
    const a = foglio.getBoundingClientRect();
    const eraLargo = largo.matches;
    const fine = () => {
        foglio.hidden = foglio.inert = true;
        riquadro();
        foglio.classList.remove('foglio--parte');
        foglio.style.cssText = '';
    };
    foglio.style.cssText = `position:fixed;left:${a.left}px;top:${a.top}px;width:${a.width}px;height:${a.height}px;margin:0`;
    foglio.classList.add('foglio--parte');
    app.dataset.foglio = 'chiuso';
    $('.lato').inert = false;
    aggiornaFile();
    ricorda();
    if (st.domande.size) gancio.misura();
    else if (!resta) inFondo();
    const f = ultimoChip(corrente);
    const v = f?.getBoundingClientRect();
    const z = registro.getBoundingClientRect();
    const inVista = v && v.width && v.bottom > z.top + 40 && v.top < z.bottom - 40;
    const casa = inVista ? v : $('[data-riapri]').getBoundingClientRect();
    if (sposta()) {
        const t = tempi('--durata-foglio-uscita', '--curva-foglio');
        if (eraLargo) {
            const dopo = $('.banco').getBoundingClientRect();
            const cd = $('.testata__comandi').getBoundingClientRect();
            const dx = prima.left - dopo.left;
            for (const e of [registro, $('.banco')]) muovi(e, [{ transform: `translateX(${dx}px)` }, { transform: 'none' }], t);
            muovi($('.testata__comandi'), [{ transform: `translateX(${comandi.right - cd.right}px)` }, { transform: 'none' }], t);
        }
        muovi(
            foglio,
            [
                { transform: 'none', clipPath: SFOGLIO, opacity: 1 },
                { opacity: 1, offset: 0.65 },
                { transform: `translate(${casa.left - a.left}px, ${casa.top - a.top}px)`, clipPath: `inset(0 ${Math.max(0, a.width - casa.width)}px ${Math.max(0, a.height - casa.height)}px 0 round var(--raggio-comando))`, opacity: 0 },
            ],
            t,
            fine
        );
    } else fine();
    if (fuoco && (era || document.activeElement === document.body)) (inVista ? f : $('[data-riapri]')).focus({ preventScroll: true }); // always on something in view
    voce(quanti() > 1 ? T.chiusiFile : T.chiuso(file.get(corrente)?.name ?? ''));
}

export function chip(b) {
    scelto = true;
    const path = b.dataset.path;
    if (!aperto()) apri(b, { path });
    else if (corrente === path) chiudi();
    else mostraFile(path);
}

/** A change with the sheet already open: the approved card joins it, and the view stays the one chosen. */
function versoFoglio(origine, nuove) {
    const cambiate = $$('.differenze .dif--piu, .differenze .dif--meno', foglio).filter((r) => nuove.has(r.querySelector('.dif__testo').lastChild.textContent));
    if (nuove.size && cambiate.length < 60) {
        for (const r of cambiate) r.classList.add('dif--appena');
        setTimeout(() => cambiate.forEach((r) => r.classList.remove('dif--appena')), durata('--durata-traccia'));
    }
    if (!sposta()) return;
    const t = tempi('--durata-foglio-uscita', '--curva-foglio');
    const m = $('.foglio__corpo').getBoundingClientRect();
    muovi($('.foglio__corpo'), [{ opacity: 0.2 }, { opacity: 0.2, offset: 0.4 }, { opacity: 1 }], t);
    if (!origine?.copia) return;
    const c = origine.copia;
    c.classList.add('scheda--viaggia');
    c.setAttribute('aria-hidden', 'true');
    c.inert = true;
    c.style.cssText = `left:${origine.r.left}px;top:${origine.r.top}px;width:${origine.r.width}px;height:${origine.r.height}px`;
    document.body.append(c);
    $('.scheda__corpo', c).scrollTop = origine.su;
    muovi(c, [{ transform: 'none', opacity: 1 }, { opacity: 1, offset: 0.6 }, { transform: `translate(${m.left - origine.r.left}px, ${m.top - origine.r.top}px)`, opacity: 0 }], t, () => c.remove());
}

/** A file event. `chip`: its line in the transcript; `origine`: the card just approved; `chiesto`: the person said yes to it. */
export function arriva(e, { chip: linea, origine, chiesto } = {}) {
    const prima = file.get(e.file.path);
    const f = { ...e.file, online: prima?.online, versione: (prima?.versione ?? 0) + 1, visto: false };
    // Undone, a new file has no difference left: show what was taken away.
    if (f.gone && !f.diff.length && prima?.diff.length) {
        f.diff = prima.diff.filter((l) => l.startsWith('+')).map((l) => `-${l.slice(1)}`);
        f.removed = f.diff.length;
        f.added = 0;
    }
    f.anteprima = Boolean(f.preview) || (f.gone && Boolean(prima?.anteprima));
    if (PARTI.test(f.path)) risorse++;
    const prime = new Set(prima?.diff ?? []);
    const nuove = new Set(prima ? f.diff.filter((l) => /^[+-]/.test(l) && !prime.has(l)).map((l) => l.slice(1) || ' ') : []);
    file.set(f.path, f);
    if (linea) aggiornaFile();

    if (e.why === 'earlier') {
        f.visto = true;
        corrente ??= f.path;
        scriviFoglio(corrente);
        return;
    }
    const tornato = e.why === 'undo' || e.why === 'redo';
    if (tornato) f.visto = true;
    if (e.why === 'review') {
        if (corrente === f.path || !corrente) scriviFoglio(f.path);
        else aggiornaFile();
        return;
    }
    if (e.why === 'command') comandi = true;
    if (aperto()) {
        // The sheet goes to another file only after a yes: with «always», auto-edit and yolo it is marked in the list.
        if (chiesto || tornato || f.path === corrente || quanti() < 2 || (!scelto && peso(f) > peso(file.get(corrente)))) {
            scriviFoglio(f.path);
            versoFoglio(origine, nuove);
            if (!tornato) voce(T.mostratoAccanto(f.name));
        } else {
            scriviFoglio(corrente);
            aggiornaFile();
        }
        return;
    }
    if (!corrente || chiesto || tornato || (!scelto && peso(f) >= peso(file.get(corrente)))) scriviFoglio(f.path);
    else aggiornaFile();
    if (st.replica || tornato || corrente !== f.path) return;
    if (pref.apertura !== 'no' && largo.matches) return apri(origine ?? linea, { path: f.path, fuoco: false });
    voce(T.pronto(f.name));
}

/** The state changed: what can be undone, and what the gone file can say. */
export function stato() {
    scriviUltima();
    const f = file.get(corrente);
    if (f?.gone) $('[data-vuoto]').textContent = st.stato?.redo ? T.nonCe(f.name) : T.nonCePiu(f.name);
}

/* ---------- undo: says first what it takes away, and it can be had back ---------- */
export function scriviUltima(errore = '') {
    const u = $('[data-ultima]');
    const c = st.stato?.undo;
    const r = st.stato?.redo;
    // While Lumo works the server offers no undo: the line stays and says when, so the preview does not change height.
    u.hidden = !c && !r && !(st.lavora && file.size);
    if (u.hidden) return u.replaceChildren();
    if (st.lavora) return u.replaceChildren(el('p', '', T.annullaDopo));
    const conFuoco = u.contains(document.activeElement);
    // published before: undoing here does not touch what is online
    const online = [...file.values()].some((f) => f.online && f.name === (r ?? c).name);
    const b = (testo, fai) => {
        const x = bottone('bordato', testo);
        x.onclick = fai;
        return x;
    };
    // after an undo, in the same place there is the way to have the file back: a second click takes nothing more
    u.replaceChildren(
        ...(r ? [b(r.creates ? T.rimettiFile(r.name) : T.rimettiModifica(r.name), gancio.rifai)] : []),
        ...(c ? [b(c.removes ? T.annullaRimuove(c.name) : T.annullaModifica(c.name), gancio.annulla)] : []),
        el('p', '', errore || (r ? (online ? T.annullatoOnline : T.annullato) : online ? T.ultimaOnline : comandi ? T.ultimaComandi : T.ultima))
    );
    if (conFuoco) $('button', u)?.focus({ preventScroll: true });
}

/** After a reload the sheet is as the person left it. */
export function ripristina() {
    const s = scheda.leggi('lumo-foglio');
    ricordare = true;
    if (!s) return;
    if (s.vista) vista = s.vista;
    for (const [path, versione] of s.visti ?? []) if (file.get(path)?.versione === versione) file.get(path).visto = true;
    if (s.corrente && file.has(s.corrente)) {
        file.get(s.corrente).visto = true;
        scriviFoglio(s.corrente);
        if (s.aperto) apri(null, { fuoco: false });
    } else aggiornaFile();
}

/** A sheet closed with work inside is drawn but unseen: after a replay it must exist to be opened. */
export function fineReplica() {
    if (file.size) scriviFoglio(corrente ?? [...file.keys()].at(-1));
}

/* ---------- gestures ---------- */
for (const b of $$('[data-chiudi]')) b.onclick = () => chiudi();
$('[data-riapri]').onclick = (e) => apri(e.currentTarget);
const linguette = $$('[role=tab]', foglio);
const vive = () => linguette.filter((t) => !t.hidden);
for (const t of linguette) {
    t.onclick = () => mostraVista(t.dataset.vista);
    t.onkeydown = (e) => {
        const n = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
        if (!n) return;
        e.preventDefault();
        const v = vive();
        const s = v[(v.indexOf(t) + n + v.length) % v.length];
        mostraVista(s.dataset.vista);
        s.focus();
    };
}
$('[data-fuori]').addEventListener('click', () => voce(T.nuovaSchedaNota));
// Focus inside the preview cannot be seen from outside: read it from the window and draw it on the edge.
const dentroAnteprima = () =>
    setTimeout(() => {
        const c = $('.vista--anteprima iframe');
        const dentro = Boolean(c) && document.activeElement === c;
        $('.vista--anteprima').classList.toggle('vista--dentro', dentro);
        if (dentro) c.scrollIntoView({ block: 'nearest' });
    });
for (const evento of ['blur', 'focus', 'focusin']) addEventListener(evento, dentroAnteprima);
// Below two columns the sheet does not cover the conversation by itself: it withdraws, and comes back if the window widens.
largo.addEventListener('change', () => {
    const era = st.replica;
    st.replica = true;
    if (!largo.matches && aperto()) {
        chiudi();
        eraAperto = true;
    } else if (largo.matches) {
        if (aperto()) $('.lato').inert = false;
        else if (eraAperto && quanti()) apri(null, { fuoco: false });
        eraAperto = false;
    }
    st.replica = era;
    aggiornaFile();
});
