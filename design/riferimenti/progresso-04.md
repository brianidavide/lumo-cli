# Progresso incarico 04 (seconda visita con WebGL, posto lumo-webgl)

Avvio: 2026-12-13. Chrome MCP, isolatedContext lumo-webgl. WebGL verificato: webgl2 e webgl non nulli, renderer ANGLE SwiftShader (Vulkan 1.3), Chrome/158, navigator.webdriver false.

| Riferimento | Stato | Note |
|---|---|---|
| aether-1 | finito: scheda e movimento con sezione «Seconda visita con WebGL», osservazioni.json corretto e controllato, foto w01-w19, video w01-w03 con misure, valori w-*, audio (silenzio) | ⚠ LENTO 2,2 fps a 1440, 5,1 a 800, 3,1 telefono; sezione Power non raggiunta; corpo degli auricolari non riconosciuto; suono in silenzio |
| the-spark | finito: racconto visto fino alla scena 6 e al finale (foto w01-w22, video w01-w02 + fogli, valori, audio silenzio), scheda e movimento aggiornati, osservazioni.json controllato | ⚠ LENTO 2,5-3,1 fps; pressione sintetica; scorrimento con scrollTop del contenitore interno (la rotellina sintetica non basta); scena di lotta non vista; suono silenzio |
| bruno-simon | finito: scheda, movimento, giudizio con sezione «Seconda visita con WebGL», osservazioni.json aggiornato e controllato, foto w01-w15, video w01-w02 + misure, valori | ⚠ LENTO 0,7-1,4 fps: guida non valutabile; clic Chrome MCP scade, usati click() da script e Invio vero; suono, tocco vero, Behind the scene, circuito non visti |
| follow-art | finito: scheda, movimento, giudizio con sezione «Seconda visita con WebGL», osservazioni.json aggiornato e controllato, foto w01-w10, video w01-w05 + misure, valori | 9,9 fps (desktop) e 26,9 (telefono); velo e 404 della prima visita non riprodotti; rotellina e tocco veri non provati; menu telefono non rifatto |
| dich-fashion | finito: scheda, movimento, giudizio con sezione «Seconda visita con WebGL», osservazioni.json aggiornato e controllato, foto w01-w10, video w01-w02 + misure, valori, audio (silenzio) | ⚠ LENTO 1,9-3,8 fps; gesti sintetici (click Chrome MCP scade); tendina misurata ma tratti non attribuiti; /oraniths, /anturax, gallery, piè di pagina, 404 non rifatti |

## Chiusura (13/12/2026)
- Tutti e cinque i riferimenti consegnati; ogni `osservazioni.json` passa `confronta-riferimenti.mjs --controlla` («Formato pulito»). Ultimo comando: controllo di dich-fashion.
- Schede Chrome del posto lumo-webgl chiuse con `close_page` a fine di ciascun sito (resta solo `about:blank` 100001, non mio).
- Limiti comuni: SwiftShader (0,7-26,9 fps secondo il sito, vedi per sito); `click`/`hover` di Chrome MCP scadono quando il frame rate è sotto i 3 fps (usati eventi sintetici da `evaluate_script`, dichiarato per sito); nessun suono in nessun sito (registrazioni in silenzio); rotellina vera, pressione vera e tocco vero non disponibili.
- Scoperte di metodo: The Spark scorre su `div.scroll-container` interno (la finestra ha `overflow: hidden`); FOLLOW.ART scorre su `.scrollable__area`; Bruno Simon e Aether 1 pesano sulla scena più che sui pixel.
- Problemi aperti: sezione «Power» di Aether 1 mai raggiunta (rimbalzo oltre la sezione 4 con la rotellina sintetica); scena di lotta di The Spark non vista; guida di Bruno Simon non valutabile come sensazione; menu del telefono di FOLLOW.ART non rifatto; pagine /oraniths, /anturax, gallery e 404 di DICH non rifatte con WebGL.
