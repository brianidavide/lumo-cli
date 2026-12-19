# Incarico 09: la pagina intera nella direzione approvata

- **Decisione del proprietario** (13/12/2026, `decisioni-proprietario.md` punto 7): «approva la direzione, poi correggi i problemi del telefono». La direzione «La pagina ti chiede il permesso» è approvata.
- **Attività**: `references/direzione.md` §6, punti 0 e 1 (ruolo design-direction): l'elenco di ciò che la pagina dice, poi la pagina intera resa nella direzione scelta. I punti 2-4 (completamento, giudizio, proprietario) vengono dopo, con altri ruoli.
- **Skill**: `/home/dev/.claude/plugins/cache/swissknife/swissknife/0.56.2/skills/design-system-generator`. Leggi per intero `references/direzione.md` §6, `references/movimento.md`, `references/catalogo.md`, `references/presidi.md`, `references/giudizio.md` parte D, e in `references/browser.md` «Il prodotto». Strumenti: `confronta-scelta.mjs`, `controlla-valori.mjs`, `controlla-sorgenti.mjs`, `movimento-visibile.mjs`, `sequenza.mjs`. Playwright, dove serve a uno strumento: `PLAYWRIGHT=/workspace/test-playwright/node_modules/playwright/index.mjs`.
- **Browser**: Chrome MCP, schede con `new_page` e `isolatedContext: "lumo-direzione"`; mouse e tastiera al computer, tocco al telefono. Senza WebGL.

## Ciò che resta fermo
`design/direzione/` è la scelta del proprietario: **non si modifica**. Lavora su una copia in `design/percorso/` (token, componenti, catalogo compresi) e misura ogni passo contro `direzione/` con `confronta-scelta.mjs`, dichiarando le differenze volute.

## Per primi: i difetti noti del primo schermo (`giudizio/riassunto.md`, `giudizio/scheda.md`)
1. **Telefono, chiesti dal proprietario**: a 390×844 la domanda di permesso deve stare nel primo schermo; i tasti y, n, a, f grandi per il dito (almeno 44×44 px di area di tocco); una navigazione al telefono (un menu) che oggi manca.
2. Gli altri: il riquadro che salta di 11-31 px alla risposta (comparsa di ↻); il comando npm tagliato a 1024 e non scorribile da tastiera; la riga dei comandi della sessione tagliata a 1366×640.
Nient'altro del primo schermo cambia, se non in meglio.

## Poi: la pagina intera
- Punto 0: `percorso/CONTENUTI.md` da `progetto.md` (e da `decisioni-proprietario.md`), una riga per voce con il tratto della pagina in cui sta o «lasciata fuori» con chi l'ha deciso. Il prodotto di oggi è nel README del repository (`/workspace/LUMO CLI/README.md`, ramo main su GitHub, versione 0.7.0: ora ha anche modalità chiave API, regole di permesso e fiducia del progetto, compattazione a passi). Le voci incerte vanno in `percorso/domande.md` per il proprietario, non inventate.
- Punto 1: sotto il primo schermo, fino al piede, nello stesso mondo e con lo stesso linguaggio di movimento; ogni tratto fa capire, provare o decidere qualcosa (installazione, modalità e permessi, dati, integrazioni, modelli e quota, benchmark, domande, piede). Guarda prima gli scorrimenti dei riferimenti più forti (Suno, Tailscale, Pixis: `riferimenti/<nome>/video`).
- **Testi**: quelli di Codex in `testi/en/site.md`, così come sono. Se un tratto chiede un testo che non c'è o diverso, non inventarlo: scrivilo in `percorso/richieste-testi.md` (blocco, motivo, lunghezza) e usa per ora il testo esistente o un segnaposto marcato `[testo da Codex]`. I testi delle 24 lingue vengono dopo.
- Il sistema cresce con la pagina: valori nuovi solo nel file dei token, pezzi che tornano come componenti, catalogo aggiornato; `controlla-sorgenti.mjs` e `controlla-valori.mjs` verdi.

## Consegna (in `design/percorso/`)
La pagina, i token, i componenti, il catalogo, `CONTENUTI.md`, il piano per tratto (`piano.md`: che cosa è dentro l'idea, che cosa si muove e perché, la fonte), le prove (foto a 1440, 1024, 1366×640, 390×844; arrivo, scorrimento e gesti registrati e misurati alle due misure, accanto ai riferimenti), le misure di `confronta-scelta.mjs`, l'elenco di ciò che lasci da completare a chi costruisce.

## Regole
Progresso in `percorso/progresso.md`. Scrivi solo in `design/percorso/`. Niente git, niente comandi in background, nessun altro agente, nessuna finestra sullo schermo dell'utente. Un giro (150 minuti): se non basta, consegna ciò che c'è con ciò che manca scritto. Rispondi con un riassunto di 10 righe.
