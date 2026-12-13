# Scheda: Aether 1 (OFF+BRAND.), campione n. 7

Visita del 13/12/2026, ruolo design-visual, posto `lumo-visita-2`. **[V]** visto in foto o video, **[M]** misurato, **[L]** letto (DOM, sorgente
scaricato con curl, console), **[I]** interpretazione mia.

## 0. Avviso (da leggere prima)
**Il Chrome della skill di questa macchina non ha WebGL** (`getContext('webgl')` e `getContext('webgl2')` restituiscono `null`, nessun
`UNMASKED_RENDERER`; la console dice «WebGL 2.0 is not available - initializing fallback»). Aether 1 è un sito costruito su una scena 3D
(three.js, GLTF con Draco e KTX2, shader, audio, scorrimento con Lenis e GSAP ScrollTrigger, letto nel sorgente `app.js` di 7,6 MB [L]). In
questa visita **non ho visto la scena 3D né il movimento per cui ha vinto**: il sito resta fermo su una schermata di caricamento di riserva
(cerchi concentrici, tre punti blu, «Ask Aether»). Ciò che segue riguarda quella schermata, il DOM e il sorgente. Dichiaro tutto il resto non
osservato; la visita va ripetuta su una macchina con WebGL (o con il Chrome della skill acceso con grafica in software). `chrome.mjs stato` dice
«Grafica: scheda grafica» e `/dev/dri` esiste, ma il Chrome del mio posto non crea contesti WebGL: la discrepanza è da guardare per chi coordina.

## 1. Scheda
- Nome: Aether 1 Earbuds. Indirizzo: https://www.aether1.ai/ (anche `/specs`). Costruito con Webflow, con uno script esterno `aether-two-kappa.vercel.app/app.js`
  e `style.css` [L: elenco degli script].
- Categoria: 5 Best Use of Animation or Motion Graphics. Nel catalogo c'è anche come Honoree in Best Home Page (`ricerca/vincitori-A.md`).
- Strumento: Chrome MCP, computer 1440x900x1 senza tocco, telefono 390x844x1 `mobile,touch`.
- **Non visto**: la scena 3D, il passaggio fra le cinque sezioni a scorrimento, il menu (il pulsante non si può cliccare), la finestra «Ask Aether»
  (`modal-w` resta `display: none` dopo il clic), il suono (nessun clic abilita l'audio; `[ CLICK TO ENABLE SOUND ]` compare solo come etichetta del
  cursore; non registrato con `chrome.mjs suono`), le pagine `/specs` oltre alla schermata di riserva, tutti i valori del sito vero.

## 2. Premio
- Webby Winner 2026, Best Use of Animation or Motion Graphics. Motivazione individuale non disponibile. Criterio: «Sites that integrate animation or motion graphics
  in a seamless, superior way that enhances the user experience. Only animation and motion graphics judged» [L, catalogo]. Il premio non si può verificare con
  questa visita perché l'animazione premiata non è stata osservata.

## 3. Chi lo usa e per fare cosa
Chi guarda un prodotto di consumo (auricolari, 399 sterline, «Launching Early 2026» [L, testo del DOM di /specs]) e vuole sentirsi dentro il prodotto; il sito è
una vetrina di marca. Per LUMO: T3 (mostrare un prodotto nel tempo), T6 (le specifiche come elenco), T12 (nessuna lingua), e come **controesempio**: un sito che dipende
dal WebGL senza un ripiego utilizzabile.

## 4. Il percorso, passo per passo
1. **Arrivo** (`foto/001`, `002`, `video/01-arrivo-desktop.mp4`). Fondo blu notte quasi nero con grana (`#050d15`), sei cerchi concentrici trasparenti al centro
   (diametro 500 px), tre punti blu luminosi sui cerchi, in basso al centro la pillola «Ask Aether» (160x42 px, raggio 60), in basso a destra l'etichetta
   `[ XXX ]` (un collegamento a `/specs`), in basso a sinistra tre piccole frecce in basso che si accendono una dopo l'altra (indicazione di
   scorrimento) [V+M]. Non c'è logo, non c'è menu, non c'è titolo visibili: ci sono nell'albero accessibile ma sotto lo strato di caricamento.
   Il video di 9,8 s non registra cambiamenti sopra la soglia (nessun tratto): i cerchi e i punti non si muovono visibilmente in questo stato [M, `video/m01-arrivo`];
   restano animazioni lente di opacità/scala (2000 ms) e di trasformazione (2500 ms) lette dal runtime [M].
