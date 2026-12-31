// The window of lumo-cli: connects, applies the events, and holds the message field, the menus and the keys.
// What the transcript and the sheet show is in registro.js and foglio.js; every text is in testi.js.
import { faccia, lavoro, riposa, segnaInizio, umore } from './banco.js';
import { apriCodice, ascolta, comando, Rifiutato } from './collegamento.js';
import { $, $$, basso, bottone, chiudiMoti, componi, curva, dito, durata, el, icona, lettori, muovi, pref, radice, scheda, segno, sposta, st, testi, voce } from './comuni.js';
import * as foglio from './foglio.js';
import * as registro from './registro.js';
import { T } from './testi.js';

const app = $('.app');
const campo = $('#messaggio');
const modulo = $('[data-campo]');
const corpoRegistro = $('.registro');

testi();
$('[data-tasti]').append(...T.tasti.flatMap(([tasti, dice]) => [el('dt', '', ...componi(tasti)), el('dd', '', ...componi(dice))]));

/* ====================================================================== the folder, the state ===== */
let attesaTitolo = '';
function titolo() {
    const d = [...st.domande.values()][0];
    const cartella = st.stato?.folder ?? d?.ask.folder ?? '';
    const t = !d ? T.titolo(cartella) : d.kind === 'approval' ? T.titoloPermesso(cartella) : T.titoloDomanda(cartella);
    if (t !== attesaTitolo) document.title = attesaTitolo = t;
}

const barra = (n) => {
    const pieni = Math.max(1, Math.round(n / 10));
    return [el('span', 'barra__piena', '▰'.repeat(pieni)), '▱'.repeat(10 - pieni)];
};
const finestra = (n) => (n >= 1000 ? `${Math.round(n / 1000)}k` : String(n));
const categoria = (s) => (s.served.includes('lite') ? 'lite' : 'max');

/** A group of radio buttons with their explanation, rebuilt only when the choices change. */
function scelte(dove, nome, valori, spiega, scelto) {
    if (dove.dataset.valori !== valori.join('|')) {
        dove.dataset.valori = valori.join('|');
        dove.replaceChildren(
            ...valori.map((v) => {
                const i = el('input');
                i.type = 'radio';
                i.name = nome;
                i.value = v;
                return el('label', `scelta${spiega[v] ? '' : ' scelta--corta'}`, i, el('span', '', el('b', '', v), spiega[v] ?? null));
            })
        );
    }
    for (const i of $$('input', dove)) i.checked = i.value === scelto;
}

/** Where lumo-cli works. The trust question brings it before the first state. */
function luogo({ folder, cwd }) {
    $('[data-cartella]').textContent = folder;
    // a long path goes to a new line at its slashes
    $('[data-percorso]').replaceChildren(...cwd.split(/(?<=[\\/])/).flatMap((p) => [p, el('wbr')]));
}

function scriviStato(s) {
    const prima = st.stato;
    st.stato = s;
    app.dataset.pronto = '';
    const versione = $('[data-versione]'); // gone once the folder takes its place in the header
    if (versione) versione.textContent = s.version;
    luogo(s);
    titolo();

    $('[data-modello]').textContent = s.model === 'auto' ? T.modelloAuto(s.served) : s.model;
    $('[data-sforzo]').textContent = s.thinking ? T.sforzo(s.effort) : T.senzaRagionare;
    requestAnimationFrame(adattaSforzo); // once the numbers beside it are written too
    $('[data-modo]').textContent = s.mode;
    const yolo = s.mode === 'yolo';
    $('[data-modo-segno]').hidden = $('[data-modo-dice]').hidden = !yolo;
    $('[popovertarget=pop-modo]').classList.toggle('stato--senza', yolo);

    const noto = s.context !== undefined;
    const percento = noto ? Math.min(100, Math.round(s.context * 100)) : 0;
    const resto = s.apiKey ? undefined : s.remaining?.[categoria(s)];
    $('[data-contesto]').textContent = noto ? `${percento}%` : '';
    $('[data-contesto-parola]').hidden = $('.stato [data-barra]').hidden = !noto;
    $('[data-contesto-parola]').classList.toggle('stato__contesto--noto', noto);
    $('.stato [data-barra]').style.setProperty('--contesto', `${percento}%`);
    $('[data-quota]').textContent = s.apiKey ? T.crediti : resto !== undefined ? T.restano(resto) : noto ? '' : T.usoApri;
    $('[data-quota]').classList.toggle('stato__quota--sola', !noto);

    $('[data-barra-tacche]').replaceChildren(...(noto ? barra(percento) : []));
    $('[data-contesto-pieno]').textContent = noto ? T.contestoDi(`${percento}%`, s.contextWindow ? finestra(s.contextWindow) : '—') : T.contestoIgnoto;
    const righe = s.apiKey ? [] : [['lumo-max', s.remaining?.max], ['lumo-lite', s.remaining?.lite], [T.immagini, s.remaining?.images]].filter(([, n]) => n !== undefined);
    $('[data-restanti]').replaceChildren(...righe.flatMap(([nome, n]) => [el('dt', '', nome), el('dd', '', String(n))]));
    $('[data-restanti-titolo]').hidden = s.apiKey;
    $('[data-restanti-nota]').textContent = [s.apiKey ? T.aCrediti : righe.length ? T.ogniPasso : T.restantiIgnoti, s.provider ? T.fornitore(s.provider) : ''].filter(Boolean).join(' ');

    scelte($('[data-scelte-modello]'), 'modello', s.models, T.modelli, s.model);
    scelte($('[data-scelte-sforzo]'), 'sforzo', s.efforts, T.sforzi, s.effort);
    for (const i of $$('[data-scelte-sforzo] input')) i.disabled = !s.thinking; // without thinking the effort changes nothing
    $('[name=ragiona]').checked = s.thinking;
    scelte($('[data-scelte-modo]'), 'modo', s.modes, T.modi, s.mode);
    $('[data-promessa]').textContent = T.promessa[s.mode] ?? '';
    $('[name=avvio]').checked = s.prefs.alwaysOpen;
    const nota = $('[data-nota-avvio]');
    nota.replaceChildren(...componi(s.prefs.alwaysOpen ? T.partenzaSi : T.partenzaNo));
    $('[data-offerta]').hidden = !s.prefs.offerIcon;

    // a mode chosen while a question is open counts from the next step
    if (prima && prima.mode !== s.mode) {
        const d = [...st.domande.values()].find((x) => x.kind === 'approval');
        if (d) {
            const n = $('.domanda__modo', d.scheda);
            n.hidden = false;
            n.textContent = T.modoDopo(s.mode);
            misura();
            voce(n.textContent);
        } else voce(T.modoScelto(s.mode));
    }
    foglio.stato();
    cartelle(s.folders);
}

