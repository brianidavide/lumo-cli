// Configurazione degli strumenti della skill per il percorso (incarichi 07, 09 e 11).
// L'indirizzo viene da lavoro/lancia.mjs (METODO_BASE): serve la cartella su una porta libera mentre lo strumento gira.
// Ogni stato che cambia l'impaginazione è una voce di «pagine» con il gesto («dopo») e ciò che il gesto apre («inVista»).
const aspetta = (p, ms = 450) => p.waitForTimeout(ms);
// chi prova una scena la porta in cima allo schermo, come fa chi legge, prima del gesto: «inVista» guarda che la scena intera e il suo effetto restino lì
const inCima = async (p, sel, dove = 'start') => { await p.evaluate(([s, d]) => document.querySelector(s).scrollIntoView({ block: d }), [sel, dove]); await p.waitForTimeout(150); };
// il telefono e il tablet mostrano il pulsante del menu delle sezioni; al computer le voci stanno in riga
const conMenu = (p) => p.isVisible('.menu__pulsante');
// la sessione del primo schermo con «riduci movimento» arriva alla domanda subito
const domanda = (p) => p.waitForSelector('[data-sessione] .riga .tasto:not([disabled])', { state: 'attached', timeout: 12000 });
// una copia che il browser rifiuta (permesso negato, pagina senza fuoco): l'errore che la persona può incontrare
const copiaRifiutata = (p) => p.evaluate(() => {
  Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText: () => Promise.reject(new DOMException('denied', 'NotAllowedError')) } });
});

// incarico 22: i blocchi che al telefono si aprono con un pulsante (sotto i 40rem), il selettore dei giudici, i dettagli dei dati, la scelta del modello nella tabella,
// la copia riuscita. Ogni stato è una pagina: il gesto, e ciò che il gesto apre con la scena in cui si vede (inVista).
const apriRichiudibile = (contenitore, corpo) => async (p) => {
  const sel = `${contenitore} .richiudi__pulsante`;
  if (!(await p.isVisible(sel))) return false; // al computer il blocco è già aperto: lo stato non esiste
  await p.evaluate((s) => document.querySelector(s).scrollIntoView({ block: 'center' }), sel); await p.waitForTimeout(150); // al centro: sotto la testata fissa il tasto ha mezzo pixel coperto e il gesto lo coprirebbe
  await p.click(sel); await p.waitForTimeout(700);
  return (await p.getAttribute(sel, 'aria-expanded')) === 'true' ? undefined : false;
};
const copiaRiuscita = (p) => p.evaluate(() => { Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText: () => Promise.resolve() } }); });
const statiNuovi = [
  { nome: 'giudice-codex', url: 'index.html', dopo: async (p) => { await inCima(p, '[data-classifica]'); await p.click('[data-giudice-scelto="codex"]'); await aspetta(p, 1100); }, inVista: '[data-classifica] .finestra__barra, [data-classifica] .classifica' },
  { nome: 'giudice-claude-tastiera', url: 'index.html', dopo: async (p) => { await inCima(p, '[data-classifica]'); await p.focus('[data-giudice-scelto="both"]'); await p.keyboard.press('ArrowRight'); await aspetta(p, 1100); }, inVista: '[data-classifica] .finestra__barra, [data-classifica] .classifica' },
  { nome: 'compiti-aperti', url: 'index.html', dopo: apriRichiudibile('.banco__compiti'), inVista: '.banco__compiti .richiudi__pulsante, #compiti-riquadro' },
  { nome: 'metodo-aperto', url: 'index.html', dopo: apriRichiudibile('.banco__metodo'), inVista: '.banco__metodo .richiudi__pulsante, #banco-metodo' },
  { nome: 'roadmap-aperta', url: 'index.html', dopo: apriRichiudibile('.banco__tappe'), inVista: '.banco__tappe .richiudi__pulsante, #banco-tappe' },
  { nome: 'avvio-comandi-aperti', url: 'index.html', dopo: apriRichiudibile('.avvio__passi'), inVista: '.avvio__passi .richiudi__pulsante, #avvio-comandi' },
  { nome: 'avvio-terminale-aperto', url: 'index.html', dopo: apriRichiudibile('.avvio'), inVista: '.avvio > .richiudi__etichetta .richiudi__pulsante, #avvio-terminale' },
  { nome: 'permessi-elenco-aperto', url: 'index.html', dopo: apriRichiudibile('.permessi__guardie'), inVista: '.permessi__guardie .richiudi__pulsante, #permessi-elenco' },
  { nome: 'quota-comandi-aperti', url: 'index.html', dopo: apriRichiudibile('.quota__testo'), inVista: '.quota__testo .richiudi__pulsante, #quota-comandi' },
  { nome: 'integra-comandi-aperti', url: 'index.html', dopo: apriRichiudibile('.integra__testo'), inVista: '.integra__testo .richiudi__pulsante, #integra-comandi' },
  { nome: 'dati-cronologia', url: 'index.html', dopo: async (p) => { await inCima(p, '.dati__altro'); await p.click('.dati__altro .apri:nth-child(1) summary'); await aspetta(p, 600); }, inVista: '.dati__altro .apri[open] summary, .dati__altro .apri[open] .apri__dentro' },
  { nome: 'dati-fornitori', url: 'index.html', dopo: async (p) => { await inCima(p, '.dati__altro'); await p.click('.dati__altro .apri:nth-child(2) summary'); await aspetta(p, 600); }, inVista: '.dati__altro .apri[open] summary, .dati__altro .apri[open] .apri__dentro' },
  { nome: 'modello-dalla-tabella', url: 'index.html', dopo: async (p) => { await inCima(p, '.modelli'); await p.click('[data-riga-modello="lumo-lite"] button'); await aspetta(p, 900); }, inVista: '.modelli, [data-quota] .stato' },
  { nome: 'copia-riuscita', url: 'index.html', dopo: async (p) => { await copiaRiuscita(p); await inCima(p, '#p-npm .riga-comando', 'center'); await p.click('#p-npm .copia'); await aspetta(p, 300); }, inVista: '#p-npm .riga-comando, #p-npm .copia' },
];

