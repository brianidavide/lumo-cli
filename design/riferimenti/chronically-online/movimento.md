# Movimento: Chronically Online Magazine (campione n. 5)

Visita del 13/12/2026, Chrome MCP (posto `lumo-visita-2`). Misure `movimento-visibile.mjs` in `video/m-*/misure.json` (precisione di un
fotogramma; lo screencast è stato fra 33 e 150 ms per fotogramma, la macchina aveva carico ~3-4). **M** misurato, **V** visto in una
striscia o foto, **L** letto da runtime (`getAnimations`, `getComputedStyle`, ScrollTrigger), **I** interpretazione. Motori: GSAP con ScrollTrigger,
SplitText e Physics2DPlugin; Swiper; transizioni CSS di Webflow [L].

## Elenco degli effetti

| ID | Effetto | Trigger | Bersagli e proprietà | Tempo (M/L) | Curva | Coreografia | Funzione [I] | Prova |
|---|---|---|---|---|---|---|---|---|
| CO-01 | titolo del primo schermo che si compone carattere per carattere, con titolo e poi autore sotto | arrivo pagina (ogni caricamento) | caratteri del titolo e riga autore: opacità, traslazione verticale piccola, sfocatura (animazione `transform, filter, opacity` 660-720 ms [L]) | 816 ms visibili, metà del cambiamento a 383 ms, nove decimi a 649 ms, ogni punto passa in 116 ms (mediana) [M] | `ease` per animazione [L]; GSAP/SplitText non espone la curva complessiva | caratteri in sequenza da sinistra a destra, il titolo prima, l'autore dopo ~0,2 s; il resto fermo | portare l'occhio sul solo titolo; carattere | `video/m01-arrivo/tratto-2.jpg`, `foto/001`, `foto/002` |
| CO-02 | pillola della testata: fondo trasparente in cima, scura e sfocata quando ha contenuto sotto | scroll oltre il primo schermo | `background-color` e sfocatura dello sfondo della pillola (transizione `background-color` 200 ms ease [L]) | durata della sfocatura non misurata | ease | – | tenere leggibile la testata sul contenuto | `foto/004`, `foto/009` (V) |
| CO-03 | apertura del menu: la pillola 360x45 cresce fino a un pannello 360x842 (computer), bianco, e il contenuto entra | clic sull'icona del menu | altezza e fondo della pillola da grigio scuro a bianco; contenuto interno | **974 ms visibili**, metà a 249 ms, nove decimi a 483 ms, rettangolo 888x831, 12 fotogrammi ogni 50 ms [M] (`video/m-02-menu-desktop`) | n/d (non esposta) | prima la pillola cambia colore, poi si allunga, poi il testo | trasformare un comando in un luogo, senza cambio pagina | strisce `video/m-02-menu-desktop/tratto-1.jpg` |
| CO-04 | chiusura del menu | clic sull'icona (non Esc) | la stessa altezza all'indietro | **366 ms visibili**, metà e nove decimi a 300 ms, 4 fotogrammi ogni 150 ms [M]; la durata ha un'incertezza di un fotogramma di 150 ms | n/d | nel secondo fotogramma l intestazione del pannello è già sparita e il corpo è ancora visibile, poi il pannello si accorcia (V) | – | `video/m-03-menu-chiusura-desktop/tratto-1.jpg` |
| CO-05 | menu al telefono: pannello 374x828 con margine di 8 px sul telefono, blocca lo scorrimento | tocco (arriva come clic) | stessa pillola, a tutta altezza | apertura **750 ms** visibili (19 fotogrammi ogni 49 ms), metà a 283 ms; chiusura **552 ms** visibili, metà a 133 ms, ogni punto passa in 183 ms (mediana) [M] | n/d | – | – | `video/m-07-menu-tel/tratto-1.jpg`, `tratto-4.jpg` |
| CO-06 | card: passaggio del mouse | `:hover` sul collegamento `.wg-story_card` | `.wg-img_wrap`: `transform: scale(1.04)`, `border-radius`, `margin-bottom` (400 ms ease); card intera `all` 350 ms `cubic-bezier(.23,1,.32,1)`; compare un pannello `#ffffff1a`-simile attorno [L+V] | **333 ms visibili**, metà a 100 ms, nove decimi a 233 ms [M] | card: `cubic-bezier(0.23,1,0.32,1)` (esatta, L); immagine: `ease` | fondo del pannello e immagine insieme; testo sposta di ~7 px [V `foto/007`] | segnalare ciò che si può aprire | `video/m-04-hover/tratto-1.jpg`, `foto/007` |
| CO-07 | uscita dal passaggio sulla card | mouse via | – | **non registrata** (gesto fatto una sola volta in entrata) | – | – | – | lacuna |
| CO-08 | bolle con i ritratti del piè di pagina | sempre, dal caricamento | 13 `.footer-img-bubbles`: `transform` (traslazione ±6 px circa, rotazione ±0,6°) [L: matrici lette] | animazioni continue di **7800 e 10400 ms** (e altre) `ease-in-out` [L, `valori/desktop-menu-aperto.json`]; nel video dello schermo non sta mai fermo (8,3 s) [M] | `ease-in-out` | bolle sfasate fra loro (matrici diverse nello stesso istante) | decorazione, vita al fondo pagina | `video/m-05-bolle/tratto-1.jpg` |
| CO-09 | indicatore di lettura ondulato dentro la pillola | scroll del contenitore dell'articolo | tracciato SVG nella testata, lunghezza legata allo scorrimento | non misurato | – | – | dire quanto si è letto | `foto/011`, `foto/012` (V) |
| CO-10 | cambio pagina da home ad articolo | clic su card | il documento si ricarica (navigazione vera); sul video: il piè di pagina → cima della home in 537 ms, poi l'articolo dopo 1,8 s | 537 ms e 183 ms [M, due tratti; il secondo è un taglio] | – | nessuna transizione fra le pagine visibile: taglio | – | `video/m-06-articolo/tratto-1.jpg`, `tratto-2.jpg` |
| CO-11 | ingresso della testata dell'articolo: alone, griglia curva, titolo su fasce | arrivo sulla pagina | non registrato in sequenza; solo foto fissa | **non misurato** | – | – | identità dell'articolo | `foto/010` (V, fermo) |
| CO-12 | feed: 74 trigger `ScrollTrigger` sulle card (`start` 428-3595, `end` 1691-4882) e uno con `scrub: true` sul contenitore della galleria (start 10, end 300) | scorrimento | proprietà non osservate: nelle foto a riposo le card sono già a pieno colore e posizione | **non osservato**: non ho registrato lo scorrimento a velocità reale | – | – | probabile comparsa delle card | `valori/` (L: elenco ScrollTrigger) |
| CO-13 | citazione gigante | scorrimento | non osservato in movimento; fermo in `foto/008` | non misurato | – | – | scandire | lacuna |
| CO-14 | colori e ombre dei pulsanti e delle icone | passaggio/fuoco | `background-color` 200 ms ease, `color` 100 ms ease [L] | 100-200 ms (CSS) | ease | – | risposta | `valori/desktop-menu-aperto.json` |

