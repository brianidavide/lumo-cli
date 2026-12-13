# Inventario del movimento: Ottografie (ID 2)

Visita 2026-12-13, Chrome MCP (Chrome 158 della skill), 1440x900 densità 1. **[M]** misurato (`video/m-*/misure.json` da `movimento-visibile.mjs`; runtime), **[S]** stima dai fotogrammi, **[I]** interpretazione. Gli screencast hanno precisione di un fotogramma (33-67 ms). Libreria di movimento: nessuna libreria globale nota (`window.gsap`, `window.lenis` assenti [M]); sito Nuxt con la sua logica: gli `ease` delle animazioni **non sono stati estratti** (non misurati). Il movimento di tutta la scena è fatto con trasformazioni su elementi DOM (la pagina ha 0 canvas, 0 video [M]). Limite: i gesti di rotella e dito non sono provabili con Chrome MCP; lo scorrimento è stato guidato con la freccia giù (500 px a pressione). Avvertenza: nessun fotogramma al secondo misurato; macchina e registrazione possono allungare i tempi.

## A. Misure CSS di `valori.js` [M]
Transizione di sfondo 5000 ms `cubic-bezier(0.215,0.61,0.355,1)` (cambio del colore di fondo, due volte su About), transizione di sfondo 500 ms lineare (overlay), nessuna animazione continua rilevata dal browser (`getAnimations`). File: `valori/desktop-home-beauty.json`, `desktop-campaigns-riposo.json`, `desktop-about.json`, `mobile-home.json`.

## B. Scene (una scheda per effetto)