/* ====================================================================== the folder ===== */
function cartelle(elenco) {
    const vie = $('[data-cartelle]');
    $('[data-cambia]').hidden = !elenco.length;
    const uno = (c) => {
        const b = bottone('scelta-cartella', el('b', '', c.lumo ? T.cartellaLumo : c.name), el('span', 'scelta-cartella__percorso', c.path));
        b.onclick = () => vaiCartella({ path: c.path });
        return el('li', '', b);
    };
    const recenti = elenco.filter((c) => !c.lumo);
    vie.replaceChildren(...elenco.filter((c) => c.lumo).map((c) => el('ul', '', uno(c))), ...(recenti.length ? [el('h3', '', T.cartellaRecenti), el('ul', '', ...recenti.map(uno))] : []));
}
/** The window starts again by itself in the new folder. */
async function vaiCartella(c) {
    const nota = $('[data-cartella-errore]');
    nota.textContent = '';
    const r = await comando(st.chiave, { do: 'folder', ...c });
    if (!r.ok) return void (nota.textContent = r.rete ? T.nonArrivato : T.rifiutato(r.error));
    if (r.write) {
        $('[data-cartella-scrivi]').hidden = false;
        $('#cartella-via').focus();
    }
}
$('[data-cartella-altra]').onclick = () => vaiCartella({});
$('[data-cartella-scrivi]').addEventListener('submit', (e) => {
    e.preventDefault();
    vaiCartella({ path: $('#cartella-via').value });
});

/* ====================================================================== the first message ===== */
/** The field goes down, the cat with it, the folder to the header. */
function partenza() {
    if (app.dataset.stato !== 'inizio') return;
    const c = $('.cartella');
    const h = $('h1', c);
    const b = $('.banco');
    const g = $('.gatto');
    // the field, not all that is under it: the icon's question goes away
    const r = { h: h.getBoundingClientRect(), b: modulo.getBoundingClientRect(), g: g.getBoundingClientRect() };
    app.dataset.stato = 'sessione';
    $('.testata__luogo').replaceChildren(c);
    scriviDomanda();
    if (!sposta()) return;
    const t = { duration: durata('--durata-partenza'), easing: curva('--curva-foglio') };
    const h2 = h.getBoundingClientRect();
    const b2 = modulo.getBoundingClientRect();
    const g2 = g.getBoundingClientRect();
    h.style.transformOrigin = g.style.transformOrigin = 'top left';
    muovi(b, [{ transform: `translateY(${r.b.bottom - b2.bottom}px)` }, { transform: 'none' }], t);
    muovi(h, [{ transform: `translate(${r.h.left - h2.left}px, ${r.h.top - h2.top}px) scale(${r.h.height / h2.height})` }, { transform: 'none' }], t);
    muovi($('.cartella__percorso'), [{ opacity: 0 }, { opacity: 0, offset: 0.6 }, { opacity: 1 }], t);
    muovi(g, [{ transform: `translate(${r.g.right - g2.right - (r.g.width - g2.width)}px, ${g2.height - r.g.height}px) scale(${r.g.height / g2.height})` }, { transform: 'none' }], t);
}

/** The trust question came before any message: once it is answered the window is at its start, with the outcome above. */
const nomeTestata = $('.testata__nome');
function tornaInizio() {
    chiudiMoti();
    app.dataset.stato = 'inizio';
    $('.attivita__testo').prepend($('.cartella'));
    $('.testata__luogo').replaceChildren(nomeTestata);
    scriviDomanda();
}

/* ====================================================================== working ===== */
function inizia() {
    foglio.nuovoTurno();
    st.lavora = true;
    app.dataset.lavora = '';
    segnaInizio(st.quando);
    $('[data-ferma]').hidden = false;
    registro.inizioTurno();
    lavoro(T.pensa);
    scriviDomanda();
    foglio.scriviUltima();
}

function finisce(e) {
    if ($('[data-ferma]') === document.activeElement) campo.focus({ preventScroll: true });
    const ultima = registro.fineTurno(e);
    st.lavora = false;
    delete app.dataset.lavora;
    $('[data-ferma]').hidden = true;
    riposa(e.stopped ? 'chiusi' : e.ok ? 'fatto' : 'errore');
    scriviDomanda();
    foglio.scriviUltima();
    voce(e.stopped ? T.fermatoAnnuncio : e.ok ? T.finito(ultima) : T.finitoErrore);
    avvisa(e);
}

