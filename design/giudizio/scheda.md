# Giudizio della direzione «La pagina ti chiede il permesso» (incarico 08)

Giudice: ruolo design-judge, non ha reso la direzione. Data: 13/12/2026.
Guardato prima di leggere le note dell'autore: pagina viva in Chrome MCP (posto `lumo-direzione`, `file://`), mouse e
tastiera a 1440×900, 1366×640 e 1024×768, tocco emulato a 390×844×3. Poi Playwright, dopo la sessione Chrome MCP,
solo per senza JavaScript, senza caratteri e spostamenti dell'impaginazione. Le note dell'autore (`idea.md`,
`progresso.md`, `richieste-testi.md`) lette per ultime: confronto in fondo.

Limiti: la macchina disegna in software, i tempi dei video sono anche della macchina. La sensazione a velocità vera
dei movimenti resta del proprietario. Un modello da solo sottostima il piacere estetico e sovrastima la facilità
d'uso: le risposte di gusto qui sotto sono un aiuto, non un voto.

Prove: `chrome/` (foto e video miei), `misure/<gesto>/` (strisce e `misure.json` di `movimento-visibile.mjs`),
`coppie/` (fogli affiancati, `-ab` e `-ba`), `controlli/` (esiti di `controlla-valori.mjs` e `controlla-sorgenti.mjs`).

## Problemi, prima di tutto

Nessun problema bloccante. Sei importanti, sette minori.

### Importanti

1. **Il pannello salta di 11 px quando si risponde** (1440; 31 px a 1024). Alla risposta compare il pulsante ↻ nella
   barra della finestra, la barra cresce e tutto ciò che sta sotto (schermo, riga di stato, file, nota) scende di colpo.
   Prova: `chrome/primo-1440.png` (file a y=630) contro `chrome/dopo-y-1440.png` (file a y=640); striscia
   `misure/tasto-y-1440/tratto-1.jpg`, quarto fotogramma; spostamenti misurati (Playwright, PerformanceObserver):
   `schermo 158,8→170`, `file 606,8→618` a 1440, `file 606,8→638` a 1024. Al ↻ e al cambio di modalità risale.
   Il gesto principale dell'idea muove la pagina sotto il dito.
2. **Il comando npm è tagliato a 1024** («@brianidavide/lu», senza segno che continua) e lo si può far scorrere solo
   con la rotella: non è raggiungibile con la tastiera. Prova: `chrome/primo-1024.png`; `code.riga-comando__testo`
   scrollWidth 328 su 277, `overflow-x:auto`, tabIndex -1. È il comando di T4.
3. **La riga dei comandi nel banner è tagliata a 1366×640 e a 1024** («Ctrl+C sto», «! shell ·»): `overflow:hidden` su
   `.banner__largo` (567 su 559 px a 1366). Prova: `chrome/primo-1366x640.png`, `chrome/primo-1024.png`.
4. **Al telefono la domanda di permesso, cioè l'idea, sta sotto la piega**: il primo schermo a 390×844 mostra titolo,
   attacco, comandi e l'inizio della sessione; «Allow edit README.md ?» è a 894 px. Prova:
   `chrome/primo-390-fresco.png`, `coppie/m-direzione-suno-studio-ab.jpg`. L'autore lo sa (progresso.md) ma non lo ha
   portato come scelta: chi arriva dal telefono vede un sito da strumento per sviluppatori qualunque.
5. **I tasti della risposta al telefono sono piccoli per il dito**: y/n/a/f circa 17×22 px, il pulsante della modalità
   33×23 px (misurati in pagina a 390). Il gesto principale si fa con bersagli sotto i 24 px. Prova:
   `chrome/prompt-390.png`.
6. **Al telefono la navigazione sparisce**: i quattro collegamenti della testata non ci sono e non c'è un menu; i tre
   riferimenti hanno il menu (`coppie/m-direzione-tailscale-ba.jpg`, `coppie/m-direzione-suno-studio-ab.jpg`). Nessuna
   decisione scritta che lo giustifichi (C6, T7).

### Minori

