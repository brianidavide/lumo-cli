# Benchmark dei modelli Lumo per i ruoli dei sotto-agenti (#34)

Eseguito il 2026-12-12 con `node bench/run.mjs --reps 2` (compiti in `bench/tasks/`, controlli in `bench/checks.mjs`). Le istruzioni dei ruoli research, editor e writer sono quelle di swissknife 0.55.0. Il compito di codice è limitato a 20 messaggi (`--max-turns`) ed è stato eseguito una volta per modello; gli altri quattro compiti due volte.

Consumo: 69 messaggi Max, 124 Lite.

## Risultati

Punteggio dei controlli automatici (0-1), media delle ripetizioni; tra parentesi i messaggi di ciascuna ripetizione.

| config | ricerca | editor | writer | codice | giudizio | media | msg totali | tempo medio |
|---|---|---|---|---|---|---|---|---|
| max | 1.00 (5+2 msg) | 1.00 (3+3 msg) | 1.00 (3+3 msg) | 1.00 (9 msg) | 1.00 (3+3 msg) | 1.00 | 34 | 52 s |
| max-think | 1.00 (2+2 msg) | 1.00 (5+3 msg) | 1.00 (3+3 msg) | 1.00 (11 msg) | 1.00 (3+3 msg) | 1.00 | 35 | 84 s |
| lite | 1.00 (2+2 msg) | 1.00 (5+3 msg) | 1.00 (3+5 msg) | 1.00 (14 msg) | 0.80 (3+3 msg) | 0.96 | 40 | 27 s |
| lite-think | 1.00 (2+2 msg) | 1.00 (7+5 msg) | 1.00 (3+3 msg) | 1.00 (5 msg) | 1.00 (3+3 msg) | 1.00 | 33 | 35 s |
| preview | 1.00 (2+2 msg) | 0.90 (5+4 msg) | 1.00 (3+3 msg) | 1.00 (6 msg) | 1.00 (3+3 msg) | 0.98 | 31 | 22 s |
| apertus | 0.44 (1+2 msg) | 0.00 (1+1 msg) | 0.75 (6+6 msg) | 0.00 (1 msg) | 0.00 (1+1 msg) | 0.24 | 20 | 27 s |

Lettura a mano:
- **apertus-15** quasi sempre risponde in chat invece di usare gli strumenti: in 4 compiti su 5 non ha scritto il file richiesto. Nel writer ha cambiato l'opinione dell'autore ("è stato troppo" → "sono stati troppi") e ha lasciato frasi rivolte al coordinatore ("ti aggiorno"). Non adatto a nessun ruolo con strumenti.
- **lite** al giudizio, seconda ripetizione: difetti trovati, ma gli esempi scritti in un formato sbagliato (numeri come stringhe, una parentesi in più). Nel codice ha speso 14 messaggi contro i 5 di lite-think.
- **preview**: una ripetizione dell'editor non ha segnalato "Tutti i genitori" (fonte: "molte famiglie"). Il modello non compare in `ai/v1/models`: disponibilità incerta.
- **writer**: tutti i modelli tranne apertus tengono le parole e l'opinione dell'autore e non inventano la data dell'inaugurazione. Tutti passano da "lo dico chiaro" a "lo diciamo chiaro" (voce del comitato).
- **editor**: lite, lite-think, max e max-think propongono interventi minimi e corretti sui 5 difetti, senza toccare le frasi giuste.
- Il ragionamento non migliora la qualità su questi compiti; su max allunga i tempi (84 s contro 52 s di media), su lite riduce i giri nel codice.

Livello facile (`--level facili`, solo lite, una ripetizione): tutti i compiti a punteggio pieno.

## Limiti

Sui compiti misurabili i modelli lite e max si equivalgono: la differenza osservata è di costo (quota Lite contro Max), tempo e numero di giri. I ruoli di design di swissknife (direzione, giudizio visivo, build) non sono misurati: richiedono che Lumo veda le immagini degli strumenti, che lumo-cli non passa ancora. Due ripetizioni per compito: varianza poco stimata.

## Apertus-15: perché non usa gli strumenti (verifica del 2026-12-12)

