# Piano della pagina intera (incarico 09, ruolo design-direction)

**L'idea, che continua fino al piede.** «La pagina ti chiede il permesso»: sotto il primo schermo la sessione non finisce, si
allarga. Ogni tratto è una cosa che il terminale fa davvero (installa, accede, decide se chiedere, cifra, scrive un file di
configurazione, scala la quota, misura), mostrata con le righe che lumo-cli 0.4.0 stampa, e si cambia scena alternando tre
materiali: il fondo della pagina (#181716), il fondo del terminale (#0e0e11) a tutta larghezza, la superficie (#232222).
Tutti i testi visibili sono di Codex (`testi/en/site.md`); dove manca un testo c'è un segnaposto `[testo da Codex: …]`
(`richieste-testi.md`).

Che cosa ho guardato prima (scorrimenti dei riferimenti, `riferimenti/<nome>/video/fotogrammi-scroll`), un tratto alla volta:
- **Tailscale**: il cambio di scena con una fascia di colore pieno sotto il primo schermo (la fascia blu) → qui il fondo del
  terminale a tutta larghezza per i tratti «dentro il terminale». Le schede del prodotto che cambiano in 150 ms → schede
  dell'installazione.
- **Suno Studio**: le domande con il titolo a sinistra e le risposte a destra; l'alternanza testo/prodotto ai lati → prima
  sessione (passi a sinistra, terminale a destra), integrazioni, quota.
- **Tutti e tre**: la chiusura che ripete l'invito del primo schermo prima del piede (Suno «Try Studio now», Tailscale riquadro
  scuro, Pixis fascia) → il comando npm ripetuto nel piede. Piede a collegamenti in riga (i tre hanno colonne: qui sono sei
  collegamenti, una riga basta).
- Non presi: schede uguali in fila (Tailscale, Pixis), carosello (Suno), foto di persone (Pixis).

## Tratto per tratto

| Tratto | Che cosa è dentro l'idea | Che cosa si muove, perché | Fonte |
|---|---|---|---|
| 0. Primo schermo | La sessione che chiede il permesso (scelta del proprietario) | Come approvato. Corretti: il riquadro non salta più alla risposta (1440, 1024: 0 px); comando npm che va a capo; riga dei comandi del banner che finisce con «…» come `fit()`; al telefono domanda e tasti di 44 px nel primo schermo, menu, riga dei tasti con ⇧⇥; fuoco su ↻ dopo una risposta data con un tasto | decisione 7; giudizio 1-6, 10, 11 |
| 1. Installazione (fondo terminale) | Il terminale si allarga: tre vie come tre schede | Cambio di scheda: il pannello entra in 400 ms dal basso (curva di entrata); frecce, Home, Fine | Tailscale, schede (150 ms, sfuma 52%) |
| 2. Prima sessione (fondo pagina) | Il login e il primo avvio, con le righe vere di `cmdLogin`/`cmdStatus` | Al computer il terminale resta (sticky) e stampa il passo che si sta leggendo, una riga ogni 110 ms, con una pausa su «Waiting…»; al telefono stampa tutto quando entra in vista. Orienta: collega il testo al terminale | Suno (alternanza); `--pausa-riga` del primo schermo |
| 3. Permessi (fondo terminale) | Il punto più forte dopo il primo schermo: le stesse sei chiamate decise come `agent.ts decide()` in ogni modalità | Scegli la modalità (o premi `● web_search`): le righe si riscrivono una alla volta al loro posto, a scatti come il terminale; la tabella non cambia altezza. Fa decidere: si vede che `git push`, `.env`, `../notes.md` chiedono anche in yolo, e che dopo un contenuto web auto-edit e yolo tornano a chiedere | prodotto (guard.ts, agent.ts); movimento a scatti del primo schermo |
| 4. Dati (fondo pagina) | Due colonne, `~/project` e `lumo.proton.me`, e la richiesta che passa | Quando entra in vista, la richiesta scorre verso destra e il testo si cifra carattere per carattere (1,6 s) mentre la riga `tools` resta in chiaro: è ciò che il testo dice. ↻ la rifà | prodotto (crypto.ts, README); scelta dichiarata `--durata-viaggio` |
| 5. Integrazioni (superficie) | Il file `settings.json` di Zed riceve la voce di Lumo come un diff | Le tre righe `+` entrano dal basso sfalsate di 110 ms, verdi come le righe aggiunte del primo schermo | il diff del primo schermo (main.ts `printChange`) |
| 6. Modelli e quota (fondo terminale) | La riga di stato in grande: un giro, un messaggio | Scegli il modello: rifà la richiesta e il conto giusto (max o lite) scende di uno a ogni giro, con il numero che cade | prodotto (riga di stato di screen.ts, README) |
| 7. Benchmark (superficie) | La tabella vera, la media disegnata con le celle ▰▱ della barra del contesto | Le barre si riempiono a scatti, una riga dopo l'altra | dati di `benchmark.results`; ▰▱ di screen.ts |
| 8. Domande (fondo pagina) | Le domande con il `?` giallo della richiesta del programma | Apertura e chiusura con l'altezza che cresce (400 ms) e cala (300 ms) dove il browser lo sa fare (`::details-content`); il cursore `_` lampeggia sulla domanda aperta | Suno (FAQ a fisarmonica, titolo a sinistra) |
| 9. Piede | Il comando ripetuto, il gattino, versione e lingua del programma, collegamenti | Niente: il piede sta fermo | i tre riferimenti (chiusura) |

