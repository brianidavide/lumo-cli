# Movimento: Bruno's Portfolio

**Nessun movimento è stato visto.** La scena 3D non parte in questo Chrome (WebGL e WebGPU assenti, vedi `scheda.md` §1), quindi nessuna registrazione con `screencast_start` è stata fatta: sarebbe un video di un fondo fermo. Per questo `movimento-visibile.mjs` non è stato lanciato. Quanto segue viene dal CSS dell'interfaccia in HTML (`fonte/index.css`, 45.749 caratteri letti dal foglio `assets/index-BM1b7eY0.css`) ed è **lettura del codice, non misura del reso**: non dice cosa si vede, né se la transizione viene mai innescata.

## Transizioni e animazioni dichiarate nel CSS dell'interfaccia
| ID | Dichiarazione CSS (letta) | Occorrenze | Note |
|---|---|---|---|
| B-CSS-1 | `transition: opacity 0.15s` | 7 | comparsa e sparizione rapide di elementi dell'interfaccia (bersaglio non verificato) |
| B-CSS-2 | `transition: opacity 0.3s` | 5 | idem, più lente |
| B-CSS-3 | `transition: transform 0.15s` e `transform 0.15s 0.15s` | 3 + 2 | spostamento in due tempi (secondo con ritardo 0,15 s); variabile `--hover-translate: 4px` (spostamento al passaggio, 4 px) |
| B-CSS-4 | `transition: opacity 0.3s 0.3s` | 1 | dissolvenza ritardata, segue un'altra |
| B-CSS-5 | `transition: transform 0.6s cubic-bezier(0.4, 1.6, 0.65, 1)` | 1 | curva con superamento (ordinata massima 1,6) |
| B-CSS-6 | `transition-duration: 0.45s` con `cubic-bezier(0.42, 0, 0.47, -0.55)` | 1 | curva con ordinata negativa: parte indietreggiando |
| B-CSS-7 | `transition-timing-function: cubic-bezier(0.49, 2.2, 0.53, 0.75)` | 1 | forte superamento (2,2), poi rientro |
| B-CSS-8 | `transition: transform 0.3s cubic-bezier(0.65, -1, 0.45, 1)` | 1 | rincula di -1 prima di partire |
| B-CSS-9 | `@keyframes map-player-animation`: scala 1, 1,2, 1, 1,2, 1 a 0/20/40/60/80% | 1 | `animation: 1s ease 0.5s 1`; è l'indicatore del giocatore sulla mappa (`ui/map/player.webp`, 80x80), due pulsazioni dopo 0,5 s di attesa |
| B-CSS-10 | `transition: opacity 0.1s`; `transition: 0.15s` | 1 + 1 | |

Tutti i campi della scheda di `movimento.md` che riguardano trigger effettivo, bersagli, durata visibile, uscita, interruzione, varianti al telefono e movimento ridotto: **non provati**. L'esistenza di `@media (prefers-reduced-motion)` nel CSS: non cercata in modo specifico; nell'elenco dei `@media` letto compaiono solo larghezza, altezza e orientamento (nessuna voce di movimento ridotto fra quelle stampate).

## Dentro la scena (3D)
Guida dell'auto, camera, fisica (Rapier, dal testo «Behind the scene»), erba, acqua, lanterne, luce: **non osservati**. Dalla foto di condivisione (statica, ufficiale) si vede soltanto che la scena ha ombre e luce calda; nessun inferire di movimento.

## Cosa mancava per una misura
Una pagina con contesto WebGL o WebGPU. Per la prossima visita: gesti da registrare (arrivo con caricamento, apertura e chiusura del menu, apertura e chiusura della mappa con M, finestra delle opzioni, cambio di qualità, comparsa dei dialoghi dei sussurri) nei due versi, ciascuno misurato con `movimento-visibile.mjs` e le curve lette da `document.getAnimations()`.

---

# Seconda visita con WebGL (13/12/2026)

Posto `lumo-webgl`, WebGL in software. **⚠ LENTO: 0,7 fps a 1440x813, 1,1 fps a 800x450, 1,4 fps a 390x844** [M]. Il gioco 3D è irrimediabilmente rallentato; l'interfaccia in HTML (menu, tendina) è animata dal CSS e i suoi tempi sono attendibili. **M** misurato, **V** visto, **L** letto.

