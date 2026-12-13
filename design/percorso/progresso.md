# Progresso · incarico 13 (le dieci decisioni, 24 lingue, SEO/GEO/OG, GitHub Pages; ruolo design-build)

- **Fatto**: le cinque decisioni che toccano la pagina (§8: 1, 2, 3, 5, 7; le altre cinque non cambiano niente), la pagina costruita dai testi in 24 lingue
  (`site/`), SEO, GEO, Open Graph e Twitter, 404, `pages.yml`, `blocchi-nuovi.md`, catalogo aggiornato, prove nei tre motori sugli stessi file.
- **In corso**: niente (le prove del giro 3 sui file finali: `prove/lingue-seo/corse/finale-3/`).
- **Prossimo passo**: il proprietario guarda i video dei movimenti nuovi (sotto); il coordinatore fa commit e push di `site/` e del workflow; poi
  Settings → Pages → Source: **GitHub Actions** (una volta, io non posso).
- **Ultimo comando**: `node lavoro/site-build.mjs` (24 lingue scritte, 73 file), `node lavoro/controlla-sito.mjs` (1330 controlli, 0 no).
- **Problemi aperti**: «Scelte per il proprietario» e «Per il coordinatore», sotto.

## Come rifare la build (documentato in `lavoro/SITO.md`)

```
export PLAYWRIGHT=/workspace/test-playwright/node_modules/playwright/index.mjs
node design/percorso/lavoro/site-build.mjs               # site/ dai testi di design/testi/<lingua>/ (una lingua si pubblica solo se completa e della forma dell'inglese)
node design/percorso/lavoro/controlla-sito.mjs           # controlli statici; prova-pages.mjs <motore> li prova in un browser sotto /lumo-cli/
node design/percorso/lavoro/site-build.mjs --percorso    # l'inglese per le prove e il catalogo (percorso/index.html); poi lavoro/genera-prova-de.mjs
```

## Le dieci decisioni (decisioni-proprietario.md §8)

| N. | Che cosa ho fatto | Dove | Come si vede |
|---|---|---|---|
| 1 | fra 40 e 64rem la sessione sta sopra i comandi come sotto i 40rem; a 390×844 il file sotto la sessione guadagna 4 px (`.sessione .file` margine `--spazio-3` sotto i 40rem) | `componenti.css` | controllo «decisione 1»: la domanda è nel primo schermo a 390×844, 768×1024, 750×832, 951×669, 1440×900 e il file a 390×844 (844 su 844); la copia di prima: file a 848, domanda a 847 e 910 |
| 2 | al telefono «Mean score» con le barre è la seconda colonna (tabella come griglia, righe con `--r`, ruoli ARIA espliciti); al computer l'ordine è lo stesso | `pagina.css`, `lavoro/pagina.mjs` | controllo «decisione 2»: la media finisce dentro i 390 px e l'albero dell'accessibilità ha ancora la tabella |
| 3 | la prima riga del terminale si stampa all'ingresso del tratto (`inVista(tratto, verso(1), 0.1)`) | `pagina.js` | prima 0 righe, dopo 1 riga con il passo ancora fuori dalla fascia di mezzo (`chrome/avvio-terminale-prima|dopo.mp4`, misure in `misure/`) |
| 5 | `--colore-terminale-debole` #7a7a7d, `--colore-testo-debole` #8d8a88 | `tokens.css` | contrasto reso: 7 letture su 10393 sotto il minimo, tutte prese a metà di un'entrata (prima 1417 a 4,44-4,47:1); `controlla-valori`: 18 colori, 0 senza fonte |
| 7 | niente `hyphens: auto` nei titoli (`.titolo`, `.tratto__titolo`, `.piede__invito`) | `componenti.css`, `pagina.css` | controllo «decisione 7»: nessun titolo con `hyphens: auto` a 390, 820, 1440 (prima 10) |
| 4, 6, 8, 9, 10 | nessuna modifica (altezza fissa dei permessi, niente segno «esce dal sito», scene più alte degli schermi piccoli accettate, movimenti di menu e permessi invariati, terminale come tappa di Tab) | — | — |

`confronta-scelta.mjs` contro `../direzione` sui file finali: **uscita 0** a 1440×900, 1024×768, 1366×640, 390×844 (stato finale con le animazioni, con movimento ridotto e a scena finita: `04-confronta-scelta/finale-2`, `finale-ridotto-2`, `finale-vivo-2`); le nuove differenze dichiarate in `ammesse.json` sono 24 (testi di Codex per v0.12.0, versione v0.12.0, i due colori, il tasto `s`) e le 9 vecchie non più usate sono tolte.

## La pagina multilingue