/** A system notification, only when asked for in View and only when the person is elsewhere. */
function avvisa(e) {
    if (st.replica || e.stopped || pref.avvisi !== 'si' || !window.Notification || Notification.permission !== 'granted') return;
    if (!document.hidden && document.hasFocus()) return;
    const n = new Notification(T.avvisoTitolo, { body: st.stato?.folder ?? '', tag: 'lumo-cli', icon: 'favicon.svg' });
    n.onclick = () => {
        window.focus();
        n.close();
    };
}

/* ====================================================================== the questions ===== */
const domandaCorrente = () => [...st.domande.values()].find((d) => d.scelte);
const LETTERE = { y: 'y', yes: 'y', n: 'n', no: 'n', a: 'a', always: 'a', f: 'f', s: 's' };
/** The letter in the field, when it answers the open question. */
const lettera = () => {
    const d = domandaCorrente();
    const l = d && LETTERE[campo.value.trim().toLowerCase()];
    return l && d.scelte.includes(l) ? l : null;
};

function nuovaDomanda(d) {
    app.dataset.domanda = d.kind;
    titolo();
    lavoro(T.aspetta, 'domanda');
    scriviDomanda();
    if (st.replica) return;
    misura();
    annuncia(d);
}
function annuncia(d) {
    if (d.kind === 'approval') voce(T.chiede(d.cosa, d.scelte.includes('a') ? T.lettereSiNoSempre : T.lettereSiNo));
    else voce(T.domandaNuova(d.titolo));
}

function domandaFinita(e) {
    const r = registro.risposto(e);
    if (!r) return;
    const altra = [...st.domande.values()][0];
    if (altra) app.dataset.domanda = altra.kind;
    else delete app.dataset.domanda;
    titolo();
    scriviDomanda();
    if (st.lavora && !altra) lavoro(T.pensa);
    else if (!altra) riposa();
    if (r.d.kind === 'trust' && !$('.richiesta')) tornaInizio();
    if (r.dentro) (dito.matches ? corpoRegistro : campo).focus({ preventScroll: true });
}

let rispondendo = new Set();
async function rispondi(id, risposta) {
    if (rispondendo.has(id)) return;
    rispondendo.add(id);
    const r = await comando(st.chiave, { do: 'answer', id, ...risposta });
    rispondendo.delete(id);
    if (!r.ok) errore(r.rete ? T.nonArrivato : T.rifiutato(r.error));
}

/** The code takes the room left: what Lumo said, the question and its answers fit the window together. */
function misura() {
    const d = [...st.domande.values()].at(-1);
    if (!d?.scheda.isConnected) return;
    const pagina = getComputedStyle(corpoRegistro).overflowY === 'visible';
    const alto = pagina ? innerHeight - $('.testata').offsetHeight : corpoRegistro.clientHeight;
    const rem = parseFloat(getComputedStyle(radice).fontSize);
    let cima;
    if (d.kind === 'approval') {
        d.corpo.style.maxHeight = '0px';
        const senza = d.scheda.getBoundingClientRect();
        const da = (d.detto?.isConnected ? d.detto : d.scheda).getBoundingClientRect();
        const mosse = d.tipo === 'edit' ? $$('.dif--piu, .dif--meno', d.corpo) : [];
        const tutte = $$('.dif', d.corpo);
        // from the first line shown to the last one changed
        const essenziale = mosse.length ? mosse.at(-1).offsetTop + mosse.at(-1).offsetHeight - tutte[d.prima].offsetTop + rem / 2 : 0;
        const minimo = Math.min(Math.max(d.tipo === 'shell' ? 4 * rem : 6.5 * rem, Math.min(essenziale, alto / 2)), d.corpo.scrollHeight);
        const conDetto = alto - (senza.bottom - da.top) - 1.5 * rem;
        const solo = alto - senza.height - 1.5 * rem;
        d.corpo.style.maxHeight = `${Math.max(minimo, conDetto >= minimo ? conDetto : solo)}px`;
        d.corpo.scrollTop = registro.primaRiga(d);
        registro.daRiga(d);
        cima = (conDetto >= minimo && d.detto?.isConnected ? d.detto : d.scheda).getBoundingClientRect().top - 0.75 * rem;
    } else {
        const s = d.scheda.getBoundingClientRect();
        if (s.height + 1.5 * rem < alto) return registro.inFondo(true);
        cima = s.top - 0.75 * rem;
    }
    if (pagina) scrollBy(0, cima);
    else corpoRegistro.scrollTop += cima - corpoRegistro.getBoundingClientRect().top;
}

/* ====================================================================== the message field ===== */
let allegati = [];
let inviando = false;

function errore(t) {
    $('[data-errore]').textContent = t;
    if (t) {
        campo.setAttribute('aria-invalid', 'true');
        voce(t);
    } else campo.removeAttribute('aria-invalid');
}

const cresce = () => {
    campo.style.height = '';
    if (!CSS.supports('field-sizing', 'content')) campo.style.height = `${campo.scrollHeight}px`;
};
const svuota = () => {
    campo.value = '';
    scheda.scrivi('lumo-bozza', '');
    cresce();
};

