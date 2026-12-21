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

export default {
  base: process.env.METODO_BASE || 'http://127.0.0.1:8000/',
  sorgenti: {
    token: 'tokens.css',
    css: ['componenti.css', 'pagina.css', 'catalogo.css'],
    html: ['index.html', 'catalogo.html', 'prova-de.html'],
    script: ['copia.js', 'sessione.js', 'pagina.js', 'catalogo.js'],
    perElemento: ['--i', '--l', '--a', '--scala', '--n', '--riserva', '--r', '--v', '--g', '--q'], // incarico 20: --v (un voto, 0-10), --g (il voto di un giudice o un segno della scala), --q (una quota 0-1 del lavoro) vengono dai dati di benchmark.json, una riga per elemento; --r: la riga della tabella del benchmark (lavoro/pagina.mjs), perché al telefono «Mean score» passi in seconda colonna
    vincoli: {},
    soglie: ['19rem', '18.99rem', '40rem', '64rem', '63.99rem', '39.99rem', '47.99rem', '29.99rem', '30rem', '39.99rem', '21.99rem', '21.24rem', '99.99rem', '32rem'], // 32rem (incarico 20): un elenco di comandi largo almeno 512 px mette frase e comando in due colonne; 99.99rem (incarico 20): fino a 1600 px la testata tiene sei voci in riga, modelli e integrazioni restano nel menu;  21.99rem e 21.24rem: la riga dei sei tasti al telefono (padding più stretto, poi due righe da tre)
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
    { nome: 'quota-lite', url: 'index.html', dopo: async (p) => { await inCima(p, '[data-quota]'); await p.click('[data-modello="lumo-lite"]'); await aspetta(p, 900); }, inVista: '[data-quota] .quota__modelli, [data-quota] .stato' },
    { nome: 'domanda-aperta', url: 'index.html', dopo: async (p) => { await inCima(p, '.domande'); await p.click('.domanda summary'); await aspetta(p, 600); }, inVista: '.domanda[open]' },
    { nome: 'copia-rifiutata', url: 'index.html', dopo: async (p) => { await copiaRifiutata(p); await inCima(p, '#p-npm .riga-comando', 'center'); await p.click('#p-npm .copia'); await aspetta(p, 300); }, inVista: '#p-npm .riga-comando, #p-npm .copia__esito' },
  ],
  // la sessione e i terminali sono il ritratto del prodotto: le lettere cliccabili dentro sono quelle del programma
  // fuori dall'esame: il testo per i lettori di schermo (1 px, ritagliato apposta), la riga che esce per far scorrere il file della
  // risposta (overflow nascosto apposta) e i segnaposto dei testi che Codex deve ancora scrivere
  escludi: '.solo-lettori, .file__righe, .segnaposto',
  ricostruzioni: '.finestra, .quota__scena, .file--codice',
  // Ciò che a certe misure la direzione ha deciso di non poter dare (nessuno per ora: si scrive qui con il rimando)
  limiti: [
    // «Page language» al telefono: il testo c'è solo per i lettori di schermo (1 px, ritagliato apposta) perché «English» da solo non dice che cosa si sceglie
    { pagina: ['pagina', 'tedesco-lungo', 'menu', 'lingua', 'menu-e-lingua', 'risposta-y', 'risposta-n', 'modo-yolo', 'installa-archivio', 'installa-sorgenti', 'permessi-auto-edit', 'permessi-yolo-web', 'permessi-plan', 'quota-lite', 'domanda-aperta', 'copia-rifiutata'],
      misure: '*x*', che: 'TAGLIATO', cosa: 'Page language',
      perche: 'testo per i lettori di schermo nascosto apposta al telefono (componenti.css, .lingua__etichetta sotto i 40rem); non è un testo che si taglia' },
    { pagina: ['pagina', 'tedesco-lungo', 'menu', 'lingua', 'menu-e-lingua', 'risposta-y', 'risposta-n', 'modo-yolo', 'installa-archivio', 'installa-sorgenti', 'permessi-auto-edit', 'permessi-yolo-web', 'permessi-plan', 'quota-lite', 'domanda-aperta', 'copia-rifiutata'],
      misure: '*x*', che: 'TAGLIATO SOTTO', cosa: 'Page language',
      perche: 'testo per i lettori di schermo nascosto apposta al telefono (componenti.css, .lingua__etichetta sotto i 40rem); non è un testo che si taglia' },
    { pagina: ['pagina', 'tedesco-lungo', 'menu', 'lingua', 'menu-e-lingua', 'risposta-y', 'risposta-n', 'modo-yolo', 'installa-archivio', 'installa-sorgenti', 'permessi-auto-edit', 'permessi-yolo-web', 'permessi-plan', 'quota-lite', 'domanda-aperta', 'copia-rifiutata'],
      misure: '*x*', che: 'SOPRA', cosa: 'Page language',
      perche: 'testo per i lettori di schermo nascosto apposta al telefono (componenti.css, .lingua__etichetta sotto i 40rem); non è un testo che si taglia' },
    { pagina: ['pagina', 'tedesco-lungo', 'menu', 'lingua', 'menu-e-lingua', 'risposta-y', 'risposta-n', 'modo-yolo', 'installa-archivio', 'installa-sorgenti', 'permessi-auto-edit', 'permessi-yolo-web', 'permessi-plan', 'quota-lite', 'domanda-aperta', 'copia-rifiutata'],
      misure: '*x*', che: 'TAGLIATO', cosa: 'span.banner__linea',
      perche: 'la riga dei comandi del banner finisce con «…» come fit() di screen.ts, deciso dalla direzione (giudizio, problema 3; ammesse.json «/help commands»)' },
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
