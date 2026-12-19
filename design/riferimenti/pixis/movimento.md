# Inventario di effetti e animazioni: Pixis (ID 13)

Visita del 2026-12-13, Chrome MCP (Chrome 158). Tutte le durate «visibili» vengono da `movimento-visibile.mjs` sullo screencast (precisione di un fotogramma, 33-67 ms, macchina in software: i tempi sono anche della macchina); le durate CSS dal runtime vengono da `valori.js` (`valori/*.json`, campo `movimento`). Cartelle delle strisce: `movimento-d-intro/`, `movimento-d-intro-primo-accesso/`, `movimento-d-menu/`, `movimento-m-menu/`; stampe in `movimento-*.txt`. Notazione: **[M]** misura, **[S]** stima dai fotogrammi, **[L]** letto dal runtime/DOM, **[I]** interpretazione. Nessun GSAP/Lenis globale: `gsap`, `lenis`, `ScrollTrigger` assenti [L]; sito Nuxt.

## Riepilogo da `valori.js` (computer, primo schermo)
- 32 animazioni da 1000 ms `ease-out` su `transform`/`transformOrigin` (la pulsazione/arrivo di elementi) [M].
- 9 transizioni da 200 ms `ease-in` su `transform`, `opacity`.
- 7 transizioni da 200 ms `cubic-bezier(0.65, 0, 0.35, 1)` su `width`, `transform`, `background-color`.
- 4 continue da 10000 ms `cubic-bezier(0.65, 0, 0.5, 0.5)` su `transform` e 2 continue da 6000 ms `linear` (il marchio che scorre, il segno che gira) [M].
- Nella scena fissa (scroll 1900): 4 transizioni da 800 ms `cubic-bezier(0.33, 1.4, 0.6, 1)` su `transform` (la curva ha un valore superiore a 1: rimbalzo oltre il punto finale) e 4 da 200 ms `ease` su `transform`/`clip-path` [M]. Testata: `transform 0.6s ease-out, opacity 0.6s ease-out` [L].
- Con `prefers-reduced-motion: reduce`: 15 animazioni ancora in esecuzione, nessuna regola `@media (prefers-reduced-motion)` nei fogli leggibili [L].

## Effetti