## Interruzioni, uscite, ripetizioni, varianti

- **Interruzione**: non provata (menu aperto e chiuso a metà, scroll durante la composizione del titolo, passaggio rapido fra card).
  Il menu mette `overflow: hidden` sul body mentre è aperto e lo ripristina alla chiusura con la posizione invariata (`scrollY` 900
  prima e dopo, telefono) [M].
- **Uscite**: la chiusura del menu dura **366 ms** contro 974 ms dell'apertura al computer (rapporto 0,38); al telefono 552 contro
  750 (0,74). Il titolo del primo schermo e le card non hanno un'uscita (il cambio pagina è un taglio).
- **Ripetizione**: il titolo si ricompone a ogni caricamento (arrivo e ricarica identici).
- **Movimento ridotto** (`emulate prefersReducedMotion: reduce`): `getAnimations()` passa da 24 a 0; le bolle restano ferme
  (`transform: none` a due istanti a 2 s di distanza, 13 bolle) [M]; il titolo del primo schermo **si anima ancora** (866 ms visibili, metà
  a 367 ms, `video/m-08-ridotto/tratto-2.jpg`) [M]. L'effetto di arrivo non rispetta la preferenza; quello continuo sì.
- **Telefono**: il menu al telefono è la stessa pillola, a pannello quasi a tutta altezza; il passaggio del mouse non esiste (i gesti sono
  arrivati come mouse); lo scorrimento col dito non è provato.
- **Tastiera**: Tab raggiunge prima i collegamenti PREV e NEXT del primo schermo (nascosti), con contorno `auto` 1 px `rgb(16,16,16)` su
  fondo nero (quasi invisibile); Invio su NEXT non cambia nulla. Esc non chiude il menu.
- **Costo e controllo**: l'animazione continua delle bolle tiene lo schermo in cambiamento permanente al piè di pagina (8,3 s di video,
  182 fotogrammi); non c'è un comando per fermarla, solo la preferenza di sistema. Nessun costo di layout/paint misurato.

## Che cosa si porta al sistema [I]
- Meccanismo comune da confrontare: apertura di un pannello da un comando (CO-03/05) con apertura più lunga della chiusura.
- Peculiarità: pillola-che-diventa-pannello; indicatore ondulato; bolle in volo che si fermano col movimento ridotto; titolo composto per
  carattere che ignora il movimento ridotto (da non prendere).
- Lacune: scrub dello scorrimento, uscita dall'hover, entrata della testata dell'articolo, interruzioni.
