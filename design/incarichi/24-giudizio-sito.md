# Incarico 24 — Giudizio del sito nuovo (ruolo judge)

Data: 22/12/2026. Skill: /home/dev/.claude/plugins/cache/swissknife/swissknife/0.56.2/skills/design-system-generator (`references/giudizio.md` per intero: scheda di giudizio, pagina intera, secondo sguardo, riassunto per il proprietario). Non hai reso né costruito nulla di questo lavoro.

## Che cosa si giudica
Il sito costruito in `site/` (servilo in locale, sola lettura), nelle 24 lingue, dopo la ristrutturazione del 21/12 (incarichi 19–23).
- La richiesta del proprietario e la struttura decisa: `design/incarichi/20-struttura-sito.md` (§«Perché» e «Che cosa cambia»).
- Il sito di prima e i suoi 12 problemi: `design/revisione-2026-12-21/revisione.md` (foto in `foto/`). Domanda centrale: **ciascuno dei 12 problemi è risolto?** E la pagina racconta in modo comprensibile lo stato del progetto e il benchmark, senza muro di testo?
- Termine di confronto dell'aspetto: la direzione approvata dal proprietario (`design/decisioni-proprietario.md` §7–8; `design/direzione/`), e i riferimenti più forti del progetto (`design/confronto.md`, `design/riferimenti/`).
- Note di chi ha reso e costruito: `design/revisione-2026-12-21/resa/progresso.md`, `design/revisione-2026-12-21/costruzione/progresso.md` (con i difetti che dichiarano non risolti).

## Come
Chrome MCP (posto nel prompt): en e it per intero, più de, el, hu, pl sui punti a rischio, a 1440×900 (mouse, tastiera), 390×844 e 320 (tocco). Giudica a coppie con `affianca.mjs` contro la direzione scelta e contro le foto di prima. Guarda i video dei movimenti in `design/revisione-2026-12-21/resa/video/` e `costruzione/video/`.

Consegna in `design/revisione-2026-12-21/giudizio/`: `giudizio.md` (scheda, problema per problema: risolto / in parte / no, con foto), «Difetti da correggere prima di pubblicare» (in ordine di peso, al massimo 10, con prova) e «Scelte per il proprietario» (cose che solo lui può decidere, ciascuna con le alternative), e `riassunto.md` per il proprietario (breve, in italiano semplice). `progresso.md` aggiornato a ogni unità. Non correggere nulla, nessun comando git, non pubblicare, non creare altri agenti.
