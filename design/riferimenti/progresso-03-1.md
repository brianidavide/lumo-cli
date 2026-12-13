# Progresso incarico 03-1 (visita-1)

Posto Chrome: `lumo-visita-1`. Strumenti: Chrome MCP (`mcp__plugin_swissknife_chrome__*`), `movimento-visibile.mjs`, `valori.js`, `confronta-riferimenti.mjs --controlla`. Nessun `passo.mjs`, nessun altro browser, nessun agente. Schede chiuse a fine di ogni sito (resta solo `about:blank` del contesto).

| Riferimento | Stato | Cartella |
|---|---|---|
| Jesko Jets | FINITO: scheda (con giudizio e U1-U12), movimento, valori, foto, video, osservazioni verdi | `jesko-jets/` |
| Ottografie | FINITO: idem. Il sito blocca il telefono in verticale | `ottografie/` |
| Pentagram Archive | FINITO: idem. Senza JavaScript la pagina e vuota | `pentagram-archive/` |
| The Wildlife Society | FINITO: idem | `wildlife-society/` |

## Ultimo comando
`confronta-riferimenti.mjs --controlla wildlife-society/osservazioni.json` -> "Formato pulito" (uscita 0; stessa uscita per gli altri tre).

## Limiti dell'evidenza (comuni)
- Chrome MCP non ha rotella ne dito: lo scorrimento e stato guidato con `scrollTo` a velocita costante o con la freccia giu; il tocco emulato arriva come mouse. Rotella vera e dito: non provati.
- Fotogrammi al secondo, CPU e `performance_start_trace` non misurati; easing dei tween GSAP o di script non estratti (solo transizioni CSS di `valori.js`).
- Senza JavaScript, testo grande/zoom, rete lenta, tema scuro del sistema: non provati (tranne l'HTML ricevuto, letto con `fetch`).
- `valori.js`: la quota di "fondo" conta il colore sotto le immagini; il colore delle foto va visto nelle foto.
- I banner dei cookie (Pentagram, Wildlife) non sono stati ne accettati ne rifiutati.

## Problemi aperti per sito
- Jesko: easing GSAP, uscita dell'hover, chiusura del menu telefono, arrivo con movimento ridotto non registrati; globo WebGL non misurato.
- Ottografie: rotella e dito; telefono verticale non osservabile (blocco del sito); clic su Skip non misurato con certezza; Editorial/Celebrities non aperti.
- Pentagram: movimento ridotto, hover registrato, focus/Esc, condivisione e suggerimenti non provati; dialogo al telefono alla prima visita non visto.
- Wildlife: pagine interne non percorse; scene a scorrimento (cerchio, parole) solo descritte; chiusura del pannello donazioni e del menu telefono non misurate.
