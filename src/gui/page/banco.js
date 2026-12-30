// The cat on the edge of the field and the line beside it: what Lumo is doing now, and for how long.
import { $, curva, durata, radice, ridotto, st } from './comuni.js';

const FACCE = { riposo: '( •ᴥ• )', chiusi: '( -ᴥ- )', sinistra: '(•ᴥ•  )', destra: '(  •ᴥ•)', domanda: '( °ᴥ° )', no: '( -ᴥ- )', errore: '( ×ᴥ× )', fatto: '( ^ᴥ^ )' };

export function faccia(nome) {
    $('[data-faccia]').textContent = FACCE[nome];
    $('.gatto').dataset.umore = nome;
}
export const umore = () => $('.gatto').dataset.umore;

let orologio = 0;
let lato = 0;
let inizio = 0;
let ritorno = 0;
/** When the work in progress began, as far as this page knows. */
export function segnaInizio(quando) {
    inizio = quando;
}

/** `muso`: a face that stays (a question, an error); without it the eyes move while Lumo works. */
export function lavoro(testo, muso) {
    const p = $('[data-lavoro]');
    p.hidden = false;
    const t = $('[data-lavoro-testo]');
    if (t.textContent !== testo) t.textContent = testo;
    p.classList.toggle('lavoro--chiede', muso === 'domanda');
    clearInterval(orologio);
    $('[data-lavoro-tempo]').textContent = '';
    if (muso) return faccia(muso);
    const muovi = () => {
        if (radice.dataset.moto === 'no' || ridotto.matches) return faccia('riposo');
        faccia(lato++ % 2 ? 'destra' : 'sinistra');
        if (inizio) $('[data-lavoro-tempo]').textContent = ` · ${Math.max(0, Math.floor((Date.now() - inizio) / 1000))}s`;
    };
    muovi();
    orologio = setInterval(muovi, durata('--passo-gatto') || parseFloat(curva('--passo-gatto')) || 900);
}

/** Lumo has stopped: a face that says how it went, then rest. */
export function riposa(muso = 'riposo') {
    clearInterval(orologio);
    $('[data-lavoro]').hidden = true;
    clearTimeout(ritorno);
    faccia(st.replica ? 'riposo' : muso);
    if (muso !== 'riposo' && !st.replica) ritorno = setTimeout(() => !st.lavora && !st.domande.size && faccia('riposo'), 2400);
}