### PX-M1 Intro con finta casella di testo (primo accesso)
- **Identità e prova**: `video/d-intro-primo-accesso.mp4`, foglio `video/fotogrammi-intro/foglio-1fps.png`, `movimento-d-intro-primo-accesso.txt`. Computer 1440x900.
- **Funzione**: mostrare il mestiere (testo che si ritocca) e il tono prima del prodotto; ogni visita nuova. [I]
- **Trigger**: primo caricamento senza cookie `introSeen` [L: il cookie è `introSeen=yes`; dopo averlo tolto l'intro è ricomparsa, con il cookie al reload no]. Partenza automatica; ripetizione: no (cookie).
- **Bersagli**: segno-logo al centro (fase 1); un blocco di testo di due righe con contorno e selezione (fase 2); il pulsante «Skip intro ›» in basso al centro, fermo; poi il sito intero.
- **Proprietà e fasi** [S, 1 fotogramma/s]: (1) segno che gira, schermo vuoto; (2) compare «Better ad performance needs / bigger budgets» con digitazione («needs» tagliato a metà in un fotogramma), cornice menta attorno al blocco, cursore a barra; (3) «bigger budgets» evidenziato su fondo scuro con testo chiaro; (4) la riga diventa «Pixis!»; (5) si dissolve e il sito appare (testata, titolo, schede) con tratto di arrivo di ~1 s.
- **Tempo** [M]: durata complessiva dal reload al sito in vista ~10 s (tool + intro); tratti di cambio visibile da 100 a 1666 ms; arrivo del sito (misura su `d-intro.mp4`, tratto 1): 1049 ms visibili, metà del cambiamento entro 583 ms, nove decimi entro 933 ms, ogni punto passa in 533 ms (mediana): 45% sfuma, 10% salta, 46% coperto o spostato.
- **Curva**: non ispezionata per questo tratto. Non so se sia in CSS o JS.
- **Coreografia**: sequenza lineare, nessuna sovrapposizione fra fase testo e sito; la testata del sito appare insieme al titolo.
- **Ciclo di vita**: saltabile con «Skip intro ›» (non cliccato: lacuna sull'uscita anticipata); interrompibile con un reload (il cookie lo elimina). Con movimento ridotto non provata.
- **Varianti**: telefono non provato con cookie assente (la visita al telefono è avvenuta con cookie già impostato): lacuna.
- **Costo**: nessun fotogramma mancato visibile; la macchina è in software.
- **Trasferimento**: peculiarità (intro che si autocorregge); candidata solo come idea di «mostrare il mestiere», non come effetto da copiare; per un prodotto da terminale diventa «il comando che si corregge da solo»: da decidere nel confronto.

### PX-M2 Arrivo della prima schermata (senza intro)
- **Prova**: `video/d-intro.mp4` (cookie già impostato), `movimento-d-intro/tratto-1.jpg`, `tratto-5.jpg`. 
- **Funzione**: dare un arrivo morbido: testata, titolo, immagini in linea e schede entrano con sfumatura.
- **Trigger**: caricamento pagina.
- **Proprietà** [S]: dissolvenza dell'intera scena con uno spostamento verso l'alto di titolo e schede (la scena si posa verso l'alto: in `tratto-1.jpg` la scheda a sinistra passa dalla posizione bassa a quella alta), poi gli oggetti restano fermi.
- **Tempo** [M]: 1049 ms visibili (tratto 1 di `d-intro.mp4`), metà in 583 ms, nove decimi in 933 ms; secondo arrivo analogo nel tratto 5: 1749 ms visibili, metà 650 ms, nove decimi 1065 ms (sono due caricamenti successivi: la misura 5 comprende la ripetizione del reload).
- **Coreografia**: tutto insieme; schede con persone che escono dal bordo sono ferme alla fine.
- **Ciclo di vita**: nessuna interruzione provata.

### PX-M3 Segno a raggi accanto al titolo (continuo)
- **Prova**: `d-02`, `movimento-d-intro/tratto-2..20` (rettangolo 195,189 735×243 e punti 198,747 / 1044,210 a intervalli regolari).
- **Funzione**: dare vita alla pagina ferma. [I] 
- **Trigger**: automatico, ripetuto. Tratti ricorrenti nello stesso rettangolo ogni ~1,5-2,5 s [S].
- **Tempo** [M]: tratti da 100 a 1200 ms; cicli lunghi 10000 ms (`cubic-bezier(0.65,0,0.5,0.5)`) e 6000 ms `linear` per alcuni elementi [L].
- **Costo**: a riposo la pagina non è mai ferma (lo strumento vede cambiamenti continui in quel rettangolo); non misurato il carico.
- **Varianti**: non si ferma con movimento ridotto.

### PX-M4 Pannello di menu al passaggio del mouse (apertura/chiusura)
- **Prova**: `video/d-menu-hover-apri-chiudi.mp4`, `movimento-d-menu/tratto-3.jpg` (apertura) e `tratto-12.jpg` (chiusura), `foto/d-04`.
- **Funzione**: anteprima della sezione senza lasciare la pagina; oscura il resto.
- **Trigger**: `hover` sulla voce («Knowledge Hub»); chiusura: spostando il puntatore su un'altra zona della pagina.
- **Bersagli**: pannello largo sotto la testata e scrim su tutta la pagina; la voce attiva diventa scura, le altre grigie.
- **Tempo apertura** [M]: 583 ms visibili (12 fotogrammi), fino al 93% dello schermo cambia, alla fine 65%; sfuma 90%; ogni punto passa in 200 ms; metà entro 234 ms, nove decimi 467 ms.
- **Tempo chiusura** [M]: 350 ms visibili (9 fotogrammi), fino al 73% dello schermo, sfuma 91%; ogni punto 167 ms; metà entro 183 ms, nove decimi 267 ms. L'uscita è il 60% dell'entrata in durata visibile; entrambe sfumano, nessuna taglia.
- **Curva**: transizioni da 200 ms `cubic-bezier(0.65, 0, 0.35, 1)` su `width`/`transform`/`background-color` e `opacity` [L: elenco di `valori.js`]; attribuzione al pannello non verificata elemento per elemento.
- **Ciclo di vita**: chiuso spostando il mouse fuori; non provato: entrare e uscire a metà, riapertura mentre si chiude, apertura da tastiera.
- **Varianti**: al telefono sostituito dal burger (PX-M5).
- **Trasferimento**: gesto comparabile per i pannelli del prodotto (menu): termine di paragone 583/350 ms.

### PX-M5 Menu del telefono (apertura/chiusura del pannello)
- **Prova**: `video/m-menu-apri-chiudi.mp4`, `movimento-m-menu/tratto-4.jpg` (apertura), `tratto-8.jpg` (chiusura), `foto/m-02-menu-aperto.png`. 390x844x2, touch emulato; il burger è stato aperto con `.click()` da script.
- **Funzione**: ospitare navigazione di cinque voci, ricerca e demo; blocca lo scorrimento del corpo (`body overflow: hidden` mentre è aperto, `visible` dopo) [L].
- **Apertura** [M]: 383 ms visibili (12 fotogrammi), fino al 78% dello schermo cambia, alla fine 50%; sfuma 31%, coperto o spostato da altro 64%; ogni punto passa in 133 ms, metà entro 200 ms, nove decimi 300 ms. Il pannello sembra comparire con uno scrim che scurisce la pagina.
- **Chiusura** [M]: 1266 ms visibili nello stesso tratto della misura ma il rettangolo include altri movimenti della pagina (l'arrivo della scheda dietro); nove decimi entro 266 ms, ogni punto 134 ms, metà 200 ms. Valore utile: chiusura ≈ apertura (200 ms a metà).
- **Icona**: il burger a due linee diventa una X (tratto 2: 167 ms visibili, nel rettangolo 50,120 59×59 [M], ma il rettangolo è a densità 2: cioè 25x30 px CSS circa).
- **Ciclo di vita**: interruzione non provata.
- **Prova accessibilità**: il burger è un `div`, senza pulsante, senza nome [L].

### PX-M6 Schede prodotto: cursore «Explore» e interfaccia viva (hover)
- **Prova**: `foto/d-05-card-adroom-hover.png`. Nessun video dedicato: lacuna di misura del tempo.
- **Funzione**: dire che la scheda è cliccabile e mostrare il prodotto al lavoro. [I]
- **Trigger**: hover sulla scheda; la pagina ha scorso da sola per portare l'elemento in vista (il `hover` di Chrome MCP scorre l'elemento al centro: non è un effetto del sito).
- **Proprietà** [O]: cerchio scuro con freccia e parola «Explore» che segue il puntatore; nella scheda Prism compaiono una curva con maniglie, un riquadro con testo e una carta scalata; in Visibility un pannello «Visibility Score 32% → 47%» e una nota «Insight» in dissolvenza.
- **Tempo**: non misurato (non registrato).
- **Varianti**: al telefono l'interfaccia disegnata è già visibile senza hover (`m-01`); il cursore non c'è.

### PX-M7 Scena fissa: titolo gigante che attraversa lo schermo
- **Prova**: `video/d-scroll-pagina.mp4`, `video/fotogrammi-scroll/foglio-20.png`, `foto/d-03`, `valori/d-scroll1900-pin-valori.json`; misura del runtime sotto.
- **Funzione**: far leggere in una sola scena tre benefici («More wins, less waste», «Be the brand AI recommends», «Jaw-dropping creative, on demand») mentre il titolo «Your ads gain the winning edge» attraversa lo schermo. [I]
- **Trigger**: scorrimento nativo (nessun smoothing di libreria: `scroll-behavior: auto`, niente Lenis [L]).
- **Bersagli**: contenitore `floating-cards__scrolling-text` in `position: fixed` con traslazione verticale; titolo `h2.scrolling-text__text` largo 2892 px con `transform: translateX(...)`; cartoncini, freccia, pulsante «Solutions».
- **Proprietà e valori** [M, `evaluate_script`, sosta di 350 ms per punto]: `translateX` del titolo a scorrimento 900 px: −290; 1150: −1217; 1400: −1864; 1650: −2352; 1900: −2675; 2150: −2855; 2400: −2892 (e `opacity` 0 da qui). Cioè ~927 px di spostamento nei primi 250 px di scorrimento e ~180 px negli ultimi 250: progresso con curva che rallenta (ease-out) rispetto allo scorrimento. All'indietro a 1650: −2380 (andata −2352): bidirezionale, con un piccolo ritardo di inseguimento.
- **Coreografia** [S]: titolo, cartoncini a velocità diverse (parallasse), marchi inclinati che salgono, freccia disegnata che porta al pulsante «Solutions» (clic non provato).
- **Scroll**: asse verticale, distanza ≈1500 px per attraversare; pin: sì (contenitore fisso); snap: no.
- **Ciclo di vita**: inversione scorrendo indietro; nessuna interruzione (non c'è un tempo, c'è uno scorrimento).
- **Varianti**: al telefono la stessa scena con titolo più piccolo, cartoncini centrati (`video/fotogrammi-scroll/foglio-m.png`); movimento ridotto: invariata (`d-08`).
- **Costo**: nessun fotogramma perso evidente nel video di scorrimento; il carico non è misurato.
- **Trasferimento**: peculiarità (frase più lunga dello schermo che si legge scorrendo); candidata, con ripiego (testo statico) per il movimento ridotto.

### PX-M8 Carosello dei casi e dei video; apertura del video
- **Prova**: `foto/d-09`, `d-10`, `video/fotogrammi-scroll/foglio-20.png`.
- **Funzione**: mostrare molti casi in poco spazio; dare un lettore senza uscire.
- **Trigger**: scorrimento (casi, carosello orizzontale con schede inclinate), frecce ‹ › e punti al telefono (video e articoli); clic sulla miniatura apre una finestra con lettore YouTube (autoplay=1).
- **Esito** [O]: la finestra si apre sopra la pagina, oscura il fondo, il corpo non scorre (`overflow: hidden`); chiusura con il pulsante tondo; **Esc** non l'ha chiusa nel mio unico tentativo (il fuoco non è verificato).
- **Tempo**: non misurato (nessun video del gesto): lacuna.
- **Varianti**: al telefono punti sotto il carosello (`foglio-m.png`).

### PX-M9 Testata: nasconde/mostra
- **Prova**: `video/fotogrammi-scroll/foglio-m.png` (testata presente solo nel primo fotogramma), CSS `transform 0.6s ease-out, opacity 0.6s ease-out` [L]; al computer la testata resta (foglio-20).
- **Funzione**: guadagnare spazio al telefono. [I]
- **Misura**: nessuna durata visibile misurata per questa uscita (lacuna); i 0,6 s sono quelli del CSS, non visibili.

### PX-M10 Campi del modulo: contorno di fuoco
- **Prova**: `foto/d-07`, `valori/d-form-demo-focus-valori.json`.
- **Proprietà** [L]: contorno menta `rgb(30, 244, 180)` a 2 px solido sul contenitore `phone-e164`, raggio 100000 px; campo email: contorno trasparente 2 px; transizione `200ms cubic-bezier(0.65,0,0.35,1)` su colore e sfondo [L].
- **Tempo visibile**: non misurato.

### PX-M11 Striscia dei marchi in scorrimento continuo
- **Prova**: `foto/d-06`, `d-03`; durata 10000 ms, `cubic-bezier(0.65,0,0.5,0.5)`, trasformazione [L].
- **Funzione**: prova sociale. Non si ferma al passaggio del mouse (non provato); non si ferma con movimento ridotto.

## Interruzioni, uscite, varianti: tabella riassuntiva
| Gesto | Entrata (visibile) | Uscita (visibile) | Interruzione provata | Telefono | Movimento ridotto |
|---|---|---|---|---|---|
| Pannello di menu | 583 ms, metà a 234 | 350 ms, metà a 183 | no | burger: 383 ms, metà 200 | non rispettato |
| Intro | ~7 s da cookie assente | sfuma sul sito, tratto di ~1 s | skip non cliccato | non provata | non provata |
| Scena fissa | scorrimento | scorrimento | inversione sì | sì, stessa scena | invariata |
| Lightbox | non misurato | non misurato | Esc no | non provato | non provato |
| Testata | — | 0,6 s CSS non visti | — | nasconde/mostra | — |

## Cosa non si è potuto osservare
Curve esatte degli effetti guidati da JS; clic sul pulsante «Skip intro»; tempi del lightbox e della testata; caricamento a rete lenta; suono.
