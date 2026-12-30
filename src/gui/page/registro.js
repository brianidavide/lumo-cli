// The transcript: what the person asked, what Lumo said, the steps it took and the questions it asks.
// Built from the events one by one; during a replay nothing moves and nothing is announced.
import { faccia, lavoro } from './banco.js';
import { $, $$, bottone, durata, el, entra, icona, lettori, segno, sposta, st, voce } from './comuni.js';
import { conta, daDove, nodiRighe } from './differenze.js';
import { markdown } from './markdown.js';
import { T } from './testi.js';

const registro = $('.registro');
const turni = $('[data-turni]');

/** Set by app.js: what the transcript asks of the rest of the window. */
export const gancio = { rispondi: () => {}, chip: () => {}, misura: () => {}, domande: () => {}, aggiornaFile: () => {} };

let turno = null;
let attivo = false;
/** Reasoning not yet attached to a step. */
let pensiero = null;
/** The reply being written. */
let blocco = null;
/** Tool calls without a result yet, and those with one that a file event may still name. */
const chiamate = new Map();
const concluse = new Map();
let reteAperta = null;

/* ---------- following the conversation ---------- */
let seguo = true;
const vicinoAlFondo = () => {
    if (getComputedStyle(registro).overflowY === 'visible') return document.scrollingElement.scrollHeight - innerHeight - scrollY < 80;
    return registro.scrollHeight - registro.scrollTop - registro.clientHeight < 80;
};
registro.addEventListener('scroll', () => (seguo = vicinoAlFondo()), { passive: true });
addEventListener('scroll', () => getComputedStyle(registro).overflowY === 'visible' && (seguo = vicinoAlFondo()), { passive: true });
/** Keep the end in view for who is at the end; who is reading further up stays there. */
export function inFondo(forza = false) {
    if (forza) seguo = true;
    if (!seguo || st.replica) return;
    registro.scrollTop = registro.scrollHeight;
    const pagina = document.scrollingElement;
    if (getComputedStyle(registro).overflowY === 'visible' && pagina.scrollHeight > innerHeight + 1) scrollTo(0, pagina.scrollHeight);
}
export const seguendo = () => seguo;

/* ---------- small rows ---------- */
function corrente() {
    if (!turno) {
        turno = el('section', 'turno');
        turni.append(turno);
    }
    return turno;
}
const fermo = (simbolo, testo, tono = '') => {
    const p = el('p', `passo passo--fermo ${tono}`, segno(simbolo, tono), testo);
    corrente().append(p);
    inFondo();
    return p;
};

function apribile(cls, corpo, testo) {
    const b = bottone(cls, ...corpo, segno('▸', 'passo__freccia'));
    const d = el('div', 'passo__dentro', testo);
    b.setAttribute('aria-expanded', 'false');
    d.hidden = true;
    b.onclick = () => {
        d.hidden = !d.hidden;
        b.setAttribute('aria-expanded', String(!d.hidden));
    };
    return [b, d];
}
const pensato = (p) => (p ? apribile('passo__riga passo__riga--perche', [segno('✻'), lettori(T.pensiero), p.secondi ? T.secondi(p.secondi) : T.pensato], el('span', 'passo__pensiero', p.testo)) : []);

/** One step in one line: on the left what Lumo did, on the right how long it thought. Both open below. */
function passo(simbolo, testo, { esito = '', dentro = '', tono = '', pensiero: p, pezzo, aperta = false, cls = '' } = {}) {
    const corpo = [el('span', `passo__testo ${tono}`, segno(simbolo, tono), testo), esito ? el('span', 'passo__esito', esito) : null];
    const [b, d] = dentro ? apribile('passo__riga', corpo, dentro) : [el('p', 'passo__riga passo__riga--ferma', ...corpo)];
    const [pb, pd] = pensato(p);
    const r = el('div', `passo passo--riga ${cls}`, b, pezzo, pb, d, pd);
    if (aperta && dentro) b.click();
    return r;
}