Stile di default (giudizio.md, E): il viola e Inter restano dalla direzione approvata (visione, Tailscale). Sotto il primo
schermo nessuna griglia di schede uguali, nessun 01/02/03, nessuna pillola; i titoli dei tratti entrano con la stessa
dissolvenza dal basso (unico movimento ripetuto: ogni scena ha poi il suo). Etichette in monospazio: solo cose del prodotto
(comandi, nomi di file, modalità), come nel primo schermo (AWS Builder per il monospazio).

## Prove (in `prove/`)

- Foto: `foto/v1-1440-*.png` (primo schermo e ogni tratto), `foto/v1-1024-primo.png`, `foto/v1-1366x640-primo.png`,
  `foto/v1-390-primo.png`, `foto/v1-390-menu.png`.
- Chrome MCP (posto `lumo-direzione`, file://): `chrome/d-arrivo-scorrimento.mp4` (1440, mouse), `chrome/m-arrivo-scorrimento.mp4`
  (390, tocco emulato), `chrome/d-permessi-modo.mp4` e `-2.mp4` (clic: yolo, web_search, ask), `chrome/m-menu-apri-chiudi.mp4`,
  `chrome/m-tasto-y.mp4` (tocco sul tasto y della riga).
- Misure `movimento-visibile.mjs` in `misure/`: menu del telefono 533 ms aperto, 483 chiuso (Tailscale: 233 ms, sfuma 80%: il
  nostro dura il doppio e salta per il 69-75%); permessi 816 ms, salta 90-96% (Tailscale schede 150 ms, sfuma 52%: voluto a
  scatti come il terminale, da guardare per il proprietario); risposta y al telefono 217 ms, salta 83% (come la scelta).
- Fogli a coppie dello scorrimento: `coppie/d-scorrimento-{tailscale,suno-studio,pixis}-{ab,ba}.jpg`,
  `coppie/m-scorrimento-suno-studio-{ab,ba}.jpg`.
- `confronta-scelta.mjs` contro `../direzione`, con `ammesse.json`: `confronta-scelta-4.txt`. 1440, 390 e 1366×640: solo
  differenze dichiarate (1440: 0,27% di pixel; 1366×640: 0%); 1024: resta la nota sotto la sessione scesa di 48 px, effetto
  delle due righe tenute per la risposta (non dichiarata per nome, voluta).
- `controlli/controlla-valori.txt`: 18 colori e 2 caratteri, 0 senza fonte. `controlli/controlla-sorgenti.txt`: in ordine.

## Ciò che resta debole (da me, prima del giudice)

- Accanto a Suno sotto il primo schermo la pagina è più testuale e più piccola: i terminali dei tratti occupano metà
  larghezza, Suno mostra il prodotto in grande. L'installazione al computer ha una colonna sinistra con il solo titolo.
- Al telefono il file su disco del primo schermo è a 836 px, appena sotto la piega: dopo y si vede «Edited README.md», ma il
  file che cambia si vede solo scorrendo.
- I movimenti dei permessi e del menu sono a scatti dove i riferimenti sfumano: una scelta coerente con il terminale, da far
  vedere al proprietario a velocità vera.
- Le righe del login sono una ricostruzione (link e valori sostituiti da «…»): manca un testo di Codex che la dichiari come
  esempio sopra quel terminale (`richieste-testi.md`).
- Nessuna foto a 1024 e 1366×640 sotto il primo schermo; nessuna misura dell'arrivo accanto a Suno ricalcolata (quella della
  scelta resta valida: l'arrivo non è cambiato).

## Da completare a chi costruisce

- Stati: copia fallita in ogni riga di comando; menu aperto + lingua aperta insieme; ↻ di dati e quota interrotti a metà;
  tastiera in tutti i gruppi a scelta (frecce provate solo nel codice) e giro di Tab ai due ritmi.
- I tasti y/n/a/f compaiono due volte nell'albero di accessibilità al telefono (in riga e nella riga dei tasti): decidere quali
  nascondere ai lettori di schermo.
- Senza JavaScript: le schede si mostrano tutte (provato solo nel CSS); la riga dei tasti e il menu spariscono (le voci restano
  in riga); da provare con le foto.
- Movimento ridotto: regole scritte per tutte le scene, non provate.
- Larghezze di mezzo (`soglie.mjs`), testo grande, tedesco lungo (`prova-de.html` è ancora la copia della scelta, senza la pagina
  intera), tre motori, `::details-content` dove manca (Firefox, Safari: apertura istantanea).
- Al telefono la tabella dei permessi può cambiare altezza fra modalità (righe con motivo su più righe): da misurare.
- SEO/GEO (JSON-LD, hreflang, sitemap, Open Graph per lingua): fuori da questo incarico.
