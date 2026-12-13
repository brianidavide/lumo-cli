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
