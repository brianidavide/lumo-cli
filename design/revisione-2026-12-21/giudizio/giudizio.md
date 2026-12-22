# Giudizio del sito nuovo (incarico 24, ruolo judge)

22/12/2026. Ho giudicato `site/` servito in locale (porta 8794, sola lettura), impronte dei file in `impronte.txt`. Non ho reso né costruito niente di questo lavoro.
Come ho provato:
- **Chrome MCP**, posto `giudizio-sito`, sempre prima di leggere le note degli autori:
  - EN per intero a 1440×900 (mouse e tastiera) e a 390×844 (tocco emulato);
  - gesti provati: `y` nel primo schermo, nav al benchmark, selettore dei giudici (clic e frecce), menu «Sections» (apri, Esc), «Grades by task» (apri, chiudi).
- **Playwright**, solo per le misure ripetute:
  - en, it, de, el, hu e pl a 1440, 390 e 320 (`lingue/`);
  - testata in 24 lingue a 1440, 1280, 1100 e 1024 (`misure/testata-lingue.txt`);
  - senza JavaScript e con file che non arrivano (`senza-js/`).
- **Fogli a coppie** con `affianca.mjs` in `coppie/`, ognuno in due ordini (`-ab`, `-ba`). Video e misure dei movimenti in `video/` e `misure/mv-*`.

Etichette: **[visto]** dalla foto, **[misura]** numero letto, **[giudizio]** mia lettura.

---

## Difetti da correggere prima di pubblicare (in ordine di peso)