Non è un problema di lumo-cli. Con `LUMO_CLI_DEBUG_STREAM=1` (righe SSE e testo decifrato su stderr) si vede che la richiesta porta gli strumenti come per gli altri modelli, e che apertus-15 li sa chiamare: con un prompt breve ("Read the file segreto.txt…", "Usa read_file su segreto.txt") chiama `read_file` e risponde giusto, e nel compito writer ha letto quattro file e scritto il risultato. Sui compiti più lunghi invece scrive cosa farà ("Devo prima leggere il file usando read_file…") e chiude la risposta senza la chiamata, oppure dice di non avere accesso ai file. Un'istruzione esplicita nel prompt di sistema ("call the tool in this same reply, never announce it and stop") non cambia niente: 0 su 4.

Giro di prova solo in chat (testi nel prompt, nessuno strumento, risposta JSON con `--json-schema`), 2 ripetizioni, lumo-lite come riferimento:

| compito | apertus-15 | lumo-lite |
|---|---|---|
| editor | 0.60, 0.60 | 1.00 |
| giudizio | 0, 0 | 1.00 |
| writer | 0.75, 0.75 | 0.92 |

- editor: trova 3 difetti su 5, e sul numero sbagliato propone un testo che lascia "40" (la fonte dice 45).
- giudizio: dà per corrette A, B e C (solo C lo è) e attribuisce a D un difetto inesistente.
- writer: toglie l'opinione dell'autore ("è stato troppo") e "anche a gennaio", cioè proprio le distorsioni che il ruolo writer deve evitare. Anche lumo-lite, in chat, passa a "sono stati troppi", mentre con gli strumenti l'aveva tenuta.

Conclusione: apertus-15 resta fuori da tutti i ruoli. Costo della verifica: circa 20 messaggi Lite.


## Ruoli di design (13/12/2026)

Dopo che Lumo ha imparato a vedere le immagini (#43, solo lumo-lite le vede), quattro compiti per i ruoli di design di swissknife 0.56.2, con le istruzioni del ruolo come prompt di sistema (`bench/tasks-design/`, `node bench/run.mjs --level design`). Le immagini sono screenshot di pagine costruite apposta, con difetti e differenze noti, così il controllo è automatico (`bench/checks-design.mjs`); gli elaborati sono poi stati letti a mano.

| compito | ruolo | cosa si misura |
|---|---|---|
| difetti | design-visual | 5 difetti in uno screenshot (contrasto, card sfalsata, testo tagliato, bottone di colore diverso, immagini deformate) |
| confronto | design-judge | quale di due schede è progettata meglio, più due fatti visibili (colore dell'etichetta, prezzo) |
| fedelta | design-judge | 4 differenze fra un disegno e la sua realizzazione |
| componente | design-build | bottone CSS solo con i token: stati, focus, disabilitato, movimento ridotto (13 controlli), senza immagini |

Due ripetizioni per configurazione; con `max` i passi che guardano immagini passano da soli a lumo-lite.

| configurazione | difetti | confronto | fedelta | componente |
|---|---|---|---|---|
| lite | 0.6 · 1 | 1 · 1 | 1 · 1 | 0.92 · 1 |
| lite + ragionamento | 1 · 1 | 1 · 1 | 1 · 1 | 0.92 · 1 |
| max | 1 · 1 | 1 · 1 | 1 · 1 | 1 · 1 |

- Nessuna differenza invenzione: zero difetti o differenze che non c'erano, in tutte le 18 prove con immagini. Le scelte e le motivazioni del confronto citano elementi visibili precisi.
- Il solo errore visivo è di lite senza ragionamento (difetti #1: non ha visto contrasto e immagini deformate); con il ragionamento, 2 su 2.
- Sul componente max è l'unico a 2 su 2; lite e lite+ragionamento mancano una volta un dettaglio (hover sul bottone disabilitato, transizione senza i token).
- I compiti sono risultati facili per tutte le configurazioni: confermano la tabella, non bastano a distinguere configurazioni vicine. Difetti più sottili (spaziature di pochi pixel, gerarchie ambigue) servirebbero per un confronto più fine.

**Tabella confermata**: design-visual e design-build (sonnet) → lumo-lite con ragionamento; design-judge, design-direction e design-review (opus) → lumo-max, con i passi sulle immagini su lumo-lite in automatico.

Consumo: 65 Lite e 12 Max.
