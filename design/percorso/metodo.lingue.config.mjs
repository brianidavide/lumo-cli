// Configurazione degli strumenti della skill per le 24 lingue del sito costruito (incarico 13). Si usa con
//   METODO_CONFIG=metodo.lingue.config.mjs METODO_RADICE=<cartella del sito> node lavoro/lancia.mjs esame-impaginazione.mjs …
// Le pagine sono quelle di site/ (l'inglese in index.html, le altre in <codice>/index.html), ognuna con lo stato «a riposo», il menu e l'elenco
// delle lingue aperti (le tre cose che la lunghezza delle parole cambia di più). METODO_STATI=0: solo le pagine a riposo (alfabeti-qa).
// Le lingue sono quelle che il sito ha davvero: si leggono dalle cartelle di METODO_RADICE.
import base from './metodo.config.mjs';
import {existsSync, readFileSync} from 'node:fs';
import {join, resolve} from 'node:path';

const CODICI = ['bg', 'cs', 'da', 'de', 'el', 'en', 'es', 'et', 'fi', 'fr', 'ga', 'hr', 'hu', 'it', 'lt', 'lv', 'mt', 'nl', 'pl', 'pt', 'ro', 'sk', 'sl', 'sv'];
const RADICE = resolve(process.env.METODO_RADICE || '../../site');
const url = (k) => (k === 'en' ? 'index.html' : `${k}/index.html`);
const lingue = CODICI.filter((k) => existsSync(join(RADICE, url(k))));
const conStati = process.env.METODO_STATI !== '0';
const aspetta = (p, ms = 450) => p.waitForTimeout(ms);
const conMenu = (p) => p.isVisible('.menu__pulsante');
const pagine = lingue.flatMap((k) => [
  {nome: `l-${k}`, url: url(k)},
  ...(conStati ? [
    {nome: `l-${k}-menu`, url: url(k), dopo: async (p) => { if (!(await conMenu(p))) return false; await p.click('.menu__pulsante'); await aspetta(p); }, inVista: '.menu__pulsante, .testata__sezioni'},
    {nome: `l-${k}-lingua`, url: url(k), dopo: async (p) => { await p.click('.lingua__pulsante'); await aspetta(p); }, inVista: '.lingua__pulsante, .lingua__elenco'},
  ] : []),
]);
const nomi = pagine.map((p) => p.nome);
// il testo «Page language» è per i lettori di schermo al telefono (1 px, ritagliato apposta): in ogni lingua è il suo nome (nav.language)
const etichetta = (k) => { const h = readFileSync(join(RADICE, url(k)), 'utf8'); return (/<span class="lingua__etichetta">([\s\S]*?)<\/span>(?=\s*<span class="lingua__nome")/.exec(h) || [])[1]?.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').trim(); };
// lo strumento nomina l'elemento con il suo testo proprio: una parola con il trattino sta in uno span a parte (.intero), quindi si dichiara il pezzo prima di lei («Lingwa tal-paġna» → «Lingwa»)
const cosaDi = (t) => { const p = t.split(/\s+/); const i = p.findIndex((x) => x.includes('-')); return (i > 0 ? p.slice(0, i) : p).join(' '); };
const limitiBase = base.limiti.filter((l) => l.cosa !== 'Page language');
const limitiEtichetta = lingue.flatMap((k) => ['TAGLIATO', 'TAGLIATO SOTTO', 'SOPRA'].map((che) => ({
  pagina: nomi.filter((n) => n === `l-${k}` || n.startsWith(`l-${k}-`)), misure: '*x*', che, cosa: cosaDi(etichetta(k)),
  perche: 'testo per i lettori di schermo nascosto apposta al telefono (componenti.css, .lingua__etichetta sotto i 40rem), nella lingua della pagina (nav.language); non è un testo che si taglia',
})));
// una parola con il trattino nell'etichetta nascosta (.intero, «tal-paġna») è un inline-block più largo della scatola di 1 px: esce, apposta, come l'etichetta
const limitiIntero = lingue.flatMap((k) => (etichetta(k) || '').split(/\s+/).filter((x) => x.includes('-')).map((parola) => ({
  pagina: nomi.filter((n) => n === `l-${k}` || n.startsWith(`l-${k}-`)), misure: '*x*', che: 'ESCE', cosa: parola,
  perche: 'parola dell\'etichetta della lingua, nascosta per i lettori di schermo (1 px, ritagliata apposta; componenti.css, .lingua__etichetta): esce dalla sua scatola di 1 px e non si vede',
})));
export default {
  ...base,
  pagine,
  lingue: lingue,
  limiti: [...limitiBase.map((l) => ({...l, pagina: nomi})), ...limitiEtichetta, ...limitiIntero],
  sopra: [],
};