/* ---------- reading and searching is passing work: from the fourth in a row one line holds them ---------- */
function raccogli(r) {
    let m = r.previousElementSibling;
    if (!m?.matches('.mucchio[data-letture]')) {
        const fila = [r];
        while (fila[0].previousElementSibling?.hasAttribute('data-quieto')) fila.unshift(fila[0].previousElementSibling);
        if (fila.length < 4 || fila.some((x) => x.contains(document.activeElement) || $('[aria-expanded="true"]', x))) return;
        m = mucchio('passo mucchio');
        m.dataset.letture = '';
        fila[0].before(m);
        $('.mucchio__corpo', m).append(...fila);
    } else $('.mucchio__corpo', m).append(r);
    const passi = [...$('.mucchio__corpo', m).children];
    const conta = {};
    for (const x of passi) conta[x.dataset.quieto] = (conta[x.dataset.quieto] ?? 0) + 1;
    intestazione(m, T.passi(passi.length), Object.entries(conta).map(([v, n]) => T.conta(T.verbi[v], n)).join(', '), passi.reduce((t, x) => t + Number(x.dataset.secondi || 0), 0));
}
function mucchio(cls) {
    const corpo = el('div', 'mucchio__corpo');
    const b = bottone('passo__riga');
    b.setAttribute('aria-expanded', 'false');
    corpo.hidden = true;
    b.onclick = () => {
        corpo.hidden = !corpo.hidden;
        b.setAttribute('aria-expanded', String(!corpo.hidden));
    };
    return el('div', cls, el('div', 'passo--riga', b, el('span', 'passo__riga passo__riga--perche')), corpo);
}
function intestazione(m, testo, esito, secondi) {
    $(':scope > .passo--riga > button', m).replaceChildren(el('span', 'passo__testo t-strumento', segno('●', 't-strumento'), testo), el('span', 'passo__esito', esito), segno('▸', 'passo__freccia'));
    const perche = $(':scope > .passo--riga > .passo__riga--perche', m);
    perche.replaceChildren(...(secondi ? [segno('✻'), lettori(T.pensiero), T.secondi(secondi)] : []));
}

/** The steps of a sub-agent go under its name, closed: the conversation stays Lumo's. */
function gruppoDi(nome) {
    let g = $$(':scope > .mucchio[data-delegato]', corrente()).findLast((x) => x.dataset.delegato === nome);
    if (!g) {
        g = mucchio('passo mucchio');
        g.dataset.delegato = nome;
        intestazione(g, T.delegato(nome), T.delegatoPassi(0), 0);
        corrente().append(g);
    }
    return g;
}
function nelGruppo(nome, r) {
    const g = gruppoDi(nome);
    $('.mucchio__corpo', g).append(r);
    intestazione(g, T.delegato(nome), T.delegatoPassi($$(':scope > .passo--riga', $('.mucchio__corpo', g)).length), 0);
    return g;
}

/* ---------- reasoning ---------- */
export function pensa(testo) {
    chiudiRisposta();
    riprendiRete();
    pensiero ||= { testo: '', da: st.quando };
    pensiero.testo += testo;
}
function prendiPensiero() {
    const p = pensiero;
    pensiero = null;
    if (!p) return null;
    p.secondi = Math.max(1, Math.round((st.quando - p.da) / 1000));
    return p;
}
/** Thinking of a step that is only a reply: a line of its own, after it (the other thoughts go on their step). */
function pensieroSolo() {
    const p = prendiPensiero();
    if (!p) return;
    const [b, d] = pensato(p);
    corrente().append(el('div', 'passo passo--riga passo--pensiero', b, d));
}

/* ---------- Lumo's reply: Markdown, a few words at a time ---------- */
export function risposta(testo) {
    riprendiRete();
    if (!blocco) {
        if (!testo.trim()) return;
        const nodo = el('div', 'risposta');
        nodo.lang = ''; // not known: a screen reader must not read an Italian reply as English
        nodo.dir = 'auto';
        corrente().append(nodo);
        blocco = { nodo, testo: '', mostrato: 0, timer: 0 };
    }
    blocco.testo += testo;
    if (!st.replica && !blocco.timer) rivela(blocco);
}
function disegna(b) {
    b.nodo.replaceChildren(...markdown(b.testo.slice(0, b.mostrato)));
    inFondo();
}
function rivela(b) {
    b.timer = 0;
    if (!sposta()) b.mostrato = b.testo.length;
    else {
        // one word a beat; with much text waiting, more, so that the page is never far behind Lumo
        const parole = /\S+\s*/g;
        parole.lastIndex = b.mostrato;
        const passoParole = Math.max(1, Math.ceil((b.testo.length - b.mostrato) / 180));
        for (let i = 0; i < passoParole; i++) {
            if (!parole.exec(b.testo)) {
                parole.lastIndex = b.testo.length;
                break;
            }
        }
        b.mostrato = parole.lastIndex || b.testo.length;
    }
    disegna(b);
    if (b.mostrato < b.testo.length) b.timer = setTimeout(() => rivela(b), durata('--pausa-parola'));
    else if (b.finita && blocco === b) blocco = null;
}
/** The reply ended: what is still waiting keeps arriving, unless something else has to go below it. */
export function fineRisposta() {
    if (!blocco) return;
    blocco.finita = true;
    if (!blocco.timer && blocco.mostrato >= blocco.testo.length) blocco = null;
    else if (st.replica) chiudiRisposta();
}
export function chiudiRisposta() {
    if (!blocco) return;
    clearTimeout(blocco.timer);
    blocco.mostrato = blocco.testo.length;
    disegna(blocco);
    blocco = null;
}

