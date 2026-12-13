# Incarico 11: completare la pagina intera (ruolo design-build)

Passo 7 del ciclo della skill `design-system-generator` (`references/direzione.md` §6): la pagina intera è resa nella direzione approvata (`design/percorso/`, incarico 09). Tu la **completi senza ridisegnarla**: stati, errori, larghezze, ripieghi e prove. L'aspetto e i movimenti restano quelli resi; ciò che il proprietario ha scelto (`design/direzione/`, congelata) è il termine di confronto (`confronta-scelta.mjs`, `ammesse.json`).

## Da leggere
- `design/percorso/piano.md` (sezioni «Lasciato a chi costruisce» e «Ciò che resta debole»), `progresso.md`, `domande.md`.
- La skill: `references/presidi.md`, `references/prove.md`, `references/catalogo.md`, `references/browser.md` («Il prodotto»).
- `design/decisioni-proprietario.md`: il punto 7 approva la direzione; poi il proprietario ha chiesto di correggere i problemi del telefono.

## Che cosa
1. Ciò che `piano.md` lascia a chi costruisce: pagina senza JavaScript (tutto il contenuto leggibile, comandi copiabili), movimento ridotto, tastiera in tutti i gruppi di scelta (schede, modalità, modelli, domande), larghezze intermedie e testo grande, i tasti y/n/a/f che i lettori di schermo trovano due volte al telefono, Firefox e Safari (WebKit) oltre a Chrome.
2. Stati ed errori: copia riuscita/non riuscita, lingue non ancora pubblicate, collegamenti esterni.
3. Il catalogo (`catalogo.html`) cresce con la pagina: ogni pezzo nuovo vivo, con i suoi stati; `controlla-sorgenti.mjs` e `controlla-valori.mjs` verdi.
4. Prove secondo `references/prove.md`: tutti i dispositivi di `dispositivi.mjs` nei tre motori, una volta, con `capacita.mjs`/`coda.mjs`; `esame-impaginazione.mjs`, `contrasto-qa.mjs`, `sopra-qa.mjs`. Guarda le schermate a grandezza utile e scrivi ciò che vedi. Gesti in Chrome MCP con l'input del dispositivo (posto `lumo-direzione`, token in `design/posti.txt`).
5. I movimenti che `piano.md` segnala come lenti o a scatti (menu del telefono 533/483 ms; permessi 816 ms) **non** li cambi tu: misurali com'erano e lasciali come scelte per il proprietario, salvo un difetto evidente (un salto non voluto, una sovrapposizione).

## Testi
Non scrivere testi. Codex sta aggiornando `design/testi/en/` (incarico 10): i segnaposto `[testo da Codex: …]` restano finché non arriva. Se ti servono etichette per gli stati, usale provvisorie e aggiungile a `richieste-testi.md`.

## Consegna
In `design/percorso/`: i file della pagina e del catalogo, `prove/` (esiti dai log, foto, misure), `progresso.md` aggiornato con ciò che hai fatto e ciò che resta, e i difetti minori come scelte per il proprietario. Niente git. Non toccare `design/direzione/`, `design/testi/` o il codice di lumo-cli.