| ID | Effetto | Trigger | Bersagli e proprietà | Misura | Prova |
|---|---|---|---|---|---|
| B-20 | **anello di luce che si allarga e rivela il mondo** | caricamento | cerchio bianco con alone; maschera circolare sull'isola; resto della scena sotto la griglia | solo foto (1440: anello a diametro 615 px senza mondo; 800: anello con mondo); la durata non è misurabile a 1 fps [V] | `foto/w01`, `w02`, `w03` |
| B-21 | lucciole blu, griglia di croci | continuo | punti luminosi, pavimento | [V] | `foto/w02`, `w03` |
| B-22 | titolo della scheda animato con emoji | continuo | `document.title` («Bruno 🚗 🌳 …») | [L] | snapshot |
| B-23 | partenza | Invio (vero) | `input-filter-intro` → `input-filter-wandering`, pulsanti in alto a destra, fulmine | [L+V] ma tempo non misurato | `foto/w05` |
| B-24 | guida: l'auto avanza | tasti sintetici 10 s | auto, camera che segue, luce che cambia | un passo ogni circa secondo (1 fps); distanza percorsa: dalla piazza alle lettere in 10 s [V] | `foto/w06` |
| B-25 | ciclo di luce | tempo | colore di tutto: viola-blu → arancio in circa 2 min di orologio | stima visiva [V] | `foto/w06` → `w08` |
| B-26 | notifica «Server connected» | connessione | targa nera con testo verde, in alto al centro; resta | 60+ s visibile a 1 fps [V] | `foto/w06`-`w12` |
| B-27 | **apertura del menu** | clic sul pulsante | pannello con illustrazione 3D a sinistra, pagina a destra | non registrata a pari condizioni (la prima apertura è avvenuta fra due fotogrammi del gioco); stato aperto in `foto/w07` [V] | `foto/w07` |
| B-28 | **cambio pagina del menu** | clic su un'icona | illustrazione 3D diversa a ogni pagina (isola, tastiera+joystick, fontana, paddock, fiore-guglia); titolo e contenuto cambiano | [V] a ogni passo, **tempo non misurato** | `foto/w07`-`w12` |
| B-29 | **chiusura del menu** | clic sulla X | il pannello si dissolve; la scena resta | **283 ms visibili** (8 fotogrammi ogni 34 ms), metà entro 67 ms, nove decimi entro 233 ms, ogni punto passa in 150 ms (mediana), sfuma 80% e salta 17% [M, `video/mw02-menu-mappa/tratto-2.jpg`, zona 67,22 710x365]; da CSS 300 ms `ease` su `opacity` e 150 ms `ease` su `transform` [M, `getAnimations`] | `video/w02-menu-chiude-mappa-800x450.mp4` |
| B-30 | **apertura della mappa** | clic sul pulsante mappa | riquadro con mappa illustrata; `input-filter-modal` | stato aperto in `foto/w13`; la tendina non è misurabile (un solo fotogramma di cambio per il peso del gioco) [V] | `foto/w13`, `video/mw02-menu-mappa/` |
| B-31 | animazione con superamento sul pannello | apertura | `transform` 600 ms `cubic-bezier(0.4, 1.6, 0.65, 1)` | [M, runtime] | `valori/w-800x450-mappa-aperta.json` |
| B-32 | sovrapposizione notifica / icone del menu a 800x450 | menu aperto | la targa verde copre le prime icone | [V] | `foto/w07`-`w12` |

Interruzioni e varianti: la chiusura del menu e la mappa sono state fatte una dopo l'altra (menu → chiusura → mappa); l'interruzione a metà e la chiusura con Esc o con M non sono state provate. Movimento ridotto: non provato. Costo: 0,7-1,4 fps; l'interfaccia in HTML continua a rispondere ma un `click` di Chrome MCP scade sugli elementi. Suono: non registrato.
Trasferimento (proposta): la tendina con illustrazione che cambia a ogni pagina è un candidato per un pannello dei comandi di LUMO; la chiusura in 283 ms visibili e 300 ms CSS è la misura accanto per il prodotto.
