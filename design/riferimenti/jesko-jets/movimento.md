# Inventario del movimento: Jesko Jets (ID 1)

Visita 2026-12-13, Chrome MCP (Chrome 158 della skill), 1440x900 densità 1 e 390x844 densità 2 `mobile,touch`. **[M]** = misurato (`video/m-*/misure.json` da `movimento-visibile.mjs`, o runtime), **[S]** = stima dai fotogrammi, **[I]** = interpretazione. Gli screencast di Chrome registrano un fotogramma a ogni cambio, con precisione di circa un fotogramma (33-83 ms qui). Avviso: Chrome della macchina disegna con la grafica che stampa `chrome.mjs stato` («scheda grafica»); non ho misurato i fotogrammi al secondo della pagina (nessun `fps` raccolto). La registrazione del video e la macchina possono allungare i tempi.

## A. Libreria e motore [M]
GSAP 3.13.0 con ScrollTrigger, CustomEase, SplitText; Lenis 1.2.3 (scorrimento morbido); Barba (transizioni di pagina, non osservate perché c'è una sola pagina); Lottie 5.12.2; globe.gl (WebGL); Webflow Interactions; script Slater. Nel runtime: 59 ScrollTrigger, 99 tween globali (`valori/gsap-scrolltrigger.json`). Nessun `pin` di GSAP: le sezioni «sticky» sono fissate dal CSS. Scrub: 15 trigger con `scrub: true` (1:1), 4 con 0,5 s, 4 con 1,2 s; 36 senza scrub (scatti one-shot). Le curve interne ai tween di GSAP non sono state lette (non ho estratto i `ease` dei singoli tween): **non misurate**.
Misure CSS di `valori.js` [M]: transizioni di 200 ms `cubic-bezier(0.77,0,0.175,1)` su 26 elementi (hover), 1000 ms `cubic-bezier(0.165,0.84,0.44,1)` (arrivo), 1000 ms `cubic-bezier(0.23,1,0.32,1)` su 4 elementi, 400 ms `cubic-bezier(0.165,0.84,0.44,1)` su 5 elementi del pannello; un'animazione continua lineare di 48 s su `transform` (probabile nastro/marquee, non identificata con certezza).

## B. Scene (una scheda per effetto)

### E1. Arrivo: la tendina dell'oblò che sale
- **Identità/prova**: Jesko Jets, Best Home Page 2026 (People's Voice), computer, primo accesso con cache ignorata. `video/01-arrivo-desktop.mp4`, `video/m-01-arrivo/` (tratti 2-5), `foto/001`, `foto/002`.
- **Funzione**: il caricamento è già la scena; comunica «sei a bordo» e nasconde l'attesa. [I]
- **Trigger**: fine del caricamento della pagina, senza gesto.
- **Bersagli e proprietà**: la tendina dell'oblò (immagine) che scorre verso l'alto; poi la barra, il pulsante e i due titoli entrano. I titoli entrano con sfocatura che si toglie (si vede `We are movem…` sfocato nei fotogrammi a 5,41 s, tratto 5) [F]. Il testo piccolo «JESKO JETS / Private jet charter worldwide» è sulla tendina e sfuma.
- **Tempo** [M]: tratto 3: 683 ms visibili (2,95-3,63 s), il 78% dei punti salta di colpo e il 22% sfuma, metà del cambiamento entro 550 ms; tratto 5 (tendina che sale e titoli): 4032 ms visibili (4,38-8,41 s), metà del cambiamento entro 400 ms, nove decimi entro 1917 ms; 37% dei punti salta, 23% sfuma, 40% è coperto o spostato. Mediana di passaggio per punto: 100 ms. Il tempo totale dall'avvio al posato comprende la rete (cache ignorata): **non è una durata del sito**.
- **Curva/fisica**: non ispezionata. La coda è lunga (nove decimi in 1,9 s per metà in 0,4 s): ci si aspetta una curva con coda lunga, ma l'easing esatto non è misurato.
- **Coreografia** [S]: 1) schermo scuro con tendina chiusa; 2) la tendina sale; 3) nav e pulsante compaiono; 4) i titoli entrano sfocati e si mettono a fuoco, il primo a sinistra poi quello a destra; 5) l'oblò si assesta (zoom lieve) per i secondi seguenti.
- **Ciclo di vita**: solo al primo accesso; ricaricando riparte. Interruzione: non provata (nessuna interazione possibile durante la tendina: non osservato un clic prima della fine).
- **Varianti**: telefono: stessa sequenza, osservata in `video/07-menu-mobile-apertura.mp4` (tratto 1, 1364 ms «già in corso all'inizio»). Movimento ridotto: dopo l'emulazione `prefers-reduced-motion: reduce` e ricarica, il racconto a scorrimento a 1300 px mostra le nuvole come senza l'emulazione (`foto/013`): **la sequenza d'arrivo con movimento ridotto non è stata registrata** (lacuna).
- **Trasferimento** [I]: una schermata d'attesa che è già la scena. Non adatta a chi cerca un comando da copiare subito: serve un ripiego senza attesa.

### E2. Scorrimento: la camera nell'oblò
- **Prova**: `video/02-scorrimento-desktop.mp4` (scorrimento programmato a velocità costante di ~277 px/s per 36 s via `scrollTo`, non una rotella vera), `video/foglio-02a.jpg`; trigger in `valori/gsap-scrolltrigger.json`.
- **Funzione**: collega le scene in un solo gesto; fa capire dove si va dalla grandezza delle cose.
- **Trigger**: scorrimento verticale; scrub 1:1 e 0,5/1,2 s. Segmenti [M]: `hero_scroll-area` 0-1800 px (zoom nell'oblò), `about-w` 1800-3845, `p2 text-light` 1671-2055 (la frase grande che si accende), `jet_scroll-area` 3600-4950 / 4050-5760 / 4950-5760 (jet e ali) e 5760-6300 (jet → pianta), `img-w` 6396-8064 (immagini della fisarmonica), `city-mask-trigger` 7296-8196 e 8196-9096 (tavola partenze), `globe_scroll-area` 8196-9996 (globo), `contact` 9516-9996.
- **Proprietà** [S]: scala e posizione delle immagini (oblò che si ingrandisce, cielo e nuvole che passano), opacità e sfocatura del testo, trasformazioni del jet (dall'alto, ali che escono), dissolvenza jet → pianta, maschere e traslazioni dei blocchi, cambio di fondo crema → nero (`#fff8ed` → `#312726` → `#000000`).
- **Scroll**: asse Y; velocità del gesto = avanzamento del racconto; Lenis rende lo scroll morbido; il sito non ha snap [M]. L'ancora «Our Fleet» scorre per ~1,05 s con rallentamento in coda (2254, 3147, 3522, 3599, 3600 px a 266, 517, 798, 1048, 1299 ms) [M].
- **Ritorno**: scorrendo all'indietro le scene si invertono (scrub), non osservato in video ma implicito dello scrub: **non registrato**.
- **Varianti**: il telefono ripete la narrazione ricomposta (`video/08-scorrimento-mobile.mp4`, `video/foglio-08-mobile.jpg`): più lunga a parità di contenuto (10 101 px scorribili contro 9 996), testo del titolo 42 px.
- **Costo**: non misurato (nessuna traccia di prestazioni). Con 59 ScrollTrigger e 99 tween su una sola pagina, il carico a riposo è un rischio da verificare; **non provato**.

### E3. Hover sulle voci della nav (scambio del testo)
- **Prova**: `video/06-hover-nav-ancora-desktop.mp4`, zona nav `video/m-06-hover-solo-nav/`.
- **Struttura** [M]: ogni voce ha due strati dello stesso testo (il nome accessibile è «About About»); al passaggio del mouse uno scorre fuori e l'altro entra.
- **Tempo** [M]: 450 ms visibili (7 fotogrammi, ogni 83 ms), metà del cambiamento entro 66 ms, nove decimi entro 366 ms; il 51% dei punti salta di colpo (il testo cambia posizione a salto dentro la maschera). Uscita: tratto 2 (4,02-4,57 s, 550 ms) è il passaggio sulla pagina successiva, non l'uscita dell'hover; **l'uscita dell'hover non è stata registrata separatamente**.
- **Curva**: CSS 200 ms `cubic-bezier(0.77,0,0.175,1)` su 26 elementi [M, `valori`], coerente con l'hover ma non collegata con certezza a questo elemento.

### E4. Fisarmonica «A better way to fly»
- **Prova**: `video/03-accordion-desktop.mp4`, `video/m-03-accordion/tratto-1.jpg`, zona 96,100 1248x600.
- **Trigger**: clic sul titolo di una voce. **Bersagli**: la voce aperta (si chiude), la nuova (si apre), la foto a destra.
- **Valori** [M]: altezza voce aperta 280 px, chiuse 48 px (rilevate con `getBoundingClientRect` dopo 1,5 s). Durata visibile 885 ms (2,08-2,97 s), 23 fotogrammi ogni 34 ms; metà del cambiamento entro 235 ms, nove decimi entro 535 ms; per ogni punto da prima a dopo 200 ms (mediana); il 56% dei punti è «coperto o spostato da altro» (la nuova foto sale da sotto e copre quella vecchia, [F] striscia).
- **Coreografia** [F]: contemporaneamente la voce vecchia si chiude, la nuova si apre e il segno cambia da − a +; la foto nuova entra da sotto come una tendina e copre la vecchia.
- **Ciclo**: non provati: clic ripetuto veloce, clic sulla voce già aperta, tastiera.

### E5. Pannello «Contact» (apertura e chiusura)
- **Prova**: `video/05-pannello-apertura-desktop.mp4` (`m-05-pannello-apertura`), `video/04-pannello-chiusura-esc-desktop.mp4` (`m-04-pannello-chiusura`), foto 006-009.
- **Apertura** [M]: 851 ms visibili (11,09-11,94 s), 12 fotogrammi ogni 83 ms, fino al 46% dello schermo; metà del cambiamento entro 150 ms, nove decimi entro 483 ms; il 89% dei punti «salta di colpo» (un bordo che passa: il pannello sale dal basso), il 9% sfuma (il velo scuro). Il pannello bianco ha il bordo superiore a circa 694 px nella foto, la X sta sopra.
- **Chiusura con la X** [M]: 866 ms visibili (22,52-23,39 s), fino al 50%, metà entro 100 ms, nove decimi entro 317 ms; 94% salta. **Durata vicina all'apertura**: l'uscita non è più corta dell'entrata.
- **Esc**: nessun effetto (nessun cambiamento nel video nei secondi tra l'Esc e il clic sulla X, `m-04-pannello-chiusura`: il tratto parte solo al clic).
- **Focus**: `document.activeElement` resta `BODY` dopo l'apertura [M]; il pannello non intrappola né porta il focus.
- **Invio vuoto**: bolla nativa del browser, nessuna animazione del sito.
- **Interruzione**: aprire e chiudere a metà non provato.

### E6. Telefono: menu a pillole
- **Prova**: `video/07-menu-mobile-apertura.mp4`, `foto/012-mobile-menu-aperto.png`.
- **Misura** [M]: tratto 1 1364 ms visibili (include l'ultima parte dell'arrivo, quindi non è la sola durata del menu); 63% dei punti sfuma, 22% salta; metà del cambiamento entro 665 ms. [F] pillole bianche che entrano a cascata dall'alto verso il basso e allineate a destra, lo sfondo si offusca e si scurisce (`foto/012`), l'icona hamburger cambia in X. La chiusura è stata fatta con un clic via script (`.click()` sull'elemento nel punto della X): **non registrata**.
- **Tocco**: provato con clic di Chrome MCP che arriva come mouse; tocco vero **non provato**.

### E7. Altri effetti visti ma non misurati
- Ora locale viva «04:27 → 04:32» (testo che cambia a minuti, [F] foto 003 e foglio-08). Tavola partenze con città che scorrono e icona di aereo («Fly anywhere ✈ Abu Dhabi / Singapore / Sydney»), parte dello scrub `city-mask-trigger`. Parola «Global» che sfuma. Biglietto con codice a barre che sale e si ferma. Globo disegnato a canvas (globe.gl) a telefono: movimento in scena non nel DOM, **non misurato**. Il pulsante «Book the Flight» cambia tinta con la sezione (colore dell'anello), non registrato.
- Movimento continuo di 48 s lineare su `transform`: elemento non identificato.

## C. Riepilogo per il confronto
| Gesto | Durata visibile | Metà cambiamento | Come cambia ciò che c'era |
|---|---|---|---|
| Hover nav (computer) | 450 ms | 66 ms | salta nel 51% (testo che scambia strato) |
| Fisarmonica, cambio voce | 885 ms | 235 ms | coperto/spostato 56% |
| Pannello contatto, apertura | 851 ms | 150 ms | salta 89% (bordo che passa) |
| Pannello contatto, chiusura (X) | 866 ms | 100 ms | salta 94% |
| Ancora di nav | ~1,05 s (scroll misurato in JS) | non misurato | scroll con coda |
| Menu telefono (con coda dell'arrivo) | 1364 ms | 665 ms | sfuma 63% |
| Arrivo, tendina + titoli | 4032 ms | 400 ms | misto |

## D. Gesti che il prodotto avrà di sicuro, e che qui ci sono
- **Pannello che si apre e chiude**: sì (E5), con i dati sopra. **Voce di menu a comparsa al telefono**: sì (E6). **Cambio di tema**: no (un solo tema). **Passaggio di vista/sezione**: sì, con ancora e scrub.

## E. Lacune dichiarate
Easing dei tween GSAP non estratti; fotogrammi al secondo e carico di CPU non misurati; interruzioni e inversioni (clic ripetuti, scorrimento all'indietro) non registrate; uscita dell'hover non registrata; chiusura del menu telefono non registrata; movimento ridotto: arrivo non registrato, scorrimento invariato a 1300 px; tocco vero non provato; globo WebGL non misurato.
