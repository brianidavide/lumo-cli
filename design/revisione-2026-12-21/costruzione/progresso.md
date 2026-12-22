# Progresso · incarico 22 (costruzione nelle 24 lingue, ruolo build)

## Stato (22/12/2026), aggiornato dopo il giro 2 (incarico 25)
- **Giro 2 (vedi in fondo, «# Giro 2»)**: fatte le correzioni del ruolo build; `site/` ricostruito con `--versione 0.18.2` e `design/percorso` con `--percorso`. Impronte finali: site ce04908733096589; pagina + configurazione 1a8d6fe0291de468; solo la pagina e7229301d0909e49 (prima del giro: site 343eaddf8904272c); elenco completo in `giro-2/finale/impronte-dopo.txt`. Il resto del blocco qui sotto è lo stato dell'incarico 22.
- **Fatto**: `site/` costruito per le 24 lingue (versione del sito 0.18.2, benchmark del 21/12/2026), senza `[[TESTO` né `.segnaposto` in nessuna lingua; `{n}` riempito dai dati; piede senza scorrimento di lato in nessuna lingua né larghezza (anche con il testo al 125, 150 e 200 %); SEO e GEO coerenti con la pagina
  (FAQPage con le 7 domande visibili, `llms.txt` con lo stato e il benchmark dai dati, `benchmark.json` pubblicato, sitemap, hreflang, Open Graph); catalogo rigenerato; `controlla-sorgenti` e `controlla-valori` verdi.
- **Impronte delle ultime prove** (Chromium, corsa `finale-7` e strumenti `esiti/finale/`): site 2f08cdcbc280e789; pagina + configurazione 7d6a3f822216226d; solo la pagina e44edc66fca2afe6; strumenti di build 6cba7a15ef49eaf8 (invariate durante le prove, verificate dopo).
  Firefox: corsa `finale-3`, sulle impronte B (site 45a85b33c8efbd0f, pagina 04b074aeb80d6f82): fra B e F sono cambiate poche regole (piede, `.intero` del piede, contrasto della riga di lumo-cli, ancoraggio dello scorrimento, limiti dichiarati): non rifatta. WebKit: non parte su questa macchina (vedi sotto).
- **In corso**: niente. **Prossimo passo**: chi coordina decide i punti sotto («difetti non risolti») e l'owner guarda i video e il sito vivo.
- **Ultimo comando**: `node design/percorso/lavoro/genera-catalogo.mjs` con `PROVE=…/costruzione/prove` e `RAPPORTO=…/esiti/rapporto-build.json`; `controlli-catalogo.mjs` 4 su 4.

## Esiti delle prove sui file finali (F)
| Prova | Esito |
|---|---|
| `controlla-sito.mjs` (24 lingue) | 1595 controlli, 0 no (22 su 22 difetti messi apposta visti da `controprova-sito.mjs`; `controprova-versione.mjs`: la release non cambia la versione provata) |
| `controlla-lingue.mjs` (base inglese) | 23 lingue a 0 errori, 0 avvisi |
| `controlla-accessibilita.mjs` | 72 su 72 pagine (24 lingue × 3 larghezze) |
| `alfabeti-qa.mjs` | ogni lettera delle 24 lingue è disegnata da un carattere servito |
| `prova-pages.mjs` (sotto `/lumo-cli/`) | Chromium 251 controlli, 0 no (Firefox 0 no) |
| `sopra-qa.mjs` (menu e lingue sopra la pagina) | 186 ok, 0 NO (Chromium) |
| `sfora`, `piede` (da 300 a 640 e con testo 125/150/200 %), `frammenti`, `nomi`, `aperti` (24 lingue × 7 larghezze × mouse e tastiera), `testata` (360 casi), `ancore`, `tastiera` (24 lingue × 1440 e 390 × ritmo piano e in fretta) | tutti 0 (`esiti/finale/`) |
| `confronta-scelta.mjs` contro `design/direzione` a 1440×900, 1366×640 e 390×844 | uscita 0: solo le differenze ammesse (`confronta-scelta/ammesse-finale.json`, 49 voci, ognuna con il perché) |
| `controlli-completamento.mjs` (pagina del percorso, inglese) | 67 passano, 6 no: tutti «decisione 1» (sotto) |
| `esame-impaginazione.mjs` 100 %, 57 larghezze × 31 stati | 3937 segnalazioni: 3615 sono intestazioni di tabella strette; il resto la pagina di prova tedesca allungata e «lumo-cli» a capo (sotto) |
| `esame-impaginazione.mjs` sulle 24 lingue (18 larghezze × a riposo, menu, lingua) | 3608 segnalazioni: 3602 intestazioni di tabella strette, hu e pl a 1024-1106 px |
| `dispositivi-qa.mjs` (15 dispositivi × 30 stati × pagina) | 879 segnalazioni: 740 intestazioni strette, il resto è la sessione sotto la piega (sotto) |
| esame a testo grande (125/150/200 %), zoom, testo del sistema | 1463 / 1264 / 1265 segnalazioni: intestazioni strette, titoli di una parola per riga a 200 % su 360 px, nessuna pagina che scorre di lato |
| `contrasto-qa.mjs` | 53 su 20239 testi (prima 252): 27 sono la legenda dei giudici nascosta al telefono (1 px, 3,2:1), 15 il posto medio attenuato apposta quando si sceglie un giudice (1,7-2:1), il resto letture a metà di una transizione |
| `pulsanti-finti-qa.mjs` | 124 `kbd` (tasti del terminale) con l'aspetto dei pulsanti |
| `transizioni-qa.mjs` | 1 caso su 60 (intermittente: 0 su 60 in `finale-3`, 2 e 1 in altre corse; sempre negli stati del selettore dei giudici) |

## Difetti non risolti, con prova
1. **La decisione 1 del 13/12 (domanda e file nel primo schermo, sessione sopra i comandi fra 40 e 64rem) non vale più dopo la struttura del 21/12** (striscia di stato e comando d'installazione sopra la sessione, scelti dal ruolo di direzione per il problema 8 della revisione): a 390×844 il file finisce a 918 px su 844; a 750×832 la domanda a 894; a 951×669 a 854; a 640, 768 e 1000 px la sessione sta sotto i comandi.
   Prova: `esiti/coda/finale-7/c-controlli.log` (6 «decisione 1»); le conseguenze nello stato dei dispositivi (`FUORI VISTA div.stato / div.file / ol.chiamate` a tutti i telefoni: `esiti/coda/finale-7/c-dispositivi.log`). Lo decide chi coordina con l'owner: o si cambia la struttura o si dichiara la decisione superata (e si scrivono i limiti).
2. **Intestazioni delle tabelle numeriche strette** (`STRETTO th`: «Minutes per 10 tasks», «Claude Code», «Allowance used»… 58-80 px, 2-3 righe per parola intera, nessuna parola spezzata) a ogni larghezza e in tutte le lingue: 3615 casi (`c-esame-normale.log`), 3602 (`c-lingue-esame.log`). È una scelta di composizione del ruolo di direzione: non ho dichiarato un limite al suo posto. Al telefono le intestazioni della tabella dei modelli sono nascoste per i lettori di schermo (1 px) e l'esame le segna lo stesso.
3. **«lumo-/cli» a capo al trattino** nell'intestazione della tabella per compito fra 352 e 439 px (11 casi; foto `foto/it-compiti-390.png`). L'ho corretto da 640 px in su (`white-space: nowrap`); al telefono allargare la colonna stringeva il nome del compito a una parola per riga (provato e tolto).
4. **Titolo del primo schermo spezzato in ungherese a 1024-1106 px** («terminálügynöke», `l-hu` 4 casi) e in sette righe in polacco a 1024: il titolo è grande per la colonna da 5/12 (decisione 7: niente sillabazione automatica nei titoli).
5. **Contrasto**: il posto medio attenuato a 0,4 quando si sceglie un giudice (1,67-1,96:1, 15 letture); l'intenzione è «non vale per un giudice solo». Si può nascondere invece di attenuare; non l'ho deciso io.
6. **Testata a 320 px**: va a capo in due righe (marchio sopra, comandi sotto) e il marchio resta attaccato al bordo alto; è come l'ha resa la direzione (foto `foto/nl-piede-320.png` in alto).
7. **Firefox, sui file B**: l'esame segna `COPERTO DOPO IL GESTO … ul#lingue` (141 casi, da 1023 px in su, negli stati con copia, dati e giudice) e l'avviso di copia non riuscita a 390 px fuori dallo schermo; non li ho riprodotti a mano (la lista chiusa non riceve il puntatore, in nessuno dei due motori; l'avviso sta sempre a 8 px sotto il comando, ma in Firefox lo scorrimento al centro lascia la riga a 787 px su 844). Da riguardare con Firefox in una finestra.
8. **WebKit non provato**: Playwright vuole `libicudata.so.74` e le librerie Debian preparate da `prepara-motori.sh webkit` non ce l'hanno (`esiti/prepara-webkit.log`, `esiti/coda/finale-3/w-*.log`). Nessun risultato per WebKit: lacuna dell'ambiente.
9. **I testi** (non miei): la tabella `benchmark.results` di `testi/en/site.md` non è mostrata ma ha ancora i numeri del 20/12 (la build lo dice); «Dove perde ancora» e la roadmap sono scritti sui fatti del 20/12 e ora stanno accanto ai numeri del 21/12 e alla 0.18.2; «2 su 4» è il posto per voto, il posto medio (colonna a destra) mette Codex (2,3) prima di lumo-cli (2,4).
10. Il sito dice la versione 0.18.2 (la release di oggi); `pages.yml` la porta già dalla `package.json` dopo ogni release, ma `package.json` di questo ramo dice ancora 0.18.1: la coerenza fra «0.18.2» e il marchio si ha solo dopo la release.

## Che cosa ho cambiato (file)
`design/percorso/lavoro/pagina.mjs` (`{n}`; `--colonna` del piede e parole intere; striscia di stato; wrapper del testo; stati della roadmap; nota delle lingue), `site-build.mjs` (FAQPage dalle domande visibili, `llms.txt` con lo stato, `benchmark.json` pubblicato, avvisi), `versione-sito.mjs` (la versione provata non cambia con la release), `controlla-sito.mjs`, `controprova-sito.mjs`, `controprova-versione.mjs`, `controlli-completamento.mjs`, `genera-catalogo.mjs`,
`larghezze-font.py` e `larghezze-inter.json` (nuovi); CSS e JS del sistema: `componenti.css`, `pagina.css`, `tokens.css` (`--larghezza-carattere`, `--larghezza-gatto`), `pagina.js`; configurazione: `metodo.config.mjs` (15 stati nuovi, limiti dichiarati). `site/` rifatto; `percorso/index.html`, `prova-de.html`, `catalogo.*` rigenerati. Strumenti miei in `design/revisione-2026-12-21/costruzione/strumenti/`.

---


- Fatto: letto l'incarico, le decisioni del proprietario, il rapporto di Codex, `site-build.mjs`, `pagina.mjs`; copia del sito di prima in
  `/tmp/claude-1000/s/672220255662/scratchpad/site-prima/` (termine di confronto).
- In corso: prima build e lettura del rapporto.
- Prossimo: correggere `{n}`, piede a 320 px (da, nl, sv e gli altri casi), SEO/GEO, prove.
- Ultimo comando: -
- Problemi aperti: -

## Unità 1 (fatta): correzioni di build e controlli statici
- `{n}`: `pagina.mjs` ora riempie `{n}` con il numero di compiti da `benchmark.json` (modello(): minuti e messaggi).
- Piede: `parolaLunga()` (larghezze di Inter da `lavoro/larghezze-inter.json`, fatto con `larghezze-font.py`) scrive `--colonna` e il CSS del piede al telefono usa `auto-fit`: le colonne sono quante ne stanno.
- SEO/GEO: FAQPage dalle 7 domande visibili; `llms.txt` con la sezione dello stato (dati e blocchi della pagina); `benchmark.json` copiato nel sito; avviso se la tabella nascosta di Codex dice altro.
- `controlla-sito.mjs`: 6 controlli nuovi; `controprova-sito.mjs`: 7 difetti nuovi (22 su 22 visti).

## Unità 2 (fatta): difetti trovati guardando, ognuno diventa un controllo
- `perde`, titoli dei dettagli, pulsanti richiudibili, legenda del pacco: il testo con una parola in linea dentro (`lumo-cli`, `OpenAI-compatible`)
  diventava tanti elementi della griglia («lumo-/cli» sopra «took the longest», 24 lingue). Il testo sta ora in un elemento solo
  (`pagina.mjs`, `pagina.js`). Controllo: `strumenti/frammenti.mjs` (165 contenitori sulla copia di prima, 0 su quella di adesso).
- Piede a 320-390: non solo da, nl, sv ma anche de, et, fi, hu (testo oltre la cella, sopra la colonna accanto). Controllo: `strumenti/piede.mjs`
  (19 pagine su 120 sulla copia di prima, 0 dopo; anche con testo 125, 150, 200 %).
- Strumenti nuovi in `strumenti/`: `sfora.mjs`, `piede.mjs`, `frammenti.mjs`, `tastiera.mjs`, `schermi.mjs`, `servi.mjs`.

## Unità 3 (fatta): trovati con Chrome MCP, corretti, ognuno con un controllo che fallisce sulla copia di prima
- **Il menu e l'elenco delle lingue non si vedevano** (a nessuna larghezza, in nessuna lingua): la testata fissa aveva `clip-path: inset(0 -100vmax)` per tenere
  dentro l'ombra che allargava il suo fondo, e ritagliava tutto ciò che si apre sotto di lei. Ora la testata è larga quanto la finestra (padding calcolato) e ha il fondo suo.
  Foto: `foto/prima-en-lingua-1440.png` (elenco aperto ma vuoto), `foto/en-lingua-1440.png`. Controllo: `strumenti/aperti.mjs` (6 su 6 difetti sulla copia di prima, 0 dopo).
- La striscia di stato andando a capo cominciava o finiva con un │ solo: i │ sono il ::before di ogni voce, e quelli a inizio riga restano fuori dal riquadro che ritaglia
  (`componenti.css`, `--larghezza-carattere` in `tokens.css`). Il │ ha `content: "│" / ""`: prima il nome del collegamento lo leggeva (`strumenti/nomi.mjs`).
- Il riquadro della tabella per compito era una tappa di Tab alta più dello schermo che portava il fuoco sotto la testata: ora è raggiungibile solo se scorre di lato
  (`pagina.js`). Controllo: `strumenti/tastiera.mjs` (22 pagine su 48 con difetti prima, 0 dopo).
- La nota «Translation pending» dell'elenco delle lingue ora c'è solo se manca una lingua (sono tutte pubblicate).
- Versione provata: `versione-sito.mjs` dopo la prossima release avrebbe cambiato anche la versione del benchmark (e `benchmark.json`): ora la protegge
  (`controprova-versione.mjs`: sul vecchio comportamento 698 sostituzioni e 3 controlli no, ora 648 e tutto a posto).
- Movimento toccato (apri/chiudi dei blocchi richiudibili, `pagina.js`): prima apre in 333 ms, chiude in 300 ms; dopo apre in 333 ms, chiude in 374 ms
  (`video/*.mp4`, `misure/mv-prima-compiti`, `misure/mv-dopo-compiti`); l'animazione non è cambiata (sul 20/12 il lavoro del ruolo di direzione dava 399 e 375 ms).

## Avviso del coordinatore (benchmark.json del 21/12/2026, lumo-cli 0.18.2): fatto
- Ricostruito con `--versione 0.18.2` (la release è uscita oggi; il sito dice 0.18.2 e il benchmark 0.18.2). Foto e misure sul benchmark prese prima su dati del 20/12 vanno rifatte: le rifaccio sul sito finale.
- Ordine nuovo: Claude Code 8,8, lumo-cli 8,6 (posto medio 2,4), Codex 8,4 (2,3), Lumo Code 7,3. «2 su 4» resta giusto (per voto).
- **Manca un testo**: la roadmap ha una tappa `done` (`steps`) e nei 24 `site.md` non c'è `benchmark.roadmap.state.done` (ci sono `doing` e `planned`). Non l'ho scritto: la riga ha il solo segno ✓ (e in `llms.txt` il segno e il testo), la build lo dice nel rapporto. Serve a Codex: 1-2 parole, 24 lingue.
- Il CSS della roadmap aspettava `data-stato="fatto|corso"` e i dati dicono `done|doing`: i colori dei due stati non si applicavano mai; corretto.
- La tabella `benchmark.results` di `testi/en/site.md` (non mostrata, ma resta nella fonte) ha i numeri del 20/12 (8,9/8,6/8,3/7,3): la build lo segnala; non la cambio.
- Anche «Dove perde ancora» (`benchmark.loses.1-4`) e le tappe sono testi scritti sui fatti del 20/12: con i numeri del 21/12 e la 0.18.2 vanno ricontrollati da chi ha i fatti.

## Unità 4 (fatta): corsa-2 degli strumenti, tre difetti in più
- Testata a più righe: in 127 combinazioni su 360 (lingua × larghezza, da 1024 a 1920) le voci andavano a capo, la testata cresceva oltre i 72 px, il marchio restava attaccato
  al bordo e i titoli raggiunti da un collegamento finivano sotto la testata (foto `foto/bg-arrivo-1440.png`, `foto/el-benchmark-1440.png`). Da 64rem la testata è una riga sola e le voci
  vanno a capo dentro il loro spazio (`componenti.css`). Controllo: `strumenti/testata.mjs` (127 su 360 prima, 0 dopo).
- Tabella del lavoro oltre lo schermo a 1024 px in de, et, ga, lv, sv (fino a 28 px): le intestazioni si sillabano o si spezzano (`componenti.css`). Controllo: `sfora.mjs` a 1000-1920.
- Schermi a 390 (`misure/corsa-2/schermi.json`): en 9,87; de 10,35; el 10,97 (il più lungo); mai uno scorrimento di lato; mai più di un paragrafo di prosa di fila.
- Corsa-2: sfora (1 no, il tavolo), piede da 300 a 640 e con testo al 125, 150 e 200% (0 no), frammenti (0), nomi (0), aperti (0 su 672 prove), testata (0), schermi (0).

## Impronte dei file finali per la matrice (corsa `finale-1`)
- `site/` (tutti i file): 5f2800f90b7c8868 · file del sistema in `design/percorso/` (css, js, index.html, prova-de.html, metodo*.mjs): 179af12b4ef99269
- Prima, dentro la stessa sessione, altri tre difetti trovati e corretti: piede al telefono con una dichiarazione non valida (`auto` insieme a `repeat(auto-fit)`: il gattino finiva sopra i collegamenti in tutte le lingue; ora la colonna del gattino ha una misura fissa, `--larghezza-gatto`),
  il salto a un'ancora finiva 12 px sotto la testata a 1440 (`scroll-margin-top` sui titoli; `strumenti/ancore.mjs`), il testo `benchmark.roadmap.state.done` è arrivato da Codex (19:35) e la riga della roadmap lo mostra.

## Corsa finale-1 (prima matrice, 31 lavori, chromium e firefox; WebKit non partiva: mancavano le librerie, preparate dopo con prepara-motori.sh webkit)
- Impronte della corsa finale-1: site 5f2800f90b7c8868, sistema 179af12b4ef99269. La coda è stata fermata a 29 lavori su 31 (restavano due di firefox) per correggere ciò che aveva trovato.
- Trovati e corretti dopo finale-1 (stessi file per tutti i controlli della corsa finale-2): footer a 200 % di testo (la colonna dei collegamenti non andava oltre lo spazio accanto al gattino; una parola più larga si spezza), colonna dei collegamenti almeno 7 em (l'esame la segnava STRETTO),
  striscia di stato ritagliata a testo grande (le voci vanno a capo dentro di sé), salto di 412 px aprendo il terminale al telefono (ancoraggio dello scorrimento con l'ordine visivo diverso da quello del documento: `overflow-anchor: none` su `.avvio`),
  contrasto (grigi attenuati sul fondo viola della riga di lumo-cli 2,9:1; ↻ dei dati 4,18:1), «lumo-cli» in testa alla tabella spezzato al trattino, riga della classifica fuori dalla finestra con il testo al 150-200 %, ordine di tabella e domande nei controlli del completamento (sette domande, nuova tabella), limiti dichiarati della legenda dei giudici nascosta al telefono.
- Impronte dopo la correzione (corsa finale-2): site 45a85b33c8efbd0f, sistema bf7f17d21618e8f3, strumenti di build de00a4e7523c9a92.

## Corse finale-2 e finale-3 (sulle stesse impronte: site 45a85b33c8efbd0f, sistema bf7f17d21618e8f3, strumenti di build de00a4e7523c9a92)
- finale-2: fermata da me a metà (la macchina è condivisa con altri worker e la coda ammetteva un lavoro alla volta); fermandola ho interrotto quattro lavori (c-dispositivi, c-esame-carattere,
  c-esame-normale, c-esame-zoom): i loro esiti in `esiti/coda/finale-2/` non valgono (finiscono con «Target page, context or browser has been closed»). Non li ho contati.
- finale-3: la matrice intera da capo, sui file che non ho toccato mentre girava. Firefox e WebKit per le 24 lingue con 10 larghezze (320, 340, 390, 528, 640, 820, 1024, 1260, 1440, 1920) invece di 57: è una riduzione, dichiarata; Chromium le ha tutte.
- WebKit non partiva (manca `libicudata.so.74`): preparato con `prepara-motori.sh webkit` (`esiti/prepara-webkit.log`).
- `c-controlli` (controlli del completamento sulla pagina del percorso, inglese): 67 passano, 6 no, tutti «decisione 1» (vedi i difetti non risolti).
- Impronta dei soli file della pagina provata (tokens, fonts, componenti, pagina .css, copia, sessione, pagina .js, index.html, prova-de.html, metodo*.mjs): 04b074aeb80d6f82; site 45a85b33c8efbd0f; il catalogo (catalogo*.css/js/html) si rigenera dopo e non è nell'impronta.

## Corsa finale-3 (tutta, impronte B) e correzioni finali (impronte C)
- finale-3 (impronte B: site 45a85b33c8efbd0f, pagina 04b074aeb80d6f82): 31 lavori su Chromium e Firefox; WebKit non parte su questa macchina (Playwright vuole `libicudata.so.74`, che le librerie Debian preparate da `prepara-motori.sh webkit` non hanno: lacuna dell'ambiente, 7 lavori w-* in `esiti/coda/finale-3/`).
- Trovato dopo finale-3 e corretto: a Irlanda (ga) una parola con il trattino nei collegamenti del piede andava a capo nel mezzo (`.intero` anche nel piede); il nome «lumo-cli» in testa alla colonna della tabella per compito si spezzava al trattino al telefono (la colonna è più larga del 40%);
  gli stati di prova «richiudibile aperto» e «quota-lite» al telefono (la configurazione: il gesto copriva il tasto per mezzo pixel; i cinque tasti della scena non ci sono al telefono) e i limiti dichiarati della legenda dei giudici (anche a 820 px con il testo al 125-200 %).
- Impronte C (le ultime, per finale-4 su Chromium): site f401b67dcde5c64f, pagina e configurazione c183743d8ef19e3b, solo i file della pagina 5feb1b90bfd0e612, strumenti di build 7833d026e0260643.
- finale-4 fermata dopo 5 lavori: aveva trovato che `.intero` nel piede (nowrap) rimetteva lo scorrimento di lato a 200 % (411 px su 360); corretto con `inline-block` e `overflow-wrap: anywhere` sulla parola intera. Impronte D (finale-5, ultima corsa su Chromium, nulla toccato mentre girava): site f6b9d9243db9d48a, pagina e configurazione 7982a5f66977cbbf, solo la pagina 3e3e707682b50ee1, strumenti di build 7833d026e0260643.
- finale-5 (impronte D) ha trovato un'altra regressione mia: con `inline()` nel piede ogni pezzo del collegamento (testo, parola intera, testo) diventava un elemento flessibile (`a` è inline-flex): spezzava le parole e le stringeva (413 `STRETTO span.intero` e 395 `SPEZZATA in a`); ora il contenuto del collegamento è un elemento solo. Impronte E (finale-6, ultima corsa, nulla toccato mentre girava): site cc29956072d7aeec, pagina e configurazione 43f6d8e5ff1971df, solo la pagina 2ea7789cfadc71ae, strumenti di build 6cba7a15ef49eaf8.
- finale-6 fermata (restava la sola prova delle lingue): il nome del compito si stringeva a una parola per riga a 352-360 px dopo aver allargato la colonna di lumo-cli (e con le altre colonne più strette si spezzava «Claude»): ho tolto la modifica; resta, come difetto non risolto, «lumo-/cli» a capo al trattino nell'intestazione della tabella per compito fra 352 e 439 px (solo al telefono). Impronte F (finale-7, ultima corsa su Chromium): site 2f08cdcbc280e789, pagina e configurazione 7d6a3f822216226d, solo la pagina e44edc66fca2afe6, strumenti 6cba7a15ef49eaf8.


## Schermi a 390×844 per lingua (stato iniziale: caratteri caricati, blocchi richiudibili chiusi; `strumenti/schermi.mjs`, `misure/finale/schermi.json`, impronta site 2f08cdcbc280e789)

| lingua | schermi a 390×844 | altezza (px) | larghezza a 390 | larghezza a 320 | paragrafi di prosa di fila |
|---|---:|---:|---:|---:|---:|
| bg | 10.46 | 8829 | 390 | 320 | 1 |
| cs | 9.80 | 8272 | 390 | 320 | 1 |
| da | 10.18 | 8593 | 390 | 320 | 1 |
| de | 10.32 | 8706 | 390 | 320 | 1 |
| el | 10.76 | 9085 | 390 | 320 | 1 |
| en | 9.66 | 8153 | 390 | 320 | 1 |
| es | 10.12 | 8539 | 390 | 320 | 1 |
| et | 10.06 | 8492 | 390 | 320 | 1 |
| fi | 10.32 | 8709 | 390 | 320 | 1 |
| fr | 10.38 | 8760 | 390 | 320 | 1 |
| ga | 10.42 | 8793 | 390 | 320 | 1 |
| hr | 9.98 | 8427 | 390 | 320 | 1 |
| hu | 10.74 | 9065 | 390 | 320 | 1 |
| it | 9.92 | 8372 | 390 | 320 | 1 |
| lt | 10.12 | 8538 | 390 | 320 | 1 |
| lv | 9.97 | 8414 | 390 | 320 | 1 |
| mt | 10.05 | 8481 | 390 | 320 | 1 |
| nl | 10.30 | 8696 | 390 | 320 | 1 |
| pl | 10.15 | 8569 | 390 | 320 | 1 |
| pt | 10.21 | 8621 | 390 | 320 | 1 |
| ro | 9.90 | 8359 | 390 | 320 | 1 |
| sk | 9.82 | 8289 | 390 | 320 | 1 |
| sl | 9.88 | 8338 | 390 | 320 | 1 |
| sv | 10.14 | 8557 | 390 | 320 | 1 |

Inglese 9,66 schermi (l'obiettivo dell'incarico 20 era sotto 10); in 16 lingue su 24 la pagina supera i 10 schermi (la più lunga el, 10,76) per la lunghezza dei testi. Nessuna lingua scorre di lato a 390 né a 320; mai più di un paragrafo di prosa di fila.

---
# Giro 2 (22/12/2026, incarico 25, ruolo build, dopo la direction giro 3)
Stato di partenza: testi dell'incarico 26 in tutte le 24 lingue; la direction ha reso testata («Sections» + Install e Benchmark fissi), striscia sotto la sessione al telefono, storia del benchmark, «How we measure» aperto al telefono, posto medio nascosto con un giudice solo.

## Giro 2: decisioni (ruolo build, incarico 25)
Fonte di tutte: `design/incarichi/25-correzioni-dal-giudizio.md` (ruolo build) e `giudizio/giudizio.md`. Nessun colore, carattere, curva o durata della direction è stato toccato; i valori nuovi stanno nei token (`--ritardo-ripiego`) o nelle soglie della configurazione (`soglie`: `36em`, `17em`).

1. **Landmark «Page sections»: i due collegamenti fissi (Install, Benchmark) stanno DENTRO.** Motivo: sono collegamenti a sezioni della pagina dello stesso tipo delle voci dell'elenco; fuori dal landmark erano un `<ul>` senza nome nel banner, staccato dal menu che li contiene; dentro, un solo landmark nominato elenca tutti i collegamenti alle sezioni e l'ordine di tabulazione non cambia (Skip → logo → Install → Benchmark → Sezioni → Lingua; provato con la tastiera a 1440 in Chrome MCP). Costo accettato: le due voci tornano come prime due dell'elenco aperto (scorciatoie + elenco completo nello stesso landmark); senza JavaScript i fissi sono nascosti e l'elenco completo è tutto in vista (nessun doppione). Markup: `ul.testata__fisse` dentro `nav.menu` prima del pulsante (`pagina.mjs`); CSS `.js .menu {display:flex; align-items:center; gap}`; `pagina.js` invariato. Controlli: `controlla-sito.mjs` («i due collegamenti fissi … dentro il landmark») e difetto nuovo in `controprova-sito.mjs` («collegamenti fissi della testata fuori dal landmark», visto).
2. **Primo schermo nero se `sessione.js` non arriva o va in errore → ripiego visibile.** Solo `sessione.js` aggiunge `pronta`; ora `.js:not(.pronta) .entra` ha un'animazione CSS (`ripiego-entra`) che dopo `--ritardo-ripiego` (2,5 s, nuovo token) porta opacità 1 e posizione piena; con `pronta` l'animazione cade e vale la transizione di sempre (nessun salto: il valore calcolato è già 1). Provato con la richiesta annullata, con lo script che lancia un errore, con `pagina.js` guasto e con tutti e tre gli script bloccati (`strumenti/giro2.mjs ripiego`, 24 lingue × 1440 e 390 × 2 scenari); la copia di prima fallisce (testata, titolo, comando, striscia, sessione a opacità 0). Senza JavaScript acceso del tutto (`senzajs`: 24 lingue × 6 larghezze) tutto si vede e le sezioni sono un elenco nel landmark.
3. **Modelli a 1440: colonna sinistra vuota.** La scena sticky lasciava ~560 px vuoti. Ora a sinistra stanno scena + tabella dei modelli (`.quota__colonna`), a destra testo + comandi (`.quota__testo`): le due colonne finiscono a meno di 160 px una dall'altra a 1920, 1600, 1440, 1280, 1100 e 1024 in tutte le 24 lingue (a 1440 in inglese 567 e 530 px). Niente sticky; al telefono l'ordine non cambia.
4. **Striscia di stato.** Resta la larghezza che il proprietario ha scelto per pulsante e comando (413 px a 1440, `confronta-scelta` senza differenze lì): pulsante, comando e striscia stanno in un riquadro (`.eroe__avvio`) largo quanto il comando; la striscia non conta nella larghezza (il suo contenitore `.stato-progetto__dentro` è in dimensione di riga) e va a capo dentro di sé, quindi non sporge più. In quella colonna la striscia perde versione e data come al telefono (`@container striscia (max-width: 36em)`: la versione è nella testata, nel titolo e nella sessione; la data sta sopra la classifica): restano due righe in tutte le lingue a 1024-1920. Lo spazio del │ fra le voci passa da 24 a 16 px e la scatola interna non esce più dal bordo (prima sporgeva di 8 px: l'esame di impaginazione segnava 1300 ESCE): in ungherese a 390 la striscia è su due righe (prima tre). Sotto i 390 px (360, 340, 320) resta su tre righe in alcune lingue (hu a 360; sei a 340; quindici a 320): «Eredmények ↓» non sta più accanto alle altre voci. Una prima versione larga come la colonna del testo (528 px) l'ho scartata: allargava pulsante e comando oltre la scelta del proprietario.
5. **Vuoto di 48 px in Integrazioni al telefono → 12 px** (`.integra {gap: spazio-3}` sotto i 64rem; il gap di 48 px era quello del computer).
6. **Trovati guardando o con l'esame di impaginazione, non chiesti dall'incarico:** (a) a 390×844 il file README.md usciva dal primo schermo in cinque lingue (titolo su tre righe): lo spazio fra titolo, comando e sessione scende da 16 a 12 px (in olandese il file comincia dentro lo schermo e finisce 16 px sotto); (b) col testo al 200 % la testata a capo si sovrapponeva al marchio (320 px: `flex: 1 1 0` sulle voci) e in 35 delle 72 misure (320, 390 e 640 px × 24 lingue) una parola più lunga della riga spingeva la pagina di lato (domande, richiudibili, «How we measure», modalità, passi, avviso su --provider, elenco delle sezioni): ora zero su 192 misure; la copia di prima fallisce 11 prove su 14; (c) il tasto per copiare seguiva il testo invece di stare al bordo quando il comando è più largo del testo (`justify-content: space-between`); (d) la prima versione della striscia stretta copriva il rombo ◆ (la regola nel `@container` stava prima di quella di base e perdeva a parità di peso): controllo «la prima voce della striscia copre il rombo» nella misura della striscia, visto fallire su una copia col difetto; (e) la stessa precedenza faceva perdere la regola della colonna del titolo di «How we measure» (impilata sotto le 17 em): misura `metodo`, vista fallire su una copia con le regole invertite (15 su 24); (f) `:where(.tratto)` per la regola `overflow-wrap: break-word` dei paragrafi: con il peso normale scavalcava `.pacco__riga {overflow-wrap: anywhere}` e il tasto ↻ del viaggio usciva dal riquadro a 360 px (l'esame segnava 29 FUORI): misura `testo200` con i comandi tagliati.
7. **Limiti dichiarati nuovi** (`metodo.config.mjs`, `metodo.lingue.config.mjs`): le etichette che la testata della direction toglie quando non ci stanno (`lingua__etichetta`, `lingua__nome`, `menu__nome`) restano nel nome del pulsante per i lettori di schermo (1 px ritagliato apposta): l'esame le segnava TAGLIATO (2300 in 24 lingue); la parola con il trattino dell'etichetta (`tal-paġna`) esce dalla scatola di 1 px (ESCE, solo maltese). La regola per ricavare l'etichetta di ogni lingua non trovava più il testo dopo il cambio di markup della testata: corretta.

## Giro 2: prove (impronte: site ce04908733096589, pagina + configurazione 1a8d6fe0291de468, uguali in tutte le corse qui sotto; prima del giro 343eaddf8904272c)
Cartelle: `giro-2/finale/giro2-finale-3/` (testata a 100 e 200 %, metodo, striscia, controlla-sito, controprova-sito, e le stesse misure sulla copia di prima), `giro-2/finale/giro2-finale-5/` (tutti i miei strumenti), `esiti/coda/giro2-finale-4/` (la coda: esame di impaginazione, dispositivi, contrasto, accessibilità, lingue; i log passati con `strumenti/riassumi-esame.py`). Le corse `giro2-finale`, `-2`, `-3` della coda e `giro2-finale-2` degli strumenti sono su file che poi ho ritoccato (le tengo come prova dei difetti che hanno fatto trovare: ESCE della striscia, TAGLIATO delle etichette, FUORI del tasto ↻, dt di «How we measure»); non contano.

| Prova | Esito |
|---|---|
| `controlla-sito.mjs` (24 lingue; FAQ e JSON-LD con 11 domande = le visibili; collegamenti fissi dentro il landmark; storia del benchmark dai dati; niente nomi tecnici dei compiti) | 1667 controlli, 0 no |
| `controprova-sito.mjs` (difetti messi apposta in una copia) | 25 su 25 visti (3 nuovi: fissi fuori dal landmark, nome tecnico di un compito, voto della storia cambiato); il sito vero passa |
| `controprova-versione.mjs` | passa (c'era un difetto vero: la bump di versione cambiava anche la versione provata nella storia del benchmark; `versione-sito.mjs` ora la protegge) |
| `controlla-lingue.mjs` (24 dizionari dai testi di Codex, base en) | 23 lingue 0 errori 0 avvisi (testi invariati: impronta f6c772644a2f02bf) |
| `controlla-accessibilita.mjs` (24 lingue × 3 larghezze) | 0 |
| Testata: righe di comandi, non solo altezza (`giro2.mjs testata`: 24 lingue × 20 larghezze 320…1920; titolo del testo che va su più righe, voci fuori dallo schermo, sovrapposte; testo nascosto 1×1 px escluso) | 100 %: 480 misure, 0 difetti (1 riga, 72 px ovunque); 150 %: 144, 0; 200 %: 336 (14 larghezze), 0 (la testata va a capo solo con `capo`, senza sovrapporre il marchio); la copia di prima: 21 difetti su 144 (due righe a 320 px) |
| Striscia di stato (24 lingue × 21 larghezze): in squadra con il comando, tasto di copia al bordo, prima voce dopo il rombo, ≤ 2 righe da 390 px in su (≤ 3 sotto) | 504 misure, 0 difetti; la copia di prima: 6 difetti su 9 (la striscia 63…591 contro il comando 63…477) |
| Modelli (24 lingue × 1920…1024): colonne che finiscono a meno di 160 px | 144 misure, 0; la copia di prima: 663-755 px di differenza a 1280 |
| Integrazioni al telefono (24 lingue × 9 larghezze 320…639) | 216 misure, 0 (12 px); la copia di prima: 48 px |
| Ripiego con `sessione.js` assente / in errore (24 lingue × 1440 e 390), più `pagina.js` e tutti e tre gli script nelle prove a campione | 96 misure, 0; la copia di prima: titolo, comando, striscia e testata a opacità 0 |
| Primo schermo a 390×844 | 24 misure, 0 (comando, finestra della sessione e inizio della riga del file dentro; striscia sotto la sessione); in olandese la riga del file finisce a 860 su 844 |
| Senza JavaScript (24 lingue × 6 larghezze) | 144, 0 |
| Testo al 200 % su tutta la pagina (24 lingue × 8 larghezze 320…1024, anche comandi tagliati da un genitore) | 192 misure, 0; la copia di prima: 9 su 10 |
| «How we measure» (24 lingue × 8 combinazioni di larghezza e testo) | 192, 0; copia con le regole invertite: 15 su 24 |
| sfora (288 pagine), frammenti (96), nomi (48 pagine, 2991 comandi), aperti (672: elenco e menu, mouse e tastiera), ancore (48 × 8), tastiera (48 pagine), piede (216 + 72 al 200 %) | tutti 0 |
| Esame di impaginazione (queue `giro2-finale-4`: normale ai punti di cambio, testo 125-200 %, zoom, sistema, 24 lingue) | stessi totali di `finale-7` o più bassi in ogni categoria (STRETTO 3537/898/751/718 contro 3627/910/758/726; SPEZZATA 84/162/158/158 contro 79/165/162/162; ESCE 2 contro 35; FUORI 4 contro 9; SCORRE DI LATO 0 contro 3); `c-lingue-esame` STRETTO 3822 contro 3602, `c-lingue-carattere` SPEZZATA 450 contro 423 e UNA PAROLA PER RIGA 315 contro 276: testi nuovi di Codex (domande, storia del benchmark) |
| Contrasto | 15 testi sotto il minimo contro 53 di `finale-7` (`t-debole` del terminale a 3,7:1 e il comando selezionato in `copia-rifiutata`) |
| Controlli degli stati (`controlli-completamento.mjs --tutti`) | 68 su 73; i 5 che non passano sono la «decisione 1» già nota (domanda di permesso nel primo schermo a 750×832 e 951×669; sessione sopra i comandi fra 40 e 64rem) |
| Catalogo (`controlli-catalogo.mjs`) | 4 su 4 dopo aver portato i collegamenti fissi nel landmark e dato un riquadro che scorre alle testate larghe (a 390 e 820 la pagina scorreva di lato: 656 e 835 px) |
| `confronta-scelta.mjs` contro `design/direzione`, 1440×900 e 390×844 | restano solo differenze non mie: 1440, le quattro voci della testata sostituite dal menu «Sections»; 390, il pulsante della lingua col codice («EN») invece del nome, la freccia ↓ del pulsante, la riga README.md nel primo schermo (striscia sotto la sessione) |
| Movimento (`movimento-visibile.mjs`, screencast Chrome MCP) | ripiego: prima il titolo non compare mai (nessun tratto dopo il caricamento); ora un tratto solo, 350 ms, dissolvenza al 63 %, a 2,5 s dal caricamento (`video/ripiego-*-1440.mp4`, `misure/movimento-ripiego-*`). Scena dei Modelli: prima restava ferma (sticky a 96 px), ora scorre con la pagina (`video/modelli-scroll-*-1440.mp4`, `misure/movimento-modelli-*`). Misure su una macchina carica: i tempi sono anche suoi. **Da far guardare al proprietario** |

## Giro 2: difetti non risolti
1. Striscia di stato su tre righe sotto i 390 px (hu a 360; sei lingue a 340; quindici a 320): «Eredmények ↓» non sta accanto alle altre voci. Prova: `giro-2/finale/giro2-finale-5/misure/striscia.json`.
2. Pagina più lunga: a 390 px l'inglese è 10,73 schermi (9,66 prima), le lingue 10,73-12,04 (obiettivo dell'incarico 20: meno di 10). Cresciuta per la storia del benchmark e «How we measure» aperto (benchmark 1328 → 2076 px) e le quattro domande in più (FAQ 613 → 809 px); le altre sezioni ±40 px. Prova: `giro-2/finale/giro2-finale-5/schermi-390.txt`.
3. «Decisione 1» (5 controlli degli stati) invariata, vedi sopra.
4. In olandese a 390×844 la riga del file README.md finisce 16 px sotto lo schermo (il titolo su tre righe e la barra della finestra su due).
5. Modelli a 1100 px: le colonne finiscono a 143-154 px una dall'altra (limite 160).
6. La storia del benchmark ha una colonna dei voti stretta (`span.storia__voto` STRETTO, 55 volte) col testo al 125-200 % a 360 px: componente della direction.
7. Lo sfondo della striscia e il riquadro dell'inglese sono quelli della direction: nessun intervento. Il tasto del pulsante della lingua mostra il codice («EN») a 390 px: scelta della direction (differenza da `design/direzione`, non ammessa).
8. Un tab in secondo piano non si può provare in questo host (le pagine risultano tutte «visible»): il ripiego non dipende da `requestAnimationFrame`, solo dall'orologio dei CSS.
9. WebKit non parte su questa macchina (manca `libicudata.so.74`): Chromium e (task 1) Firefox soltanto.
