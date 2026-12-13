# Incarico 10: aggiornare i testi del sito alla versione attuale (Codex, skill writer)

Seguito dell'incarico 06 (`design/incarichi/06-testi-codex.md`): stesse regole, stesso tono **sobrio** (`.swissknife/writer.json`, genere `sito`), stessa skill `writer` di swissknife in modo «from the product», per intero (brief, `questions` al ruolo `swissknife_writer`, `assemble`, `controlli.py --tone sobrio`, revisione con `swissknife_editor` e `applica.py`).

## Perché
I testi in `design/testi/en/` descrivono lumo-cli 0.4.0. Il sito deve descrivere la versione che si installa: la prossima release unica, che contiene tutto ciò che è oggi sul ramo `next`. La pagina intera (`design/percorso/`) ha già i posti per i testi mancanti, elencati in `design/percorso/richieste-testi.md` (le due tabelle: incarico 07 e incarico 09).

## Il prodotto, com'è adesso
Leggi i fatti **solo** dalla copia del ramo `next` in `/tmp/claude-1000/s/293156063793/scratchpad/ref-next/` (sola lettura): `README.md`, `docs/`, `src/` per verificare un fatto. Il `README.md` della cartella del progetto è vecchio: non usarlo. Le release pubblicate: `gh release list -R brianidavide/lumo-cli`.

Le novità rispetto alla 0.4.0 da coprire, ciascuna con la sua fonte nel README di `next`:
- chiave API come seconda modalità (il piano resta la modalità di partenza; crediti API, `login --with-api-key`);
- compattazione del contesto e `read_output`;
- regole di permesso in formato Claude Code (`allow`/`ask`/`deny`, tasto `s`), fiducia del progetto (`lumo-cli trust`), testo nascosto ripulito;
- sessioni: `-c`, nomi, ricerca, export, `--no-save`, strumenti di memoria;
- documenti office, più file per lettura, modifiche multiple, `fetch_url` locale;
- MCP: accesso OAuth (`mcp login`), comandi `mcp`, strumenti cercati su richiesta;
- correzione in corsa (Invio mentre Lumo lavora), Alt+Invio, Esc, Ctrl+V per le immagini, incollati lunghi ripiegati, titolo e campanello;
- `lumo-cli update`, `/sign`, `/feedback`.
Non serve un blocco per ognuna: scegli secondo i compiti T1-T12 di `design/progetto.md` e il registro di ciò che la pagina può affermare.

## Consegna (in `design/testi/en/`)
1. `site.md` aggiornato: tutti i blocchi delle due tabelle di `richieste-testi.md`, con gli stessi identificatori, e i blocchi esistenti corretti dove la versione nuova li rende falsi o incompleti (installazione, comandi, versione, FAQ).
2. `seo.json`, `llms.txt` coerenti con `site.md` (le FAQ uguali).
3. `brief.md` aggiornato con le fonti nuove.
4. `report.md`: conteggi di `controlli.py`, elenco di ciò che non ha fonte (vuoto), al massimo tre domande per il proprietario.

## Regole
Scrivi solo in `design/testi/en/`. Non toccare codice, README, `design/percorso/` o altri file. Niente git. Lavoro non interattivo: le domande vanno in `report.md`.
