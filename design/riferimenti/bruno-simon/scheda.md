# Scheda: Bruno's Portfolio (id `bruno-simon`)

**Stato della visita: BLOCCATA. Il sito non è stato visto reso.** Questa scheda contiene solo ciò che è stato letto dal DOM e dal CSS dell'interfaccia in HTML, più una foto ufficiale di condivisione. Tutto ciò che sta nella scena 3D è «non osservato».

## 1. Scheda tecnica della visita
- Nome: Bruno's Portfolio. URL iniziale e finale: https://bruno-simon.com/ (nessun redirect). Data: 2026-12-13.
- Strumento: Chrome MCP sul Chrome della skill (Google Chrome 158.0.8127.107, schermo virtuale Xvfb, uscita audio presente), posto `lumo-visita-3`, pagina 300002. Computer 1440x900x1 e telefono 390x844x2 con `mobile,touch`.
- **Blocco (misurato)**: in questo Chrome `getContext('webgl2')`, `getContext('webgl')` e `experimental-webgl` restituiscono `null` e `navigator.gpu.requestAdapter()` restituisce `null`. L'evento `webglcontextcreationerror` dà: «Could not create a WebGL context, VENDOR = 0x1002, DEVICE = 0x1681, GL_RENDERER = ANGLE (Mesa, llvmpipe (LLVM 23.1.5 256 bits), OpenGL 4.6 …), ErrorMessage = BindToCurrentSequence failed». Riprovato 4 volte a 2,5 s e dopo un ricaricamento a cache ignorata: sempre uguale. `chrome.mjs stato` dichiara «Grafica: scheda grafica», ma il contesto non si crea. Non è un blocco anti-bot e non dipende dal sito: dipende dalla macchina o dal Chrome di questo posto. Non ho riavviato né toccato il Chrome (regola: niente `kill`, nessun altro browser).
- Esito visibile: il canvas (1440x813) resta vuoto, solo il fondo sfumato scuro (`d-01-arrivo.png`, `d-02-dopo6s.png`, dopo 6 s e dopo il ricaricamento); il clic sul bottone dei menu (uid 1_12) non cambia niente (`d-03-clic-menu-senza-webgl.png`). Telefono uguale (`t-01-arrivo-senza-webgl.png`). `<html>` porta le classi `is-started is-server-offline is-gamepad-default input-filter-intro is-mode-mouse-keyboard`: la parte HTML parte, il gioco no.
- Fonti indirette (non visita): DOM e CSS dell'interfaccia in `fonte/` (`body-ridotto.html`, `index.css`, `css-fogli.json`, `a11y-senza-webgl.txt`) e l'immagine di condivisione `foto/fonte-indiretta/share-image.png` (1200x630, scaricata dal sito). Il repository del sito (indicato nel testo «Behind the scene» come pubblico, licenza MIT) non è stato letto: l'indirizzo provato `brunosimon/folio-2025` ha dato 404.
- Come si recupera: rifare la visita su un Chrome con WebGL2 o WebGPU funzionante (macchina del proprietario o un posto con GPU).

## 2. Premio
Webby 2026, Technical Achievement (Websites and Mobile Sites > Features & Design): Webby Winner e People's Voice Winner (una sola entry). Criterio ufficiale: «any site that sets an industry standard by using new, innovative web technology in an outstanding way that improves the overall experience». Motivazione individuale: non disponibile (`ricerca/vincitori-B.md`). Entrant: Creative Journey, Bruno Simon come developer.