/* ---------- messages of the person ---------- */
export function detto(e) {
    chiudiRisposta();
    riprendiRete();
    const allegati = e.files.length ? T.allegato(e.files.join(', ')) : e.images ? T.immaginiAllegate(e.images) : '';
    if (e.from === 'steer' && turno && (attivo || e.earlier)) {
        const p = el('p', 'corretta', segno('›', 't-accento'), e.text);
        p.dir = 'auto';
        p.lang = '';
        const letto = turno.lastElementChild?.matches('[data-letto]') ? turno.lastElementChild : null;
        if (letto) {
            letto.before(p);
            letto.replaceChildren(segno('⎿'), T.letto(Number(++letto.dataset.letto)));
        } else {
            turno.append(p);
            if (!e.earlier) {
                fermo('⎿', T.letto(1)).dataset.letto = '1';
                voce(T.letto(1));
            }
        }
        inFondo();
        return;
    }
    pensiero = null;
    const h = el('h2', 'richiesta', segno('›', 't-accento'), e.text);
    h.dir = 'auto';
    h.lang = '';
    turno = el('section', 'turno', h);
    if (allegati) turno.append(el('p', 'passo passo--fermo', segno('⎿'), allegati));
    turni.append(turno);
    inFondo(true);
}

export function inizioTurno() {
    attivo = true;
}

/* ---------- tools ---------- */
const LETTURE = { read_file: 'read', list_directory: 'listed', glob: 'searched', grep_search: 'searched' };
const SCRIVE = new Set(['write_file', 'edit']);

function esitoLettura(name, content) {
    const linee = content.split('\n').filter((l) => l.trim() && !l.startsWith('[lumo-cli'));
    if (name === 'read_file') {
        const numerate = content.split('\n').filter((l) => /^ *\d+\t/.test(l));
        // the tool numbers what follows the last newline too: an empty last one is not a line of the file
        const n = numerate.length - (/^ *\d+\t$/.test(numerate.at(-1) ?? '') ? 1 : 0);
        return n > 0 ? T.righe(n) : '';
    }
    if (name === 'list_directory') return content === '(empty)' ? T.voci(0) : T.voci(linee.length);
    if (name === 'grep_search') return T.trovati(content.startsWith('No matches') ? 0 : linee.length);
    return T.fileTrovati(content.startsWith('No files') ? 0 : linee.length);
}

export function strumento(e) {
    chiudiRisposta();
    riprendiRete();
    const c = { id: e.id, name: e.name, label: e.label, from: e.from, n: st.n };
    if (e.earlier) {
        // Said in the terminal before this window: the line, with no result to show.
        const verbo = LETTURE[e.name];
        const r = passo('●', e.label, { tono: 't-strumento' });
        if (verbo) r.dataset.quieto = verbo;
        corrente().append(r);
        if (verbo) raccogli(r);
        // If the file is still there to open, its event names this call.
        if (SCRIVE.has(e.name)) concluse.set(e.id, { ...c, prima: r });
        return;
    }
    c.pensiero = e.from ? null : prendiPensiero();
    chiamate.set(e.id, c);
    if (e.name === 'delegate') {
        c.riga = passo('●', e.label, { tono: 't-strumento', pensiero: c.pensiero });
        corrente().append(c.riga);
        entra(c.riga);
    }
    if (st.lavora && !st.domande.size) lavoro(e.label);
    inFondo();
}

/** The file line: where the sheet comes out of and goes back to. One button per file, on its last change. */
function chipFile(nome) {
    const b = bottone('file', icona('i-foglio'), el('span', 'file__nome', nome), el('span', 'file__quante'), el('span', 'file__stato'));
    b.dataset.nome = nome;
    b.setAttribute('aria-expanded', 'false');
    b.onclick = () => b.dataset.path && gancio.chip(b);
    return b;
}

