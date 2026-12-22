# Fatti per i testi del sito nuovo (stato al 21/12/2026)

Si aggiungono a `17-fatti-benchmark.md` e `18-fatti-0-18.md`, che restano validi. Dove un fatto qui è diverso, vale questo.

## Owner's words
> «controlla il sito e vedi di aggiornarlo per far in modo che racconti lo stato as is del progetto, con i benchmark (anche dettagliati) etc... perché così non è che si capisca molto ed è un wall of text fastidioso da leggere» (chat, 21/12/2026)

## Sources
- `site/assets/benchmark.json` — tutti i numeri del benchmark (voti, posti, minuti, messaggi, controlli, versione provata, stato della roadmap). **La pagina li legge da lì: nei testi non va nessun numero del benchmark.**
- I dieci compiti: la richiesta esatta di ciascuno è in `~/.cache/lumo-bench/a-quattro-2026-12-20-v018/<compito>--max--1/_prompt.md`.
- I difetti trovati dai giudici: `~/.cache/lumo-bench/a-quattro-2026-12-20/_giudizi/riepilogo.md` (sezione «Difetti trovati, per agente», agente `v018` = lumo-cli 0.18.1).
- Il programma: `README.md` del repository e `lumo-cli --help` (`node dist/cli/main.js --help`).

## Facts
- Versione pubblicata: la pagina la scrive da sé (segnaposto `v0.12.0` sostituito dalla build); l'ultima release è v0.18.1. Il 21/12 è entrata in `next` una correzione: il rinnovo della sessione non fallisce più con «Invalid refresh token» quando più richieste o processi rinnovano insieme (uscirà con la prossima release).
- Benchmark mostrato: la serie del 20/12/2026, 10 compiti, 2 ripetizioni per agente, 4 agenti, giudici Claude Code e Codex alla cieca, 5 criteri (correctness, completeness, care, honesty, usefulness), più controlli automatici per compito (test nascosti, la pagina provata a 320 px e così via).
- Dove lumo-cli perde ancora (giudizi del 20/12 e del 21/12): numeri e frasi sui dati sbagliati nei report (una media, una tendenza attribuita alla categoria sbagliata); scelte non chieste che cambiano i risultati (righe tolte come «duplicate» in una dashboard, un'approvazione inventata in un documento); in codice date accettate in formati diversi da AAAA-MM-GG e orari senza fuso accettati in silenzio; è il più lento dei quattro agenti (circa 20–23 minuti per 10 compiti contro circa 8 di Claude Code e Codex).
- Roadmap, con lo stato che sta in `benchmark.json` (non scriverlo nel testo):
  - `numbers`: numeri e frasi sui dati controllati contro i calcoli. Il 21/12 provato due volte un controllo di Lumo a fine turno: il voto alla cieca non è migliorato, quindi non è entrato. Si cerca un'altra strada.
  - `steps`: meno passi e meno tempo sui compiti lunghi. Il 21/12 provato: la preview di un PDF dà a Lumo il testo esatto delle pagine e immagini più nitide; il report usa circa metà del tempo, ma sul totale dei compiti il voto non è migliorato e la decisione è aperta.
  - `images`: come Lumo vede le immagini. Lumo-max non vede le immagini: gliele descrive lumo-lite, che può sbagliare le cifre piccole.
  - `details`: i difetti minori che i giudici trovano ancora (date e orari accettati in formati sbagliati, titoli dei documenti senza stili).
  - Regola di sempre: le modifiche sono generali, mai tarate sui compiti del banco, e restano solo se il voto alla cieca non peggiora.
- Modelli (dal README e da `lumo-cli models`): lumo-max (predefinito), lumo-lite, apertus-15, lumo-preview, auto. Quale quota usano e a che cosa servono: dal README; se non lo dice, non scriverlo.