## 3. Chi lo usa e per fare cosa
Osservazione (testo letto nel DOM): si rivolge a chi vuole conoscere Bruno Simon, sviluppatore creativo («My name is Bruno Simon, and I'm a creative developer (mostly for the web). This is my portfolio. Please drive around to learn more about me and discover the many secrets of this world. And don't break anything!»). Il compito della persona è esplorare guidando un fuoristrada in un mondo 3D. Lettura interpretativa: il visitatore è un collega, un cliente, uno studente di Three.js (c'è un link al corso Three.js Journey).

## 4. Il percorso
**Non percorso.** Dalla sola struttura HTML (osservazione di fonte, non visita) esistono: una scena canvas a tutto schermo; due bottoni (menu, mappa); riquadri «Interact / Unstuck»; un bersaglio «Your message here» (sussurri); una finestra «Bruno's Home» di benvenuto; «Options» (Audio, Quality Low, «I'm stuck!», Reset, Renderer WebGPU, Server); «Controls» in tre modi (mouse e tastiera, mobile e tablet, gamepad); «Achievements» con tempo totale 2h 30min 15s e ricompense; «Circuit» (giro a tempo con classifica, «Server currently offline. Scores can't be saved.»); «Leave a whisper» (regole: max 30 caratteri, uno per utente, max 30 messaggi, scelta bandiera); «Behind the scene» (Three.js, TSL, Three.js Journey, devlog su YouTube, codice su GitHub con licenza MIT, musiche CC0 di Kounine, Rapier, Howler.js, font Amatic SC e Nunito); Discord e messaggi privati. Nessuno di questi stati è stato visto.

## 5. Come guida la persona
Non osservato. Dichiarato nel testo di controllo: WASD o frecce per muoversi, Maiusc per il turbo, Ctrl sinistro o B per frenare, Spazio salto, Invio interagisce, M mappa, L muto, T sussurro, R rigenera, H clacson, click sinistro trascinando muove la camera; al tocco: un dito muove l'auto, due dita camera e zoom, tocco sull'auto salta (testi letti, non provati).

## 6. L'interfaccia al servizio del compito (solo dal CSS, non resa)
- Caratteri dichiarati: Amatic SC 700 (titoli, è anche il «Bruno's» della foto di condivisione), Nunito 400/700/900 (testo), Pally Regular/Medium/Bold (caricato in locale, `valori/` lo elenca fra i `caricati`). Dimensioni nel CSS: 13, 16, 18, 20, 25, 30, 48, 64 px e 0,8, 1, 1,7, 2, 2,5 rem.
- Colori ricorrenti nel CSS (conteggio delle occorrenze): bianco 34, rosa chiaro `rgb(255,206,202)` 18, viola scuro `rgb(37,31,43)` 14, verde lime `rgb(213,255,149)` 10, viola quasi nero `rgb(29,23,33)` 9, grigio `rgb(85,85,85)` 7, rosso `rgb(194,21,21)` 4, prugna `rgb(70,18,59)` 4, rosa vivo `rgb(255,106,124)` 3, arancio `rgb(255,198,123)` 2. Sono occorrenze, non quote di schermo: servono da indizio.
- Forme: raggi 4, 6, 8, 15 px; variabili `--hover-translate: 4px`, `--size: 40/20/12px`, `--max-width: min(350px, calc(100% - 40px))`.
- Breakpoint nel CSS: larghezza ≤1100, 870, 800, 520, 440, 360 px; altezza ≤620 e ≤540 px; orientamento verticale.
Ruoli dei colori e dei caratteri nella pagina resa: **non osservati**.

## 7. Cosa insegna (interpretazione, con il limite del blocco)
- Chi deve far capire un prodotto che non è una pagina potrebbe lasciarlo giocare: il prodotto si impara usandolo. Qui il progetto è un terminale, e un programma di prova da guidare è vicino a T3. **Non provato**: non so come si comporti l'attesa, quanto si capisca nei primi cinque secondi, né cosa succeda a chi non gioca.
- Non prendere: il 3D a tutto schermo come ingresso, perché per T1, T2, T6 e T9 (capire, fidarsi, cercare, leggere) la persona deve poter leggere subito. Questa ragione viene dal compito, non dalla visita.
- Da prendere con cautela: l'onestà del blocco «Server currently offline. Scores can't be saved.» (dato letto), e la sezione «Behind the scene» con codice, licenza e crediti, che risponde a T2 nel modo in cui lo fa un progetto libero.

## 8. Pubblico e livelli
Non osservato. Il DOM mostra tre livelli di input (mouse e tastiera, tocco, gamepad) e un blocco per chi vuole sapere come è fatto (sviluppatori).

## 9. Esperienza e sensazioni
**Non osservate.** Dalla foto ufficiale di condivisione (fonte indiretta, non è la scena resa dal nostro Chrome): un mondo 3D di blocchi, luce di tramonto rosata e viola, erba gialla appuntita, lanterne, un fuoristrada rosso in primo piano; il titolo «Bruno's» in Amatic SC bianco in alto a sinistra. Tre aggettivi dalla sola foto: giocoso, caldo, artigianale. Non vale come sensazione provata.

## 10. Scheda degli elementi
| Famiglia | Elemento | Dove e quando | Cosa fa per la persona | Sensazione | Foto |
|---|---|---|---|---|---|
| immagine | scena 3D a tutto schermo guidabile | tutta la pagina | è il sito stesso | non osservata | non disponibile; solo `fonte-indiretta/share-image.png` |
| gesto | guida con tastiera, mouse, tocco, gamepad | dalla scena | muove l'auto, la camera | non osservata | no |
| navigazione | bottone mappa, bottone menu | angoli, DOM | mappa del mondo, opzioni | non osservata | no (esistono in `a11y-senza-webgl.txt`) |
| aiuto | finestra «Controls» a tre modi, bottone «I'm stuck!» che teletrasporta al punto più vicino | menu | recupero quando si è bloccati | non osservata | no |
| risposta | «Server currently offline» | circuito, sussurri | dice che i punteggi non si salvano | non osservata | no |
| fiducia | «Behind the scene» con licenza MIT e crediti | menu | dichiara come è fatto | non osservata | no |
| tipografia | Amatic SC per i titoli, Nunito per il testo | DOM | identità a mano libera | dalla sola foto di condivisione | `fonte-indiretta/share-image.png` |

## 11. Cosa serve al sistema (catalogo)
Nessuno stato visto; non si trasferisce niente di osservato. Candidati da verificare in una nuova visita: selettore di qualità (Low), interruttore audio, pannello dei comandi a tre modi, messaggio di servizio spento, tempo dei movimenti dell'interfaccia (vedi `movimento.md`, solo dal CSS).

## 12. Immagini in movimento, 3D, video, suono
3D: tutto il sito. Controllo: la persona, con la guida. Se non si carica (il nostro caso): fondo scuro vuoto, nessun testo, nessun messaggio, nessuna alternativa visibile all'utente; il DOM contiene i testi ma sono nascosti (`innerText` vuoto). Questo è un fatto misurato su questo Chrome: un visitatore senza WebGL né WebGPU vede una pagina vuota. Suono: il DOM dichiara «Audio · Toggles sound», musiche di Kounine; non registrato perché la scena non parte (`chrome.mjs suono` non lanciato).

## 13. Inventario del motion design
Vedi `movimento.md` (solo dal CSS dell'interfaccia in HTML).

## 14. Copertura delle 21 dimensioni
Chiave: O = osservato, F = solo da fonte indiretta (CSS/DOM/foto ufficiale), N = non osservato per il blocco.

| Dimensione | Stato | Evidenza |
|---|---|---|
| impaginazione | N | scena 3D non resa; il blocco ha prodotto una pagina vuota (O: `d-01-arrivo.png`) |
| navigazione | F | bottoni menu e mappa, testo `a11y-senza-webgl.txt` |
| avanzamento | F | achievements con tempo totale e ricompense (testo) |
| colore | F | conteggio colori nel CSS; foto di condivisione |
| materiali | N | |
| forme | F | raggi 4-15 px dal CSS |
| dimensioni | F | scale tipografiche dal CSS |
| tipografia | F | Amatic SC, Nunito, Pally dal CSS e dai font caricati |
| immagini | F | foto di condivisione |
| movimento | F | solo le transizioni del CSS (`movimento.md`) |
| interazione | F | tabella dei comandi (testo) |
| risposta | F | «Server currently offline» (testo) |
| parole | F | testi del DOM, tono colloquiale e scherzoso («And don't break anything!») |
| persone | F | link a Discord e messaggi privati: «I try to answer everyone, but it might take a while» |
| dati | F | classifica del circuito, tempi |
| fiducia | F | codice MIT, crediti, avviso di server spento |
| aiuto | F | «I'm stuck!», finestra comandi |
| tecnologie | F | testo: Three.js, TSL, WebGL e WebGPU, Rapier, Howler.js; misurato: nessun contesto GL creabile qui |
| accessibilita | F | a11y: il canvas è `Canvas` senza testo alternativo letto; movimento ridotto: non provato |
| suono | F | solo testo del DOM |
| prestazioni | N | non misurabili senza la scena (la pagina vuota carica comunque in meno di 6 s: `readyState complete`) |

## 14b. Unità U1-U12
- **U1** primo schermo: non osservato; in questo Chrome è un fondo vuoto.
- **U2** chi è e cosa è: testo «My name is Bruno Simon, and I'm a creative developer» (letto, non visto).
- **U3** navigazione: due bottoni; non provata. Link diretti: nessuno (un solo indirizzo, `/`). Indietro e ricarica: ricaricamento ok (stessa pagina).
- **U4** percorso principale: non osservato.
- **U5** parte tecnica: «Behind the scene», non osservata.
- **U6** comandi operativi: opzioni (Audio, Quality, Reset, Renderer), non provate.
- **U7** movimento che spiega un processo: non osservato.
- **U8** senza JavaScript, con testo grande, rete lenta: senza WebGL è vuoto (osservato, vedi sopra). Senza JavaScript non provato. Testo grande non provato.
- **U9** parole: lette dal DOM (vedi §4), non viste in scena.
- **U10** dimostrazione: licenza MIT, codice aperto, crediti.
- **U11** lingue: `lang="en"`, nessun hreflang (`ricerca/vincitori-B.md`); nessun selettore di lingua nel DOM letto.
- **U12** fuori dalla pagina (dal sorgente, non è una visita): title «Bruno's»; description «Bruno Simon's creative portfolio»; og:image `https://bruno-simon.com/social/share-image.png?cb=a` (1200x630, scaricata); twitter:card summary_large_image; og:site_name «Three.js Journey»; og:url `https://bruno-simon.com/`. Canonico, hreflang, JSON-LD, robots, sitemap, llms.txt: non letti in questa visita.

## 15. Peculiarità
- Il portfolio è un gioco: la persona impara chi è Bruno guidando. (Idea dichiarata dal testo; realizzazione non vista.)
- Un'interfaccia in HTML con movimenti elastici esagerati (`cubic-bezier(0.49, 2.2, 0.53, 0.75)`, `cubic-bezier(0.65, -1, 0.45, 1)`, overshoot fino a 2,2 e -1): letti dal CSS, vedi `movimento.md`.
- Pagina senza alternativa: senza WebGL né WebGPU la pagina è vuota e muta (misurato qui). Per un sito che deve far capire un prodotto a chiunque (T1) è il contrario di ciò che serve.

## Lacune
Tutta la scena, l'arrivo animato (caricamento), il suono, la fluidità, i gesti, i due versi di ogni movimento, la versione tocco vera, il movimento ridotto, le prestazioni.

---

# Seconda visita con WebGL (13/12/2026)

**Questa sezione sostituisce lo stato «BLOCCATA» della prima visita.** Ruolo design-visual, posto `lumo-webgl`, Chrome MCP. **WebGL verificato**: `webgl2` non nullo, `navigator.gpu` presente, renderer ANGLE SwiftShader [M]. Il sito si carica, parte e si gioca.
**[V]** visto in foto o video, **[M]** misurato, **[L]** letto dal DOM.

## ⚠ LENTO (molto)
Fotogrammi al secondo con `requestAnimationFrame` per 4 s: **0,7 fps a 1440x813, 1,1 fps a 800x450, 1,4 fps a 390x844** (telefono) [M]. Non dipende dai pixel (a un quarto dei pixel va appena meglio): pesano la fisica, l'erba, le ombre e gli effetti.
Per questo ho lavorato a 800x450, e **la guida dell'auto non è valutabile come sensazione**: l'auto avanza di un passo ogni secondo. Ciò che qui si vede lento non è il ritmo del sito sulla macchina di un utente. Le parti in HTML (menu, tendina) usano CSS e **non** sono rallentate allo stesso modo: i loro tempi sono attendibili (sotto).
Inoltre: `click` di Chrome MCP scade sugli elementi della pagina («did not become interactive»); i comandi dell'interfaccia sono stati attivati con `element.click()` da `evaluate_script` (evento non attendibile), e la partenza con un tasto Invio vero (`press_key`). I tasti di guida (frecce e W) sono eventi `keydown`/`keyup` sintetici sulla finestra, tenuti 10 s.

## Il percorso, passo per passo (foto `foto/w*.png`, video `video/w*.mp4`)
1. **Caricamento e primo schermo** (`foto/w01`, 1440x813; `w02`, `w03`, 800x450). Un pavimento viola scuro con una griglia di piccole croci `x` e linee diagonali; al centro un **anello bianco luminoso** (`w01`) che **si allarga e rivela il mondo dentro il cerchio**: dentro, una piccola isola (un albero rosa a chiome puntinate, un lampione, una panchina, il fuoristrada rosso con i fari accesi, erba a punte); fuori restano la griglia e piccole luci blu come lucciole [V]. Lo schermo resta in questo stato con **«CLICK TO START» a mano libera, una freccia e l'icona dell'audio** accanto all'auto (`w03`); la classe `input-filter-intro` è sull'html [V+L]. Non c'è un indicatore di avanzamento del caricamento oltre l'anello. Il titolo della scheda del browser si anima con emoji («Bruno 🚗 🌳») [L].
2. **Partenza**. Con Invio (vero) la classe passa a `input-filter-wandering`, compaiono in alto a destra **due pulsanti quadrati** (menu a tre righe, mappa) e un fulmine bianco attraversa il cielo a sinistra (`w05`) [V]. Non ho provato il clic vero sul canvas (nessun uid): il clic sintetico non ha avviato nulla da solo.
3. **Il mondo** (`foto/w06`, `w05` del telefono `w15`). In pochi secondi l'auto si trova su una piazza lastricata con **lettere 3D enormi «BRUNO SIMON»** (blocchi di colore viola-blu che cambiano con l'ora), lanterne a fuoco caldo, panchine, casse di legno, una bacheca con la mappa, un cartello «Your message here» e etichette di visitatori sopra le teste; in alto al centro una **targa nera con testo verde lime in Amatic SC: «Server connected»** (`w06`). La luce cambia: nelle foto il mondo passa dal viola-blu notturno (`w06`) all'arancio del tramonto (`w08`-`w13`) in meno di due minuti di orologio [V; non so quanto duri il ciclo giorno/notte].
4. **Menu** (`foto/w07`-`w12`). Un clic sul pulsante a tre righe apre un **pannello scuro** (`#251f2b`) a due colonne sulla scena: a sinistra un'**illustrazione 3D che cambia a ogni pagina** (la piazza, l'isola, una tastiera e un joystick su un prato, una fontana in rovina, un paddock del circuito, un fiore-guglia), a destra titolo in Amatic SC («BRUNO'S HOME», «OPTIONS», «ACHIEVEMENTS», «CIRCUIT»…) e testo in Nunito; in alto sette pulsanti-icona (casa, opzioni, comandi, medaglia, pellicola/circuito, stella, punto interrogativo) più la X per chiudere [V]. Pagine: **Home** («Welcome! My name is Bruno Simon…»), **Options** (Audio con icona altoparlante, Quality «High», «I'm stuck! Respawn», altri comandi sotto: Reset, Renderer, Server), **Controls** (tre schede: Mouse Keyboard, Mobile Tablet, Gamepad; elenco con tasti a tasto: WASD o frecce, MAIUSC turbo, CTRL SINISTRO o B freno, SPAZIO salto, INVIO interagisce, M mappa, L muto, T sussurro, R rigenera), **Achievements** («0 / 38», sei caselle di ricompense con lucchetto e le soglie «Unlock at 8/15/23/30/38»), **Circuit** (classifica con bandiere: 1 MIK 00:28:990 … 7 LKP 00:42:263), **Whispers** (campo «Your message», scelta bandiera, regole: «Everyone can see them / New whispers remove old ones (max 30) / One whisper per user / Choose a flag / No slur! / Max 30 characters»), **Behind the scene** (non aperto: elenco di collegamenti letto dal DOM) [V+L].
5. **Mappa** (`foto/w13`). Un grande riquadro con **mappa dall'alto illustrata dell'isola**: circuito a bordi rosso-bianchi, mare turchese con alone, rombi bianchi per i punti d'interesse, l'auto come icona rossa; la scena sotto resta visibile e sfocata ai lati [V]. Apertura da pulsante, non provata la chiusura con M.
6. **Telefono** (`foto/w14`, `w15`, 390x844 `mobile,touch`). Stessa scena in verticale: l'anello e l'isola riempiono lo schermo; dopo la partenza il mondo è inquadrato in verticale e le lettere «BRUNO SIMON» **escono dai bordi** (la «B» e la «N» finale tagliate) (`w15`); i due pulsanti in alto a destra sono più grandi. I comandi a tocco (un dito guida, due la camera, tocco sull'auto salta, dal testo dei Controls) **non sono provati**: Chrome MCP manda il tocco come mouse (`browser.md`).

## Come guida la persona
- Il primo schermo spiega con un solo gesto («CLICK TO START») e un solo simbolo (l'altoparlante: dice che c'è suono). Dopo, **nessuna istruzione**: la persona scopre che l'auto si muove. Il menu «Controls» è il manuale, a richiesta.
- Dove sono: la mappa (M) e le lettere gigantesche; non c'è un indicatore di «avanzamento» tranne «Achievements 0/38».
- Se sbaglia o si blocca: **«I'm stuck! Respawn»** (teletrasporta al punto più vicino) e «Reset» (rimette a posto gli oggetti) nelle Options.
- Notifiche: un solo canale, la targa verde in alto («Server connected»), che **rimane** e a 800x450 **si sovrappone alla riga di icone del menu** (`foto/w07`-`w12`): un difetto di spazio a questa altezza, non so se scompare dopo un tempo (a 1 fps non l'ho visto sparire in 60 s).
- Aiuto: tre modalità di input spiegate (mouse e tastiera, tocco, gamepad). Il tooltip dei pulsanti dice anche perché sono spenti («Your browser is not compatible», «Enjoy the multiplayer features…»).

## Valori misurati (`valori/w-800x450-mappa-aperta.json`)
- Pannello: fondo `#251f2b` (99% della parte DOM), testo bianco; Amatic SC 700 per i titoli, Nunito per il testo, targa notifica con testo `#d5ff95`-simile (verde lime, dal CSS letto nella prima visita) [M+L].
- Transizioni lette dal runtime con il pannello aperto: `opacity` 300 ms `ease`, `transform` 150 ms `ease`, e una **animazione `transform` di 600 ms con `cubic-bezier(0.4, 1.6, 0.65, 1)`** (superamento 1,6) [M, `getAnimations`].
- I colori della scena non sono nel DOM: pavimento viola scuro con croci `#6c3bff`-simili, anello bianco, tramonto arancio e rosa, notte blu-viola [V]; **non misurati a pixel**.

## Cosa insegna (con la visita)
- **Il prodotto si impara usandolo, per davvero**: un'auto, un mondo, e nel menu un manuale breve. Per LUMO (T3) l'equivalente non è un'auto ma **un mondo in cui si può provare l'agente senza installarlo** (non è una decisione, è un'idea da giudicare).
- **Peculiarità viste**: (1) il **pannello con una piccola scena 3D diversa per ogni pagina**; (2) l'**anello di luce che rivela il mondo** come caricamento; (3) i **«sussurri»**: messaggi dei visitatori nel mondo (sei regole di moderazione scritte nel pannello); (4) un **ciclo di luce** che cambia l'aspetto di tutto; (5) la **mappa disegnata** come illustrazione, non una pianta; (6) l'onestà delle notifiche del server («Server connected» / «Server currently offline»).
- **Da non prendere**: l'ingresso a tutto 3D come unica porta (T1, T2, T6, T9: la persona deve poter leggere subito); la notifica che copre i comandi; il testo del titolo tagliato in verticale.

## Esperienza e sensazioni
Primi cinque secondi: un cerchio di luce in un buio con la griglia, poi un mondo-giocattolo in cui si ha voglia di entrare; la scritta a mano «Click to start» invita. Tre aggettivi: **giocoso, caldo, generoso**. Tono: colloquiale, ironico («don't break anything!»). A chi non vuole giocare dice poco: il testo utile (chi è, cosa fa) sta in un pannello da aprire.
La **sensazione di guida** non è valutabile (1 fps): lo dichiaro.

## Lacune rimaste
- Guida a velocità vera, fisica, rumori e musica (nessun suono registrato: l'uscita non è stata provata; `chrome.mjs suono` non lanciato perché l'audio parte dopo un clic vero), interazioni con gli oggetti (Invio), il circuito a tempo, i sussurri, «Behind the scene» resa, scena di notte/giorno completa, movimento ridotto, tocco vero.