/** The effort goes whole when the row has no room for it: pushed below the edge it would leave a hole in its button. */
function adattaSforzo() {
    const s = $('[data-sforzo]');
    s.classList.remove('solo-lettori');
    s.classList.toggle('solo-lettori', s.offsetTop > s.previousElementSibling.offsetTop + s.offsetHeight / 2);
}
new ResizeObserver(adattaSforzo).observe(modulo);
document.fonts.ready.then(adattaSforzo);

/** The placeholder says what the field does now. */
function scriviDomanda() {
    const d = domandaCorrente();
    campo.placeholder = d ? (d.scelte.includes('a') ? T.campoSiNoSempre : T.campoSiNo) : st.domande.size ? T.campoDomande : st.lavora ? T.campoLavora : app.dataset.stato === 'inizio' ? T.campoArrivo : T.campoSessione;
    $('[data-avviso]').hidden = !st.domande.size;
    modulo.classList.toggle('campo--risponde', st.domande.size > 0);
    scriviInvia();
}

/** While Lumo works Enter corrects it, Alt+Enter queues. With a question open only Yes is filled. */
function scriviInvia() {
    const l = lettera();
    const scrive = Boolean(campo.value.trim());
    const i = $('.invia');
    const c = $('[data-coda]');
    const d = domandaCorrente();
    i.dataset.corta = l ? 'no' : 'si';
    i.classList.toggle('pieno', !st.domande.size);
    i.classList.toggle('bordato', st.domande.size > 0);
    const testo = l ? T.rispondiLettera[l] : d && !scrive ? T.rispondi : st.lavora ? T.inviaOra : T.invia;
    const s = $('[data-invia]');
    if (s.textContent !== testo) s.textContent = testo;
    // Queue has its place for as long as Lumo works, so that nothing moves while the person writes. In front of a
    // question the answers above need the height more: where the row can break it comes only with something to queue.
    const niente = !scrive || Boolean(l);
    if ((!st.lavora || niente) && c === document.activeElement) campo.focus();
    const cambia = c.hidden === Boolean(st.lavora);
    c.hidden = !st.lavora;
    if (cambia) adattaSforzo();
    c.classList.toggle('coda--vuota', niente);
    c.classList.toggle('coda--via', niente && st.domande.size > 0);
}

async function base64(f) {
    const dati = await new Promise((ok, no) => {
        const r = new FileReader();
        r.onload = () => ok(r.result);
        r.onerror = () => no(new Error(T.illeggibile(f.name)));
        r.readAsDataURL(f);
    });
    return dati.slice(dati.indexOf(',') + 1);
}
const MB = 20;
const INSIEME = 56 * 1024 * 1024; // the server takes 80 MB of request, and base64 adds a third

async function invia(coda = false) {
    const testo = campo.value.trim();
    errore('');
    const d = domandaCorrente();
    const l = !coda && lettera();
    if (l) {
        svuota();
        scriviInvia();
        return rispondi(d.id, { answer: l });
    }
    // a second Enter while the first message is still leaving is not an empty message
    if (inviando) return;
    if (!testo && !allegati.length) return errore(d ? T.vuotoLettera(d.scelte.includes('a') ? T.lettereSiNoSempre : T.lettereSiNo) : T.vuoto);
    if (st.lavora && allegati.length) return errore(T.allegatiDopo);
    if (allegati.reduce((t, f) => t + f.size, 0) > INSIEME) return errore(T.troppiInsieme);
    // the address changes at every start, and the browser remembers by address: who asked for notifications is asked again
    if (pref.avvisi === 'si' && window.Notification?.permission === 'default') void Notification.requestPermission();
    inviando = true;
    try {
        const file = allegati;
        const attachments = [];
        for (const f of file) attachments.push({ name: f.name, data: await base64(f) });
        const lavorava = st.lavora;
        const valore = campo.value;
        // the field empties at the gesture, as what was written leaves; a refusal gives it back
        svuota();
        allegati = allegati.filter((f) => !file.includes(f));
        scriviAllegati();
        scriviInvia();
        const r = await comando(st.chiave, { do: 'send', text: testo || (attachments.length ? T.soloAllegati : ''), ...(coda ? { queue: true } : {}), ...(attachments.length ? { attachments } : {}) });
        if (!r.ok) {
            campo.value = campo.value ? `${valore}\n${campo.value}` : valore;
            cresce();
            scheda.scrivi('lumo-bozza', campo.value);
            allegati = [...file, ...allegati];
            scriviAllegati();
            scriviInvia();
            return errore(r.rete ? T.nonArrivato : T.rifiutato(r.error));
        }
        if (!campo.value) scheda.scrivi('lumo-bozza', '');
        if (lavorava) voce(coda ? T.inCoda : T.corretto);
    } catch (e) {
        errore(e.message);
    } finally {
        inviando = false;
    }
}