- **Fonte unica**: `lavoro/pagina.mjs` (era `index.html`: stesse classi e attributi) + `lavoro/md.mjs` (legge i blocchi di `site.md`) + `lavoro/site-build.mjs`. `percorso/index.html` e `prova-de.html` sono ora **generati**: non si modificano a mano.
- **Una lingua si pubblica solo se la sua cartella è completa**: `site.md`, `seo.json`, `llms.txt`; tutti gli identificatori dell'inglese, stessa forma (paragrafi, recinzioni, tabelle), recinzioni di codice identiche (eccezione: la richiesta di esempio), stessi indirizzi, stessi numeri del benchmark; `seo.json` con tutti i campi e le stesse domande. Altrimenti non si pubblica e il rapporto (`build/rapporto.json`) dice perché. Provata su sette copie guaste (`testi-guasti/`: tutte rifiutate, `nl` intatta pubblicata).
- **Oggi**: le 24 lingue sono pubblicate, 0 avvisi (`build/rapporto.json`). `controlla-lingue.mjs` della skill: 0 errori, 0 avvisi su 23 lingue (`controlla-lingue-2.txt`; la controprova su un dizionario guasto vede il link cambiato e il blocco mancante).
- **Testo che era nell'HTML o in JS** → blocchi: `nav.all`, `data.replay`, `notfound.title|text|home` (`design/testi/blocchi-nuovi.md`; le traduzioni di Codex li hanno tutti). Etichette di modalità, copia, tasti, titoli, tabelle e la scena del primo schermo (richiesta, diff, domanda) vengono dai blocchi; ciò che il programma stampa resta in inglese, con `lang="en"` sulle pagine non inglesi dove non porta etichette tradotte.
- **Posto dei tre blocchi nuovi di v0.12.0** (`testi/en/report.md`): `work.schedules` nel passo «lavoro» della prima sessione (dopo `work.files`); `data.providers` nella colonna «Sent to Lumo» dei dati, dopo `data.network`; `integrations.mail` nella colonna di sinistra delle integrazioni dopo `integrations.claude`, e `integrations.hosts` va a destra sotto il file di Zed (l'ordine dei blocchi di Codex resta quello della pagina: claude, mail | zed, hosts).
- **Il tasto `s`** (la domanda di 0.12.0 ha «[s]ave as a rule»): lettera della domanda, tasto del telefono (sei tasti da 44 px; sotto i 340 px due righe da tre), risposta come il programma (`saved "Edit(README.md)" in …`, poi la modifica). Controllo «il tasto s».
- **Il cambio di lingua tiene la sezione** (`#permissionstitle` in ogni lingua): provato in tutti e tre i motori sotto `/lumo-cli/`.
- **Parole che non vanno a capo nel mezzo**: `.intero` per le parole con il trattino, le date e `lumo-cli`; il numero e il suo segno o la sua unità («85 %», «9 h») con uno spazio non separabile.
- **Alfabeti**: `alfabeti-qa.mjs` su 24 pagine: ogni lettera (greco, cirillico, diacritici di tutte le lingue) è disegnata da un carattere servito dalla pagina (Inter ha latino, latino esteso, greco, cirillico; JetBrains Mono per il terminale). I sottoinsiemi greco e cirillico (38 KB) arrivano in ogni pagina perché l'elenco delle lingue scrive «български» e «Ελληνικά».

## SEO, GEO, Open Graph (da `seo.json`; `lavoro/site-build.mjs`)

`<title>`, descrizione, `robots`, `canonical`, `hreflang` per ogni lingua pubblicata più `x-default`, Open Graph (titolo, descrizione, url, `og:locale` e alternative, immagine 1200×630 con testo alternativo), Twitter Card `summary_large_image`, JSON-LD `SoftwareApplication` (`softwareVersion` 0.12.0, `url`, `inLanguage`, `image`, `downloadUrl`, offerta a prezzo 0) e `FAQPage` (le stesse domande e risposte della pagina: controllato), `sitemap.xml` con le alternative, `robots.txt`, `llms.txt` in `/` e in ogni `<lingua>/`, `404.html`, `.nojekyll`, `favicon.svg` (il gattino) e `apple-touch-icon.png`. Immagine unica in inglese, fatta dalla pagina vera con il banner del terminale (`assets/og.png`, `--og` la rifà). Lighthouse (Chrome MCP, `chrome/lighthouse-*`): **de mobile 100/100/100/100** (accessibilità, pratiche, SEO, navigazione per agenti) dopo aver corretto i tre difetti che aveva trovato (pulsante ↻ dentro `aria-hidden`, nome del marchio e del tasto `web_search` senza il testo visibile; ora c'è un controllo che li vede sulla copia di prima).

## Prove (sugli stessi file; impronte in `impronte-2-congelati.txt` e `impronte-3-finali.txt`)

Corse: `corse/finale-1` (file di prima della correzione, tenuta come traccia), `finale-2` (pagina del percorso e 24 lingue, `site-2`), `finale-3` (sui file finali, per dipendenza dopo l'ultima correzione).

| Prova | Chromium | Firefox | WebKit |
|---|---|---|---|
| Controlli del completamento (`lavoro/controlli-completamento.mjs`, giro 3 sui file finali) | 73 su 73 | 70 su 70 | 70 su 70 |
| …di cui nuovi: le dieci decisioni, il tasto `s`, la riga dei sei tasti, accessibilità (aria-hidden con comandi dentro, nome che contiene il testo visibile) | 15+1+4+3 | idem | idem |
| Controprova dei nuovi controlli sulla copia di prima (`00-partenza/copia`) | 12 su 15 non passano (gli altri 3 sono controlli che valgono anche prima: ordine al computer, domanda a 768 e 1440), 1 su 1 (`s`), 4 su 4 (sei tasti), 3 su 3 (accessibilità) | — | — |
| Menu e lingue sopra la pagina, la pagina torna com'era (`sopra-qa`) | 102 ok, 0 NO | 102 ok, 0 NO | 102 ok, 0 NO |
| Pagine sotto `/lumo-cli/`: 24 lingue aperte, console pulita, fogli e caratteri, sessione, cambio lingua con la sezione, 404 a tre profondità, sitemap, robots, llms (`prova-pages.mjs`, file finali) | 251 su 251 | 251 su 251 | 251 su 251 |
| Stesso impianto del sito già provato dopo l'ultima correzione (rettangolo di ogni elemento e altezza, 5 pagine × 6 larghezze) | 0 diversi su 30 | 0 su 30 | 0 su 30 |
| Controlli statici del sito (`controlla-sito.mjs`) e la loro controprova su 15 copie guaste | 1330 su 1330; 15 difetti su 15 visti | — | — |
| Accessibilità delle 24 lingue × 3 larghezze (`controlla-accessibilita.mjs`) | 72 su 72 | — | — |
| Alfabeti (greco, cirillico, diacritici di 24 lingue) | nessuna lettera in un carattere non servito dalla pagina | — | — |
| `controlla-lingue.mjs` sulle 23 lingue | 0 errori, 0 avvisi | — | — |
| Esame impaginazione, testo 100%, 36 larghezze (soglie + dispositivi + schermi bassi) × 16 pagine/stati, pagina inglese (giro 2) | 361 | 358 | 507 (150 «TASTI SOPRA»: artefatto) |
| Esame, testo del browser 125/150/200% × 360, 820, 1440 | 513 | 496 | — |
| Esame, zoom 125/150/200% | 453 | 455 | 497 |
| Esame, testo del sistema (Chrome 146+) | 443 | — | — |
| `dispositivi-qa.mjs`: 15 dispositivi × 16 pagine/stati | 176 su 236 casi | 172 | 228 |
| **Esame delle 24 lingue**: 72 pagine/stati × 36 larghezze (giro 2) | 1353 | 1355 | 5680 (4320 «TASTI SOPRA») |
| Contrasto reso (minimi 4,5 e 3) | 7 su 10393 testi (letture a metà di un'entrata); prima 1417 | — | — |
| Pulsanti finti / transizioni cancellate | nessun conflitto / 32 casi puliti | — | — |
| Il catalogo si apre (390, 820, 1440 e la copia simulata) | 4 su 4 | 4 su 4 (una volta su quattro l'apertura a 390 supera i 30 s alla prima prova dopo le corse lunghe: 3 ripetizioni 4 su 4) | 4 su 4 (ammesso solo il messaggio WebKit del ResizeObserver nelle cornici, vedi sotto) |
| `controlla-sorgenti.mjs` / `controlla-valori.mjs` | in ordine / 18 colori e 2 caratteri, 0 senza fonte | — | — |
| `confronta-scelta.mjs` contro `../direzione` | uscita 0 a 1440×900, 1024×768, 1366×640, 390×844; stato finale con le animazioni, con movimento ridotto e a scena finita; pixel diversi 4,54% / 13,93% / 1,94% / 29,17%, tutti da differenze dichiarate | — | — |

**Che cosa sono le segnalazioni che restano** (giro 2, `corse/finale-2/*.log`):
- *Pagina inglese*: le intestazioni «Mean time» e «Total messages» a due righe (STRETTO, come prima, ma 266 contro 514), la sessione o la tabella dei permessi più alte degli schermi piccoli (FUORI VISTA, decisione 8), e «SPEZZATA»/«UNA PAROLA PER RIGA» solo nella pagina di prova di lunghezza (`tedesco-lungo`, composti inventati lunghi quanto due parole, senza sillabazione per la decisione 7). A 125% su 360 px restano le due intestazioni.
- *24 lingue* (Chromium 1353 = 1323 intestazioni della tabella a due righe in 22 lingue + 24 elenco delle lingue 29 px sotto lo schermo a 1280×481 + 4 «terminálügynöke» spezzata in ungherese a 1024 + 2 titolo polacco a una parola per riga a 1024): nessun testo coperto o tagliato, nessuna scheda o scena fuori dallo schermo in più rispetto all'inglese. Firefox: gli stessi + 2 «9 h» a capo nel mezzo in francese (corretti: 0 nel sito costruito dopo, provato in `mirate/`).
- *La prima corsa* (`finale-1`, file di prima delle correzioni) aveva in più 266 «A CAPO NEL MEZZO» (97 «85 %» a capo fra numero e segno in da, fr, lt, sk, sl; 57+23+27 «lumo-cli» spezzato al trattino; le parole con l'articolo del maltese) e 42 «SOPRA» dell'etichetta maltese: corretti (`.intero` anche per «lumo-cli» e dentro i collegamenti, spazio non separabile fra numero e segno o unità, `metodo.lingue.config.mjs`), e controllati nel giro 2.
- *WebKit «TASTI SOPRA»*: l'artefatto già noto dello strumento con i collegamenti in colonne CSS (rettangolo di misura nulla a −203 px), qui l'elenco delle 24 lingue.

## Movimenti toccati (movimento-visibile.mjs; video in `chrome/`, misure in `misure/`; Chrome MCP, posto `lumo-direzione`, 1440×900 mouse e tastiera, 390×844 tocco emulato)

| Movimento | Prima | Adesso | Nota |
|---|---|---|---|
| Terminale «Sign in and start»: la prima riga all'ingresso del tratto | 0 righe dopo l'ingresso; la finestra vuota finché il passo non arriva nella fascia di mezzo | 1 riga (`$ lumo-cli login`) a ~0,5 s dall'ingresso del tratto (0,2 s di `--ritardo-vista`), a scatto in un fotogramma | `avvio-terminale-prima|dopo.mp4`; solo al computer, sotto i 64rem il terminale stampa tutto all'ingresso come prima |
| Risposta `s` | non c'era | come `y`, con una riga attenuata in più (`saved "Edit(README.md)" in …`) | `sessione-tasto-s-1440.png`, `-390.png`; un tocco emulato arriva come mouse |
| Cambio di lingua | — | tiene la sezione | provato nei tre motori (`pages/`) |

Un movimento nuovo si chiude solo dopo che il proprietario l'ha visto a velocità vera: i due video sono pronti. Gli altri movimenti (menu, permessi, lingue, schede) non sono cambiati: stesse regole CSS.

## Scelte per il proprietario (difetti minori, con la foto)

1. **Tasto `s`: sposta il file di 20 px al computer** (65 px a 390): il programma stampa una riga in più e lo schermo della sessione (16 righe) non ne ha. Per tenerla ferma servirebbe una riga in più (`--righe-schermo` 17), che spinge il file fuori dal primo schermo a 1366×640 (630 → 654 su 640). Con y, n, a, f nessuno spostamento al computer (come prima).
2. **Titolo spezzato a metà parola senza sillabazione** (conseguenza della decisione 7): in ungherese a 1024 «terminálügynök/e» con la «e» sola in una riga (`foto/hu-1024-titolo-spezzato.png`); in polacco a 1024 una parola per riga. La via che rispetta la decisione: Codex mette un trattino morbido (U+00AD) nelle parole lunghe dei titoli (`hyphens: manual` lo onora; lo spezzare automatico no). Sono 4+2 casi in 24 lingue × 36 larghezze.
3. **Barra della finestra più alta con un titolo lungo al telefono** (de, fi): «Beispiel für die Freigabe einer Dateiänderung» e il tasto ↻ non stanno in una riga a 390 px e la barra diventa di due righe (+20 px) (`foto/fi-390-barra-finestra-alta.png`).
4. **Il file della sessione e il primo schermo, con i testi nuovi più lunghi**: a 360×740 il file finisce a 877 px (prima 848), a 344×882 (Fold chiuso) a 958 (prima 872: il titolo e l'attacco di v0.12.0 hanno una riga in più e la riga dei tasti ha il sesto tasto); la domanda resta nel primo schermo. A 390×844 il file sta nel primo schermo (844).
5. **Elenco delle lingue aperto a 1280×481**: 29 px sotto lo schermo, in tutte e 24 le pagine. Le quattro colonne partono sotto i 480 px di altezza (30rem): fra 481 e ~520 le 24 voci in due colonne non ci stanno. Alzare la soglia a 32rem le terrebbe in quattro colonne (è composizione).
6. **Pagina 404 solo in inglese** (una sola per tutto il sito: GitHub Pages non conosce la lingua di chi arriva), con l'elenco delle lingue; e **nessun cambio di lingua automatico** dal browser (sito statico; `x-default` è l'inglese).

## Per il coordinatore

- **Prima di pubblicare**: Settings → Pages → Source: «GitHub Actions». `pages.yml` parte su push a `main` con cambi in `site/**` o a mano, lancia `controlla-sito.mjs` e si ferma se qualcosa non torna.
- **Server rimasti accesi** (non posso fermarli senza `kill`): `lavoro/servi-pages.mjs` su 127.0.0.1:8741 (`site/` sotto `/lumo-cli/`), due server statici su 8742 (percorso) e 8743 (copia di prima). Si chiudono con la sessione.
- **WebKit**: «TASTI SOPRA» (4320 nell'esame delle lingue, 150 in quello dell'inglese) è l'artefatto già noto dello strumento con i collegamenti in colonne CSS; non è un difetto della pagina. Il messaggio «ResizeObserver loop completed with undelivered notifications» arriva solo dalle cornici dei dispositivi del catalogo con WebKit e movimento ridotto: la pagina caricata da sola alle quindici misure non lo emette, e non viene da `pagina.js` (provato con un richiamo rimandato a un timer: lo dice lo stesso); il controllo del catalogo lo ammette per WebKit, dichiarato nel codice.
- **WebKit, «copia non riuscita»**: sotto carico Playwright ripeteva il clic scorrendo la pagina (la riga di stato della sessione entra a ~1,3 s e sposta di 1,7 px ciò che sta sotto; non è CLS: 0,0001-0,0004 misurato). Il controllo ora aspetta la fine dell'arrivo: 3 volte su 3 in WebKit, e in Chromium e Firefox.
- **`site/` è un prodotto della build**: non si modifica a mano; se una lingua esce dall'elenco la sua cartella resta (la build non cancella).
- **Strumento**: il filtro `limiti` di `esame-impaginazione.mjs` nomina un elemento con il testo proprio: una parola con il trattino in uno span a parte (`.intero`) non compare nel nome; `metodo.lingue.config.mjs` lo aggira dichiarando il pezzo prima della parola («Lingwa»). `alfabeti-qa.mjs` dice «ogni lettera la disegna un carattere del sistema» per dire il contrario di ciò che controlla (nessuna lettera in un carattere che non sia servito dalla pagina).
- **Spazio**: `prove/lingue-seo/` pesa 2,2 GB (foto dei giri). Esiti validi: `corse/finale-2`, `finale-3`, `finale-4` con `qa-2`, `qa-lingue-2`; `finale-1` (con `qa` e `qa-lingue`) è la traccia del giro prima delle correzioni e si può togliere. Non ho cancellato niente.
- **Regola da proporre** (`regole_proposte`): una pagina con un elemento che appare mentre la sessione arriva sposta di 1-2 px ciò che sta sotto: le prove di un gesto aspettano la fine dell'arrivo (fonte: `references/prove.md`, «Una misura confronta cose dello stesso momento»). Non rinumera niente.
- Non ho eseguito `controlla-direzione.mjs` né `confronta-riferimenti.mjs --controlla`: non ho toccato direzione né osservazioni.

---

# Progresso · incarico 11 (completamento della pagina intera, ruolo design-build)

- **Fatto**: stati, errori, ripieghi e larghezze della pagina intera, senza cambiare colori, caratteri, composizione, curve e durate; catalogo cresciuto;
  prove nei tre motori sugli stessi file; controlli nuovi che falliscono sulla copia di prima.
- **In corso**: niente.
- **Prossimo passo**: il giudizio della pagina intera (ruolo giudice), poi il proprietario con le scelte qui sotto.
- **Ultimo comando**: `node lavoro/riepilogo-prove.mjs prove/completamento/corse/finale-3` (giro 3, tutti i lavori a codice 0 o con le sole segnalazioni note sotto).
- **Problemi aperti**: «Scelte per il proprietario» e «Per il coordinatore», sotto.

## Che cosa è stato completato (e perché)

| Voce dell'incarico | Che cosa c'è ora | Dove |
|---|---|---|
| Senza JavaScript | tutto il testo si legge; la tabella dei permessi ha le sei risposte scritte nella pagina (modalità `ask`); le tre vie d'installazione stanno una sotto l'altra; il terminale della prima sessione è tutto scritto; le 24 lingue stanno in riga sotto la testata con la loro nota; spariscono copia, ↻, modalità, modelli, `● web_search`, riga dei tasti (non risponderebbero); la modalità nella riga di stato è testo (`disabled` fino allo script) | `componenti.css` (`html:not(.js)`), `index.html`, `sessione.js` |
| Movimento ridotto | la domanda c'è subito; il terminale della prima sessione è già scritto; menu, lingue, schede, frecce, spunta cambiano di colpo (prima 300-400 ms restavano); i colori cambiano come prima | `componenti.css`, `pagina.css`, `pagina.js` |
| Tastiera | frecce, Home, Fine, Spazio, Invio provati in schede, modalità, modelli, domande; Esc e fuoco su menu e lingua; **il terminale della sessione è una tappa di Tab** e arrivarci porta la scena alla domanda (i tasti y, n, a, f nascono con la domanda: a un giro di Tab di una persona o rapido venivano passati prima di esistere); il fuoco su un passo della prima sessione lo stampa | `sessione.js`, `pagina.js` |
| y/n/a/f due volte al telefono | al telefono la riga dei tasti da 44 px è il comando; le lettere dentro la frase restano da toccare ma `aria-hidden` e fuori da Tab, e lo stesso per la modalità nella riga di stato; al computer la riga non c'è | `sessione.js` (`sincronizza`) |
| Copia | riuscita («Copied», spunta, torna dopo `--durata-copia`); non riuscita: prima si riprova con il comando del browser, poi il testo si seleziona, il tasto diventa rosso con «!» e sotto il comando compare l'avviso (`--durata-errore`, 6 s); i tasti hanno il comando come descrizione | `copia.js` (nuovo), `componenti.css`, `tokens.css` |
| Lingue non pubblicate | testo grigio (`.lingua__spenta`) invece di collegamenti spenti; la nota «Greyed-out languages are not published yet» in fondo all'elenco; il nome «Page language» resta per i lettori di schermo al telefono; quattro colonne a 844×390, una colonna col testo molto ingrandito | `index.html`, `componenti.css` |
| Collegamenti esterni | stati di riposo, sopra, fuoco, premuto in testo e piede; la scelta di un segno «esce dal sito» è del proprietario (sotto) | `pagina.css`, catalogo |
| Larghezze e testo grande | scheda «Source» che faceva scorrere la pagina di lato fino a 402 px; titolo della tabella dei permessi a due righe; conto della quota spezzato; titoli lunghi che uscivano dalla colonna; testata, riga di stato, banner, finestra, schede, piede e nome dei modelli che uscivano dallo schermo col testo al 125-200% a 360 px; la tabella dei permessi che cambiava altezza fra modalità (83 px a 390, 124 px a 320) | `pagina.css`, `componenti.css`, `pagina.js` (`riserva`) |
| Scheda in secondo piano, ritorno, ricarica, scorrimento veloce | le scene aspettano di essere viste (`visibilitychange`); il ritorno e la ricarica ritrovano la pagina; End e Home non lasciano titoli o scene trattenuti | `sessione.js`, `pagina.js`, controlli |
| Catalogo | tratti vivi estratti dalla pagina vera (`lavoro/genera-catalogo.mjs`), schede nuove (collegamento, terminale come tappa, copia con errore simulato, lingue), «senza script» con cornici a script spenti, tabella del movimento ridotto e della tastiera, i quindici dispositivi vivi, matrice e riepilogo dai log | `catalogo.html`, `.css`, `.js`, `catalogo-prove.js` |
| Pagina tedesca lunga | `prova-de.html` ora è la pagina intera con il testo allungato (+35%, composti), generata da `index.html` | `lavoro/genera-prova-de.mjs` |

Nessun valore nuovo fuori da `tokens.css` (3 token: `--durata-copia`, `--durata-errore`, `--larghezza-vista`, più `--catalogo-elenco`);
`controlla-sorgenti.mjs` in ordine, `controlla-valori.mjs` 0 senza fonte (`prove/completamento/05-sistema/`).

## Prove, con i numeri (giro 3, file congelati: `prove/completamento/impronte-3-congelati-giro-3.txt`)

Corsa della coda: `prove/completamento/corse/finale-3/` (un `.log` e un `.esito.json` per lavoro). Riepilogo letto dal catalogo: `riepilogo.json`.

| Prova | Chromium | Firefox | WebKit |
|---|---|---|---|
| Controlli del completamento (`lavoro/controlli-completamento.mjs`) | 50 su 50 | 47 su 47 | 47 su 47 |
| `sopra-qa.mjs` (menu e lingua sopra la pagina, la pagina torna com'era) | 102 ok, 0 NO | 102 ok, 0 NO | 102 ok, 0 NO |
| Esame impaginazione, testo 100%, 28 larghezze (le soglie di `soglie.mjs`, i dispositivi, gli schermi bassi) × 16 pagine/stati | 561 segnalazioni, tutte di due tipi (sotto) | 558, gli stessi due tipi | 670: gli stessi due tipi + 110 «TASTI SOPRA» (artefatto di WebKit, sotto) + 4 celle strette a 320 |
| Esame, testo del browser 125/150/200% × 360, 820, 1440 | 596 | 591 | — (WebKit non cambia il carattere) |
| Esame, zoom 125/150/200% × 360, 820, 1440 | 524 | 524 | 552 |
| Esame, testo del sistema (Chrome 146+, `CFT`) | 523 | — | — |
| `dispositivi-qa.mjs`: 15 dispositivi × 16 pagine/stati, movimento vero | 423 su 236 casi | 420 su 236 casi | 476 su 236 casi |
| Contrasto reso (minimi dichiarati 4,5 e 3) | 8532 testi misurati, 1417 a 4,44-4,47:1 (due coppie di token, sotto) | — | — |
| Pulsanti finti / transizioni cancellate | nessun conflitto / 32 casi puliti | — | — |
| Il catalogo si apre (390, 820, 1440) | 4 su 4 | 4 su 4 | 4 su 4 |

**Che cosa sono le segnalazioni che restano a testo 100%** (Chromium 561 = 514 + 39 + 8; Firefox 514 + 38 + 6; WebKit 513 + 38 + 5):
- *Intestazioni «Mean time» e «Total messages» a due righe* nella tabella del benchmark (colonne di 4 e 8 caratteri quando la tabella si stringe): 514 volte.
- *La sessione del primo schermo sta sotto la piega* e *la scena è più alta dello schermo*: vedi le misure per dispositivo nelle scelte, sotto.
- A 125% su 360 px restano solo le due intestazioni della tabella. A 820 e 1440 con testo o zoom al 125-200% in Chromium e Firefox: nessuna segnalazione oltre a quei due tipi. A 150-200% su 360 px (testo o zoom): titoli e comando principale a molte righe, nomi dei modelli (`lumo-preview`) e URL del terminale che vanno a capo nel mezzo: l'alternativa era uscire dallo schermo di 40 px.
- *Pagina tedesca lunga*: nessuna segnalazione propria in nessun motore.
- Limite dichiarato (decisione della direzione, `ammesse.json` «/help commands»): la riga dei comandi del banner finisce con «…» come `fit()` di `screen.ts`; e la scritta «Page language» nascosta apposta al telefono (mia, tecnica: `.lingua__etichetta`).

**Contrasto** (`qa-3/contrasto/chromium/risultati.json`): 8532 testi misurati in tema scuro a 390 e 1440; 1417 sotto il minimo dichiarato di 4,5:1, e nessuno sotto 4,44:1 se si escludono sette letture prese a metà di un'entrata (3,65 e 1,22: titolo della finestra, scheda npm). Sono due coppie di token: `--colore-terminale-debole` (#79797c) sul fondo del terminale (#0e0e11) a 4,44:1 (1088 testi: il testo attenuato del terminale) e `--colore-testo-debole` (#8a8785) sulla superficie (#232222) a 4,45:1 (327 testi: intestazioni della tabella del benchmark, lingue non pubblicate, nome del file, nota delle lingue). Lo stesso colore sul fondo della pagina (#181716) è a 5,02:1. Nessun errore, nessun «da guardare». Scelta sotto.

**WebKit, «TASTI SOPRA a «Deutsch» × a «English»»**: non è un difetto della pagina. WebKit dà ai collegamenti dentro le colonne dell'elenco delle lingue un secondo rettangolo di misura nulla a −203 px; lo strumento lo unisce al primo. Provato: il clic su «Deutsch» porta a `prova-de.html` e a vista l'elenco è giusto (foto `03-foto/wk-lingua-1440.png`). Da riferire a chi cura lo strumento.

## La controprova: i controlli nuovi falliscono sulla copia di prima

`prove/completamento/copia-partenza/` è la pagina com'era prima di questo incarico (file copiati prima di toccare niente). Gli stessi controlli: **26 su 50 non passano sulla copia di prima, 0 su quella di adesso**
(`01-controlli/chromium-partenza-controprova-finale.txt`). Per ogni difetto trovato guardando o provando c'è un controllo:

| Difetto | Come lo vedo sulla copia di prima |
|---|---|
| Senza script: tabella dei permessi vuota, lingue invisibili, 20+ pulsanti che non rispondono, pagina larga 402 su 390 | 2 controlli rossi |
| Movimento ridotto: terminale della prima sessione non stampato (15 righe), transizioni da 300 ms | 2 rossi |
| Tab a due ritmi: i tasti y, n, a, f non si raggiungono (il fuoco passa e cade nel vuoto al passo 39) | 3 rossi |
| Telefono: y, n, a, f e la modalità due volte nell'albero dell'accessibilità | 1 rosso |
| Copia non riuscita: nessun avviso, testo non selezionato (4 casi) | 4 rossi |
| Scheda «Source»: 402 px a 320, 360, 390 | 3 rossi |
| Lingue: 22 collegamenti senza destinazione, nessuna nota, elenco 56 px sotto lo schermo a 844×390 | 1 rosso |
| Titolo dei permessi a due righe; conto della quota spezzato; AES-GCM, date e sub-agent a capo nel mezzo | 3 rossi |
| Scheda in secondo piano: la sessione va avanti da sola | 1 rosso |
| Tabella dei permessi più alta in alcune modalità (a 1440 20 px, a 390 83 px, a 320 124 px) | 3 rossi |
| Testo grande al 125, 150, 200% a 360 px: pagina larga fino a 711 px | 3 rossi |

Errori miei, trovati dai tre motori e corretti prima del giro finale: la testata a capo in Firefox e WebKit a 320-326 px appendeva l'elenco delle lingue fuori dallo schermo (`lingue, 320`, rosso in `corse/finale-2/f-controlli.log`); il `ResizeObserver` della tabella dei permessi faceva dire a Safari «loop completed with undelivered notifications» su ogni pagina (rosso in `corse/finale-2/w-controlli.log` e `w-sopra.log`); un `span` dentro una domanda spezzava la frase in tre colonne del flex (visto da una pagina larga 368 px a 150%).

## Movimenti toccati o misurati (`movimento-visibile.mjs`; video in `chrome/`, misure in `misure/`)

Chrome MCP, posto `lumo-direzione`, con l'input del dispositivo: mouse e tastiera a 1440×900 (copia riuscita e non riuscita, lingua, schede con le frecce, modalità e `● web_search`, modelli, domande, Tab fino al terminale e al tasto y), tocco emulato a 390×844 a densità 1 (menu, lingua, tasto y della riga). I gesti di Chrome MCP arrivano come mouse anche con il tocco emulato: il tocco vero resta da provare su un telefono.

| Movimento | Prima (incarico 09) | Adesso | Nota |
|---|---|---|---|
| Menu del telefono, apertura / chiusura | 533 / 483 ms | 594 / 338-438 ms (stesso CSS: differenza della macchina) | non cambiato; scelta del proprietario |
| Menu del telefono con movimento ridotto | — | 1 fotogramma / 1 fotogramma (`m-menu-ridotto`) | nuovo |
| Permessi, cambio di modalità | 816 ms | 816 / 767 / 817 ms (`d-permessi-modo-finale`) | non cambiato |
| Elenco delle lingue | 333 / 233 ms | 300 / 266 ms | non cambiato |
| Terminale: il fuoco porta alla domanda | — | 1 fotogramma, scena che salta dalla riga 4 alla domanda (`d-terminale-focus-salta`) | nuovo, solo per chi arriva con Tab |
| Copia non riuscita: avviso | — | compare e sparisce in 1 fotogramma, 6 s dopo (`d-copia-riuscita-e-fallita`) | nuovo; sposta di una riga ciò che sta sotto |

Nuovi o corretti: un movimento si chiude solo dopo che il proprietario l'ha visto a velocità vera (il suo video e la misura sono qui sopra).

## Scelte per il proprietario (difetti minori, con la foto, senza giro di correzioni)

1. **La domanda e il file nel primo schermo, dispositivo per dispositivo** (`primo-schermo-dispositivi-chromium.json`, foto in `scelte/`). La domanda di permesso è nel primo schermo su 9 dei 15 dispositivi; **non lo è** su telefono girato 844×390, Galaxy Z Fold aperto 750×832, iPhone Duo aperto 951×669, Pura X chiuso 326×326, Pura X Max chiuso 421×616 e aperto 861×609 (sotto i 64rem e sopra i 40rem la sessione sta sotto titolo e comando, come prima della decisione 7). Il file che cambia con la risposta è nel primo schermo solo su 4 (Fold chiuso, Tablet, Tablet girato, Computer); a 390×844 finisce 4 px sotto, a 360×740 a 848 px. Costo di correggerlo: portare la sessione sopra i comandi anche fra 40 e 64rem (come sotto i 40rem) o stringere 4 px a 390: è composizione, la decide la direzione.
2. **Il benchmark al telefono** (`scelte/benchmark-390x844.png`): la colonna «Mean score» con le barre ▰▱ sta fuori dallo schermo e si raggiunge scorrendo la tabella di lato; le barre si riempiono fuori vista. Opzioni: lasciare (c'è la tabella scorrevole con tastiera), portare «Mean score» subito dopo il nome, o mostrare al telefono solo configurazione, media, messaggi e tempo.
3. **Il terminale vuoto all'arrivo di «Sign in and start…»** (`scelte/terminale-vuoto-avvio-1440x900.png`): il terminale scrive il passo che si legge, ma finché il primo passo non arriva nella fascia di mezzo è una finestra vuota accanto al titolo. Opzione: stampare la prima riga all'ingresso del tratto.
4. **La tabella dei permessi, altezza fissa e spazi al telefono** (`scelte/permessi-390x844.png`): ora non cambia altezza fra modalità (a 1440 è anche più bassa, 495 contro 514), ma al telefono in `ask` alcune righe tengono il posto di quattro righe di motivo (771 px contro 688 a 390; 906 contro 782 a 320). Opzioni: lasciare; farla crescere come prima (salti di 83-124 px sotto il dito); accorciare il testo del motivo (Codex).
5. **Due coppie di colori attenuati sono 0,05-0,06 sotto il 4,5:1** che i token si sono dati (vedi «Contrasto»): `--colore-terminale-debole` #79797c sul terminale (4,44:1) e `--colore-testo-debole` #8a8785 sulla superficie (4,45:1). Un gradino di luminosità le porta sopra: `#7a7a7d` (4,50:1 sul terminale) e `#8d8a88` (4,63:1 sulla superficie, 5,2:1 sul fondo della pagina). Sono colori scelti dalla schermata reale del programma e dalla base, quindi del proprietario; chi costruisce non li ha toccati.
6. **Un segno «esce dal sito»** accanto ai collegamenti verso GitHub e le note in italiano: oggi no (un collegamento normale nella stessa scheda). Costo: due righe di CSS; aggiunge un simbolo a ogni collegamento di testo e di piede.
7. **Il titolo del primo schermo a 820 px va a capo con il trattino** («termi-nal», minore già segnalato dal giudice): `hyphens: auto` del titolo.
8. **Scene più alte dello schermo piccolo**: a 360×740 e 844×390 la modalità e l'ultima riga della tabella dei permessi non stanno insieme nello schermo; a 326×326 l'elenco delle lingue (24 nomi) non ci sta in nessuna disposizione. La pagina scorre; non c'è altra via senza cambiare la scena.
9. **Il movimento del menu del telefono (≈ 530 ms) e dei permessi (816 ms)** restano com'erano, a scatti dove i riferimenti sfumano: scelta già segnalata dal piano, da guardare a velocità vera.
10. **Terminale come tappa di Tab, con salto della scena**: è un'aggiunta mia per chi usa la tastiera (non cambia l'aspetto né il mouse). Se non la si vuole, la tastiera torna a passare prima della domanda.

## Per il coordinatore

- **WebKit non partiva** (`libicudata.so.74`, `libbacktrace.so.0`, `libjxl.so.0.8` mancanti: la copia in `/tmp/metodo-motori/wk` viene da pacchetti Debian trixie, il WebKit di Playwright 1.65 vuole Ubuntu 24.04). Ho aggiunto (solo file nuovi, in `/tmp/metodo-motori/wk/radice/usr/lib/x86_64-linux-gnu`): `libicu*.so.74` dal pacchetto Ubuntu `libicu74 74.2-1ubuntu3`, `libbacktrace.so.0` da Debian `libbacktrace0 0.1-4`, e il collegamento `libjxl.so.0.8` → `libjxl.so.0.11` (non è la stessa versione: serve la decodifica delle immagini JPEG XL, che la pagina non usa). Con questo WebKit (UA «Version/27.2 Safari») parte e passa 47 controlli; **non è Safari su un telefono vero**. `prepara-motori.sh webkit` andrebbe corretto per Playwright 1.65.
- **Strumento**: `esame-impaginazione.mjs` e `dispositivi-qa.mjs` in WebKit segnalano «TASTI SOPRA» per i collegamenti in colonne CSS (rettangolo vuoto a −203 px), vedi sopra. E il filtro `escludi` non sa che un testo per i lettori di schermo nascosto con un 1 px ritagliato non è «tagliato»: si dichiara in `limiti` caso per caso (lo fa `metodo.config.mjs`).
- **Testi provvisori** da dare a Codex: `richieste-testi.md`, in fondo («copy.done», «copy.failed», «lang.unavailable», «a11y.language»).
- **Spazio**: `prove/completamento/` pesa 656 MB (le foto di tre giri della matrice in `qa`, `qa-2`, `qa-3`); i giri 1 e 2 sono prove su file poi corretti: da tenere solo `qa-3` e `corse/finale-3` come esiti validi. Non ho cancellato niente.
- Non ho eseguito `controlla-direzione.mjs` né `confronta-riferimenti.mjs --controlla`: non ho toccato direzione né osservazioni. Nessuna regola nuova da proporre.

## Impronte dei file

- Partenza: `prove/completamento/impronte-0-partenza.txt`.
- Congelati per il giro 3 e provati: `impronte-3-congelati-giro-3.txt`. **Tutti uguali a oggi** tranne `catalogo.html`, `catalogo.js`, `catalogo-prove.js`, che dopo la corsa hanno ricevuto i numeri letti dai log e il testo delle lacune (e il catalogo è stato riaperto dopo: `01-controlli/catalogo-*.txt`).
- Finali: `impronte-4-finali.txt`.
- `confronta-scelta.mjs` contro `../direzione` sui file finali (`04-confronta-scelta-finale*.txt`): uscita 0 a 1440×900, 1024×768, 1366×640, 390×844, a stato finale e con le animazioni; pixel diversi 0,27% / 4,53% / 0% / 30,04%, tutti da differenze dichiarate in `ammesse.json` (aggiunte quattro voci per la nota sotto la sessione a 1024, ne tolte due non più usate).

## Come rifare

```
export PLAYWRIGHT=/workspace/test-playwright/node_modules/playwright/index.mjs
node lavoro/controlli-completamento.mjs . chromium|firefox|webkit --tutti      # i controlli
node lavoro/controlli-completamento.mjs prove/completamento/copia-partenza chromium --tutti   # controprova: deve fallire
node lavoro/lancia.mjs esame-impaginazione.mjs chromium normale "" "$(cat prove/completamento/00-base/misure.txt)"
node <skill>/scripts/coda.mjs prove/completamento/lavori-3.json --corsa=finale-4 --uscita=prove/completamento/corse
node lavoro/riepilogo-prove.mjs prove/completamento/corse/finale-4 && node lavoro/genera-catalogo.mjs
```