7. **Shift+Tab è promesso e non fa ciò che dice.** La nota sotto la sessione dice «Press Shift+Tab … to switch modes» e il
   pulsante mostra (⇧⇥); nella pagina Shift+Tab sposta il fuoco (giustamente). Il clic sul pulsante funziona. Prova:
   `chrome/modo-shifttab-1440.mp4` (nessun cambio di modalità, fuoco su ↻). Basta una frase che distingua il
   programma dalla prova.
8. **La barra «|» nel titolo**: a 1440 resta sola a fine riga dopo «lumo-cli» e si legge come un cursore; i lettori di
   schermo leggono «lumo-cli | Unofficial…». Prova: `chrome/primo-1440.png`, snapshot (heading level 1). L'autore l'ha
   chiesto a Codex (`richieste-testi.md`).
9. **A 1024 il titolo va a capo con il trattino** («ter-/minal agent»): `chrome/primo-1024.png`.
10. **Dopo la risposta il fuoco cade sul corpo della pagina**: i tasti si disattivano e il fuoco non va né a ↻ né al
    prompt. Chrome conserva il punto di partenza (Tab va al pulsante della modalità), ma un lettore di schermo perde il
    posto. Prova: `document.activeElement` = body dopo Invio su «n» e dopo clic su ↻.
11. **Nel primo schermo a 1440 si vede la nota di lavoro** «[direzione: sotto il primo schermo …]» in monospazio:
    dichiarata, ma nel primo schermo il proprietario la vede come parte della pagina. Prova: `chrome/primo-1440.png`.
12. **All'arrivo la sezione sotto la piega lampeggia**: «Install lumo-cli» compare in fondo a 2,05 s e sparisce
    (spostamento di 47 px a 159 ms e ritorno a 724 ms). Prova: `misure/arrivo-1440/tratto-1.jpg`, terzo fotogramma.
13. **Senza JavaScript restano comandi inerti**: il pulsante della modalità e quello di copia si vedono e non fanno
    niente. La scena ferma della domanda invece c'è ed è leggibile. Prova: `chrome/senza-js-d.png`.

Non verificato: i tasti «a» e «f»; la scheda in secondo piano; tema chiaro e colori forzati; le altre 23 lingue
(spente, tranne Deutsch in `prova-de.html`, non aperta); Firefox e Safari.

## Funziona (prove)

- Nessuno scorrimento orizzontale a 1440, 1366, 1024, 390 (`scrollWidth` = `clientWidth`); console senza errori sulla
  pagina e sul catalogo.
- y da tastiera, n con clic e con Invio, y e modalità con tocco emulato: lo stato cambia, la regione `aria-live` dice
  l'esito («Edited README.md (1 replacement)», «The user denied this action.»), il file sotto cambia o resta.
- Le righe sono quelle vere del programma: `approvalQuestion` in `src/cli/main.ts:486`, «The user denied this action.»
  in `src/agent/agent.ts:633`, «Edited … (1 replacement)» in `src/agent/tools/files.ts:146`, modalità ask, auto-edit,
  yolo, plan in `agent.ts:32`. La finestra si dichiara esempio («An example of approving a file edit»): T3 rispettato.
- Elenco delle lingue: si apre con il clic, si chiude con Esc, il fuoco torna al pulsante, `aria-expanded` giusto.
- Movimento ridotto: la scena è completa subito (`chrome/ridotto-1440-subito.png`). Senza caratteri ospitati il
  ripiego regge (`chrome/senza-caratteri-d.png`). Senza JavaScript la domanda è nell'HTML (`chrome/senza-js-d.png`).
- Focus visibile: contorno viola di 2 px (`chrome/tab-1-zona.png`).
- Sistema: `controlla-sorgenti.mjs` «Sorgenti in ordine: 3 fogli di stile, valori solo nei token»;
  `controlla-valori.mjs` 18 colori e 2 caratteri, 18 tracciati, 2 dichiarati, 0 senza fonte
  (`controlli/controlla-valori.txt`). Il catalogo si apre, mostra colori con la fonte, caratteri, spazi, componenti con
  gli stati (tasto a riposo, sopra, premuto, scelto), la sessione viva con i comandi per rivedere ogni movimento,
  l'inventario degli effetti con le misure e le anteprime nelle tre misure (`chrome/catalogo-p0.png`, `-p2`, `-p3`,
  `chrome/catalogo-anteprime.png`). «Rispondi y» nel catalogo fa ripartire la sessione e risponde.