/* ---------- messages Lumo has not read: they can be taken back ---------- */
let attese = [];
async function riprendi(a, per) {
    const r = await comando(st.chiave, { do: 'unsend', id: a.id });
    if (!r.ok) return errore(r.rete ? T.nonArrivato : T.rifiutato(r.error));
    if (per === 'modifica') {
        campo.value = [r.text ?? a.text, campo.value].filter(Boolean).join('\n');
        scheda.scrivi('lumo-bozza', campo.value);
        cresce();
    }
    scriviInvia();
    campo.focus();
    voce(per === 'modifica' ? T.ripreso : T.tolto);
}
function scriviAttese() {
    const u = $('[data-attese]');
    const conFuoco = u.contains(document.activeElement);
    u.hidden = !attese.length;
    u.replaceChildren(
        ...attese.map((a) => {
            const m = bottone('piano', T.modificaMessaggio, lettori(T.modificaNome(a.text)));
            const t = bottone('piano piano--icona', icona('i-chiudi'), lettori(T.togliNome(a.text)));
            m.onclick = () => riprendi(a, 'modifica');
            t.onclick = () => riprendi(a, 'togli');
            const quando = !st.lavora ? T.attesaFerma : a.how === 'queue' ? T.attesaDopo : T.attesaPasso;
            const testo = el('p', 'attesa__testo', el('span', 'debole', quando), a.text);
            testo.dir = 'auto';
            return el('li', 'attesa', segno('↳'), testo, m, t);
        })
    );
    if (conFuoco && !u.contains(document.activeElement)) campo.focus({ preventScroll: true });
}

/* ---------- attachments ---------- */
function scriviAllegati() {
    const l = $('[data-allegati]');
    l.hidden = !allegati.length;
    l.replaceChildren(
        ...allegati.map((a, i) => {
            const b = bottone('piano piano--icona', icona('i-chiudi'), lettori(T.togliAllegato(a.name)));
            b.onclick = () => {
                allegati.splice(i, 1);
                scriviAllegati();
                voce(T.toltoAllegato(a.name));
                ($('[data-allegati] button') || $('[data-allega]')).focus();
            };
            return el('li', 'allegato', icona('i-foglio'), el('span', 'allegato__nome', a.name), el('span', 'debole', a.type.startsWith('image/') ? T.immagineTipo : T.fileTipo), b);
        })
    );
}
function allega(files) {
    const nuovi = [...files];
    if (!nuovi.length) return;
    errore('');
    const grande = nuovi.find((f) => f.size > MB * 1024 * 1024);
    if (grande) errore(T.troppoGrande(grande.name, MB));
    const buoni = nuovi.filter((f) => f.size <= MB * 1024 * 1024);
    allegati.push(...buoni);
    scriviAllegati();
    scriviInvia();
    if (buoni.length) voce(T.allegatiAggiunti(buoni.map((f) => f.name).join(', ')));
}

$('[data-coda]').onclick = () => invia(true);
modulo.addEventListener('submit', (e) => {
    e.preventDefault();
    invia();
});
campo.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) {
        e.preventDefault();
        invia(e.altKey && st.lavora);
    }
});
campo.addEventListener('focus', () => modulo.scrollIntoView({ block: 'nearest' }));
campo.addEventListener('input', () => {
    cresce();
    scriviInvia();
    scheda.scrivi('lumo-bozza', campo.value);
    if ($('[data-errore]').textContent) errore('');
});
campo.addEventListener('paste', (e) => {
    const f = [...(e.clipboardData?.files ?? [])];
    if (!f.length) return;
    e.preventDefault();
    allega(f);
});
modulo.addEventListener('pointerdown', (e) => {
    if (e.target === modulo || e.target.matches('.campo__riga')) {
        e.preventDefault();
        campo.focus();
    }
});

$('[data-allega]').onclick = () => $('[data-file]').click();
$('[data-file]').onchange = (e) => {
    allega(e.target.files);
    e.target.value = '';
    campo.focus();
};

let sopra = 0;
const conFile = (e) => e.dataTransfer?.types.includes('Files');
const rilascio = (si) => {
    $('[data-rilascio]').hidden = !si;
    if (!st.lavora && !st.domande.size) faccia(si ? 'domanda' : 'riposo');
    if (!si) sopra = 0;
};
addEventListener('dragenter', (e) => {
    if (conFile(e)) {
        sopra++;
        rilascio(true);
    }
});
addEventListener('dragleave', (e) => conFile(e) && --sopra <= 0 && rilascio(false));
addEventListener('dragover', (e) => conFile(e) && e.preventDefault());
addEventListener('drop', (e) => {
    if (!conFile(e)) return;
    e.preventDefault();
    rilascio(false);
    allega(e.dataTransfer.files);
});

/* ---------- stop ---------- */
async function ferma() {
    if (!st.lavora) return;
    const r = await comando(st.chiave, { do: 'stop' });
    if (!r.ok && r.rete) errore(T.nonArrivato);
    campo.focus();
}
$('[data-ferma]').onclick = ferma;
// in a low or narrow window Stop sits in the row of the field
const spostaStop = () => (basso.matches ? $('[data-coda]') : $('.gatto')).before($('[data-ferma]'));
basso.addEventListener('change', spostaStop);
spostaStop();

/* ====================================================================== undo and put back ===== */
let annullando = false;
async function annulla(cosa) {
    if (annullando) return;
    annullando = true;
    const r = await comando(st.chiave, { do: cosa });
    annullando = false;
    if (!r.ok) foglio.scriviUltima(r.rete ? T.nonArrivato : T.rifiutato(r.error));
}

