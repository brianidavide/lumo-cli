# Incarico 15: testi del sito, novità da v0.12.1 a v0.16.1 (Codex, skill writer)

Seguito degli incarichi 10 e 12 (`design/incarichi/10-testi-aggiornati.md`, `12-testi-v012.md`): stesse regole, stesso tono **sobrio** (`.swissknife/writer.json`, genere `sito`), stessa skill `writer` per intero (brief, domande al ruolo `swissknife_writer`, `assemble`, `controlli.py --tone sobrio`, revisione con `swissknife_editor` e `applica.py`). Lavora sui file che hai consegnato in `design/testi/en/`, senza rifarli: cambia solo ciò che le novità sotto rendono falso o incompleto e aggiungi ciò che manca.

## Il prodotto, com'è adesso
L'ultima release è **v0.16.1** (15/12/2026). Leggi i fatti **solo** dalla copia del ramo `next` in `/tmp/claude-1000/s/707699099651/scratchpad/ref-next/` (sola lettura): `README.md` e `docs/` (`docs/plugin.md` per i plugin). Note delle release: `gh release view v0.16.1 -R brianidavide/lumo-cli` (e v0.12.1, v0.13.0, v0.14.0, v0.15.0, v0.16.0).

## Cose che oggi il sito dice e non sono più vere
- `permissions.*` (riga «Even in `yolo`, flagged actions require approval…» e «After untrusted outside content enters a session, `auto-edit` and `yolo` ask…»): dalla v0.12.1 **`yolo` non chiede niente**, nemmeno per le azioni a rischio (sono solo segnate nell'output). Chiedono ancora solo le regole `ask` scritte dall'utente e gli hook. Le azioni sempre confermate valgono in `ask` e `auto-edit`; dopo contenuti esterni chiede di nuovo `auto-edit`. Fonte: README, tabella delle modalità e paragrafo sotto.
- Tutto ciò che parla di un limite di passi o di round per richiesta: dalla v0.16.0 non c'è un limite fisso (guardie: chiamate ripetute, quota del piano ≤ 50, `--quota-reserve`; in interattivo chiede se continuare).

## Novità da coprire
Ciascuna con la sua fonte nel README di `next`:
- v0.12.1: output del terminale leggibile (a capo tra parole, ragionamento separato, Markdown e tabelle disegnate);
- v0.13.0: scrivere il messaggio successivo mentre Lumo risponde;
- v0.14.0: memoria di Lumo per ogni progetto (`~/.config/lumo-cli/projects/<p>/memory/`), note fino alla radice del repository, `CLAUDE.md`, `/init`; plugin installati in lumo-cli stesso (`lumo-cli plugin add`, marketplace, manifest `.lumo-plugin/`); i plugin di Claude Code restano spenti finché non li accendi;
- v0.15.0: i plugin installati da git si aggiornano da soli una volta al giorno;
- v0.16.0: Lumo lavora come Claude Code su ogni richiesta, non solo sul codice: metodo, ragionamento acceso di default, comandi in background, lista di cose da fare (`todo_write`), nessun limite fisso di passi; compiti lunghi che reggono risposte tagliate, memoria piena e immagini;
- v0.16.1: la sessione si salva a ogni passo (un crash non fa perdere il lavoro); una connessione caduta non chiude il compito (il passo si rifà per circa due minuti).
Scegli secondo i compiti T1-T12 di `design/progetto.md` e il registro di ciò che la pagina può affermare; non serve un blocco per ognuna. Preferisci correggere o allungare i blocchi che esistono. Aggiungi un blocco nuovo (identificatore nuovo) solo se una novità non ha un posto; al massimo tre, elencati in `report.md` con dove andrebbero (il design li collocherà).

## Versione
I testi restano scritti per **v0.12.0** dove nominano la versione e nei link ai tag (`blob/v0.12.0/…`, `--branch v0.12.0`): la build mette da sola l'ultima versione al posto di 0.12.0. Non cambiarli in 0.16.1. Il link per scaricare è già `releases/latest`: lascialo così.

## Consegna (in `design/testi/en/`)
`site.md`, `seo.json`, `llms.txt`, `brief.md`, `report.md` aggiornati. In `report.md`: i conteggi dei controlli, l'elenco di ciò che non ha fonte (vuoto), **l'elenco esatto degli identificatori di blocco cambiati o nuovi** (servirà per le traduzioni), i blocchi nuovi con il posto proposto, al massimo tre domande.

## Regole
Scrivi solo in `design/testi/en/`. Non toccare codice, README, `design/percorso/` o altri file. Nessun comando git, nemmeno di sola lettura. Lavoro non interattivo: le domande vanno in `report.md`.