1. **Bloccante finché non si decide: a 390×844 il primo schermo ha perso il file `README.md`, cioè la conseguenza del `y`.**
   - [misura] Il riquadro del file sta fra 871 e 918 px, con lo schermo che finisce a 844. Prima della ristrutturazione era nel primo schermo, e il proprietario lo aveva voluto (decisioni §8.1: «si recuperano i 4 px perché il file stia nel primo schermo»).
   - [misura] La frase «independent and unaffiliated with Proton» è scesa a 985 px, sotto la sessione.
   - Il metodo chiama ogni peggioramento rispetto alla scelta un problema bloccante. Qui però il cambiamento viene da una struttura voluta da chi coordina (comando d'installazione e striscia nel primo schermo, problema 8), e chi ha costruito lo dichiara al primo punto. Quindi è una scelta per il proprietario (vedi sotto): o si cambia la struttura, o si dichiara superata la §8.1.
   - Prova: `foto/en-arrivo-390.png`, `coppie/prima-adesso-arrivo-390-ab.jpg` e `-ba.jpg`, `confronta-scelta.txt`.
2. **Importante: se `sessione.js` non arriva o va in errore, il primo schermo resta nero.**
   - [misura] Il titolo ha `opacity 0`, la radice ha la classe `js` senza `pronta`. Restano invisibili tutti gli elementi `.entra`: testata, titolo, comando d'installazione, striscia di stato.
   - [visto] `senza-js/guasto-sessione.png`: lo schermo è tutto vuoto.
   - Il meccanismo c'era già nella direzione (`.js .entra { opacity: 0 }`). La ristrutturazione gli ha però affidato anche la testata e la striscia nuova.
   - Senza JavaScript la pagina è invece completa, con i richiudibili aperti (`senza-js/nojs-390-arrivo.png`). Font e `benchmark.json` che non arrivano non rompono niente.
3. **Importante: nella testata da computer le voci vanno a capo dentro i 72 px.**
   - [misura] `misure/testata-lingue.txt`:
     - a 1440, due righe in bg ed el;
     - a 1280, due righe in 15 lingue su 24;
     - a 1100 e a 1024, due righe in tutte le lingue, inglese compreso;
     - a 1024, tre righe in bg ed el.
   - [visto] `lingue/el-1440-testata.png`: «Συχνές ερωτήσεις» da sola sulla seconda riga. `foto/en-1100-testata.png`, `foto/bg-1024-testata.png`: righe schiacciate.
   - Chi ha costruito scrive «da 64rem la testata è una riga sola»: il suo controllo misura l'altezza della testata e non vede le voci a capo. Questo difetto nasce dalla correzione del problema 9: le voci visibili sono passate da 4 a 6.
4. **Importante: Modelli e Integrazioni non si raggiungono dalla testata al computer (resto del problema 9).**
   - [misura] A 1440 si vedono 6 voci su 9. «Example edit», «Models and quota» e «Integrations» sono nascoste da 64rem in su (snapshot `misure/snapshot-en-1440.txt`).
   - Va deciso insieme al punto 3: più voci in quella testata non ci stanno.
5. **Importante: nella sezione Modelli a 1440 resta una colonna vuota.**
   - [visto] La scena a sinistra finisce circa 560 px prima della colonna destra (tabella e comandi): `foto/en-1440-t04.png`, `foto/en-1440-t05.png`, `coppie/prima-adesso-modelli-1440-*.jpg`.
   - Prima il vuoto era di circa 700 px: è migliorato, ma è lo stesso squilibrio del problema 5.
   - Accedi e Permessi hanno a 1440 lo stesso schema, con una colonna lunga e l'altra corta. Lì la scena del terminale accompagna la lettura: in Accedi è sticky e il vuoto si nota meno.
6. **Importante (testo, lo scrive Codex): le domande frequenti non toccano ancora limiti, sicurezza, Windows e il confronto con Claude Code o Lumo Code (resto del problema 12).**
   - [visto] Ci sono 7 domande: costo, password, token, se Proton fa lumo-cli, aggiornamento, modello locale, immagini e quota (`foto/sez-faq-1440.png`).
   - Nessuna dice che cosa lumo-cli non fa ancora o se è sicuro.
7. **Minore: la striscia di stato non sta in squadra.**
   - [misura] A 1440 è larga 527–584 px, mentre il pulsante e il comando d'installazione sopra misurano 477: il bordo destro sporge (`foto/en-arrivo-1440.png`).
   - [visto] In ungherese a 390 e a 320 va su tre righe, con «Eredmények ↓» da solo (`lingue/foglio-arrivo-390.png`).
8. **Minore: benchmark.**
   - I nomi tecnici dei compiti sono in italiano in tutte le lingue: `ambigua-clienti`, `codice-bug`, `documento` (`foto/en-1440-t01.png`). Sono identificativi, ma in una pagina inglese sembrano un residuo.
   - «10 × 2 Runs per agent» ha la maiuscola nel mezzo.
   - Il posto medio attenuato è quasi illeggibile quando si sceglie un giudice: dichiarato a 1,7–2:1 (`foto/en-1440-tastiera-giudici-dett.png`).
   - «lumo-/cli» va a capo al trattino nella colonna dei compiti al telefono (`foto/en-390-compiti-aperti.png`, dichiarato).
9. **Minore: al telefono resta un vuoto di 48 px fra due richiudibili chiusi.**
   - [misura] In Integrazioni, fra «Claude Code plugins and MCP servers» (fine a 7027) e «Zed and other ACP editors» (inizio a 7075). Gli altri richiudibili sono attaccati.
   - Prova: `foto/en-390-foglio2.png`, terza colonna.
10. **Minore (testo): nel diagramma dei Dati restano due residui del problema 11.**
    - A riposo il diagramma mostra solo il cifrato. La legenda nuova («Encrypted message content», «Definitions outside encrypted content») lo rende però leggibile senza movimento.
    - «Protocol notes (Italian)» resta un vicolo cieco nella pagina inglese (`foto/sez-dati-1440.png`).

Nessun traboccamento orizzontale in en, it, de, el, hu e pl a 1440, 390 e 320 (`lingue/trabocchi.json`: scrollWidth uguale alla finestra; le sole segnalazioni sono testi per i lettori di schermo). Nessun errore in console nelle 18 aperture.

---

## I 12 problemi della revisione del 21/12

| # | Problema | Stato | Prova |
|---|---|---|---|
| 1 | Il benchmark non dice quali compiti, che cosa misura, dove Lumo perde | **Risolto** | `coppie/prima-adesso-benchmark-1440-ab.jpg`: «How we measure» (10×2, 80·40, due giudici, 5 criteri, controlli, limiti), «Grades by task» con 10 compiti nominati e descritti, «Where lumo-cli still loses» in 4 righe. Non c'è che i compiti esistenti sono 41 (minore). |
| 2 | Dati importanti chiusi in due paragrafi, colonna stretta | **Risolto** | Voto per giudice: segni continui e tratteggiati su ogni barra più il selettore «Both judges / Claude Code / Codex» (`foto/en-benchmark-codex-1440.png`: Codex si dà 9,4). Minuti, messaggi e controlli in tabella. Due colonne a 1440. Sono sparite la storia 7,9 → 8,6 e il «primo vantaggio su Codex» (scelta per il proprietario). |
| 3 | Numeri del 20/12 che mancavano | **In parte** | Ci sono i controlli automatici (100/98/93/93 %), 80 lavori e 40 giudizi, minuti e messaggi di tutti. Mancano ancora i difetti degli altri agenti (l'unico con difetti elencati è lumo-cli) e i 41 compiti. |
| 4 | Accedi: muro di 283 parole, terminale lontano | **Risolto** | `coppie/prima-adesso-signin-1440-ab.jpg`: tre passi numerati con comando copiabile, «While Lumo works» come elenco di tasti e comandi, terminale sticky accanto. [misura] Prosa di fila: 0 paragrafi (`misure/prosa-en-1440.json`). A 390 il terminale sta in «Watch these steps in the terminal», chiuso. |
| 5 | Modelli: muro, nessuna tabella, mezza colonna vuota | **In parte** | La tabella dei modelli c'è (5 righe: quota usata, quando usarli) e i comandi sono copiabili: 1 paragrafo di prosa. Resta il vuoto a sinistra di circa 560 px a 1440 (difetto 5). |
| 6 | Le barre non distinguono gli agenti | **Risolto** | [visto] Barre a segmenti fini su scala 0–10: 8,8 / 8,6 / 8,4 differiscono in modo visibile. La riga di lumo-cli è evidenziata. `foto/en-benchmark-1440.png`. |
| 7 | Telefono: posizione e modello fuori vista, nomi che spariscono | **Risolto** | A 390 ogni riga tiene nome, modello, barra, voto e posto (`foto/en-390-foglio0.png`). Il compito per compito sta in 390 senza scorrere di lato (`foto/en-390-compiti-aperti.png`). Nessun contenitore scorrevole a 320 (`lingue/trabocchi.json`). |
| 8 | Nessuna risposta in cima a «a che punto è» e «funziona?» | **Risolto, con un costo** | Striscia di stato: versione, voto alla cieca 8,6/10, «2 of 4», data, «Unofficial», collegamento al benchmark. A 390 la striscia e il comando stanno nel primo schermo. Il benchmark comincia al 13% della pagina (prima al 76%). Il costo è il difetto 1. |
| 9 | Testata: 5 sezioni su 9 irraggiungibili al computer, testata non fissa | **In parte** | La testata è sticky e a 1440 il benchmark ci sta (6 voci). Mancano Models e Integrations, e le voci vanno a capo (difetti 3 e 4). |
| 10 | Integrazioni: 15 comandi in 6 paragrafi | **Risolto** | `coppie/prima-adesso-integrazioni-1440-ab.jpg`: 8 righe compito → comando con «Copia», più il blocco JSON di Zed. 1 paragrafo di prosa. |
| 11 | Dati: il diagramma a riposo non dice niente, `--provider` nascosto | **In parte** | L'avviso `--provider` è in cima, in un riquadro giallo con «!», e la legenda si legge da ferma. Restano l'icona senza testo (con nome accessibile «Replay encryption»), «Protocol notes (Italian)» e il messaggio in chiaro visibile solo durante l'animazione. |
| 12 | Le domande frequenti non toccano limiti, sicurezza, confronto | **In parte** | Da 3 a 7 domande, ma non quelle chieste (difetto 6). |

**Obiettivi misurabili dell'incarico 20**:
- EN a 390 in **9,68 schermi** (prima 17; obiettivo sotto 10). Le altre lingue: it 9,94, pl 10,18, de 10,34, hu 10,77, el 10,79.
- Prosa di fila: al massimo 2 paragrafi (39 parole, nel primo schermo).
- Parole visibili a 1440: 1653 (prima 2208). A 390 se ne vedono 957, perché molte parti sono chiuse.

**La pagina racconta lo stato e il benchmark senza muro?** Sì, al computer. Nei primi cinque secondi si leggono versione, voto, posto e «non ufficiale»; due scorrimenti dopo c'è il benchmark completo. Al telefono le parti di metodo e di dettaglio sono chiuse: si vedono voti, lavoro e dove perde, mentre come si misura e i compiti chiedono un tocco. Mi pare giusto. Resta un rischio: chi non apre «How we measure» non sa che i giudici sono due degli agenti in gara. La riga «Limits» lo dice, ma è chiusa.

---

## La scheda

### A. L'idea
- **A1** «La pagina ti chiede il permesso»: tiene ancora. Sotto la piega l'idea continua con altri due gesti veri, il selettore dei modi e, nuovo, il selettore dei giudici, che fa la stessa cosa con i numeri: scegli chi giudica e vedi che cosa cambia.
- **A2** Il momento che resta in mente è ancora il `y`, con il file che diventa `# Installation` (`foto/en-1440-dopo-y.png`). Il secondo è nuovo: premi «Codex» e Codex sale in testa con 9,4, voto dato a se stesso (`foto/en-benchmark-codex-1440.png`).
- **A3** Nei primi cinque secondi si capisce:
  - che cos'è: sì, dal titolo;
  - per chi è: in parte (chi usa Proton Lumo e un terminale);
  - che cosa fare dopo: sì, il comando con «Copia» e la striscia «See benchmark».
- **A4** Coprendo nome e logo si riconosce dalla sessione con il gattino e dalla domanda `[y]es / [n]o`.
- **A5** Il prodotto si vede al lavoro: interfaccia viva, dimostrazione interattiva.

### B. Estetica

Giudicata a coppie: prima e adesso, scelta e adesso, Tailscale, AWS Builder e Suno, in due ordini. Nessuna risposta è cambiata scambiando le posizioni.

**Semplicità**
- **B1, colpo d'occhio: sì.** Il benchmark ha una gerarchia: classifica, metodo, compiti, lavoro (`coppie/prima-adesso-benchmark-1440-ab.jpg` contro `-ba.jpg`).
- **B2, tutto sta insieme: sì.** Le parti nuove usano gli stessi segni del terminale: segmenti come la barra del contesto, ◆, mono per i numeri. Non sembrano prese da un altro sito.
- **B3, non troppo fitta: in parte.**
  - Il benchmark a 1440 è denso: 4 blocchi in due colonne, tabella dei compiti di 10 righe. È densità di dati, non di prosa.
  - Nel primo schermo a 1440 la colonna sinistra ha ora tre riquadri impilati (pulsante, comando, striscia): più affollata di prima.
- **B4, struttura chiara: sì.**

**Varietà**
- **B5, inventiva: sì.** Le barre con due segni, uno per giudice, e la riordinata sono un'invenzione del progetto. Nessun riferimento mostra un confronto di configurazioni (confronto, A9).
- **B6, ritmo: in parte.** Sotto il benchmark le sezioni tornano tutte a «titolo grande a sinistra, contenuto a destra», su due fondi alternati con molto vuoto sopra e sotto.
- **B7, non piatta: sì.**
- **B8, viva: sì.**

**Colore**
- **B9–B11: sì.** Il viola ha un solo ruolo, lumo-cli e il comando. Il giallo serve agli avvisi, il rosso a ciò che perde, il verde al cifrato.

**Mestiere**
- **B12, fatta da professionisti: sì al computer.** Le voci a capo nella testata (difetto 3) e la striscia fuori squadra (difetto 7) sono i due segni di poca cura che si vedono.
- **B13, attuale: sì.**
- **B14, dettagli: in parte.** Difetti 3, 7, 9; «lumo-/cli» a capo.
- **B15, concetto: sì.**

**Contro ciascun riferimento**
- **Tailscale** (`coppie/tailscale-arrivo-1440-*.jpg`, `tailscale-docs-signin-1440-*.jpg`):
  - il primo schermo regge ed è meglio nel mostrare il prodotto;
  - la parte d'uso regge: i passi numerati con comando copiabile sono la stessa idea della loro documentazione di installazione, e qui c'è in più il terminale accanto;
  - Tailscale ha una nota di fiducia («This is the same script…») che da noi manca accanto al comando.
- **AWS Builder** (`coppie/aws-codice-benchmark-1440-*.jpg`): non hanno niente di paragonabile al benchmark. Il nostro blocco dati è più leggibile del loro codice in pagina. Regge.
- **Suno** (`coppie/suno-arrivo-1440-*.jpg`, `suno-faq-1440-*.jpg`):
  - Suno ha più respiro e più immagine;
  - la nostra sezione delle domande è più povera: domande in mono, una riga, nessuna risposta visibile. Regge appena.

**In assoluto.** Fra i vincitori della categoria starebbe al suo posto per il primo schermo e per il benchmark.
- Che cosa ha che gli altri non hanno: si prova davvero, con il permesso e il cambio di giudice.
- Goffo: la testata a due righe fra 1024 e 1280 (e a 1440 in greco e bulgaro).
- Un po' generico: la sequenza di sezioni sotto il benchmark, tutte composte allo stesso modo.
- Sbilanciato: Modelli a 1440.

### C. Esperienza d'uso
- **C1, si capisce dove si è: sì.** La testata è sticky e mostra la voce attiva (sottolineata dopo il salto al benchmark: `foto/en-benchmark-1440.png`).
- **C2, prossima azione evidente: sì.**
- **C3, i comandi rispondono: sì.**
  - selettore dei giudici: `aria-checked`, frecce, anello di fuoco visibile (`foto/en-1440-tastiera-giudici-dett.png`);
  - richiudibili: `aria-expanded`;
  - menu: si chiude con Esc e il fuoco torna al pulsante.
- **C4, invoglia a continuare: sì.**
- **C5, mostra qualcosa di nuovo: sì** (il selettore dei giudici).
- **C6, convenzioni riconoscibili: sì.**
- **C7, criteri del premio:**
  - contenuto: buono, i punti 3 e 6 in parte;
  - struttura e navigazione: buona, salvo i difetti 3 e 4;
  - aspetto: coerente;
  - funzionamento: buono, ma il difetto 2 lascia il primo schermo nero se lo script fallisce;
  - interattività: forte;
  - innovazione: selettore dei giudici;
  - esperienza complessiva: buona.

### D. Movimento

Misure in `misure/mv-*`. A velocità vera lo giudica il proprietario.

| Gesto | Entrata | Uscita | Riferimento |
|---|---|---|---|
| Menu «Sections» a 390 | 438 ms visibili; salta 67%, sfuma 26% | 300 ms con Esc | Tailscale menu al telefono: 233 ms (sfuma 80%), chiusura 50 ms |
| «Grades by task» a 390 | 399 ms | 375 ms | Suno, domande: apertura istantanea, chiusura 366 ms |
| Giudice «Codex» a 1440 | 473 ms, righe che si spostano (coperto o spostato 33%) | 400 ms per tornare a «Both» | Nessun riferimento riordina righe |
| Arrivo a 1440 | Pagina da vuota a posata in 2,6 s; poi la sessione stampa a tratti (217 e 433 ms) | — | — |

- **D1** Nei primi cinque secondi entrano la pagina e la sessione, che si scrive.
- **D2** Rispondono ai gesti: richiudibili, menu, giudici, modi, `y`/`n`, copia.
- **D3** Lo scopo:
  - la riordinata dei giudici collega due stati: si vede chi sale e chi scende;
  - i richiudibili orientano.
- **D4** Prova della rimozione:
  - senza la riordinata si perderebbe il significato: non si vedrebbe chi cambia posto;
  - senza l'apertura dei richiudibili si perderebbe poco: è soltanto bellezza, e non ostacola.
- **D5** Sono le misure qui sopra. [visto] Il fotogramma di mezzo della riordinata (0,81 s, `misure/mv-en-1440-giudice-codex/tratto-1.jpg`) mostra righe che si sovrappongono per un istante: **da guardare per il proprietario**.
- **D6** Sì: il `y` e la riordinata.
- **D7** Sì: segmenti, mono e tempi brevi.
- **D8** Ogni uscita si vede, con durate vicine alle entrate. Il menu esce in 300 ms dove Tailscale esce in 50.
- **D9** Il selettore dei giudici funziona con il mouse, le frecce e il tocco. Richiudibili e menu funzionano con il tocco (emulato come mouse) e con la tastiera. Non ho trovato gesti che esistono su un solo input.

«Sì» sui movimenti vale solo come misura. La sensazione a velocità vera è del proprietario.

### E. Stile di default
- **E1, che cosa compare:**
  - viola come accento: viene dalla visione del proprietario e dal prodotto, già dichiarato;
  - Inter: viene da Tailscale, dichiarato;
  - sotto il primo schermo, sezioni impilate su due fondi alternati separate da fasce vuote: 100–150 px sopra e sotto ogni titolo (`foto/en-1440-t02.png`, `foto/en-1440-t05.png`);
  - un elenco numerato 1-2-3: sono passi veri, non un'etichetta.
- **E2, chi li giustifica:**
  - nessun vincitore giustifica le sezioni impilate più di altri: Tailscale e Suno impilano, ma cambiano composizione da una sezione all'altra. È il tratto di default più evidente della pagina: importante, ma non nuovo, perché c'era già prima della ristrutturazione;
  - niente pillole, niente etichette mono maiuscole, niente gradiente.
- `controlla-valori.mjs` (`misure/controlla-valori.txt`): 0 valori senza fonte. Viola, crema del testo e Inter compaiono come stile di default con la loro fonte.
- `controlla-sorgenti.mjs`: «Sorgenti in ordine» (`misure/controlla-sorgenti.txt`).
- Il catalogo (`design/percorso/catalogo.html`) ha le voci nuove: striscia di stato, benchmark, passi e comandi, modelli, integrazioni, richiudibili. L'ho aperto da file, quindi senza caratteri e senza la pagina nell'iframe: non l'ho provato a fondo.

### La pagina intera
- **L'idea tiene fino al piede?** Fino al benchmark sì. Dopo, le scene vive (terminale di Accedi, permessi, modelli, cifratura) la tengono. La composizione è però la stessa vetrina a due colonne ripetuta sei volte.
- **Qualcosa di fermo o di mosso senza motivo?** No. Il terminale di Accedi, sticky, ristampa dall'inizio quando lo si ritrova: si nota, ma non stanca.
- **Il primo schermo scelto è uguale o migliore?**
  - a 1440 è uguale, con la striscia in più e il comando spostato di 28 px (`confronta-scelta.txt`);
  - a 390 è migliore della direzione (ora tasti e domanda sono dentro), ma peggiore del sito di prima e della decisione §8.1: manca il file (difetto 1).
- **Schermo basso:** a 320×640 il comando sta intero; la domanda finisce sotto, come deciso (§8 punto 8).
- **Percorso di una persona:**
  - arrivo, `y`, «See benchmark», cambio di giudice, «Copia»: tutto funziona con mouse e tastiera;
  - al telefono il menu porta a ogni sezione;
  - senza JavaScript tutto è leggibile e aperto;
  - con lo script che manca, il primo schermo è nero (difetto 2).
- **Ciò che un simbolo promette accade?** Sì. «See benchmark ↓» porta al benchmark; il ▸ dei richiudibili apre.
- **La pagina dice ciò che deve?** Non ho rifatto l'elenco dei contenuti (`CONTENUTI.md`): fuori dall'incarico. Dal confronto con la revisione mancano la storia delle versioni del benchmark, i difetti degli altri agenti e i 41 compiti.

---

## Scelte per il proprietario

1. **Il file `README.md` nel primo schermo del telefono (difetto 1).**
   - (a) Si dichiara superata la §8.1: al telefono il primo schermo è striscia, comando e domanda, e il file si vede scorrendo di 75 px.
   - (b) Al telefono la striscia va sotto la sessione e resta solo il comando.
   - (c) La striscia al telefono diventa una riga sola (voto e posto) per recuperare circa 30 px. Basta forse per la domanda, non per il file.
2. **La testata al computer (difetti 3 e 4).**
   - (a) Sotto i 1280 px il menu «Sections» come al telefono, sopra 6 voci su una riga.
   - (b) Voci più corte in tutte le lingue: le scrive Codex.
   - (c) Sempre il menu «Sections» più 2–3 voci fisse (Install, Benchmark).
3. **Storia del benchmark** (7,9 → 8,0 → 8,3 → 8,1 → 8,6, «primo vantaggio su Codex»): è sparita.
   - (a) Lasciarla fuori: la pagina è più corta.
   - (b) Una riga «Versions» con la serie, sotto il voto.
4. **Che cosa chiudere al telefono.** Chi ha reso ha chiuso da sé il terminale di Accedi, i comandi di quota, Integrazioni e Zed, insieme a «How we measure» e ai compiti.
   - (a) Va bene così.
   - (b) «How we measure» aperto, perché dice che i giudici sono in gara.
5. **Il posto medio quando si sceglie un giudice:** (a) attenuato come ora, quasi illeggibile; (b) nascosto.
6. **Nomi tecnici dei compiti in italiano** (`ambigua-clienti`…) in tutte le lingue: (a) tenerli come identificativi; (b) toglierli dalla pagina e lasciare solo la descrizione.

---

## Dove le note degli autori dicono più di quanto ho visto

Le ho lette dopo aver guardato.
- Costruzione, unità 4: «Da 64rem la testata è una riga sola… 0 dopo». La testata resta alta 72 px, ma le voci dentro vanno su due o tre righe in quasi tutte le lingue fra 1024 e 1280, e in bg ed el anche a 1440 (difetto 3). Il controllo misura l'altezza e non le righe.
- Resa, giro 2: «confronta-scelta-4: identical apart from the declared differences». Vero contro la direzione. Contro la decisione §8.1, però, il file al telefono è peggiorato: lo dicono loro stessi fra i problemi aperti.
- Il primo schermo nero quando lo script manca (difetto 2) non compare nelle loro note.
- Il resto delle loro dichiarazioni coincide con ciò che ho visto: difetti dichiarati 1, 3, 5 e 6, schermi a 390, prosa di fila, movimento dei richiudibili 399/375 ms.

## Che cosa non ho verificato
- Firefox e WebKit.
- Testo grande, tema chiaro e movimento ridotto.
- Le 18 lingue che non ho guardato una per una: le ho controllate solo per la testata.
- Il tocco vero: Chrome MCP lo emula come mouse.
- Il catalogo provato a fondo.
- Il suono: la pagina non ne ha.
