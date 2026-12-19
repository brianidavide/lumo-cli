# Incarico 08: giudizio della direzione resa

- **Attività**: giudizio a coppie della direzione resa, del suo catalogo e delle fonti dei valori, accanto ai riferimenti più forti (ruolo design-judge). Non l'hai resa tu.
- **Skill**: `/home/dev/.claude/plugins/cache/swissknife/swissknife/0.56.2/skills/design-system-generator`. Leggi per intero `references/giudizio.md` e `references/direzione.md` §5. Strumenti: `affianca.mjs`, `movimento-visibile.mjs`, `controlla-valori.mjs`, `controlla-sorgenti.mjs`, `cancello.mjs` (per aggiungere il riassunto del giudizio, senza `--apri`).
- **Browser**: Chrome MCP, schede con `new_page` e `isolatedContext: "lumo-direzione"`; prova la direzione con l'input di ogni misura (mouse e tastiera al computer, tocco al telefono). Senza WebGL.

## Materiale (in `/workspace/LUMO CLI/design/`)
- La direzione: `direzione/` (`idea.md`, `index.html`, `catalogo.html`, `tokens.css`, `prove/`, `richieste-testi.md`, `progresso.md`), con la pagina per il proprietario in `direzione/cancello/`.
- I riferimenti: `riferimenti/<nome>/` (foto, video, valori, schede), `confronto.md`, `base.json`, `campione.md`.
- Il progetto e i compiti: `progetto.md` (T1-T12, §16), `decisioni-proprietario.md`, `visione.json`.

## Consegna (in `design/giudizio/`)
- La scheda di giudizio e i giudizi a coppie come chiede `giudizio.md`, con i fogli affiancati e le misure.
- Il riassunto per il proprietario: che cosa regge, che cosa no, che cosa va corretto prima o dopo la sua scelta, con le prove. Inseriscilo nella pagina del cancello con `cancello.mjs` (senza aprirla).

## Regole
Progresso in `giudizio/progresso.md`. Scrivi solo in `design/giudizio/` e, tramite `cancello.mjs`, nella pagina del cancello. Non correggere la direzione. Niente git, niente comandi in background, nessun altro agente. Rispondi con un riassunto di 10 righe.