## A. L'idea (per ciò che il progetto ha prodotto)

- **A1** Il visitatore risponde alla vera domanda di permesso di lumo-cli e vede la conseguenza sul file. Si vede: sì
  al computer (`chrome/primo-1440.png`), solo dopo aver scorso al telefono (problema 4).
- **A2** Il momento: premere n e vedere «The user denied this action.» in rosso mentre il file resta «# Setup»
  (`chrome/dopo-n-1440.png`); o cambiare modalità e vedere l'agente modificare senza chiedere
  (`chrome/dopo-modo-1440.png`). È il punto più forte della direzione.
- **A3** Che cos'è: sì (titolo e attacco). Per chi: in parte, si capisce «chi ha un piano Lumo e usa il terminale»,
  non per chi non sa che cos'è un agente da terminale finché la sessione non arriva alla domanda (circa 4,7 s dopo il
  primo disegno, `misure/arrivo-1440`). Che cosa fare dopo: sì, il comando viola e la riga npm.
- **A4** Coprendo nome e gattino: si riconosce un agente da terminale con conferme, non questo prodotto in particolare;
  lo distinguono la domanda con [y]/[n]/[a]/[f] e la riga di stato con la quota.
- **A5** Sì: sessione viva e interattiva, fedele al codice. Nessuno dei tre riferimenti fa provare il prodotto nel
  primo schermo.

## Il giudizio a coppie

Riferimenti più forti dello stesso tipo di superficie (pagina di un prodotto software): Tailscale, Suno Studio, Pixis
(`campione.md`). Fogli: `coppie/d-direzione-<rif>-ab.jpg` e `-ba.jpg` (computer), `coppie/m-direzione-<rif>-ab.jpg` e
`-ba.jpg` (telefono). Le risposte non cambiano scambiando le posizioni, salvo dove è detto.

### Contro Tailscale (`coppie/d-direzione-tailscale-ab.jpg`, `-ba.jpg`; `m-…`)

