## hero.title

lumo-cli, un agente da terminale non ufficiale per Proton Lumo

## hero.lead

lumo-cli è un progetto indipendente, senza affiliazione con Proton. Con il tuo piano Lumo o una chiave API Lumo puoi leggere e modificare i file del progetto, cercare nel codice ed eseguire comandi. Questa guida riguarda la versione v0.12.0.

## hero.install

[Installa per Linux, macOS o Windows](#installtitle)

## a11y.skip

Vai al contenuto

## nav.label

Sezioni della pagina

## nav.menu

Sezioni

## nav.sections

[Prima sessione](#starttitle) · [Permessi](#permissionstitle) · [Dati e archiviazione](#datatitle) · [FAQ](#faqtitle)

## nav.language

Lingua della pagina

## nav.current

Italiano

## lang.unavailable

Traduzione in attesa

## copy.button

Copia negli appunti

## copy.done

Testo copiato negli appunti

## copy.failed

Copia non riuscita. Seleziona e copia il testo manualmente.

## install.title

Installa lumo-cli

## install.tabs

npm · Archivio · Sorgenti

## install.npm

Installa il pacchetto pubblicato su npm con Node.js 22 o successivo.

```sh
npm install -g @brianidavide/lumo-cli
```

## install.binary

Per installare lumo-cli senza Node.js, [scarica l’archivio della versione v0.12.0 per il tuo sistema](https://github.com/brianidavide/lumo-cli/releases/latest).

| Sistema | Suffisso dell’archivio |
| --- | --- |
| Linux x64 | `linux-x64.tar.gz` |
| Linux arm64 | `linux-arm64.tar.gz` |
| macOS, Apple silicon | `macos-arm64.tar.gz` |
| Windows x64 | `windows-x64.zip` |

Estrai l’archivio. Metti `lumo-cli` (`lumo-cli.exe` su Windows) in una cartella del PATH. Se macOS blocca il primo avvio, esegui questo comando dalla cartella dell’eseguibile.

```sh
xattr -d com.apple.quarantine lumo-cli
```

## install.source

Compila questa versione dai sorgenti con Node.js 22 o successivo.

```sh
git clone --branch v0.12.0 https://github.com/brianidavide/lumo-cli.git
cd lumo-cli
npm install
npm run build
npm link
```

## start.title

Accedi e avvia una sessione nel progetto

## start.login

Accedi dalla cartella del progetto.

```sh
lumo-cli login
```

Apri il link da un dispositivo a tua scelta. Dopo l’accesso, torna al terminale. Se scadono i dieci minuti di attesa, esegui di nuovo il comando.

## start.run

Controlla i modelli disponibili e, se usi un piano Lumo, i messaggi rimasti. Poi avvia una sessione.

```sh
lumo-cli status
lumo-cli
```

Puoi scrivere mentre Lumo lavora. Con Enter puoi correggere la risposta in corso dal passaggio successivo. Se uno strumento è in esecuzione, Lumo aspetta che finisca. Se la risposta termina prima, il messaggio diventa la richiesta successiva. Alt+Enter lo mette in coda per la risposta successiva. Esc interrompe la risposta in corso.

Il terminale visualizza le tabelle Markdown e i blocchi di codice. Ctrl+V allega un’immagine dagli appunti (su Linux serve `wl-paste` o `xclip`). Se incolli un testo lungo, il terminale lo comprime a video e Lumo lo riceve per intero. Il titolo del terminale indica se la CLI è al lavoro. Per impostazione predefinita, se una risposta richiede più di dieci secondi il terminale emette un segnale acustico.

## example.title

Esempio di approvazione di una modifica a un file

## example.edit

Supponi che `README.md` contenga solo `# Setup`. In modalità `ask`, inserisci questa richiesta.

```text
Change the README.md heading from “Setup” to “Installation”.
```

La CLI mostra la modifica e chiede il permesso di applicarla.

```text
  @@ -1,1 +1,1 @@
  -# Setup
  +# Installation
? Allow edit README.md ? [y]es / [n]o / [a]lways for edit / [f] always for this file / [s]ave as a rule:
```

## demo.hint

Premi y per applicare la modifica, n per rifiutarla oppure cambia modalità per vedere quando la CLI chiede conferma.

## demo.keys

Tasti di approvazione

## demo.replay

Ripeti la modifica

## demo.mode

| Modalità attuale | Etichetta del pulsante |
| --- | --- |
| ask | Passa da ask ad auto-edit |
| auto-edit | Passa da auto-edit a yolo |
| yolo | Passa da yolo a plan |
| plan | Passa da plan ad ask |

## work.files

Allega PDF o file Office (DOCX, ODT, XLSX, ODS o RTF) con `@path`. La CLI ne estrae il testo e può leggere più file insieme. Può applicare più modifiche allo stesso file in una sola chiamata. Salva i documenti in formato Markdown e Word e, su richiesta, in PDF. Salva le diapositive in formato PowerPoint e le immagini generate in `./lumo-images/`.

Quando scrivi, puoi chiedere a Lumo di leggere due bozze, confrontare ciò che affermano e salvare un riepilogo. Per una ricerca, Lumo può consultare il web tramite Proton. Le richieste locali di `fetch_url` possono raggiungere localhost e gli indirizzi di rete privati.

Per impostazione predefinita, il ragionamento è attivo per ogni richiesta. Puoi disattivarlo con `/thinking`. Se il lavoro richiede più passaggi, Lumo mostra nel terminale l’elenco delle cose da fare (`todo_write`). I comandi lunghi, come quelli di compilazione, possono proseguire in background. Quando esci dalla CLI, le attività in background si fermano.

## work.schedules

Su Linux o macOS, esegui questo comando dalla cartella del progetto per chiedere a Lumo di aggiornare TODO.md alle 9 dal lunedì al venerdì.

```sh
lumo-cli schedule add "0 9 * * 1-5" -p "Read the open TODOs and update TODO.md" --name todo
```

Le esecuzioni usano il tuo piano Lumo. Le avvia crontab, con un timer utente di systemd come alternativa su Linux. La modalità predefinita `auto-edit` consente modifiche al progetto. Usa `--mode plan` per lavorare in sola lettura. Le esecuzioni senza supervisione rifiutano i comandi di shell, le operazioni di rete degli strumenti e tutto ciò che richiede approvazione.

## permissions.title

Scegli cosa può modificare Lumo

## permissions.modes

Premi Shift+Tab o usa `/mode` per cambiare modalità durante una sessione.

| Modalità | Strumenti locali |
| --- | --- |
| `ask` (predefinita) | Legge i file. Chiede conferma prima di modificare file o eseguire comandi di shell. |
| `auto-edit` | Applica le modifiche ordinarie. Chiede conferma prima di eseguire comandi di shell. |
| `yolo` | Salta le richieste di conferma integrate e segnala le azioni a rischio nell’output. |
| `plan` | Legge i file ed esegue ricerche. |

## permissions.try

Scegli una modalità per riprovare le stesse sei chiamate agli strumenti.

## permissions.web

Aggiungi contenuti web a questa sessione.

## permissions.guards

In `ask` e `auto-edit`, le azioni segnalate richiedono conferma anche in presenza di una regola `allow`. Tra queste ci sono i caricamenti, le richieste a indirizzi privati, `git push`, i comandi di amministratore, l’accesso a credenziali o file `.env` e le modifiche fuori dal progetto. Se nessuno può approvarle, la CLI rifiuta queste operazioni. Questi controlli non isolano la shell in una sandbox.

Se nella sessione entrano contenuti esterni non attendibili, `auto-edit` chiede conferma prima di ogni altra azione. La CLI rimuove i caratteri di controllo invisibili dai file esterni e dai risultati MCP.

## permissions.rules

A una normale richiesta di conferma, premi `s` per salvare in `.lumo/settings.local.json` una regola di autorizzazione per le sessioni successive. Nelle regole dei permessi di Claude Code, `deny` ha la precedenza su `ask` e `ask` su `allow`. Una regola `ask` esplicita o un hook possono richiedere conferma anche in `yolo`.

## permissions.trust

Esegui `lumo-cli trust` nella cartella del progetto per attivarne gli hook e le regole di autorizzazione. Le regole di richiesta di conferma e di divieto del progetto si applicano anche prima.

## data.title

Quali dati arrivano a Lumo e quali restano su disco

## data.machine

Su questo computer

## data.lumo

Dati inviati a Lumo

## data.network

In una sessione Lumo, gli strumenti per i file e la shell operano in locale e inviano i risultati a Lumo. Per ogni richiesta di chat, la CLI cifra il contenuto dei messaggi con una nuova chiave AES-GCM e cifra la chiave per Lumo.

Le definizioni degli strumenti, comprese quelle MCP, viaggiano fuori dal contenuto cifrato. Non inserirvi segreti. Gli hook e i server MCP possono contattare altri servizi. [Note sul protocollo (in italiano)](https://github.com/brianidavide/lumo-cli/blob/v0.12.0/docs/protocollo-lumo.md)

## data.providers

Con `--provider`, il servizio compatibile con OpenAI che hai scelto riceve i messaggi e i risultati degli strumenti in formato JSON, senza la cifratura dei messaggi di Lumo. Per esempio, con questi comandi puoi elencare i modelli di Ollama e avviare una sessione.

```sh
lumo-cli models --provider ollama
lumo-cli --provider ollama -m qwen3:8b
```

Configura i servizi personalizzati in `~/.config/lumo-cli/providers.json`. Gli strumenti locali richiedono un modello che supporti le chiamate agli strumenti. Con un altro fornitore non sono disponibili le quote di Lumo, la ricerca web, la generazione di immagini e le attività che puoi riprendere in seguito.

## data.history

Per impostazione predefinita, dopo ogni passaggio la CLI salva la sessione in formato JSON in chiaro in `~/.config/lumo-cli/sessions/`. Dopo un arresto imprevisto, riprendi dall’ultimo passaggio salvato con `-r <session-id>`. Se cade la connessione a Lumo, la CLI riprova a eseguire il passaggio per circa due minuti. Premi Esc per interrompere l’attesa.

Le sessioni non si sincronizzano con l’app web. Avvia la CLI con `--no-save` per evitare il salvataggio della conversazione. Assegna un nome alla sessione con `-n` o `/rename`. Riprendi l’ultima sessione della cartella con `-c`.

```sh
lumo-cli sessions search "installation"
lumo-cli export
lumo-cli export --json
```

Il formato di esportazione predefinito è Markdown. Lumo può cercare e leggere le sessioni precedenti della cartella. All’inizio della sessione recupera le decisioni e le preferenze del progetto da `~/.config/lumo-cli/projects/<project>/memory/`. Puoi consultarle con `/memory`.

Per le istruzioni condivise, Lumo legge i file `LUMO.md` (o `CLAUDE.md`) e `AGENTS.md` dalla radice del repository fino alla cartella di lavoro. Esegui `/init` per creare un primo `LUMO.md`.

## integrations.title

Integrazioni con Claude Code, Proton Mail e gli editor

## integrations.claude

lumo-cli legge i formati di Claude Code per hook, server MCP, sottoagenti, comandi con barra iniziale, permessi e plugin. Carica anche le Agent Skills. I plugin installati in Claude Code restano disattivati in lumo-cli finché non li attivi con `--claude-plugins` o con l’impostazione `claudePlugins`.

Per installare direttamente un plugin, usa `lumo-cli plugin add owner/repo`. Se usi un marketplace, esegui `lumo-cli plugin marketplace add owner/repo` e poi `lumo-cli plugin add name@marketplace`. Per impostazione predefinita, i plugin installati da Git si aggiornano una volta al giorno all’avvio di una sessione interattiva. Il manifest facoltativo `.lumo-plugin/plugin.json` contiene le impostazioni per lumo-cli.

I 15 plugin Proton inclusi contengono 68 skill delle app Lumo. All’inizio i plugin sono tutti disattivati. Elencali con `lumo-cli proton-plugins` oppure attivane uno con `lumo-cli proton-plugins enable engineering`.

Usa `lumo-cli mcp list` per controllare i server e `lumo-cli mcp login <name>` per l’accesso OAuth tramite browser. Quando i server mettono a disposizione molti strumenti, Lumo può cercarli e attivarli su richiesta.

## integrations.mail

Esegui `lumo-cli mcp add proton-mail`. Quando richiesto, inserisci il nome utente e la password forniti da Proton Mail Bridge. Bridge decifra la posta su questo computer. Lumo può elencare, cercare e leggere i messaggi. La CLI tratta la posta come contenuto esterno. In `ask` e `auto-edit` chiede conferma a ogni invio. In `yolo` salta questa richiesta.

## integrations.zed

Zed e gli altri editor compatibili con Agent Client Protocol (ACP) eseguono `lumo-cli --acp` tramite i flussi standard di input e output. Accedi una volta dal terminale, poi aggiungi la voce Lumo al file `settings.json` di Zed.

```json
{
  "agent_servers": {
    "Lumo": { "command": "lumo-cli", "args": ["--acp"] }
  }
}
```

## integrations.hosts

I programmi che usano il formato JSON di Claude Code, con un oggetto per riga, possono avviare la CLI con queste opzioni.

```sh
lumo-cli --input-format stream-json --output-format stream-json
```

[Esempio di configurazione di Reasonance](https://github.com/brianidavide/lumo-cli/blob/v0.12.0/integrations/reasonance/lumo.json)

## quota.title

Modelli, quote e crediti API

## quota.models

`lumo-max` è il modello predefinito. Se usi un piano, la riga di stato mostra separatamente i messaggi rimasti per Max e Lite. `lumo-lite`, `apertus-15`, `lumo-preview` e `auto` usano la quota Lite. La disponibilità di Preview può variare. Lite descrive le nuove immagini a Max. Ogni passaggio con nuove immagini costa un messaggio Lite. La generazione di immagini ha una quota separata.

## quota.apikey

Se accedi con il piano, `lumo-cli keys` elenca le chiavi e le relative scadenze. `lumo-cli keys create "laptop"` mostra la nuova chiave una sola volta e `lumo-cli keys delete laptop` la elimina. Per passare dal piano predefinito ai crediti API, salva una chiave con `lumo-cli login --with-api-key` e selezionala con `lumo-cli --auth api-key`.

## quota.rounds

Sul piano, ogni turno consuma un messaggio, compreso ogni passaggio di un sottoagente. Ogni titolo automatico costa un messaggio Lite. Usa `--no-title` per disattivare i titoli automatici. Digita `/limits` per verificare quanti messaggi restano sul piano.

Lumo usa gli strumenti finché non è in grado di rispondere. Il numero di passaggi non ha un limite predefinito. Lumo si ferma alla quinta chiamata identica con lo stesso risultato. Si ferma anche quando i messaggi rimasti sul piano sono pari o inferiori alla riserva, che di norma è di 50 messaggi. Nelle sessioni interattive Lumo chiede se vuoi continuare. Puoi impostare la riserva con `--quota-reserve <n>` o un limite di passaggi con `--max-turns <n>`.

Lumo prosegue le risposte interrotte dal limite di lunghezza. La riga di stato mostra quanto spazio occupa il contesto, immagini comprese. Alla soglia predefinita dell’85%, la CLI elimina le vecchie immagini e i vecchi risultati degli strumenti senza consumare messaggi. Se necessario, riassume gli scambi meno recenti al costo di un messaggio del piano e conserva la richiesta e gli ultimi passaggi. Se un passaggio supera ancora la finestra di contesto, la CLI libera spazio e riprova. Durante la sessione, `read_output` recupera le parti omesse dai risultati lunghi.

## quota.try

Ripeti richiesta

## quota.limits

Il progetto avverte che un uso molto al di sopra delle abitudini normali può essere considerato eccessivo. Eventuali modifiche al servizio possono interrompere il funzionamento della CLI. [Roadmap del progetto](https://github.com/brianidavide/lumo-cli/blob/v0.12.0/docs/ROADMAP.md)

Se usi un piano, puoi valutare l’ultima risposta con `/feedback up` o `/feedback down`. Proton riceve la richiesta e la risposta solo con il tuo consenso. Usa `/sign on` per aggiungere Lumo come coautore nei normali comandi `git commit`.

## benchmark.title

Benchmark dei modelli

## benchmark.caption

Il benchmark confronta punteggi, numero di messaggi e tempi medi su sei configurazioni e cinque prove.

## benchmark.results

Il 12 dicembre 2026 il progetto ha valutato cinque prove con controlli automatici e punteggi da 0 a 1. Per ogni configurazione ha eseguito una volta la prova di programmazione, con un limite di 20 messaggi, e due volte ciascuna delle altre prove. Il campione ridotto limita il confronto.

| Configurazione | Ricerca | Modifica | Scrittura | Programmazione | Giudizio | Punteggio medio | Messaggi totali | Tempo medio |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Max | 1.00 | 1.00 | 1.00 | 1.00 | 1.00 | 1.00 | 34 | 52 s |
| Max con ragionamento | 1.00 | 1.00 | 1.00 | 1.00 | 1.00 | 1.00 | 35 | 84 s |
| Lite | 1.00 | 1.00 | 1.00 | 1.00 | 0.80 | 0.96 | 40 | 27 s |
| Lite con ragionamento | 1.00 | 1.00 | 1.00 | 1.00 | 1.00 | 1.00 | 33 | 35 s |
| Preview | 1.00 | 0.90 | 1.00 | 1.00 | 1.00 | 0.98 | 31 | 22 s |
| Apertus | 0.44 | 0.00 | 0.75 | 0.00 | 0.00 | 0.24 | 20 | 27 s |

[Prove, risultati e limiti del benchmark (in italiano)](https://github.com/brianidavide/lumo-cli/blob/v0.12.0/docs/benchmark-modelli.md)

## faq.title

Domande frequenti

## faq.cost.question

lumo-cli è a pagamento o richiede crediti API?

## faq.cost.answer

La CLI è gratuita e open source. Per impostazione predefinita condivide la quota del piano con l’app web di Lumo. Se usi una chiave API Lumo, consumi crediti API.

## faq.password.question

Chi gestisce la mia password Proton?

## faq.password.answer

Accedi a Proton dal browser. Proton gestisce la password, l’autenticazione a due fattori e le passkey. La CLI riceve i token di sessione.

## faq.tokens.question

Dove salva la CLI i miei token di accesso?

## faq.tokens.answer

La CLI usa macOS Keychain o Linux Secret Service quando disponibili. Su Windows o in assenza di un portachiavi, salva i token in ~/.config/lumo-cli/session.json. Per le chiavi API Lumo usa lo stesso archivio e, se salva su file, usa api-key.json. Esegui lumo-cli status per verificare quale archivio è in uso.

## footer.install

[Installa lumo-cli per il tuo sistema.](#installtitle)

## footer.project

Esegui `lumo-cli --version` per sapere quale versione è installata o `lumo-cli update --check` per cercare nuove versioni. `lumo-cli update` sostituisce l’eseguibile autonomo oppure mostra il comando npm. I comandi, i messaggi e la guida della CLI sono in inglese.

[Codice sorgente](https://github.com/brianidavide/lumo-cli) · [Guida ai comandi v0.12.0](https://github.com/brianidavide/lumo-cli/blob/v0.12.0/README.md) · [Versioni pubblicate](https://github.com/brianidavide/lumo-cli/releases) · [Segnala un problema](https://github.com/brianidavide/lumo-cli/issues) · [Guida per contribuire](https://github.com/brianidavide/lumo-cli/blob/main/CONTRIBUTING.md) · [Licenza GPL-3.0-only](https://github.com/brianidavide/lumo-cli/blob/main/LICENSE)

## nav.all

[Installa lumo-cli](#installtitle) · [Prima sessione](#starttitle) · [Esempio di modifica](#exampletitle) · [Permessi](#permissionstitle) · [Dati e archiviazione](#datatitle) · [Integrazioni](#integrationstitle) · [Modelli e quote](#quotatitle) · [Benchmark](#benchmarktitle) · [FAQ](#faqtitle)

## data.replay

Ripeti la cifratura

## notfound.title

Pagina non trovata

## notfound.text

Questo indirizzo non esiste sul sito di lumo-cli. Torna alla pagina iniziale o scegli una lingua.

## notfound.home

Torna alla pagina iniziale