/** The result of a call, drawn as its step. Returns the call. */
export function esito(e) {
    riprendiRete();
    const c = chiamate.get(e.id);
    if (!c) return null;
    chiamate.delete(e.id);
    concluse.set(c.id, c);
    const d = c.scheda;
    if (d && (e.isError || e.denied)) togliScheda(c);
    // the question and the answer are already in the conversation: the tool that carried them adds nothing
    if (c.name === 'ask_user_questions' && !e.isError && !e.denied) return c;

    let simbolo = '●';
    let tono = 't-strumento';
    let testo = c.label;
    const opzioni = { pensiero: c.pensiero };
    let quieto = '';
    if (e.denied) {
        simbolo = '○';
        tono = '';
        opzioni.esito = c.risposta === 'n' ? T.nonEseguitoNo : c.risposta === 'stopped' ? T.nonEseguitoFermato : st.stato?.mode === 'plan' ? T.nonEseguitoPiano : T.nonEseguito;
        if (!c.risposta && st.stato?.mode !== 'plan') opzioni.dentro = e.content;
        if (c.risposta === 'n') faccia('no');
    } else if (c.name === 'run_shell_command') {
        const m = /^exit code: ([^\n]*?) \((\d+(?:\.\d+)?s)\)\n?/.exec(e.content);
        tono = e.isError ? 't-rimozione' : 't-strumento';
        simbolo = e.isError ? '✗' : '●';
        opzioni.esito = m ? T.uscita(m[1], m[2]) : e.isError ? T.fallito : '';
        opzioni.dentro = (m ? e.content.slice(m[0].length) : e.content).trim();
        opzioni.aperta = e.isError;
        opzioni.cls = `passo--comando${e.isError ? ' passo--errore' : ''}`;
        if (e.isError) voce(T.comandoFallito(m ? m[1] : ''));
    } else if (e.isError) {
        simbolo = '✗';
        tono = 't-rimozione';
        opzioni.dentro = e.content;
        opzioni.aperta = true;
        opzioni.cls = 'passo--errore';
    } else if (SCRIVE.has(c.name)) {
        const spazio = c.label.indexOf(' ');
        testo = c.label.slice(0, spazio);
        c.chip = chipFile(c.label.slice(spazio + 1));
        opzioni.pezzo = c.chip;
    } else {
        quieto = LETTURE[c.name] ?? '';
        if (quieto) opzioni.esito = esitoLettura(c.name, e.content);
        else if (e.seconds >= 1) opzioni.esito = T.secondi(Math.round(e.seconds));
        opzioni.dentro = e.content.trim();
    }
    opzioni.tono = tono;
    const r = passo(simbolo, testo, opzioni);
    if (quieto) {
        r.dataset.quieto = quieto;
        r.dataset.secondi = c.pensiero?.secondi ?? 0;
    }
    if (c.riga) c.riga.replaceWith(r); // a delegation: its line was there from the start
    else if (c.from) nelGruppo(c.from, r);
    else {
        corrente().append(r);
        if (quieto) raccogli(r);
    }
    c.riga = r;
    if (c.yolo) r.after(el('p', 'passo passo--fermo t-domanda', segno('⎿'), T.yoloNonChiesto(c.yolo)));
    if (r.offsetParent) entra(r);
    if (st.lavora && !st.domande.size) lavoro(T.pensa);
    inFondo();
    return c;
}

/**
 * A file Lumo wrote: give the step of that call its file line. Returns the line and, when the change was
 * approved just now, the card it was shown in, which travels to the sheet.
 */
/** What each change did, by its file line. */
const modifiche = new WeakMap();
export function scritto(e) {
    const c = concluse.get(e.call);
    if (c?.prima) {
        c.chip = chipFile(e.file.name);
        const r = passo('●', c.label.slice(0, c.label.indexOf(' ')), { tono: 't-strumento', pezzo: c.chip });
        c.prima.replaceWith(r);
        c.prima = null;
    }
    const nato = e.file.isNew && !e.file.last; // new in this session, but maybe not in this step
    // Made by a command: a line of its own under it. A command can make many: the list beside has them all.
    if (c && e.why === 'command' && (c.fatti = (c.fatti ?? 0) + 1) <= 3) {
        c.chip = chipFile(e.file.name);
        c.label = `${nato ? T.creato : T.cambiato} ${e.file.name}`;
        c.pensiero = null;
        c.quante = undefined;
        const r = passo('⎿', nato ? T.creato : T.cambiato, { pezzo: c.chip });
        (c.ultimo ?? c.riga)?.after(r);
        c.ultimo = r;
    } else if (e.why === 'command') return {};
    if (!c?.chip) return {};
    const b = c.chip;
    const nome = e.file.name;
    b.dataset.path = e.file.path;
    b.dataset.nome = nome;
    $('.file__nome', b).textContent = nome;
    const passata = e.file.last ?? e.file;
    $('.file__quante', b).textContent = c.quante ?? conta(passata, e.file.isNew && !e.file.last);
    modifiche.set(b, { verbo: c.label.slice(0, c.label.indexOf(' ')), pensiero: c.pensiero, diff: passata.diff, nuovo: e.file.isNew && !e.file.last });
    let fuoco = false;
    for (const x of $$('.file', turni)) {
        if (x === b || x.dataset.path !== e.file.path) continue;
        fuoco ||= x === document.activeElement;
        // the line opens on what that change did: the sheet shows the latest one
        const v = modifiche.get(x);
        const r = passo('●', `${v.verbo} ${x.dataset.nome}`, { esito: $('.file__quante', x).textContent, tono: 't-strumento', pensiero: v.pensiero, dentro: v.diff.length ? el('div', `differenze${v.nuovo ? ' differenze--nuovo' : ''}`, ...nodiRighe(v.diff, v.nuovo)) : '' });
        x.closest('.passo').replaceWith(r);
    }
    if (fuoco) b.focus({ preventScroll: true });
    const origine = c.scheda ? sciogli(c) : null;
    inFondo();
    // a yes to a command is not a yes to each file it makes: it counts for the first, the one that matters most
    return { chip: b, origine, chiesto: c.chiesto && !(c.fatti > 1) };
}

