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