/* ====================================================================== menus and preferences ===== */
for (const t of $$('.tendina')) {
    const b = $(`[popovertarget="${t.id}"]`);
    b.setAttribute('aria-expanded', 'false');
    b.setAttribute('aria-haspopup', 'dialog');
    t.addEventListener('beforetoggle', (e) => b.setAttribute('aria-expanded', String(e.newState === 'open')));
    t.addEventListener('toggle', (e) => {
        if (e.newState !== 'open') return;
        const r = b.getBoundingClientRect();
        const l = t.offsetWidth;
        const su = r.top > innerHeight / 2;
        const s = 8;
        const ci = r.left + l <= radice.clientWidth - s; // from the start of its button where it fits, else to its end
        t.style.left = `${Math.max(s, Math.min(r.left + (su || ci ? 0 : r.width - l), radice.clientWidth - l - s))}px`;
        t.style.maxHeight = `${(su ? r.top : innerHeight - r.bottom) - 2 * s}px`;
        if (su) {
            t.style.top = 'auto';
            t.style.bottom = `${innerHeight - r.top + s}px`;
        } else {
            t.style.top = `${r.bottom + s}px`;
            t.style.bottom = 'auto';
        }
        ($('input:checked', t) || $('button', t) || t).focus({ preventScroll: true });
    });
    // a menu never stays over the focus. Its own button is left to toggle it: closing here would let the click open it again
    t.addEventListener('focusout', (e) => {
        if (e.relatedTarget && e.relatedTarget !== b && !t.contains(e.relatedTarget) && t.matches(':popover-open')) t.hidePopover();
    });
}
addEventListener('resize', () => {
    cresce();
    for (const t of $$('.tendina:popover-open')) t.hidePopover();
});

const CAMBIA = { modello: 'model', sforzo: 'effort', modo: 'mode', ragiona: 'thinking' };
for (const t of $$('#pop-modo, #pop-modello')) {
    t.addEventListener('change', async (e) => {
        const r = await comando(st.chiave, { do: 'set', [CAMBIA[e.target.name]]: e.target.type === 'checkbox' ? e.target.checked : e.target.value });
        if (!r.ok) {
            errore(r.rete ? T.nonArrivato : T.rifiutato(r.error));
            if (st.stato) scriviStato(st.stato);
        }
    });
    // the arrows move the focus, Space chooses: passing over «yolo» does not turn it on
    t.addEventListener('keydown', (e) => {
        const p = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
        const i = e.target;
        if (e.key === 'Enter' && i.type === 'radio') {
            e.preventDefault();
            return i.click();
        }
        if (!p || i.type !== 'radio') return;
        e.preventDefault();
        const g = $$(`[name="${i.name}"]`, t);
        g[(g.indexOf(i) + p + g.length) % g.length].focus();
    });
}

const lum = (h) => {
    const c = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
    return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
};
function colori() {
    const miei = pref.colori === 'miei';
    const t = $('[name=testo]').value;
    const f = $('[name=fondo]').value;
    $('[data-miei]').hidden = !miei;
    if (!miei) return void delete radice.dataset.colori;
    radice.dataset.colori = 'miei';
    radice.style.setProperty('--persona-testo', t);
    radice.style.setProperty('--persona-fondo', f);
    pref.testo = t;
    pref.fondo = f;
    const [a, b] = [lum(t), lum(f)].sort((x, y) => y - x);
    const r = (a + 0.05) / (b + 0.05);
    $('[data-rapporto]').textContent = r >= 7 ? T.leggibile(r.toFixed(1)) : T.pocoLeggibile(r.toFixed(1));
}

async function chiediAvvisi(si) {
    const nota = $('[data-nota-avvisi]');
    const casella = $('[name=avvisi]');
    nota.hidden = true;
    if (!si) return void (pref.avvisi = 'no');
    if (!window.Notification) {
        nota.textContent = T.avvisoManca;
        casella.checked = false;
        nota.hidden = false;
        return;
    }
    const p = Notification.permission === 'default' ? await Notification.requestPermission() : Notification.permission;
    pref.avvisi = p === 'granted' ? 'si' : 'no';
    if (p === 'granted') return;
    casella.checked = false;
    // a request only closed, not refused, leaves nothing to explain
    nota.textContent = T.avvisoNegato;
    nota.hidden = p !== 'denied';
}

/** A colour being chosen changes many times a second: the last one is saved. */
let salvo = 0;
function salvaVista() {
    clearTimeout(salvo);
    salvo = setTimeout(async () => {
        const r = await comando(st.chiave, { do: 'prefs', view: pref });
        if (!r.ok) errore(r.rete ? T.nonArrivato : T.rifiutato(r.error));
    }, 250);
}
$('#pop-vista').addEventListener('input', async (e) => {
    const { name, value, checked } = e.target;
    if (name === 'tema') {
        pref.tema = value;
        if (value === 'sistema') delete radice.dataset.tema;
        else radice.dataset.tema = value;
    }
    if (name === 'colori') pref.colori = value;
    if (name === 'apertura') pref.apertura = value;
    if (name === 'moto') {
        pref.moto = checked ? 'si' : 'no';
        if (checked) delete radice.dataset.moto;
        else radice.dataset.moto = 'no';
    }
    if (name === 'tasti') pref.tasti = checked ? 'si' : 'no';
    if (name === 'avvisi') await chiediAvvisi(checked);
    if (name === 'avvio') {
        // this one is lumo-cli's own setting, not the window's: the state that comes back confirms it
        const r = await comando(st.chiave, { do: 'prefs', alwaysOpen: checked });
        if (!r.ok) {
            e.target.checked = !checked;
            errore(r.rete ? T.nonArrivato : T.rifiutato(r.error));
        }
    }
    colori();
    if (name !== 'avvio') salvaVista();
});