export const riga = (testo) => fermo('⎿', testo);

/* ---------- the question ---------- */
let numero = 0;

/** The call a question is about: the last one of that tool still without result. */
function chiamataDi(ask) {
    const delegato = /^\[([^\]\n]+)\] /.exec(ask.summary)?.[1];
    return [...chiamate.values()].findLast((c) => c.name === ask.tool && (delegato ? c.from === delegato : !c.from));
}

function sezione(titoloNodi) {
    const titolo = el('h3', 'domanda__titolo', segno('?', 't-domanda'), ...titoloNodi);
    titolo.id = `domanda-${++numero}`;
    const s = el('section', 'domanda');
    s.setAttribute('aria-labelledby', titolo.id);
    return [s, titolo];
}

const tasto = (lettera, testo, cls, id) => {
    const b = bottone(cls, segno(lettera, 'lettera'), testo);
    b.dataset.tasto = lettera;
    // The second click of a double click must not answer the question that took this one's place.
    b.onclick = (e) => e.detail < 2 && gancio.rispondi(id, { answer: lettera });
    return b;
};

function permesso(ask) {
    const c = chiamataDi(ask);
    const cambio = ask.change;
    const motivo = ask.reason;
    const comando = ask.command;
    const tipo = cambio ? (ask.tool === 'write_file' ? 'write' : 'edit') : comando !== undefined ? 'shell' : 'altro';
    const chi = /^\[([^\]\n]+)\] /.exec(ask.summary)?.[1];
    const riassunto = chi ? ask.summary.slice(chi.length + 3) : ask.summary;
    const cosa = cambio ? `${T.fareQuesto[tipo]} ${cambio.name}` : comando !== undefined ? T.questoComando : T.questaAzione;
    const detto = corrente().lastElementChild?.matches('.risposta') ? corrente().lastElementChild : null;
    const [s, titolo] = sezione([T.consentire, el('strong', '', cosa), motivo ? ' ' : null, motivo ? el('span', 'domanda__motivo', `(${motivo})`) : null, chi ? ` · ${chi}` : null, T.interrogativo]);

    const corpo = el(
        'div',
        'scheda__corpo',
        cambio ? el('div', `differenze${cambio.isNew ? ' differenze--nuovo' : ''}`, ...nodiRighe(cambio.diff, cambio.isNew)) : el('p', 'comando', segno(comando !== undefined ? '$' : '●', 't-strumento'), el('code', '', comando ?? [riassunto, ask.args].filter(Boolean).join('\n')))
    );
    corpo.tabIndex = 0;
    corpo.setAttribute('role', 'region');
    corpo.setAttribute('aria-label', cambio ? T.propostaNome(cambio.name) : comando !== undefined ? T.comandoNome : T.azioneNome);
    const inizio = cambio ? daDove(cambio.diff, cambio.isNew) : 0;
    const nota = el('span', 'debole scheda__stato');
    const testata = cambio
        ? [icona('i-foglio'), el('span', 'scheda__nome', cambio.name), nota]
        : [el('span', 'debole', T.nonAncora), el('span', 'scheda__nome', st.stato?.cwd ?? ''), ask.background ? el('span', 'debole', T.inSfondo) : null];
    const card = el('div', 'scheda', el('div', 'scheda__testata', ...testata), corpo);
    if (cambio) corpo.addEventListener('scroll', () => daRiga(st.domande.get(ask.id)), { passive: true });

    const ha = (k) => ask.choices.includes(k);
    const altre = el('div', 'risposte risposte--altre', ha('f') ? tasto('f', T.sempreFile, 'bordato', ask.id) : null, ha('s') ? tasto('s', T.regola, 'bordato', ask.id) : null);
    altre.hidden = true;
    let apre = null;
    const note = el('div', 'domanda__note');
    if (motivo) note.append(el('p', 'domanda__nota', T.notaObbligata));
    else if (altre.childElementCount) {
        apre = bottone('piano', T.altro);
        apre.setAttribute('aria-expanded', 'false');
        note.append(el('p', 'domanda__nota', ha('a') ? T.notaSempre : null));
        if (ask.rule) note.append(el('p', 'domanda__nota', ...T.notaRegola(ask.rule).map((p) => (typeof p === 'string' ? p : el('code', '', p.c)))));
        note.hidden = true;
        apre.onclick = () => {
            altre.hidden = note.hidden = !altre.hidden;
            apre.setAttribute('aria-expanded', String(!altre.hidden));
            gancio.misura();
        };
    }
    const [pb, pd] = pensato(c?.pensiero);
    // Yes is filled only when no is not the answer the terminal starts from.
    const ambito = T.ambiti[ask.tool] ?? ask.tool;
    const risposte = el('div', 'risposte', tasto('y', T.si, motivo ? 'bordato' : 'pieno', ask.id), tasto('n', T.no, 'bordato', ask.id), ha('a') ? tasto('a', T.sempre(ambito), 'bordato', ask.id) : null, apre);
    const modo = el('p', 'domanda__nota domanda__modo');
    modo.hidden = true;
    s.append(el('div', 'passo--riga domanda__riga', titolo, pb, pd), card, risposte, altre, note, modo);

    const d = { id: ask.id, kind: 'approval', ask, scheda: s, foglio: card, corpo, nota, scelte: ask.choices.join(''), detto, chiamata: c, prima: inizio, tipo, cosa: cambio || motivo ? `${cosa}${motivo ? `, ${motivo}` : ''}` : `${cosa}: ${comando ?? riassunto}` };
    st.domande.set(ask.id, d);
    daRiga(d);
    return d;
}

