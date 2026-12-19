# Incarico 04: seconda visita dei riferimenti 3D, con WebGL

- **Attività**: «Visita interattiva, percorsi, gesti e stati» e «Inventario e analisi dettagliata di effetti e animazioni» (ruolo design-visual), come completamento.
- **Skill**: `/home/dev/.claude/plugins/cache/swissknife/swissknife/0.56.2/skills/design-system-generator`; `references/riferimenti.md`, `references/movimento.md`, `references/browser.md` (in particolare gli avvisi `⚠ LENTO`).
- **Perché**: nella prima visita il Chrome non aveva WebGL (`getContext` nullo, RSNNC/swissknife#85), e cinque riferimenti sono rimasti bloccati o in parte non visti. Ora il Chrome del tuo posto ha WebGL in software (SwiftShader): **verificalo per primo** nella pagina con `evaluate_script` (`document.createElement('canvas').getContext('webgl2')` non nullo). Se è nullo, fermati e consegna subito dicendolo.
- **Browser**: Chrome MCP, ogni scheda con `new_page` e `isolatedContext: "lumo-webgl"`. Chiudi le tue schede alla fine.
- **Progetto**: `/workspace/LUMO CLI/design/progetto.md`, `/workspace/LUMO CLI/design/categorie.md` §3 e §7.

## Riferimenti e che cosa manca (leggi prima la scheda esistente e il progresso di chi li ha visitati)
1. **Aether 1** — https://www.aether1.ai/ — cartella `riferimenti/aether-1/`; progresso `riferimenti/progresso-03-2.md`. Mancano: la scena 3D, lo scorrimento, il menu, il movimento.
2. **The Spark** — https://spark.thedigitalpanda.com/ — `riferimenti/the-spark/`; `progresso-03-2.md`. Il racconto oltre il capitolo 01.
3. **Bruno's Portfolio** — https://bruno-simon.com/ — `riferimenti/bruno-simon/`; `progresso-03-3.md`. Tutta la visita: la scheda attuale usa solo fonti indirette.
4. **FOLLOW.ART** — https://follow.art/ — `riferimenti/follow-art/`; `progresso-03-3.md`. L'introduzione WebGL della home, il velo di caricamento senza forzature, la home che si apriva come 404.
5. **DICH™ Fashion** — https://dich-fashion.webflow.io/ — `riferimenti/dich-fashion/`; `progresso-03-3.md`. Solo gli oggetti 3D di Spline.

## Cosa consegnare
Completa le cartelle esistenti, senza cancellare ciò che c'è: aggiungi le osservazioni nuove a `scheda.md` e `movimento.md` in una sezione «Seconda visita con WebGL (13/12/2026)», con foto, video e valori nuovi, e correggi `osservazioni.json` dove la prima visita era bloccata (`confronta-riferimenti.mjs --controlla` pulito). Misura i fotogrammi al secondo dove c'è una scena (`sequenza.mjs --fluidita` o la misura che `browser.md` indica) e dichiara `⚠ LENTO` se il software non regge: ciò che si vede lento in SwiftShader non è il ritmo del sito sulla macchina di un utente.

## Regole
Progresso in `/workspace/LUMO CLI/design/riferimenti/progresso-04.md`, aggiornato a ogni riferimento. Solo le cinque cartelle e il progresso. Niente cancellazioni, niente git, niente comandi in background, nessun altro agente. Un giro al massimo. Rispondi con un riassunto di 10 righe.