/** The icon, asked once on the first screen: the message field stays free, and a first message closes it. */
async function rispondiOfferta(si) {
    const r = await comando(st.chiave, { do: 'prefs', ...(si ? { alwaysOpen: true } : { offerIcon: false }) });
    if (!r.ok) return errore(r.rete ? T.nonArrivato : T.rifiutato(r.error));
    errore('');
    $('[data-offerta]').hidden = true;
    voce(si ? T.offertaFatta : T.offertaNoFatta);
    $('[data-offerta-esito]').textContent = si ? T.offertaFatta : T.offertaNoFatta;
    campo.focus();
}
$('[data-offerta-si]').onclick = () => rispondiOfferta(true);
$('[data-offerta-no]').onclick = () => rispondiOfferta(false);
for (const [k, v] of Object.entries(pref)) {
    const i = $(`#pop-vista [name="${k}"][value="${v}"]`);
    if (i) i.checked = true;
}
if (pref.testo) $('[name=testo]').value = pref.testo;
if (pref.fondo) $('[name=fondo]').value = pref.fondo;
$('[name=moto]').checked = radice.dataset.moto !== 'no';
$('[name=tasti]').checked = pref.tasti !== 'no';
$('[name=avvisi]').checked = pref.avvisi === 'si' && Boolean(window.Notification) && Notification.permission !== 'denied';

/* ====================================================================== keys ===== */
addEventListener('keydown', (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey || e.isComposing || $(':popover-open') || !$('[data-sipario]').hidden) return;
    if (e.key === 'Escape') {
        if (foglio.copre()) {
            e.preventDefault();
            return foglio.chiudi();
        }
        if (st.lavora) {
            e.preventDefault();
            ferma();
        }
        return;
    }
    // y, n, a, f, s: a letter alone counts only with the focus on the question, and can be turned off
    const k = e.key.toLowerCase();
    if (pref.tasti === 'no' || k.length !== 1 || e.target.matches('input[type=text], textarea')) return;
    const d = [...st.domande.values()].find((x) => x.scelte.includes(k) && x.scheda.contains(document.activeElement));
    if (d) {
        e.preventDefault();
        rispondi(d.id, { answer: k });
    }
});

$('[data-vai-domanda]').onclick = () => {
    foglio.chiudi({ fuoco: false });
    const d = [...st.domande.values()].at(-1);
    if (!d) return;
    misura();
    (d.kind === 'questions' ? $('input', d.corpo) : d.kind === 'approval' ? d.corpo : $('button', d.scheda))?.focus({ preventScroll: true });
};
new ResizeObserver(() => {
    if (st.domande.size) misura();
    else registro.inFondo();
}).observe(corpoRegistro);

/* ====================================================================== the parts talk to each other ===== */
Object.assign(registro.gancio, { rispondi, chip: foglio.chip, misura, domande: nuovaDomanda });
Object.assign(foglio.gancio, { annulla: () => annulla('undo'), rifai: () => annulla('redo'), misura });

/* ====================================================================== the events ===== */
let visto = scheda.leggi('lumo-visto') || 0;
let ricordaVisto = 0;
let primaRaffica = true;
/** Arrived from the terminal, and not said yet. */
let ripresa = false;

function applica(e, n, quando, raffica) {
    st.replica = raffica;
    if (st.replica) radice.dataset.replica = '';
    else delete radice.dataset.replica;
    st.n = n;
    st.quando = quando;
    switch (e.type) {
        case 'state':
            scriviStato(e.state);
            break;
        case 'user':
            partenza();
            registro.detto(e);
            break;
        case 'signin':
            registro.accesso(e.url);
            break;
        case 'waiting':
            attese = e.items;
            scriviAttese();
            break;
        case 'turn_start':
            inizia();
            break;
        case 'turn_end':
            finisce(e);
            scriviAttese();
            break;
        case 'reasoning':
            registro.pensa(e.text);
            break;
        case 'text':
            if (st.lavora && !st.domande.size) lavoro(T.scrive);
            registro.risposta(e.text);
            break;
        case 'text_end':
            registro.fineRisposta();
            if (st.lavora && !st.domande.size) lavoro(T.pensa);
            break;
        case 'tool':
            partenzaSeServe();
            registro.strumento(e);
            break;
        case 'tool_result': {
            const c = registro.esito(e);
            // a command that published something: from now on undo says it changes the folder only
            if (c?.pubblica && !e.isError && !e.denied) foglio.pubblicato();
            break;
        }
        case 'file': {
            const dove = registro.scritto(e);
            foglio.arriva(e, { chip: dove.chip, origine: dove.origine, chiesto: dove.chiesto });
            if (e.why === 'undo' || e.why === 'redo') {
                const testo = e.why === 'redo' ? T.rimesso(e.file.name) : e.file.gone ? T.rimosso(e.file.name) : T.ripristinato(e.file.name);
                registro.riga(testo);
                voce(e.why === 'redo' ? T.annuncioRimesso(e.file.name) : e.file.gone ? T.annuncioRimosso(e.file.name) : T.annuncioRipristinato(e.file.name));
            }
            break;
        }
        case 'image':
            registro.immagine(e);
            break;
        case 'ask': {
            if (e.ask.kind === 'trust') luogo(e.ask);
            partenzaSeServe();
            const d = registro.chiedi(e.ask);
            if (/publish/i.test(e.ask.reason ?? '') && d.chiamata) d.chiamata.pubblica = true;
            break;
        }
        case 'ask_end':
            domandaFinita(e);
            break;
        case 'notice': {
            registro.avviso(e);
            break;
        }
        case 'error':
            registro.errore(e);
            break;
        case 'continued':
            partenza();
            registro.ripresa();
            ripresa = n > visto;
            break;
    }
    if (n > visto) {
        visto = n;
        clearTimeout(ricordaVisto);
        ricordaVisto = setTimeout(() => scheda.scrivi('lumo-visto', visto), 200);
    }
}
addEventListener('pagehide', () => scheda.scrivi('lumo-visto', visto));
/** A step or a question can come before any message (the folder's trust, at the start). */
function partenzaSeServe() {
    if (app.dataset.stato === 'inizio') partenza();
}