/** The head of a proposal says from which line the card is showing it, whatever the size of the window. */
export function daRiga(d) {
    if (!d?.ask.change) return;
    const c = d.ask.change;
    if (!c.isNew) return void (d.nota.textContent = d.approvata ? T.scrivendo : T.modifica(c.added, c.removed));
    const linee = $$('.dif', d.corpo);
    const su = d.corpo.scrollTop;
    let da = su > 1 && linee.length ? linee.findIndex((x) => x.offsetTop - x.parentElement.offsetTop >= su - 2) : 0;
    if (!d.scheda.isConnected) da = d.prima;
    const n = da > 0 ? Number($('.dif__numero', linee[da])?.textContent) : 0;
    d.nota.textContent = d.approvata ? T.scrivendo : T.fileNuovo(c.added, n);
}
export const primaRiga = (d) => {
    const r = d?.corpo && $$('.dif', d.corpo)[d.prima];
    return r && d.prima ? r.offsetTop - r.parentElement.offsetTop : 0;
};

function scelta(tipo, nome, valore, titolo, descrizione) {
    const i = document.createElement('input');
    i.type = tipo;
    i.name = nome;
    i.value = valore;
    return el('label', `scelta scelta--domanda${descrizione ? '' : ' scelta--corta'}`, i, el('span', '', el('b', '', titolo), descrizione ?? null));
}

function domande(ask) {
    const [s, titolo] = sezione([T.domandeTitolo(ask.questions.length)]);
    const modulo = el('form', 'domande');
    modulo.noValidate = true;
    ask.questions.forEach((q, k) => {
        const g = el('fieldset', 'domande__una', el('legend', '', q.title));
        g.dir = 'auto';
        for (const o of q.options) g.append(scelta(q.allowMultiple ? 'checkbox' : 'radio', `q-${ask.id}-${k}`, o.label, o.label, o.description));
        if (q.allowCustomAnswer) {
            const i = el('input', 'domande__testo');
            i.type = 'text';
            i.name = `own-${ask.id}-${k}`;
            i.dir = 'auto';
            g.append(el('label', 'domande__propria', el('span', '', T.propria), i));
        }
        modulo.append(g);
    });
    const errore = el('p', 'errore-campo');
    errore.setAttribute('role', 'alert');
    const manda = el('button', 'pieno', ask.questions.length > 1 ? T.manda : T.mandaUna);
    manda.type = 'submit';
    const salta = bottone('bordato', T.salta2);
    modulo.append(el('div', 'risposte', manda, salta), errore);
    const raccolte = () =>
        ask.questions.map((q, k) => {
            const picked = $$(`input[name="q-${ask.id}-${k}"]:checked`, modulo).map((i) => i.value);
            const own = $(`input[name="own-${ask.id}-${k}"]`, modulo)?.value.trim();
            // one answer asked: what the person wrote counts, not the option marked before writing it
            return { picked: own && !q.allowMultiple ? [] : picked, ...(own ? { own } : {}) };
        });
    modulo.addEventListener('submit', (ev) => {
        ev.preventDefault();
        const answers = raccolte();
        if (!answers.some((a) => a.picked.length || a.own)) return void (errore.textContent = T.scegli);
        errore.textContent = '';
        gancio.rispondi(ask.id, { answers });
    });
    modulo.addEventListener('change', () => (errore.textContent = ''));
    salta.onclick = () => gancio.rispondi(ask.id, { answers: ask.questions.map(() => ({ picked: [] })) });
    const [pb, pd] = pensato([...chiamate.values()].findLast((c) => c.name === 'ask_user_questions')?.pensiero);
    s.append(el('div', 'passo--riga domanda__riga', titolo, pb, pd), modulo);
    const d = { id: ask.id, kind: 'questions', ask, scheda: s, corpo: modulo, scelte: '', titolo: ask.questions.map((q) => q.title).join(' ') };
    st.domande.set(ask.id, d);
    return d;
}