2. **Scorrimento** (`foto/003`). `window.scrollTo(0, 900)` porta `scrollY` a 900 ma lo schermo non cambia. Il tasto PageDown non muove (`lenis-stopped`). Altezza
   documento 4500 px, `overflow: hidden` sull'html [M].
3. **Clic su «Ask Aether»** (`foto/004`, `video/02`). Compare per circa 1 s un'etichetta «[ CLICK TO ENABLE SOUND ]» accanto ai cerchi (probabilmente è il cursore
   personalizzato, `div.cursor` fisso); la finestra `modal-w` non si apre [V+M: 966 ms visibili, metà a 532 ms, nove decimi a 884 ms].
4. **Clic sul menu** (`foto/007`). Il pulsante «Open main menu» esiste nell'albero (`aria-expanded` false) ma Chrome MCP riferisce che non diventa interattivo: è coperto
   dallo strato di caricamento. La console dice anche «Failed to instantiate module menu: Cannot read properties of undefined (reading 'canvas')» [L].
5. **/specs** (`foto/005`). Stessa schermata di riserva; la pillola «Preorder» compare in basso a destra **sovrapposta** all'etichetta `[ XXX ]` (le due si toccano)
   [V]. Il testo delle specifiche c'è nel DOM (`valori/testo-specs-dom.txt`): sistemi di auricolari e custodia, Bluetooth 5.3, ANC, batteria fino a 36 ore,
   materiali «Lunar Silver», «Midnight Obsidian», £399 [L] — ma non si legge a schermo.
6. **Diagnostica, non visita**: nascondendo con gli strumenti `.loader-w` resta uno schermo vuoto blu notte con i comandi in basso (`foto/006`): i titoli e le specifiche non sono disegnati dal DOM
   senza la scena. Il sito, senza WebGL, non ha un ripiego leggibile.
7. **Telefono** (`foto/008`): stessa schermata con quattro cerchi (340 px) e «Ask Aether» a larghezza intera della pillola; classi `w-mod-touch`, `webgl-not-available`.

## 5. Come guida la persona
- Quante cose chiede: nessuna in questo stato; i comandi visibili sono «Ask Aether», `[ XXX ]` e tre frecce [V].
- Dove sono / quanto manca: tre frecce a sinistra in basso che si accendono in sequenza (animazione `arrow` 2000 ms `linear` infinita) [M]; non c'è un indicatore numerico visibile.
- Se non c'è niente / se sbaglio: la schermata di riserva **non finisce mai** e non dice che manca il WebGL (nessun testo di errore visibile) [V+L]. Per chi non ha WebGL il sito è inutilizzabile.
- Corto subito/lungo a richiesta: non valutabile.
- Risposta alle azioni: il cursore personalizzato mostra un'etichetta; il resto non risponde.

## 6. L'interfaccia al servizio del compito (solo della schermata di riserva)
- Blu notte `#050d15` pieno con grana animata (`noise-animation` 300 ms `steps(5)` infinita); cerchi con riempimento blu semitrasparente; punti `#3b8fff`-simili [V, non misurati a pixel]; testo bianco [M].
- Carattere: Manrope 400/500 per il testo (grandezze 10, 14, 22-54 px nel DOM nascosto) e Azeret Mono 300 per le etichette tra parentesi quadre [M, valori.js: **le grandezze di 54 px
  sono del titolo nascosto, non di ciò che si vede**].
- Pillola: fondo `#0a1a29`, testo bianco, raggio 60, altezza 42 [M].
- Movimento: lento e continuo (pulsazione dei cerchi 2500 ms, frecce 2000 ms, grana 300 ms a scatti).

## 7. Cosa insegna
- **A1/E**: nulla dal lato positivo, perché la parte animata non è stata vista.
- **Da non prendere (osservato)**: una pagina che dipende dal WebGL e, quando non c'è, resta bloccata sulla schermata di caricamento senza una parola; tre etichette sovrapposte
  in un angolo (`[ XXX ]` e Preorder); comandi non raggiungibili.
