# Incarico 17: il benchmark a quattro e `keys add` nel sito (Codex, skill writer)

Il proprietario, 19/12/2026: «aggiorna il readme ed il sito con tutta questa parte di benchmarking che stiamo facendo, con speigazione del benchmar e risultati, così facciamo vedere che c'è una roadmap che stiamo seguendo per portare Lumo CLI ad essere dignitoso rispetto agli strumenti dei competitor più blasonati ed alla stessa Lumo Code messa a disposizione da Proton.»

Fatti, ognuno con la sua fonte: `design/incarichi/17-fatti-benchmark.md` (brief del README; vale anche per il sito). Non aggiungere fatti che lì non ci sono.

## Fase A: inglese (`design/testi/en/`)
Skill `writer` per intero, tono **sobrio** (salvato), modo «dal prodotto». Riscrivi o aggiungi solo questi blocchi di `site.md`:

1. `benchmark.title`: il titolo della sezione (oggi «Model benchmark»; ora confronta agenti, non modelli). Corto: sta anche nel menu (`nav.all`, `nav.sections` se c'è: aggiorna l'etichetta di `#benchmarktitle` lì, stesso testo).
2. `benchmark.caption`: una frase per i lettori di schermo su cosa confronta la tabella.
3. `benchmark.results`, in quest'ordine:
   - un paragrafo prima della tabella: che cosa si misura e come (stessa richiesta a ogni agente, cartella nuova, nessun limite; controlli automatici; giudizio alla cieca incrociato di due giudici, Claude Code e Codex, voti 0-10; tracce del ragionamento);
   - la tabella, **con queste colonne e questi numeri** (le intestazioni le scrivi tu, brevi; la seconda colonna è quella con le barre):

     | Agent | Blind grade (0–10) | Average place | Model and access |
     | --- | ---: | ---: | --- |
     | Claude Code 2.1.353 | 8.9 | 1.6 | Opus |
     | Codex CLI 0.179.0 | 8.4 | 2.4 | gpt-6.2-astra, effort high |
     | lumo-cli 0.17.2 | 8.1 | 2.5 | `lumo-max`, Lumo plan |
     | Lumo Code 0.6.10 (Proton) | 7.3 | 3.5 | `lumo-max`, Lumo API key |

   - uno o più paragrafi dopo la tabella: data e campione (19/12/2026, 10 compiti), come sono andate le versioni di lumo-cli (7.9 → 8.0 → 8.3 → 8.1), cosa trovano i giudici, i limiti della misura; l'ultimo paragrafo è il collegamento `[…](https://github.com/brianidavide/lumo-cli/blob/v0.12.0/README.md#benchmark)` (il README ha la sezione completa; la build mette l'ultima versione nei link ai tag).
4. `benchmark.roadmap.title` (nuovo): titolo breve della roadmap.
5. `benchmark.roadmap` (nuovo): uno o due paragrafi: cosa è già entrato (0.17.2, 0.18.0) e cosa viene dopo, **marcato come previsto**, con la regola: modifiche generali, mai tarate sui compiti, tenute solo se il giudizio alla cieca non peggiora. Dì in chiaro che lumo-cli è dietro Claude Code e Codex e davanti a Lumo Code su questi compiti; non presentarlo come una vittoria.
6. `quota.apikey`: il comando per salvare la chiave è ora `lumo-cli keys add` (chiede la chiave nascosta o la legge da un pipe; `lumo-cli keys forget` la toglie da questo computer); con la chiave la riga di stato mostra i crediti API spesi nella sessione e, quando Proton li dà, quelli rimasti o spesi nel mese; `lumo-cli status` li riporta. Fonte: la sezione «With an API key» copiata in fondo a `17-fatti-benchmark.md`. Il resto del blocco resta.

In `llms.txt` sostituisci la riga «Model benchmark» con una riga sul benchmark che punta a `README.md#benchmark`. In `seo.json` nulla, salvo che una descrizione citi il vecchio benchmark.

Lunghezza: la sezione oggi ha un paragrafo e una tabella; con la roadmap resta sotto le 350 parole in inglese.

## Fase B: le altre 23 lingue
Come l'incarico 16 (leggi il 14 e il 16 per intero): per ogni lingua assegnata riscrivi nella lingua **solo** i blocchi cambiati in fase A (e aggiungi i due nuovi), partendo dal nuovo inglese; porta la riga nuova di `llms.txt`; numeri della tabella identici (virgola decimale ammessa); nomi di prodotti, versioni e modelli non si traducono. In `report.md` aggiungi «Aggiornamento v0.18 (benchmark)».

## Regole
Scrivi solo nei file indicati dal comando di lancio. Nessun comando git. Lavoro non interattivo.