/** «Keep going?» and trust: the terminal starts from no, so neither button is filled. */
function siNo(ask) {
    const fiducia = ask.kind === 'trust';
    const [s, titolo] = sezione([fiducia ? T.fiduciaTitolo(ask.folder) : T.avantiTitolo]);
    const perche = el('p', 'risposta', fiducia ? T.fiducia(ask.hooks, ask.allow) : ask.why);
    perche.dir = 'auto';
    const corpo = el('div', 'domanda__perche', perche, fiducia ? el('ul', 'domanda__file', ...ask.files.map((f) => el('li', '', f))) : null);
    const risposte = el('div', 'risposte', tasto('y', T.si, 'bordato', ask.id), tasto('n', T.no, 'bordato', ask.id));
    s.append(el('div', 'passo--riga domanda__riga', titolo), corpo, risposte);
    const d = { id: ask.id, kind: ask.kind, ask, scheda: s, corpo, scelte: 'yn', titolo: fiducia ? T.fiduciaTitolo(ask.folder) : T.avantiTitolo };
    st.domande.set(ask.id, d);
    return d;
}

/** Not signed in to Proton: one button, and after it the wait. */
function accedi(ask) {
    const [s, titolo] = sezione([T.accediTitolo]);
    const corpo = el('div', 'domanda__perche', ask.error ? el('p', 'errore-campo', T.accediFallito(ask.error)) : null, el('p', 'risposta', T.accediNota));
    const b = bottone('pieno', T.accediBottone);
    b.onclick = (e) => e.detail < 2 && gancio.rispondi(ask.id, { answer: 'y' });
    s.append(el('div', 'passo--riga domanda__riga', titolo), corpo, el('div', 'risposte', b));
    const d = { id: ask.id, kind: 'signin', ask, scheda: s, corpo, scelte: '', titolo: T.accediTitolo };
    st.domande.set(ask.id, d);
    return d;
}
export function accesso(url) {
    const a = el('a', '', T.accediDiNuovo);
    a.href = url;
    a.target = '_blank';
    a.rel = 'noreferrer';
    corrente().append(el('p', 'risposta', T.accediAttesa, ' ', a));
    voce(T.accediAttesa);
    inFondo();
}

export function chiedi(ask) {
    chiudiRisposta();
    const d = ask.kind === 'approval' ? permesso(ask) : ask.kind === 'questions' ? domande(ask) : ask.kind === 'signin' ? accedi(ask) : siNo(ask);
    corrente().append(d.scheda);
    entra(d.scheda);
    gancio.domande(d);
    return d;
}

function togliScheda(c) {
    c.scheda?.scheda.remove();
    c.scheda = null;
}

/** The card leaves the conversation; what it showed goes on in the sheet. */
function sciogli(c) {
    const d = c.scheda;
    c.scheda = null;
    if (!d.foglio.isConnected) return null;
    const r = d.foglio.getBoundingClientRect();
    const copia = d.foglio.cloneNode(true);
    const su = d.corpo.scrollTop;
    const rigaVista = Math.max(0, $$('.dif', d.corpo).findIndex((x) => x.offsetTop - d.corpo.offsetTop >= su - 2));
    d.scheda.remove();
    return { r, copia, su, riga: rigaVista, getBoundingClientRect: () => r };
}

export function risposto(e) {
    const d = st.domande.get(e.id);
    if (!d) return null;
    st.domande.delete(e.id);
    const dentro = d.scheda.contains(document.activeElement);
    if (d.kind === 'approval') {
        const c = d.chiamata;
        const si = ['y', 'a', 'f', 's'].includes(e.answer);
        if (c) {
            c.risposta = e.answer;
            c.chiesto = si && !st.replica;
            if (d.ask.change) c.quante = d.ask.change.isNew ? `+${d.ask.change.added}` : `+${d.ask.change.added} −${d.ask.change.removed}`;
        }
        if (si && d.ask.change && c && !st.replica) {
            // the card waits for the file to be written, then travels to the sheet
            c.scheda = d;
            d.approvata = true;
            for (const x of $$(':scope > .risposte, :scope > .domanda__note, :scope > .domanda__nota, :scope > .domanda__riga .domanda__titolo > .segno', d.scheda)) x.remove();
            daRiga(d);
        } else d.scheda.remove();
    } else {
        d.scheda.remove();
        if (e.answer === 'stopped') riga(T.domandaFermata);
        else if (d.kind === 'questions') riga(T.risposto(e.answer));
        else if (d.kind === 'signin'); // the wait says it
        else {
            const esito = d.kind === 'continue' ? (e.answer === 'y' ? T.andatoAvanti : T.nonAvanti) : e.answer === 'y' ? T.fidato : T.nonFidato;
            riga(esito);
            voce(esito);
        }
    }
    if (e.note) riga(e.note);
    inFondo();
    return { d, dentro };
}

/* ---------- notices, errors, images ---------- */
const RETE = /^(no connection to Lumo|connection lost)/;

