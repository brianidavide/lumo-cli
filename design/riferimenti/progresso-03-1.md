# Progresso incarico 03-1 (visita-1)

Posto Chrome: `lumo-visita-1`. Strumenti: Chrome MCP, `movimento-visibile.mjs`, `valori.js`, `confronta-riferimenti.mjs --controlla`.

| Riferimento | Stato | Cartella |
|---|---|---|
| Jesko Jets | FINITO (scheda, movimento, valori, foto, video, osservazioni verdi) | `jesko-jets/` |
| Ottografie | FINITO (scheda, movimento, valori, foto, video, osservazioni verdi). Telefono verticale bloccato dal sito | `ottografie/` |
| Pentagram Archive | FINITO (scheda, movimento, valori, foto, video, osservazioni verdi). Senza JS pagina vuota | `pentagram-archive/` |
| The Wildlife Society | da fare | `wildlife-society/` |

## Ultimo comando
`confronta-riferimenti.mjs --controlla jesko-jets/osservazioni.json` → «Formato pulito».

## Problemi aperti
- Pentagram: movimento ridotto, hover registrato, focus/Esc non provati; banner cookie non toccato.
- Ottografie: rotella e dito non provabili; telefono verticale non osservabile (blocco del sito); clic su Skip non misurato; Editorial/Celebrities non aperti.
- Jesko: easing dei tween GSAP non estratti; senza JS, testo grande, rete lenta, tocco vero non provati.
