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