// tutte le pagine e gli stati della configurazione, per i limiti che valgono per ognuna (incarico 22: gli stati nuovi hanno gli stessi limiti dichiarati dalla direzione)
// le larghezze sotto i 40rem (640 px) della soglia di pagina.css: sui dispositivi (dispositivi.mjs) e sull'elenco di soglie.mjs
const LARGHEZZE_TELEFONO = ['320x900', '329x900', '339x900', '340x900', '345x900', '351x900', '352x900', '440x900', '528x900', '529x900', '546x900', '563x900', '564x900', '601x900', '639x900', '360x760', '360x740', '390x844', '412x915', '466x678', '326x326', '440x706', '440x744', '421x616', '750x832'].filter((m) => parseInt(m, 10) < 640 || m === '750x832' ? parseInt(m, 10) < 640 : false).join(', ');
const NOMI_PAGINE = ['pagina', 'tedesco-lungo', 'menu', 'lingua', 'menu-e-lingua', 'risposta-y', 'risposta-n', 'modo-yolo', 'installa-archivio', 'installa-sorgenti', 'permessi-auto-edit', 'permessi-yolo-web', 'permessi-plan', 'quota-lite', 'domanda-aperta', 'copia-rifiutata', ...statiNuovi.map((x) => x.nome)];
const TUTTE_LE_PAGINE = NOMI_PAGINE;
export default {
  base: process.env.METODO_BASE || 'http://127.0.0.1:8000/',
  sorgenti: {
    token: 'tokens.css',
    css: ['componenti.css', 'pagina.css', 'catalogo.css'],
    html: ['index.html', 'catalogo.html', 'prova-de.html'],
    script: ['copia.js', 'sessione.js', 'pagina.js', 'catalogo.js'],
    perElemento: ['--i', '--l', '--a', '--scala', '--n', '--riserva', '--r', '--v', '--g', '--q', '--colonna'], // incarico 22: --colonna (in em di carattere piccolo) è la parola più lunga dei collegamenti del piede nella lingua della pagina, calcolata dalla build con le larghezze di Inter (lavoro/pagina.mjs, parolaLunga); incarico 20: --v (un voto, 0-10), --g (il voto di un giudice o un segno della scala), --q (una quota 0-1 del lavoro) vengono dai dati di benchmark.json, una riga per elemento; --r: la riga della tabella del benchmark (lavoro/pagina.mjs), perché al telefono «Mean score» passi in seconda colonna
    vincoli: {},
    soglie: ['36em', '17em', '19rem', '18.99rem', '40rem', '64rem', '63.99rem', '39.99rem', '47.99rem', '29.99rem', '30rem', '39.99rem', '21.99rem', '21.24rem', '99.99rem', '32rem'], // 32rem (incarico 20): un elenco di comandi largo almeno 512 px mette frase e comando in due colonne; 99.99rem (incarico 20): fino a 1600 px la testata tiene sei voci in riga, modelli e integrazioni restano nel menu;  21.99rem e 21.24rem: la riga dei sei tasti al telefono (padding più stretto, poi due righe da tre)
  },
  lingua: 'en',
  attesa: 700,
  cartella: process.env.METODO_CARTELLA || '/tmp/metodo-qa-lumo',
  // la pagina e ogni stato che la cambia
  pagine: [
    { nome: 'pagina', url: 'index.html' },
    // la stessa pagina con il testo allungato come il tedesco (lavoro/genera-prova-de.mjs): righe più lunghe, parole composte lunghe
    { nome: 'tedesco-lungo', url: 'prova-de.html' },
    { nome: 'menu', url: 'index.html', dopo: async (p) => { if (!(await conMenu(p))) return false; await p.click('.menu__pulsante'); await aspetta(p); }, inVista: '.menu__pulsante, .testata__sezioni' },
    { nome: 'lingua', url: 'index.html', dopo: async (p) => { await p.click('.lingua__pulsante'); await aspetta(p); }, inVista: '.lingua__pulsante, .lingua__elenco' },
    { nome: 'menu-e-lingua', url: 'index.html', dopo: async (p) => { if (!(await conMenu(p))) return false; await p.click('.menu__pulsante'); await aspetta(p, 200); await p.click('.lingua__pulsante'); await aspetta(p); }, inVista: '.lingua__pulsante, .lingua__elenco' },
    { nome: 'risposta-y', url: 'index.html', dopo: async (p) => { await domanda(p); await p.keyboard.press('y'); await aspetta(p, 300); }, inVista: '[data-sessione] .stato, [data-sessione] .file' },
    { nome: 'risposta-n', url: 'index.html', dopo: async (p) => { await domanda(p); await p.keyboard.press('n'); await aspetta(p, 300); }, inVista: '[data-sessione] .stato' },
    { nome: 'modo-yolo', url: 'index.html', dopo: async (p) => { await p.click('[data-sessione] [data-modo]'); await p.click('[data-sessione] [data-modo]'); await aspetta(p, 300); }, inVista: '[data-sessione] .stato, [data-sessione] .file' },
    { nome: 'installa-archivio', url: 'index.html', dopo: async (p) => { await inCima(p, '[data-schede]'); await p.click('#s-arch'); await aspetta(p); }, inVista: '#s-arch, #p-arch' },
    { nome: 'installa-sorgenti', url: 'index.html', dopo: async (p) => { await inCima(p, '[data-schede]'); await p.click('#s-src'); await aspetta(p); }, inVista: '#s-src, #p-src' },
    { nome: 'permessi-auto-edit', url: 'index.html', dopo: async (p) => { await inCima(p, '[data-permessi]'); await p.click('[data-imposta="auto-edit"]'); await aspetta(p, 900); }, inVista: '[data-permessi] .scelta-modo, [data-permessi] .chiamate' },
    { nome: 'permessi-yolo-web', url: 'index.html', dopo: async (p) => { await inCima(p, '[data-permessi]'); await p.click('[data-imposta="yolo"]'); await p.click('[data-web]'); await aspetta(p, 900); }, inVista: '[data-permessi] .scelta-modo, [data-permessi] .chiamate, [data-web]' },
    { nome: 'permessi-plan', url: 'index.html', dopo: async (p) => { await inCima(p, '[data-permessi]'); await p.click('[data-imposta="plan"]'); await aspetta(p, 900); }, inVista: '[data-permessi] .scelta-modo, [data-permessi] .chiamate' },
    { nome: 'quota-lite', url: 'index.html', dopo: async (p) => { await inCima(p, '[data-quota]'); await p.click((await p.isVisible('[data-modello="lumo-lite"]')) ? '[data-modello="lumo-lite"]' : '[data-riga-modello="lumo-lite"] button'); await aspetta(p, 900); }, inVista: '[data-quota] .quota__modelli, [data-quota] .stato' }, // incarico 22: al telefono i cinque tasti della scena non ci sono, la scelta è la tabella dei modelli
    { nome: 'domanda-aperta', url: 'index.html', dopo: async (p) => { await inCima(p, '.domande'); await p.click('.domanda summary'); await aspetta(p, 600); }, inVista: '.domanda[open]' },
    { nome: 'copia-rifiutata', url: 'index.html', dopo: async (p) => { await copiaRifiutata(p); await inCima(p, '#p-npm .riga-comando', 'center'); await p.click('#p-npm .copia'); await aspetta(p, 300); }, inVista: '#p-npm .riga-comando, #p-npm .copia__esito' },
    ...statiNuovi,
  ],
  // la sessione e i terminali sono il ritratto del prodotto: le lettere cliccabili dentro sono quelle del programma
  // fuori dall'esame: il testo per i lettori di schermo (1 px, ritagliato apposta), la riga che esce per far scorrere il file della
  // risposta (overflow nascosto apposta) e i segnaposto dei testi che Codex deve ancora scrivere
  escludi: '.solo-lettori, .file__righe, .segnaposto',
  ricostruzioni: '.finestra, .quota__scena, .file--codice',
  // Ciò che a certe misure la direzione ha deciso di non poter dare (nessuno per ora: si scrive qui con il rimando)
  limiti: [
    // incarico 25 (build): la testata di pagina.js toglie, un passo alla volta, le parole che non ci stanno (data-senza: etichetta, install, codice, versione, nome, benchmark): il testo resta per i lettori di schermo (1 px, ritagliato apposta, nel nome del pulsante), non si taglia
    ...['lingua__etichetta', 'lingua__nome', 'menu__nome'].flatMap((cosa) => ['TAGLIATO', 'TAGLIATO SOTTO'].map((che) => ({ pagina: TUTTE_LE_PAGINE, misure: '*x*', che, cosa,
      perche: 'testo per i lettori di schermo che la testata tiene nel nome del pulsante e non mostra quando la riga non lo regge (componenti.css, .testata[data-senza~=…]; pagina.js, PASSI); non è un testo che si taglia' }))),
    // «Page language» al telefono: il testo c'è solo per i lettori di schermo (1 px, ritagliato apposta) perché «English» da solo non dice che cosa si sceglie
    { pagina: TUTTE_LE_PAGINE,
      misure: '*x*', che: 'TAGLIATO', cosa: 'Page language',
      perche: 'testo per i lettori di schermo nascosto apposta al telefono (componenti.css, .lingua__etichetta sotto i 40rem); non è un testo che si taglia' },
    { pagina: TUTTE_LE_PAGINE,
      misure: '*x*', che: 'TAGLIATO SOTTO', cosa: 'Page language',
      perche: 'testo per i lettori di schermo nascosto apposta al telefono (componenti.css, .lingua__etichetta sotto i 40rem); non è un testo che si taglia' },
    { pagina: TUTTE_LE_PAGINE,
      misure: '*x*', che: 'SOPRA', cosa: 'Page language',
      perche: 'testo per i lettori di schermo nascosto apposta al telefono (componenti.css, .lingua__etichetta sotto i 40rem); non è un testo che si taglia' },
    { pagina: TUTTE_LE_PAGINE,
      misure: '*x*', che: 'TAGLIATO', cosa: 'span.banner__linea',
      perche: 'la riga dei comandi del banner finisce con «…» come fit() di screen.ts, deciso dalla direzione (giudizio, problema 3; ammesse.json «/help commands»)' },
    // incarico 22, trascritto dalla resa del ruolo di direzione (resa/progresso.md, «judge legend visually hidden»): la legenda dei due giudici sotto la classifica, al telefono, è
    // testo per i lettori di schermo (1 px, ritagliato apposta; pagina.css, .classifica__legenda sotto i 40rem): il segno dei due giudici è nel selettore e nei tratti delle barre
    ...['TAGLIATO', 'TAGLIATO SOTTO', 'ESCE'].map((che) => ({ pagina: TUTTE_LE_PAGINE, misure: `${LARGHEZZE_TELEFONO}, 820x1180`, che, cosa: 'classifica__legenda',
      perche: 'legenda dei giudici nascosta apposta al telefono (pagina.css, .classifica__legenda sotto i 40rem; resa/progresso.md): è testo per i lettori di schermo, non un testo che si taglia' })),
    ...['FUORI'].map((che) => ({ pagina: TUTTE_LE_PAGINE, misure: `${LARGHEZZE_TELEFONO}, 820x1180`, che, cosa: 'Grade from',
      perche: 'legenda dei giudici nascosta apposta al telefono (pagina.css, .classifica__legenda sotto i 40rem; resa/progresso.md): è testo per i lettori di schermo; a 820 px con il testo del browser al 125-200 % la soglia di 40rem cade sopra la larghezza' })),
    // incarico 22 (mio): i │ della striscia di stato, andando a capo, restano fuori dal riquadro che ritaglia, apposta (componenti.css, .stato-progetto__dentro): niente │ solo a inizio o a fine riga
    { pagina: TUTTE_LE_PAGINE, misure: '*x*', che: 'TAGLIATO', cosa: 'stato-progetto__dentro', perche: 'il riquadro della striscia ritaglia i │ che vanno a inizio riga (componenti.css, incarico 22); il testo delle voci non si taglia: a testo grande vanno a capo dentro di sé' },
  ],
  contrasto: { normale: 4.5, grande: 3 },
  temi: ['dark'],
  pezzi: 'body > :not(dialog, script, style, .solo-lettori) > :not(dialog, script, style)',
  // la sessione del telefono (decisione 7) e i pezzi che si aprono sopra: menu e lingua
  sopra: [
    { nome: 'menu', url: 'index.html', apri: async (p) => { await p.click('.menu__pulsante'); }, elemento: '.testata__sezioni' },
    { nome: 'lingua', url: 'index.html', apri: async (p) => { await p.click('.lingua__pulsante'); }, elemento: '.lingua__elenco' },
    { nome: 'lingua, computer', url: 'index.html', telefono: false, apri: async (p) => { await p.click('.lingua__pulsante'); }, elemento: '.lingua__elenco' },
  ],
};
