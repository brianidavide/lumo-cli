# Progress: assignment 20, phase 1 (direction role)

## Round 1 (done)
- Rendered:
  - the status strip;
  - the benchmark section, with a judge selector;
  - numbered steps and command lists;
  - the models table;
  - the new section order and the nav.
- Measures and checks: see the `misure/` folder, the `confronta-scelta-2` folder and `ammesse-20.json`.
- Starting copy: `partenza/`.

## Round 2 (done; coordinator's decisions 1-7)
- Starting copy: `partenza-2/`.
- 1. Permissions: a short lead and the four modes (on the phone only the chosen mode shows). Below them, the limit in bold and a compact list of five items (`comandi--permessi`).
- 2. Data:
  - the `--provider` warning goes at the top;
  - the diagram gets a legend that reads without motion (solid = encrypted, dashed = in clear);
  - one line each for «stays on disk» and «goes to Lumo»;
  - session history and other providers sit in two collapsible details.
- 3. Benchmark on the phone: the per-task table, «how we measure» and the roadmap start closed. The work table is compact (no bars on the phone).
- 4. FAQ: 7 collapsible questions (3 existing + 4 placeholders). The footer is shorter: the project paragraph moved to `faq.update`.
- 5. The header is sticky, and the sticky scenes now sit below it.
- 6. Removed the old `.tabella-banco` CSS and JS and the «incarico 20» labels in the HTML.
- 7. `version` and `roadmap` are read from `benchmark.json`.
- Also, on the phone:
  - long blocks collapse behind a ▸ button (`[data-richiudi]`);
  - the models table doubles as the model selector (aria-pressed);
  - judge legend visually hidden;
  - section padding 24/32.
- Measures:
  - 390 with stand-in text: **9.82 screens** (`misure/giro2-390-stima.json`);
  - 390 with the raw placeholders: 10.11 (`giro2-390-segnaposto.json`);
  - prose paragraphs in a row: at most 1;
  - 1440: `giro2-1440-stima.json`;
  - 320 with every block open: no horizontal overflow.
- Motion: collapse open 399 ms, close 375 ms (`misure/m-compiti-apri-chiudi-2`). Suno's FAQ answers close in 366 ms.
- Checks:
  - `controlla-sorgenti`: in order;
  - `controlla-valori`: 0 values without a source;
  - `confronta-scelta-4`: identical apart from the declared differences (`ammesse-20-giro2.json`, which adds the sticky header's background).
- Catalog regenerated. The `richieste-testi.md` 21/12 section now holds 105 blocks.

## Next
- Judgment by the judge role.
- Owner watches the videos.
- Codex writes the texts, keeping to the requested lengths, or the page goes back above 10 screens.

## Last command
`close_page` 200003.

## Open problems
- The 390 margin is narrow: 9.82 screens with stand-in text.
- At 390×844 the first screen's file still falls below the fold.
- Collapsing content on the phone was my choice where the coordinator did not decide it: the first-session terminal and commands, the quota commands, Integrations and Zed. The owner should check it.

## Giro 3 (22/12/2026, incarico 25, ruolo direction)

Copia di partenza: `partenza-3/`. Fatto:
- scelta 1: sotto i 40rem la striscia va sotto la sessione (`.stato-progetto { order: 6 }`, attacco 7). A 390×844 il file README.md sta fra 767 e 814 px (`misure/giro3-390-d.json`).
- scelta 2: testata con «Sections» a ogni larghezza (le 9 sezioni), più Install e il benchmark fissi (`.testata__fisse`). `pagina.js` adatta la testata a una riga (`data-senza`: etichetta, install, codice, versione, nome, benchmark, capo). Prova in 24 lingue × 20 larghezze: `strumenti/testata-righe.mjs`, `misure/giro3-testata-righe-d.json/.txt`.
- scelta 3: storia (`.banco__storia`, `.storia`) da `benchmark.json` → history.
- scelta 4: «How we measure» aperto al telefono.
- scelta 5: posizione media e intestazione nascoste con un giudice solo.
- scelta 6: `.compiti__chiave` tolto.
- Menu misurato a 1440: `misure/m-menu-1440-g3/`, `video/m-menu-1440-g3.mp4`.
- controlla-valori: 0 senza fonte. controlla-sorgenti: in ordine, dopo aver usato `--larghezza-vista`.
- confronta-scelta: uscita 0 (`confronta-scelta-g3-b.txt`, `ammesse-25-giro3.json`).
- Catalogo: scheda «Testata»; scheda Benchmark aggiornata.

Esito testata-righe-d: 480 pagine, 0 guaste (una riga, niente sovrapposto, alta 72). Install e benchmark entrambi in vista da 900 px in ogni lingua; solo il benchmark da 480 a 640 e a 390 in 15 lingue su 24; nessuno dei due a 320-340. Pagine Chrome chiuse. Giro 3 consegnato; resta il giudizio.
Ultimo comando: testata-righe.mjs su `sito-prova-g3d`.
