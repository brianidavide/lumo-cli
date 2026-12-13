# Domande per il proprietario (dalla pagina intera, incarico 09)

Voci su cui i documenti sono vecchi, incerti o in contrasto con il prodotto di oggi. La pagina non le inventa: per ora usa i
testi di Codex (scritti su 0.4.0) e segnaposto marcati.

1. **Versione del sito: 0.4.0 o 0.7.0?** Il ramo `main` su GitHub è alla 0.7.0 (package.json). Rispetto ai testi di Codex e alla
   direzione approvata, il README di oggi aggiunge: la modalità con chiave API (crediti API, `login --with-api-key`, `--auth
   api-key`), le regole di permesso salvate (`allow`, `ask`, `deny`) con il tasto `s` alla domanda di permesso, la fiducia del
   progetto (`lumo-cli trust`), la pulizia del testo nascosto, la compattazione a passi all'85%, `read_output`, le conversazioni in
   chiaro dette nel README. La domanda del programma 0.7.0 è `[y]es / [n]o / [a]lways for edit / [f] always for this file / [s]ave
   as a rule`: il primo schermo approvato mostra quella della 0.4.0, con «These examples use lumo-cli 0.4.0» nel piede. Se il sito
   va alla 0.7.0, servono testi nuovi da Codex e una riga in più nella domanda (il tasto `s`). Oggi la pagina resta alla 0.4.0 e
   mostra i segnaposto dove la 0.7.0 aggiunge qualcosa che la pagina dovrebbe dire.
2. **La chiave API in alto?** Il titolo e le domande dicono «nessun credito API». Con la 0.7.0 una chiave API si può usare (a
   pagamento in crediti API). Va detto vicino a «no API credits», o solo nella sezione della quota?
3. **Le conversazioni in chiaro sul disco**: ora il README lo dice; i testi di Codex lo dicono in `data.history`. La pagina lo
   mostra nella colonna della macchina. Va bene così in evidenza?
4. **Errori dell'installazione** (Node troppo vecchio, PATH): il progetto li elenca fra gli errori di T4; i testi di Codex hanno solo
   la quarantena di macOS. Servono?
5. **Rischio con i termini d'uso**: la pagina riporta `quota.limits` («usage far beyond normal patterns as excessive»). Basta?
6. **Una pagina di riferimento dei comandi** (per chi usa Claude Code ogni giorno, A3): la home rimanda al README. La si vuole sul sito?
7. **Reasonance**: la pagina mostra la ricetta come collegamento, come nei testi di Codex. Va bene senza dire che il caricatore di
   Reasonance non c'è ancora?
