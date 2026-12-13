# Movimento: Aether 1 (campione n. 7)

Visita del 13/12/2026, Chrome MCP (posto `lumo-visita-2`). **Limite principale**: in questo Chrome non c'è WebGL (`getContext('webgl'|'webgl2')` = `null`; console:
«WebGL 2.0 is not available - initializing fallback»). Il movimento per cui il sito ha vinto (scena 3D, scorrimento con Lenis, ScrollTrigger, shader, audio)
**non è stato osservato né misurato**. Quello che segue è il movimento della schermata di riserva e ciò che il sorgente dichiara. **M** misurato, **V** visto, **L** letto da runtime
o dal sorgente (non è movimento visto).

## Elenco degli effetti osservati (schermata di riserva)

| ID | Effetto | Trigger | Bersagli e proprietà | Tempo | Curva | Funzione [I] | Prova |
|---|---|---|---|---|---|---|---|
| AE-01 | pulsazione dei cerchi (`circlePulse`) | continuo dall'arrivo | cerchi SVG: `transform`, `opacity` | **2500 ms** per ciclo, infinito [L, `getAnimations`] | `ease` (letto, valori.js) | tenere vivo lo schermo d'attesa | `valori/desktop-schermata-di-caricamento.json` |
| AE-02 | animazione continua di `opacity` e `scale` (elemento non identificato) | continuo | `opacity` e `scale` | **2000 ms**, infinito [L] | `ease` | – | stesso file |
| AE-03 | frecce di scorrimento (`arrow`) | continuo | tre frecce in basso a sinistra che si accendono in sequenza | **2000 ms** ciascuna, infinita, `linear` [L] | `linear` | indicare «scorri» | `foto/003`, `foto/005` (V: tre frecce con luminosità diversa) |
| AE-04 | grana animata (`noise-animation`) | continuo | trasformazione a salti sul fondo | **300 ms** `steps(5)`, infinita [L] | `steps(5)` | dare materia al fondo | valori.js |
| AE-05 | transizione di colore del testo | passaggio/fuoco | `color` | **800 ms** `cubic-bezier(0.24,0.34,0,1)` [L, valori.js] | esatta (L) | – | valori.js |
| AE-06 | etichetta del cursore «[ CLICK TO ENABLE SOUND ]» | clic su «Ask Aether» | testo che compare vicino ai cerchi e poi cambia | **966 ms visibili**, 27 fotogrammi ogni 37 ms, metà a 532 ms, nove decimi a 884 ms; ogni punto passa in 158 ms (mediana); sfuma 46%, salta 21%, coperto 33% [M, `video/m-02-ask`] | n/d | annunciare il suono | `foto/004`, `video/m-02-ask/tratto-1.jpg` |
| AE-07 | arrivo della pagina | caricamento | nessun cambiamento sopra la soglia nel video di 9,8 s (161 fotogrammi) [M, `video/m01-arrivo`] | – | – | – | `video/01-arrivo-desktop.mp4` |

I movimenti AE-01..AE-04 si muovono sotto la soglia di `movimento-visibile.mjs` (12 livelli di luminosità, 400 px): non compaiono come tratti nel video, ma esistono nel runtime.

## Effetti dichiarati dal sorgente e non osservati

| ID | Effetto | Evidenza nel sorgente | Stato |
|---|---|---|---|
| AE-10 | scena 3D di auricolari con modelli GLTF compressi (Draco, KTX2) e illuminazione HDR | `THREE.GLTFLoader`, `DRACOLoader`, `RGBELoader`, `.ktx2` in `app.js` (7,6 MB) | non osservato |
| AE-11 | scorrimento morbido con Lenis e animazioni legate allo scorrimento con GSAP ScrollTrigger, cinque sezioni (titoli «Sound Without Boundaries», «Unrivalled audio quality», «Crafted for pure clarity.», «Intuitive Controls», «Sub Alphatonic Power Core») | classe `lenis` sull'html, 96 citazioni `gsap`, 26 `scrollTrigger`; altezza documento 4500 px | non osservato (`lenis-stopped`: lo scorrimento è fermo; `scrollTo(0,900)` cambia `scrollY` ma non lo schermo) |
| AE-12 | shader personalizzati | 20 `ShaderMaterial` | non osservato |
| AE-13 | suono sincronizzato | `THREE.Audio`, mp3, pulsante «Mute Audio», «click to enable sound» | non provato |
| AE-14 | apertura del menu | modulo `menu` che fallisce all'avvio («reading 'canvas'») | non osservato (pulsante non cliccabile) |
| AE-15 | finestra «Ask Aether» (`modal-w`) | elementi `modal__content`, `modal__aether-w` | non aperta (`display: none` dopo il clic) |

## Interruzioni, uscite, ripetizioni, varianti
- **Movimento ridotto**: non provato (le animazioni lette sono comunque continue).
- **Telefono** (390x844): quattro cerchi di 340 px invece di sei da 500; restano grana, frecce e «Ask Aether» (`foto/008`); l'animazione `circlePulse` non compare tra le animazioni elencate al telefono (`getAnimations`: noise, arrow×3) [L].
- **Tastiera**: PageDown non muove la pagina (Lenis fermo).
- **Costo e controllo**: animazioni continue sempre attive; nessun comando per fermarle; `getAnimations()` = 6 al computer, 4 al telefono [M].
- **Ciclo di vita**: la schermata di riserva non ha uscita; non ho osservato un'uscita, un'inversione né una ripresa.

