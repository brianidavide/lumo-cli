# Che cosa dice la pagina (direzione.md §6, punto 0)

Fonti: `progetto.md` (scheda del 13/12/2026, sul prodotto 0.4.0), `decisioni-proprietario.md`, il README del ramo `main` su GitHub
(versione 0.7.0, letto il 13/12/2026 con `gh api`), i testi di Codex in `testi/en/site.md` (scritti su 0.4.0).
Una riga per voce: dove sta nella pagina (`index.html`, home), oppure «lasciata fuori» con chi l'ha deciso, oppure «rimandata a»
un'altra pagina, oppure «da chiedere» (in `domande.md`). «Testo» dice da quale blocco di Codex viene ciò che si legge.

## Che cos'è, per chi, ufficialità

| Voce | Dove | Testo |
|---|---|---|
| Agente da terminale non ufficiale per Proton Lumo | primo schermo, titolo | `hero.title` |
| Non affiliato a Proton, progetto indipendente | primo schermo, attacco (prima frase) | `hero.lead` |
| Usa il piano Lumo: legge e modifica file, cerca nel codice, esegue comandi | primo schermo, attacco | `hero.lead` |
| Nessun credito API, stessa quota dell'app web | Domande (costo) | `faq.cost.*` |
| «Nello stile di Claude Code e Codex» | Integrazioni (formati di Claude Code); la frase intera non c'è nei testi di Codex | `integrations.claude`; da chiedere a Codex se va detta in alto (`richieste-testi.md`) |
| Può smettere di funzionare se Proton cambia il servizio | Modelli e quota | `quota.limits` («Changes to the web service can interrupt the CLI») |
| Niente marchi Proton o Lumo; il gattino del banner come marchio | testata, primo schermo, piede | decisione 2 del proprietario |
| Il programma parla solo inglese (il sito sarà in 24 lingue) | piede | `footer.project` («The CLI's commands, prompts and help are in English») |

## Il prodotto al lavoro

| Voce | Dove | Testo |
|---|---|---|
| Una sessione: prompt, strumenti, diff, domanda di permesso, esito | primo schermo, la sessione viva | righe del programma (main.ts, agent.ts, files.ts); `example.title`, `example.edit` |
| Rispondere y, n, a, f | primo schermo (tasti; al telefono la riga dei tasti) | righe del programma |
| Ricerca web, immagini in `./lumo-images/`, documenti Markdown e Word, PDF, PowerPoint | Prima sessione, dopo l'avvio | `work.files` |

## Installare e iniziare (T4)

| Voce | Dove | Testo |
|---|---|---|
| npm con Node 22+ | primo schermo (riga di comando) e Installazione, scheda «npm» | `install.npm` |
| Archivi per cinque sistemi, PATH, `xattr` su macOS | Installazione, scheda dell'archivio | `install.binary` |
| Dai sorgenti | Installazione, scheda dei sorgenti | `install.source` |
| `lumo-cli login`: link da aprire su qualsiasi dispositivo, attesa di 10 minuti, rilancio | Prima sessione, passo 1 | `start.login` |
| `lumo-cli status`, poi `lumo-cli` | Prima sessione, passo 2 | `start.run` |
| Errori dell'installazione (Node vecchio, PATH) | lasciata fuori dalla pagina: i testi di Codex non li hanno; la quarantena di macOS c'è | da chiedere (`domande.md` 4) |

## Permessi (T5)

| Voce | Dove | Testo |
|---|---|---|
| Quattro modalità e che cosa fa ciascuna | Permessi: la tabella viva (le modalità rifanno le stesse sei chiamate) | `permissions.modes` |
| Maiusc+Tab e `/mode` | Permessi, sotto il titolo; al telefono il tasto ⇧⇥ della sessione | `permissions.modes` |
| Azioni sempre confermate anche in yolo | Permessi: le righe `git push`, `.env`, fuori dal progetto chiedono in ogni modalità | `permissions.guards` |
| Senza un modo di chiedere, le azioni segnalate sono rifiutate | Permessi, testo | `permissions.guards` |
| Non è una sandbox | Permessi, testo, in evidenza | `permissions.guards` |
| Dopo contenuti web o file da fuori, auto-edit e yolo chiedono di nuovo | Permessi: il comando `● web_search` nella tabella | `permissions.guards` |
| Regole di permesso salvate (`allow`, `ask`, `deny`; tasto `s`) — 0.7.0 | Permessi, segnaposto `[testo da Codex]` | manca: `richieste-testi.md`; da chiedere (`domande.md` 1) |
| Fiducia del progetto (`lumo-cli trust`) — 0.7.0 | Permessi, segnaposto `[testo da Codex]` | manca: `richieste-testi.md` |
| Testo nascosto ripulito (caratteri invisibili) — 0.7.0 | lasciata fuori finché il proprietario non risponde | `domande.md` 1 |

## Dati (T2)

| Voce | Dove | Testo |
|---|---|---|
| Strumenti in locale, risultati a Lumo | Dati, colonna della macchina | `data.network` |
| Cifratura per richiesta, AES-GCM, chiave cifrata per Lumo | Dati: la richiesta che si cifra mentre passa | `data.network` |
| Le definizioni degli strumenti (anche MCP) viaggiano fuori dal corpo cifrato | Dati: la riga che passa in chiaro | `data.network` |
| Hook e server MCP possono contattare altri servizi | Dati, testo | `data.network` |
| Note del protocollo (in italiano) | Dati, collegamento | `data.network` |
| Conversazioni salvate in JSON in chiaro, non sincronizzate; `sessions`, `-r` | Dati, colonna della macchina | `data.history` |
| Dove stanno i token (portachiavi o file) | Domande | `faq.tokens.*` |
| La password la gestisce Proton | Domande | `faq.password.*` |
| Chiave API salvata come la sessione — 0.7.0 | da chiedere | `domande.md` 1 |

## Integrazioni (T6)

| Voce | Dove | Testo |
|---|---|---|
| Formati di Claude Code: hook, MCP, sotto-agenti, comandi, plugin; Agent Skills; `--claude-plugins` | Integrazioni | `integrations.claude` |
| Verificato con swissknife su un piano Visionary, 12–13/12/2026 | Integrazioni | `integrations.claude` |
| Zed e ACP: `lumo-cli --acp`, voce in `settings.json` | Integrazioni: il file di Zed che riceve la voce come un diff | `integrations.zed` |
| stream-json per i programmi; ricetta Reasonance | Integrazioni | `integrations.hosts` (la ricetta, non un'integrazione che funziona da sola: progetto.md §13) |
| Roadmap | Integrazioni e Modelli, collegamento | `integrations.claude`, `quota.limits` |

## Modelli e quota (T10)

| Voce | Dove | Testo |
|---|---|---|
| Modelli, Max e Lite contati a parte, immagini a parte | Modelli e quota: la riga di stato ingrandita, si sceglie il modello | `quota.models` |
| Un messaggio per giro, anche per i sotto-agenti; titolo automatico; `--no-title` | Modelli e quota: i giri che scalano il contatore | `quota.rounds` |
| Riga di stato, `/limits` | Modelli e quota | `quota.rounds` |
| Uso eccessivo; servizio che cambia; nessun aggiornamento automatico | Modelli e quota | `quota.limits` |
| Modalità chiave API (crediti API, `login --with-api-key`) — 0.7.0 | da chiedere, segnaposto in Modelli e quota | `domande.md` 1; `richieste-testi.md` |
| Compattazione a passi all'85% — 0.7.0 | lasciata fuori finché il proprietario non risponde | `domande.md` 1 |

## Benchmark (T10)

| Voce | Dove | Testo |
|---|---|---|
| Sei configurazioni, cinque compiti, punteggi, messaggi, tempi; campione piccolo | Benchmark: tabella con le barre del terminale | `benchmark.results` |
| Collegamento ai compiti e ai limiti (in italiano) | Benchmark | `benchmark.results` |

## Domande, progetto, piede (T8)

| Voce | Dove | Testo |
|---|---|---|
| Tre domande vere (costo, password, token) | Domande | `faq.*` |
| Versione degli esempi, codice, riferimento, release, issue, contributi, licenza GPL-3.0-only | piede | `footer.project` |
| Il comando per installare, ripetuto | piede | `install.npm` (il comando) |
| Scegliere la lingua (24) | testata | `nav.language` |

## Lasciate fuori o rimandate

| Voce | Perché | Chi |
|---|---|---|
| Riferimento completo dei comandi (`/rewind`, `/fork`, `/compact`, `/remember`…) | il piede rimanda al README («Command reference») | testi di Codex (`footer.project`); progetto.md §5.3 lo vuole per A3: rimandata a una pagina di riferimento, se il proprietario la vuole (`domande.md` 6) |
| Aggiornamento automatico, sincronizzazione, Windows Credential Manager | non esistono (progetto.md §13) | progetto.md |
| «Oltre alla sessione non resta niente» | falso: le conversazioni restano in chiaro | progetto.md §13; la pagina dice il contrario (`data.history`) |
| Rischio con i termini d'uso, oltre a `quota.limits` | quanto dirne lo decide il proprietario | progetto.md §15.5 (`domande.md` 5) |
| Note del protocollo e benchmark in italiano | collegati come sono, dichiarati «(Italian)» | testi di Codex |