- **B, estetica.** B1 sì per tutti e due. B2 sì per tutti e due. B3: la direzione è più fitta a destra (terminale con
  13 righe di testo piccolo, file, nota), Tailscale respira di più. B4 sì per tutti e due. B5-B8: Tailscale ha un
  titolo che fa una tesi («Maybe don't put it on the public internet.»), schede colorate e l'interfaccia del prodotto
  in grande; la direzione è viva solo nel riquadro, il resto è fermo e convenzionale. B9-B11: la direzione ha un
  ruolo per ogni colore (viola = prodotto e azione, ciano/verde/rosso/giallo = righe del terminale); Tailscale usa il
  rosso per la scheda scelta. B12-B15: tutti e due professionali; la direzione ha un concetto (il permesso), Tailscale
  ha un tono.
  **Esito: non regge del tutto in estetica** (più timida, più fitta), **è meglio nel mostrare il prodotto**.
- **C, esperienza.** C1-C2 sì per tutti e due. C3: la direzione mostra sopra, premuto, scelto, esito; Tailscale mostra
  sopra e scheda scelta. C5: la direzione sì (rispondere al permesso), Tailscale no. C6: al telefono la direzione
  perde la navigazione, Tailscale ha il menu (problema 6). **Esito: meglio al computer, non regge al telefono.**
- **D, movimento.** Risposta: il file della direzione cambia in 299 ms visibili, ogni punto salta (85%), poi la traccia
  verde sfuma in 583 ms (`misure/tasto-y-file`); il cambio di scheda di Tailscale dura 150 ms e sfuma per il 52%
  (`riferimenti/tailscale/movimento-d-schede.txt`). Ripetere o cambiare modalità: la scena si svuota di colpo (95%
  salta, `misure/replay-1440`, `misure/modo-clic-1440`), dove la scheda di Tailscale sfuma. Menu: lingue 299 ms aperte,
  267 chiuse (`misure/lingua-1440`, zona destra) contro 288 ms del menu di Tailscale: comparabili, uscita visibile.
  **Esito: da guardare per il proprietario**; le misure dicono che le nostre uscite di scena sono tagli.

### Contro Suno Studio (`coppie/d-direzione-suno-studio-ab.jpg`, `-ba.jpg`; `m-…`)

- **B.** Stesso mondo scuro. Suno ha un titolo con carattere e voce (grazie condensato, «Be a control freak.»), un solo
  pulsante e il prodotto enorme; la direzione divide lo schermo in due metà di peso simile e il titolo in Inter grassetto
  non ha voce. B5, B7, B13: Suno sì, la direzione in parte. B9-B11: la direzione ha più colore e ruoli più chiari.
  **Esito: non regge in estetica.**
- **C.** La direzione fa fare qualcosa, Suno fa guardare. Al telefono Suno ha il prodotto nel primo schermo, la direzione
  no (problema 4). **Esito: meglio al computer, peggio al telefono.**
- **D.** Arrivo: Suno 2284 ms con spostamento (60% coperto o spostato) e poi un movimento continuo del prodotto; la
  direzione 2091 ms di entrata sfalsata che sfuma (49%) al telefono (`misure/arrivo-390`), poi il prompt che si scrive
  e la domanda a circa 4,7 s. Il movimento della direzione ha uno scopo (racconta la sessione), quello di Suno mostra il
  prodotto. **Esito: regge; durata da guardare per il proprietario.**

### Contro Pixis (`coppie/d-direzione-pixis-ab.jpg`, `-ba.jpg`; `m-…`)

- **B.** Pixis è chiaro, pieno di foto e colori, un po' rumoroso (tre schede a gradiente con persone ritagliate). La
  direzione è più sobria e più coerente (B2, B3 meglio), meno inventiva e meno viva fuori dal riquadro (B5, B8
  peggio). **La differenza estetica è piccola e dipende dal gusto: la lascio al proprietario.**
- **C.** La direzione mostra il prodotto e lo fa provare; Pixis vende con immagini. **Meglio.**
- **D.** Pixis entra con un'introduzione a tagli (525 ms, 100% salta) e un menu che appare in 932 ms; la direzione è
  più breve e più sobria. **Regge.**

### In assoluto

- **Fra i vincitori starebbe al suo posto o stonerebbe?** Starebbe fra le pagine di strumenti per sviluppatori ben
  fatte; accanto a Suno e Tailscale sembra la più timida. L'impianto «titolo a sinistra, finestra del prodotto a
  destra, comando sotto» è lo schema più comune del genere (lo dice anche l'autore per il suo abbozzo 2) e la direzione
  lo ha scelto lo stesso.
- **Goffo**: la «|» sola a fine riga; i tasti racchiusi due volte (parentesi quadre e riquadro viola); il pannello che
  salta. **Generico**: il titolo in Inter grassetto su quattro righe senza un'idea tipografica. **Sbilanciato**: la
  colonna destra pesa più della sinistra e ha tre blocchi (finestra, file, nota) dove ne basterebbe uno.
  **Rumoroso**: no. **Datato**: no.
- **Che cosa ha che gli altri non hanno**: si risponde davvero al programma e si vede la conseguenza. Nessuno dei
  sedici riferimenti fa provare il prodotto così.
- **Ricolorata da un riferimento?** No: impianto, colori e forme non vengono dallo stesso sito (fondo da Suno, raggi e
  Inter da Tailscale, viola dalla visione e dal prodotto).

## D. Movimento, voce per voce

- **D1** Nei primi cinque secondi: testata, titolo, attacco, azioni e finestra entrano sfalsati e sfumano (2,1 s al
  telefono), poi il banner, il prompt che si scrive, lo spinner, le righe a scatti, la domanda, il cursore che lampeggia
  (`misure/arrivo-1440/tratto-1.jpg`, `tratto-3.jpg`; `misure/arrivo-390/tratto-1.jpg`).
- **D2** Rispondono: y, n (tasto, clic, tocco), ↻, modalità, elenco delle lingue, sopra sui tasti (riempimento viola,
  `chrome/hover-y-1440-zona.png`).
- **D3** Scopo: la scrittura racconta il prodotto; il file che cambia collega due stati; la traccia verde orienta;
  l'entrata della pagina dà carattere.
- **D4** Rimozione: senza la scrittura si perde il racconto (significato). Senza la traccia verde si perde dove guardare
  (significato). L'entrata sfalsata della pagina fa perdere solo bellezza e ritarda la domanda: può restare se il
  proprietario la vuole.
- **D5** Le misure sono sopra, accanto ai riferimenti. Il cambio del file è un salto in 299 ms, non uno scorrimento che
  si vede: da guardare.
- **D6** Sì: la riga rossa dopo n, o la sessione che si riscrive da sola in auto-edit.
- **D7** Sì: scatti del terminale e forma a finestra parlano la lingua del prodotto; la pagina intorno sfuma.
- **D8** Entrata e uscita: le lingue escono in modo visibile (267 contro 299 ms). La scena della sessione no: al ↻ e
  al cambio di modalità sparisce di colpo e riparte (`misure/replay-1440/tratto-1.jpg`); nei riferimenti le schede
  sfumano. Da guardare.
- **D9** Ciò che si fa con il dito si fa con mouse e tastiera, e il contrario, tranne Shift+Tab (problema 7, minore,
  la pagina non deve rubare il tasto). Tocco emulato arrivato come mouse: un gesto solo a dito non esiste qui.

## E. Stile di default

- **E1** Compaiono: accento viola (#8b5cf6, #c084fc), Inter, testo color crema #f5f0eb (come testo, non come fondo),
  etichette in monospazio (solo per ciò che è del prodotto). Non compaiono: gradiente viola, pillole, schede uguali,
  01/02/03, corsivo d'accento, grazie.
- **E2** Il viola viene dalla visione del proprietario e dal prodotto (`visione.json`, `src/cli/screen.ts`), non da un
  vincitore: dichiarato, legittimo, ma resta il tratto che più fa sembrare la pagina «generata»; va guardato dal
  proprietario. Inter: Tailscale (`riferimenti/tailscale/foto/d-02-dopo-rifiuto.png`). Il monospazio: AWS Builder
  (`riferimenti/aws-builder/foto/d-03-codice.png`) e il prodotto stesso. Nessun tratto senza fonte.

## C7. Criteri del premio

- Contenuto: sì, testi di Codex, sobri, «Unofficial» nel titolo (T1).
- Struttura e navigazione: in parte, manca il menu al telefono.
- Aspetto: in parte, curato ma timido.
- Funzionamento: in parte, i salti e i tagli dei problemi 1-3.
- Interattività: sì, il punto forte.
- Innovazione: sì nel genere.
- Esperienza complessiva: buona al computer, debole al primo schermo del telefono.

## Le note dell'autore, lette per ultime

- «La domanda deve stare nel primo schermo anche a 1366×768»: vero, ma a quella misura la riga del banner è tagliata
  (problema 3), e l'autore non lo scrive.
- «Il file cambia con un'uscita verso l'alto e un'entrata dal basso»: misurato, ogni punto salta (85%) in 299 ms; a
  velocità vera è probabilmente un lampo più che uno scorrimento. Da guardare.
- «Al telefono la domanda è sotto la piega»: dichiarato in `progresso.md`, non portato al proprietario come scelta.
- Non nominati dall'autore: il salto di 11-31 px alla risposta, il comando tagliato a 1024, i bersagli piccoli al
  telefono, la navigazione assente al telefono, la promessa di Shift+Tab.
- Le altre affermazioni (fonti dei valori, lingue aperte e chiuse con Esc, movimento ridotto, senza JavaScript) le ho
  viste uguali.

## Che cosa correggere

Prima di mostrarla al proprietario: niente di bloccante. Se c'è il tempo di un giro, prima della scelta, i problemi 1
(il salto alla risposta) e 4 (la domanda sotto la piega al telefono, almeno come scelta detta). Gli altri importanti
(2, 3, 5, 6) e i minori dopo la scelta, nella pagina intera.