## Che cosa si porta al sistema [I]
- Nulla del movimento premiato: non osservato. Si porta il **caso negativo** (dipendenza dalla grafica senza ripiego) e la nota sui valori letti (800 ms con `cubic-bezier(.24,.34,0,1)` sul colore).
- Da rifare con WebGL: coreografia fra le cinque sezioni, rapporto fra scorrimento e scena, suono sincronizzato, interruzioni.

---

# Seconda visita con WebGL (13/12/2026)

Posto `lumo-webgl`. WebGL in software (ANGLE SwiftShader): **⚠ LENTO**: 2,2 fps a 1440x813, 5,1 fps a 800x450, 3,1 fps a 390x844 (misurati con `requestAnimationFrame` per 4 s). Tutte le durate dei video sono anche
della macchina: un fotogramma ogni 33 ms è il passo dello screencast, ma la pagina disegna ogni 200-500 ms. **M** misurato, **V** visto, **L** letto.

| ID | Effetto | Trigger | Bersagli e proprietà | Misura | Prova |
|---|---|---|---|---|---|
| AE-20 | caricatore che finisce e lascia la scena | caricamento | cerchi e grana, poi interfaccia e titolo | tempo di caricamento sotto i 10 s a 2 fps: classe `is-loaded` e `is-ready` presenti dopo circa 8 s [M]; tempo vero non misurabile | `foto/w01`, `w02` |
| AE-21 | forma d'onda a barre verticali sotto il titolo di ogni sezione | continuo | barre sottili che cambiano altezza | non misurato (sotto la soglia del video) [V] | `foto/w03`, `w04`, `w17` |
| AE-22 | frecce di scorrimento (2) in basso a sinistra, la seconda più chiara | continuo | opacità, posizione | `arrow` 2000 ms `linear` [L] | `foto/w02`, `w03` |
| AE-23 | traccia luminosa blu che si allunga con lo scorrimento | scorrimento, sezione 2 | arco con testa a punto, `foto/w05` e `w06`: l'arco si accorcia e la testa si sposta di circa 30 px in 1,5 s a 2 fps | stima [V] | `foto/w05`, `w06` |
| AE-24 | testi di sezione che cambiano e scene a richiami | scorrimento | titolo che sostituisce il titolo, linee sottili con punti, etichette in monospazio | solo foto per sezione, non la transizione [V] | `foto/w09`-`w11` |
| AE-25 | **menu a pannello di vetro**: apertura | clic sulla pillola MENU | la pillola cresce in un pannello con sfondo sfocato; voci che entrano sfalsate e sfocate (blur che si toglie), Preorder in basso | tratto 4 della zona 470,0 330x450: **721 ms visibili**, metà entro 269 ms, nove decimi entro 493 ms (per 5 fps: 3-4 fotogrammi) [M, ⚠ LENTO]; tempo CSS non letto | `video/w02-menu-apre-chiude-800x450.mp4`, `video/mw02-menu-zona/tratto-4.jpg` |
| AE-26 | menu: chiusura | clic su una voce | le voci si sfocano, il pannello si restringe nella pillola | tratto 5: **376 ms visibili** (12 fotogrammi), metà entro 169 ms, nove decimi entro 376 ms: l'uscita è visibilmente più breve dell'entrata (721 ms) a pari macchina [M] | `tratto-5.jpg` |
| AE-27 | «Ask Aether»: apertura | clic sulla pillola | pillola → riquadro con campo e suggerimento; classe `has-ai-open` sull'html | non misurata separatamente (si apre in uno scatto fra due fotogrammi) [V] | `foto/w16` |
| AE-28 | «Ask Aether»: chiusura | Escape | riquadro → pillola | zona 270,290 260x140: **239 ms visibili**, salta di colpo 98% (un solo passo di disegno fra prima e dopo) [M, ⚠ LENTO] | `video/mw03-ask/tratto-1.jpg` |
| AE-29 | rimbalzo dello scorrimento | rotella sintetica oltre la sezione 4 | `scrollY` sale a 2472-2730 e **torna a 2250** in 2-6 s | [M] | log di `scrollY` |
| AE-30 | scorrimento morbido (Lenis) | PageDown, rotella | `lenis-scrolling lenis-smooth` sull'html; PageDown muove ~760-960 px | senza una durata attendibile (2 fps) [L, M] | `foto/w05`, `w06` |

Interruzioni e inversioni: provate solo per Ask (apri → Escape → riapri) e per il menu (apri → clic su una voce). Il clic su «Power» ha chiuso il menu ma **non ha scorso** alla sezione. Movimento ridotto non provato.
Costo e controllo: nessun comando per fermare la scena; il suono ha un comando (Play/Mute) con l'etichetta che cambia.
Trasferimento (proposta, non decisione): il menu a pannello con le voci sfocate in sequenza è un candidato per un pannello del sito di LUMO; durata e uscita più brevi dell'entrata sono la misura accanto per il prodotto.