- **Da prendere solo dopo averlo visto con WebGL**: tutto il resto.

## 8. Il pubblico
Consumatori di elettronica di fascia alta; livelli non distinti. Una sola porta.

## 9. Esperienza e sensazioni [I, limitata alla schermata di riserva]
Primi cinque secondi: buio, calma, un oggetto geometrico al centro, nessuna spiegazione; l'invito è «Ask Aether» (un assistente) e non il prodotto. Tre aggettivi: **opaco, sospeso, muto**. Tono: etichette
in inglese tra parentesi quadre [ XXX ]. A chi non è il pubblico (chi vuole sapere cos'è) non dice niente.

## 10. La scheda degli elementi (della schermata di riserva)

| Famiglia | Elemento | Dove e quando | Cosa fa per la persona | Sensazione | Foto |
|---|---|---|---|---|---|
| immagine | sei cerchi concentrici con tre punti | centro, sempre | niente di dichiarato | ipnotica | 001 |
| risposta | schermata di riserva senza fine | fino a quando non c'è WebGL | nessuna indicazione | bloccata | 002 |
| gesto | pillola «Ask Aether» | in basso al centro | non apre nulla in questo stato | promette | 004 |
| avanzamento | tre frecce che si accendono in sequenza | in basso a sinistra | indica di scorrere | discreta | 003 |
| navigazione | `[ XXX ]` e Preorder | in basso a destra | collega a /specs | criptica; sovrapposta a Preorder su /specs | 005 |
| risposta | etichetta `[ CLICK TO ENABLE SOUND ]` | cursore dopo il clic | annuncia un suono | misteriosa | 004 |
| materiali | grana animata sul fondo | tutto lo schermo | tessitura | pelle | 001 |

## 11. Cosa serve al sistema
- Un caso di **ripiego** sbagliato da non ripetere: senza WebGL non c'è testo leggibile. Per il catalogo: «scena che dipende dalla grafica» deve avere un ripiego con testo e comandi.
- Valori: `valori/desktop-schermata-di-caricamento.json`, `telefono-schermata-di-caricamento.json` (stato di riserva, non del sito).

## 12. Immagini in movimento, 3D, video, suono
- 3D: three.js (`THREE.WebGLRenderer`, `GLTFLoader`, `DRACOLoader`, `KTX2`, `RGBELoader`, `ShaderMaterial`), nell'`app.js` [L, grep]; **non osservato**.
- Video: un elemento `video` nel DOM con `src` vuoto e dimensioni 0 [M].
- Suono: `THREE.Audio`, file mp3 nel sorgente, pulsante «Mute Audio», etichetta «click to enable sound» [L]; **non provato**: l'audio non parte senza la scena.
- Se non si caricano: il sito non si ripiega su niente di leggibile (osservato).

## 13-14. Copertura delle 21 dimensioni

| Dimensione | Osservazione | Prova |
|---|---|---|
| impaginazione | schermata a figura centrale con comandi agli angoli; resto non osservato | 001 |
| navigazione | menu non cliccabile; `/specs` raggiungibile col collegamento `[ XXX ]`; voci Home/Sound/Craft/Controls/Power/Specs/Preorder dal DOM | testo DOM |
| avanzamento | tre frecce animate | 003 |
| colore | blu notte, bianco, blu luminoso | valori |
| materiali | grana animata; trasparenze dei cerchi | 001 |
| forme | cerchi, pillola | 001 |
| dimensioni | non valutabili (testi nascosti) | – |
| tipografia | Manrope + Azeret Mono 300 (caricati) | valori |
| immagini | non osservate | – |
| movimento | solo schermata di riserva; vedi `movimento.md` | video |
| interazione | cursore personalizzato; clic senza esito | 004 |
| risposta | assenza di errore; schermata infinita | 002 |
| parole | titoli nel DOM: «Sound Without Boundaries», «Unrivalled audio quality», «Crafted for pure clarity.», «Intuitive Controls», «Sub Alphatonic Power Core» | snapshot |
| persone | non osservato | – |
| dati | specifiche nel DOM (durata batteria, pesi, misure) | testo DOM |
| fiducia | non osservato | – |
| aiuto | «Ask Aether» (assistente) non attivo | 004 |
| tecnologie | three.js, GLTF, Draco, KTX2, shader, Lenis, GSAP+ScrollTrigger, Webflow, jQuery | sorgente |
| accessibilita | testo nel DOM e un `aria-label` per i pulsanti; ma coperto; nessun ripiego per l'assenza di WebGL | console, DOM |
| suono | previsto (Mute, Enable sound), non provato | – |
| prestazioni | `app.js` 7,6 MB; `style.css` 36 KB | curl |

## 15. Peculiarità (solo quelle dimostrabili)
1. **Una schermata di riserva che resta il sito**, senza testo di errore: un esempio, da non seguire, di dipendenza assoluta dalla scena 3D.
2. **Cursore con etichetta di stato** (`[ CLICK TO ENABLE SOUND ]`): il cursore diventa il luogo dei messaggi.
3. Nelle etichette tra parentesi quadre con spazi interni (`[ XXX ]`, `[ EQUALIZER ]`, `[   FREQUENCY   ]`) c'è una voce tipografica coerente di dati tecnici [L, testo DOM].

## 16. U1-U12

| Unità | Osservazione |
|---|---|
| U1 primo schermo | Cerchi, pillola «Ask Aether», `[ XXX ]`: non si capisce che cos'è né per chi; l'azione principale è dubbia. Stato di riserva. |
| U2 chi è | `built by OFF+BRAND.` solo in console [L]; nessuna dichiarazione visibile. |
| U3 navigazione | Menu non cliccabile; non verificati indietro e ritorno. |
| U4 percorso | Preorder compare in /specs; non seguito (nessun acquisto). |
| U5 parte più densa | Elenco di specifiche nel DOM di /specs (pesi, misure, batteria): non visibile. |
| U6 comandi | pillola, `[ XXX ]`, Preorder, Mute Audio, menu: nessuno verificabile. |
| U7 movimento che spiega | Non osservato (3D). |
| U8 senza JS / lento | Senza WebGL: schermata infinita (osservato). Senza JS: non provato; testo nel DOM. |
| U9 parole | Titoli poetici nel DOM; microcopy `[ ... ]` in maiuscolo. |
| U10 prove | Nessuna fonte; solo specifiche. |
| U11 lingue | `lang` vuoto, nessun `hreflang`, nessun selettore visto [L]; non rilevata. |
| U12 fuori dalla pagina | `<title>` Aether 1 Earbuds; description «A powerful web experience for the Aether 1 Earbuds, by OFF+BRAND.»; og:title/description/image (webp)/type; twitter:card summary_large_image; nessun canonical, nessun JSON-LD; `/robots.txt` 200; `/sitemap.xml` 200 (`application/rss+xml`); `/llms.txt` 404 [L, `valori/sorgente-u12.txt`]. |

## Lacune e limiti
- Tutta la scena 3D, i passaggi, il suono, il menu e la finestra «Ask Aether» non osservati per mancanza di WebGL.
- `valori.js` ha misurato il DOM nascosto (titoli a 54 px): i valori non descrivono ciò che si vede.
- Nessun blocco anti-bot. Il blocco è tecnico: grafica.
- Da rifare con WebGL; fonte alternativa non consultata (non assegnata).

## 17. Scheda di giudizio (limitata)
Problemi: bloccante (per questa visita) il sito non si usa senza WebGL e non lo dice; importante: etichette sovrapposte in basso a destra su /specs; importante: menu non raggiungibile.
A. A1 non valutabile; A3 non si capisce cos'è né per chi né cosa fare; A4 riconoscibile per i cerchi e le parentesi quadre; A5 prodotto non visto. B (stima sulla schermata di riserva): B1 sì; B2 sì; B9 attraente, B11 ruolo non chiaro; B14 curato nei dettagli; B15 ha un concetto. C: C1 no; C2 no; C3 no. D: D1 niente di visibile si muove nei primi cinque secondi; D4 non valutabile; D5 misure in `movimento.md`; D8 non valutabile; D9 clic senza effetto.
