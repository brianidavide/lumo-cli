# Incarico 07: l'idea e la direzione resa, con il suo sistema e il catalogo

- **Attività**: «Idea e direzione resa in movimento sulla base estetica e sulla visione del proprietario, con il suo catalogo» (ruolo design-direction). **Una** direzione: il proprietario non ne ha chieste di più.
- **Skill**: `/home/dev/.claude/plugins/cache/swissknife/swissknife/0.56.2/skills/design-system-generator`. Leggi per intero `references/direzione.md` (§1-§5), `references/movimento.md`, `references/catalogo.md` (per il catalogo della direzione), `references/presidi.md`, e in `references/browser.md` la parte «Il prodotto». Strumenti: `controlla-valori.mjs`, `controlla-sorgenti.mjs`, `movimento-visibile.mjs`, `sequenza.mjs`, `cancello.mjs` (solo per comporre, senza `--apri`).
- **Browser**: Chrome MCP, ogni scheda con `new_page` e `isolatedContext: "lumo-direzione"`. Questo Chrome **non ha WebGL** (RSNNC/swissknife#85): se la direzione lo usasse non potresti provarla; in ogni caso la pagina deve reggere senza.
- **Server locale**: servi la cartella con `lib/servi.mjs` della skill o con `python3 -m http.server` su una porta libera, in primo piano dentro i tuoi comandi; nessun processo lasciato acceso alla fine.

## Materiale (in `/workspace/LUMO CLI/design/`)
- `progetto.md`: il prodotto, le persone, i compiti T1-T12, i vincoli, §16 (SEO, GEO, Open Graph, lingue).
- `decisioni-proprietario.md`: le decisioni del proprietario, con le sue parole. In particolare: testi di Codex (punto 4), 24 lingue UE (punto 5), tono sobrio (punto 6), marchio (punto 2).
- `visione.json`: la visione del proprietario.
- `confronto.md`, `confronto.json`, `base.json`: confronto dei 16 riferimenti e base estetica misurata. Le schede sono in `riferimenti/<nome>/` (foto, video, valori), per guardare i riferimenti più forti accanto a ciò che rendi.
- `testi/en/site.md` e `testi/en/seo.json`: **i testi veri, scritti da Codex. Usali così come sono**, senza riscriverli né accorciarli. Se l'impaginazione chiede un testo diverso (più corto, un'etichetta che manca), non inventarlo: scrivilo in `direzione/richieste-testi.md` con il blocco e il motivo, e usa per ora il testo che c'è.
- Il prodotto al lavoro: lumo-cli è un'interfaccia da terminale. Il suo aspetto vero è in `src/cli/screen.ts` (banner, riga di stato) e nel README; una schermata reale di una sessione è in `/tmp/claude-1000/s/293156063793/scratchpad/lumo-cli-ui.png`. Puoi registrare una sessione vera solo senza consumare la quota del proprietario: usa testo e comportamenti reali documentati, non inventati.

## Vincoli da rispettare nella resa
- Pagina statica per GitHub Pages; nessun servizio esterno a runtime (niente font o script da CDN, niente tracciamento): caratteri ospitati nel sito, con licenza libera, che coprano latino con tutti i diacritici delle lingue UE (anche ħ ġ ż del maltese, ș ț del romeno), greco e cirillico.
- Testi lunghi (tedesco, finlandese, ungherese) e un selettore della lingua: la direzione deve mostrare dove sta e reggere almeno una prova con un testo tedesco o finlandese di lunghezza realistica (puoi allungare l'inglese del 35% con un segnaposto marcato `[de]` per la sola prova).
- Movimento ridotto, senza JavaScript, tastiera, testo grande: ripieghi, non esclusioni.

## Consegna (in `/workspace/LUMO CLI/design/direzione/`)
- `idea.md`: l'idea in una frase, il criterio di ambizione (§1), i tratti comuni adottati, le peculiarità provate e la decisione su ciascuna, i conflitti fra visione e ricerca, i tre abbozzi interni e perché hai scelto quello.
- `tokens.css` (un solo file dei token, nomi per ruolo), i componenti, `index.html` (il primo schermo vero, computer e telefono, e lo schermo basso 1366×768), `catalogo.html` (il catalogo vivo della direzione).
- Le prove: foto alle tre misure, arrivo e almeno un gesto registrati nei due versi e misurati con `movimento-visibile.mjs`, video per il proprietario, `controlla-valori.mjs` e `controlla-sorgenti.mjs` verdi.
- La pagina per il proprietario composta con `cancello.mjs` (senza aprirla: la mostra chi coordina).

## Regole
Progresso in `direzione/progresso.md`. Lavora solo in `design/direzione/`. Niente cancellazioni fuori dalla tua cartella, niente git, niente comandi in background, nessun altro agente, nessuna finestra sullo schermo dell'utente. Un giro (150 minuti): se non basta, consegna ciò che c'è con ciò che manca scritto. Rispondi con un riassunto di 10 righe.