/** What had already happened is drawn: from here on things move and are said. */
function fineRaffica() {
    st.replica = true;
    registro.fineReplica();
    if (st.stato && st.stato.busy !== st.lavora && !st.stato.busy) finisce({ ok: true, stopped: false });
    scriviDomanda();
    if (primaRaffica) {
        foglio.fineReplica();
        foglio.ripristina();
    } else foglio.fineReplica();
    registro.inFondo(true);
    if (st.domande.size) misura();
    // the first look at an empty session: the field comes first, then the cat
    // It stays on the page: the folder moved to the header at the first message fades in again on its way, as in the direction.
    if (primaRaffica && app.dataset.stato === 'inizio' && radice.dataset.moto !== 'no') {
        app.dataset.arrivo = '';
        setTimeout(() => {
            if (umore() === 'riposo' && !st.lavora) {
                faccia('chiusi');
                setTimeout(() => !st.lavora && !st.domande.size && faccia('riposo'), 160);
            }
        }, 1700);
    }
    primaRaffica = false;
    st.replica = false;
    const aperta = [...st.domande.values()][0];
    if (aperta) annuncia(aperta);
    else if (ripresa) voce(T.ripresaAnnuncio);
    ripresa = false;
    requestAnimationFrame(() => delete radice.dataset.replica);
}

/* ====================================================================== when the window cannot work ===== */
let fuocoPrima = null;
function sipario(titoloTesto, paragrafi, comandi = []) {
    const s = $('[data-sipario]');
    if (s.hidden) fuocoPrima = document.activeElement;
    $('[data-sipario-titolo]').textContent = titoloTesto;
    $('[data-sipario-testo]').replaceChildren(...paragrafi.map((p) => el('p', '', ...componi(p))));
    const b = comandi.map(([testo, cls, fai]) => {
        const x = bottone(cls, testo);
        x.onclick = fai;
        return x;
    });
    $('[data-sipario-comandi]').replaceChildren(...b);
    s.hidden = false;
    app.inert = $('.salta').inert = true;
    (b[0] ?? $('[data-sipario-titolo]')).focus();
}
function togliSipario() {
    const s = $('[data-sipario]');
    if (s.hidden) return;
    s.hidden = true;
    app.inert = $('.salta').inert = false;
    fuocoPrima?.focus?.();
}
const linkUsato = () => sipario(T.linkUsatoTitolo, T.linkUsato);

let persoMostrato = false;
let adesso = null;
let scollegato = false;
const schermoPerso = () =>
    sipario(T.persoTitolo, T.perso, [
        [T.riprova, 'pieno', () => adesso?.()],
        [T.persoChiuso, 'bordato', togliSipario],
    ]);
function perso(secondi) {
    scollegato = true;
    $('[data-rete]').hidden = false;
    lavoro(T.senzaPagina, 'errore');
    if (secondi === 0) voce(T.persoBreve);
    if (secondi >= 8 && !persoMostrato) {
        persoMostrato = true;
        schermoPerso();
    }
}
function ritrovato() {
    persoMostrato = false;
    scollegato = false;
    togliSipario();
    $('[data-rete]').hidden = true;
    voce(T.ritrovato);
    st.replica = false;
    if (st.domande.size) lavoro(T.aspetta, 'domanda');
    else if (st.lavora) lavoro(T.pensa);
    else riposa();
}
$('[data-rete-cosa]').onclick = schermoPerso;
document.addEventListener('visibilitychange', () => {
    if (!document.hidden && scollegato) adesso?.();
});
addEventListener('online', () => adesso?.());

/* ====================================================================== start ===== */
async function avvia() {
    const codice = location.hash.slice(1);
    st.chiave = scheda.leggi('lumo-chiave');
    if (codice) {
        // the code works once: take it out of the address at once
        history.replaceState(null, '', location.pathname);
        try {
            st.chiave = await apriCodice(codice);
            scheda.scrivi('lumo-chiave', st.chiave);
            visto = 0;
            for (const k of ['lumo-visto', 'lumo-foglio', 'lumo-bozza']) sessionStorage.removeItem(k);
        } catch (e) {
            // the address of this same tab opened again: the key it already has is still good
            if (!(e instanceof Rifiutato) || !st.chiave) return linkUsato();
        }
    }
    if (!st.chiave) return linkUsato();
    const bozza = scheda.leggi('lumo-bozza');
    if (bozza) campo.value = bozza;
    cresce();
    scriviInvia();
    if (!dito.matches && window === top) campo.focus({ preventScroll: true });
    ascolta({
        chiave: st.chiave,
        visto,
        evento: applica,
        fineRaffica,
        perso,
        ritrovato,
        rifiutato: linkUsato,
        altra: () => {
            for (const k of ['lumo-visto', 'lumo-foglio', 'lumo-bozza']) sessionStorage.removeItem(k);
            location.reload();
        },
        subito: (fai) => (adesso = fai),
    });
}
radice.style.setProperty('--barra-scorrimento', `${(corpoRegistro.offsetWidth - corpoRegistro.clientWidth) / 2}px`);
foglio.mostraVista('anteprima', false);
radice.dataset.pronta = '';
avvia();