function riprendiRete() {
    if (!reteAperta) return;
    reteAperta = null;
    riga(T.tornata);
    voce(T.reteTornata);
    if (st.lavora) lavoro(T.pensa);
}

export function avviso(e) {
    const yolo = /^yolo: not asked \(([\s\S]*)\)$/.exec(e.text);
    if (yolo) {
        const c = [...chiamate.values()].findLast((x) => x.label === e.label);
        if (c) return void (c.yolo = yolo[1]);
        return void fermo('⎿', T.yoloNonChiesto(yolo[1]), 't-domanda');
    }
    if (e.from && !RETE.test(e.text)) {
        const p = el('p', 'passo passo--fermo', segno('⎿'), e.label ? `${e.label}: ${e.text}` : e.text);
        p.dir = 'auto';
        $('.mucchio__corpo', gruppoDi(e.from)).append(p);
        return void inFondo();
    }
    chiudiRisposta();
    if (RETE.test(e.text)) {
        if (!reteAperta) voce(T.reteAnnuncio);
        reteAperta?.remove(); // the latest attempt takes the place of the one before
        reteAperta = fermo('…', e.text, 't-rimozione');
        lavoro(T.senzaRete, 'errore');
        return;
    }
    riprendiRete();
    fermo('⎿', e.label ? `${e.label}: ${e.text}` : e.text).dir = 'auto';
}

export const sessioneScaduta = (testo) => /lumo-cli login|session expired|not signed in/i.test(testo);

export function errore(e) {
    chiudiRisposta();
    pensieroSolo();
    reteAperta = null;
    if (sessioneScaduta(e.text)) {
        const [s, titolo] = sezione([T.scadutoTitolo]);
        const come = el('p', 'risposta', ...T.scaduto.map((p) => (typeof p === 'string' ? p : el('code', '', p.c))));
        s.append(el('div', 'passo--riga domanda__riga', titolo), come);
        corrente().append(s);
        voce(`${T.scadutoTitolo}. ${come.textContent}`);
    } else {
        fermo('✗', e.text, 't-rimozione').dir = 'auto';
        voce(e.text);
    }
    if (st.lavora) lavoro(T.pensa, 'errore');
    inFondo();
}

export function immagine(e) {
    chiudiRisposta();
    const nome = e.path.split(/[\\/]/).pop();
    const img = el('img');
    img.alt = T.immagine(nome);
    img.src = e.url;
    img.onload = () => inFondo();
    // The picture stays reachable in a tab of its own also when the window may not draw it.
    img.onerror = () => img.replaceWith(el('p', 'immagine__senza', T.immagineNonMostrata));
    // read aloud or listed among the links, the name says which picture opens
    const a = el('a', 'immagine__apri', T.immagineApri, el('span', 'solo-lettori', `: ${e.path.split(/[\\/]/).pop()}`));
    a.href = e.url;
    a.target = '_blank';
    a.rel = 'noopener';
    a.title = T.nuovaSchedaNota;
    // Inside the folder, the path is told from there (cwd may be written with ~).
    const cartella = `${(st.stato?.cwd ?? '').replace(/^~/, '')}/`;
    const i = cartella === '/' ? -1 : e.path.indexOf(cartella);
    const dove = i < 0 ? e.path : e.path.slice(i + cartella.length);
    corrente().append(el('figure', 'immagine', img, el('figcaption', '', el('span', 'immagine__nome', dove), a)));
    inFondo();
}

export function ripresa() {
    const p = fermo('⎿', T.ripresa);
    p.classList.add('passo--ripresa');
}

/** The end of a reply. Returns what Lumo said last. */
export function fineTurno(e) {
    chiudiRisposta();
    pensieroSolo();
    reteAperta = null;
    attivo = false;
    for (const c of [...chiamate.values()]) {
        chiamate.delete(c.id);
        const testo = passo('○', c.label, { esito: e.stopped ? T.nonEseguitoFermato : T.interrotto, pensiero: c.pensiero });
        if (c.riga) c.riga.replaceWith(testo);
        else if (c.from) nelGruppo(c.from, testo);
        else corrente().append(testo);
    }
    for (const c of concluse.values()) togliScheda(c);
    concluse.clear();
    if (e.stopped) fermo('⎿', T.fermato);
    inFondo();
    const ultime = $$(':scope > .risposta', corrente());
    // innerText: paragraphs and list items stay apart when read out
    return ultime.at(-1)?.innerText.replace(/\s+/g, ' ').trim() ?? '';
}

/** After a replay: draw what was only collected. */
export function fineReplica() {
    if (blocco) {
        blocco.mostrato = blocco.testo.length;
        disegna(blocco);
        if (blocco.finita) blocco = null;
    }
}

export const vuoto = () => !turni.childElementCount;
export const ultimoChip = (path) => $$('.file', turni).findLast((x) => x.dataset.path === path);