### E1. Introduzione all'arrivo: contatore, parola, foto
- **Prova**: `video/01-arrivo-desktop.mp4`, `video/foglio-01-arrivo.jpg`, `video/m-01-arrivo/`, `video/13-skip-intro.mp4` (`m-13-skip`), `foto/001`.
- **Funzione**: nasconde il caricamento e presenta la marca e il lavoro. [I]
- **Trigger**: caricamento di qualsiasi indirizzo a pagina nuova (provato su `/` e `/about`); non si ripete passando da una scena all'altra dentro il sito. Ogni visita.
- **Fasi** [M da `m-13-skip`, `m-01-arrivo`]: (1) nero con un contatore 00 → 99 e quattro etichette che scorrono in orizzontale, 1581 ms visibili (1,25-2,83 s), area limitata (1% dello schermo, rettangolo 165,342 1107x216), metà del cambiamento entro 1148 ms; (2) la parola «Ottografie» in carattere con le grazie sale al posto del contatore (stessa zona, 1,5-3 s); (3) un'introduzione a tutto schermo con foto che si susseguono: 3184 ms visibili (3,17-6,35 s), fino al 99% dello schermo, metà del cambiamento entro 2319 ms, nove decimi entro 2568 ms; il pulsante «Skip» appare in basso al centro. (4) la home. Tempo totale ~6,4 s (cache ignorata, include rete: **non è una durata del sito**).
- **Curva**: non ispezionata.
- **Controllo**: «Skip» (DIV, `tabindex` -1, senza ruolo [M]). Il clic su «Skip» non è stato misurato con certezza (il click via script è partito quando l'elemento esisteva già a 0 ms e il video mostra comunque l'intera sequenza fino a 6,35 s): **esito dello «Skip» non provato**.
- **Movimento ridotto** [M, `video/12-arrivo-movimento-ridotto.mp4`, `m-12-ridotto`]: con `prefers-reduced-motion: reduce` la sequenza parte uguale: contatore 1650 ms (1,14-2,79 s), foto 5190 ms visibili (3,09-8,28 s, fino al 100% dello schermo): **nessuna variante ridotta** (anzi, più lunga di 2 s nella registrazione; la differenza può dipendere dalla rete).
- **Telefono**: in verticale non compare (messaggio «Please rotate your device», `foto/015`); in orizzontale la home arriva (non registrata l'introduzione).

### E2. Scorrimento virtuale delle foto (freccia giù)
- **Prova**: `video/05-freccia-giu-singola.mp4`, `video/m-05-freccia/tratto-1.jpg`, `video/03-scorrimento-virtuale-desktop.mp4` (la rotella sintetica non muove la scena: nessuna prova), `foto/004`.
- **Trigger**: freccia giù (500 px a pressione, [M] da posizioni dei `li`: da 106 a -394 a -894 a -1394 px), con una coda lunga. Rotella e dito: **non provati**.
- **Bersagli** [M/F]: i `li` delle foto (9 per «Beauty») dentro un contenitore fisso alto 3416 px; il titolo `h2` resta fermo a 342 px e le foto gli passano sopra (coperto, non dissolto).
- **Tempo** [M]: 2269 ms visibili (0,34-2,61 s), 62 fotogrammi ogni 34 ms; metà del cambiamento entro 233 ms, nove decimi entro 799 ms; ogni punto passa da prima a dopo in 433 ms (mediana); il 69% dei punti è «coperto o spostato da altro» (le foto che salgono), 20% sfuma, 11% salta.
- **Interruzione**: non provata (pressioni ravvicinate).
- **Altri tasti**: PageDown ×3 ed End subito dopo non hanno spostato oltre la prima freccia nella prova; ogni successiva ArrowDown ha spostato di altri 500 px [M: -394 → -894 → -1394]. Quindi la scena risponde alla freccia e non a PageDown/End.
- **Parallasse**: le foto a dimensioni diverse hanno velocità diverse? Non misurato (offset costanti tra i `li` nelle posizioni lette).

### E3. Cursore personalizzato e pillola al passaggio sulla foto
- **Prova**: `foto/003-desktop-hover-progetto.png`. **Non è stato registrato** il video del passaggio (lacuna).
- **Osservato [F]**: sulla foto sotto il mouse compare un cerchio scuro con «+» (circa 52 px), la pillola passa da «Beauty ⌄» a «View Project / For Those With Character →» e il nome scorre (taglio a sinistra visibile: «r Those With Chara»).
- **Non misurato**: durata, curva, uscita.

### E4. Pillola/selettore di categoria
- **Prova**: `video/06-pill-categorie-apertura.mp4` (`m-06-pill`), `video/07-cambio-categoria-desktop.mp4` (`m-07-cambio-categoria`), `foto/006`, `007`, `008`.
- **Apertura** [M]: 932 ms visibili (1,19-2,12 s), fino al 96% dello schermo (tutto cambia: velo scuro, foto che si rimpiccioliscono, titolo che si riduce a una lettera), il 70% dei punti sfuma e il 28% è spostato; metà del cambiamento entro 166 ms, nove decimi entro 499 ms.
- **Cambio da Beauty a Campaigns con «›»** [M]: 832 ms visibili (1,68-2,51 s), fino al 43% dello schermo, il 72% dei punti coperto/spostato, il 24% sfuma; metà entro 399 ms, nove decimi entro 599 ms; il 24% «cambia e torna com'era» (la lettera del titolo e il velo che tornano). Cambia anche l'indirizzo (`/campaigns`).
- **Chiusura (uscita del mouse)**: stato di riposo visto in `foto/009`; la transizione di uscita **non è stata registrata**.
- **Coreografia [S]**: il titolo si contrae a una lettera, il velo si accende, le foto si riducono; al cambio le foto della nuova categoria entrano e il titolo ricompare alla fine.

### E5. Apertura e chiusura di un progetto
- **Prova**: `video/10-apertura-progetto-clic.mp4` (`m-10-apertura`), `video/09-progetto-scorri-e-chiudi.mp4` (`m-09-progetto`), `foto/011`, `012`.
- **Apertura** [M]: 999 ms visibili (0,47-1,47 s), fino al 95% dello schermo; il 56% dei punti è coperto/spostato (la foto cliccata che cresce fino a riempire lo schermo [S]), 28% salta, 15% sfuma; metà del cambiamento entro 383 ms, nove decimi entro 633 ms.
- **Dentro il progetto** [M]: con due frecce giù 4836 ms visibili (0,35-5,19 s, fino al 94% dello schermo; metà entro 1200 ms, nove decimi entro 2299 ms): il titolo si rimpicciolisce a sinistra, compaiono la foto-scheda e i crediti (`foto/012`).
- **Chiusura con il ×** [M]: 1284 ms visibili (21,20-22,48 s), fino al 98%; metà del cambiamento entro 683 ms, nove decimi entro 866 ms. **L'uscita (1284 ms) dura più dell'entrata (999 ms).**
- **Esc**: nessun effetto (indirizzo invariato dopo 2,5 s) [M].
- **Indietro del browser**: porta a `/campaigns` (`navigate_page back`, nessun video).
- **Interruzione**: non provata. Primo clic su un progetto subito dopo un cambio di pagina: nessuna navigazione (provato una volta, `video/08-apertura-progetto-desktop.mp4`: 883 ms di cambiamento senza cambio di indirizzo [M]; la causa non è determinata).

### E6. Passaggio a «About»
- Non registrato il passaggio; l'arrivo diretto su `/about` ripete l'introduzione (`foto/013`), poi la pagina arancione (`foto/014`, `video/11-skip-intro-about.mp4`, non misurato per intero). Il fondo ha una transizione di sfondo da 5000 ms (`valori/desktop-about.json`) [M].

## C. Riepilogo per il confronto

| Gesto | Durata visibile | Metà cambiamento | Come cambia ciò che c'era |
|---|---|---|---|
| Introduzione, contatore | 1581 ms | 1148 ms | zona stretta (1% dello schermo) |
| Introduzione, foto | 3184 ms | 2319 ms | schermo intero |
| Freccia giù (500 px) | 2269 ms | 233 ms | coperto/spostato 69% |
| Apertura selettore categoria | 932 ms | 166 ms | sfuma 70% |
| Cambio categoria (›) | 832 ms | 399 ms | coperto/spostato 72% |
| Apertura progetto (clic) | 999 ms | 383 ms | coperto/spostato 56% |
| Chiusura progetto (×) | 1284 ms | 683 ms | quasi tutto lo schermo |
| Due frecce dentro il progetto | 4836 ms | 1200 ms | coperto/spostato |

## D. Gesti che il prodotto avrà di sicuro, e che qui ci sono
- **Pannello/menu che si apre e chiude**: sì (E4; chiusura non registrata). **Cambio di vista**: sì (E5, categoria). **Cambio di tema**: no. **Telefono**: in verticale il sito non si presenta.

## E. Lacune dichiarate
Easing non estratti; rotella e dito non provati; interruzioni e ripetizioni rapide non registrate; uscita del selettore e passaggio del mouse sulla foto non registrati; clic su «Skip» non misurato; pagine Editorial e Celebrities non aperte; movimento dell'introduzione sul telefono orizzontale non registrato; fotogrammi al secondo e carico di CPU non misurati.
