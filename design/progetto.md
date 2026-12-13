# Scheda del progetto: lumo-cli e il suo sito vetrina

Data: 2026-12-13. Incarico 01 (`incarichi/01-progetto-e-categorie.md`), secondo `references/progetto.md` della skill
`design-system-generator` 0.56.2. Autore: ruolo design-build.

Che cosa è questo documento: una descrizione operativa del progetto, non un giudizio sul suo aspetto. Non contiene colori,
caratteri o forme (`references/progetto.md`: la scheda è pronta quando si spiega il prodotto senza citarli). Ogni affermazione sul prodotto porta la fonte: `README` (README.md), `CODICE` (file in `src/`),
`ROADMAP`, `CONTRIBUTING`, `BENCH` (docs/benchmark-modelli.md), `PROTO` (docs/protocollo-lumo.md), `NOTE v0.3.0`
(.github/release-notes/v0.3.0.md), `WORKFLOW` (.github/workflows), `INCARICO` (l'incarico 01), `DECISIONI` (`decisioni-proprietario.md`, 13/12/2026,
aggiunto a lavoro avviato: vedi §16), `MEMORIA` (nota di progetto dell'utente del 12-13/12/2026). Ciò che non ha fonte è scritto come **ipotesi** o **lacuna**. Le frasi tra «» tratte dai testi inglesi del progetto sono mie
traduzioni, salvo dove restano in inglese.

---

## 1. In breve

lumo-cli è un agente da terminale non ufficiale per Proton Lumo, nello stile di Claude Code e Codex. Usa il piano Lumo che la
persona ha già (la stessa quota della chat nel browser), quindi non servono crediti API. Permette a Lumo di lavorare sul computer
dove è installato: legge e modifica file, cerca nel codice, esegue comandi, installa dipendenze. Funzionano anche la ricerca web e
la generazione di immagini di Lumo (README, prima riga).

- Nome pubblico: `lumo-cli`; pacchetto npm `@brianidavide/lumo-cli`; repository `github.com/brianidavide/lumo-cli` (INCARICO).
- Versione 0.4.0 (package.json, `src/config.ts`). Primo rilascio pubblico v0.3.0 (NOTE v0.3.0); v0.4.0 include l'interfaccia del
  terminale con banner di avvio, riga di stato e spinner (git: `7c44d33`, poi `e3ea8cf`).
- Licenza GPL-3.0-only, perché il protocollo deriva da codice GPL-3.0 di Proton (WebClients) e di lumo-tamer (README, «License»; MEMORIA).
- **Non è affiliato a Proton**: lo dice il README in un blocco di citazione, subito sotto la prima riga. «Parla con lo stesso
  servizio dell'app web e può smettere di funzionare se Proton lo cambia.»
- Il sito: una vetrina statica su GitHub Pages, cartella `site/` del repository, che oggi esiste ma è vuota (INCARICO; verificato).

---

## 2. Cosa fa

**Problema.** Chi paga un piano Lumo può usarlo solo dalla chat web o dall'app desktop. Un agente che lavora sui propri file, nel
terminale, con quel piano non c'era. Lumo Code richiede crediti API e l'app desktop è pesante (MEMORIA: motivi dichiarati dal
proprietario; il README dice solo «so you need no API credits»).

**Operazioni** (README e CODICE):

| Operazione | Che cosa succede | Fonte |
|---|---|---|
| Leggere, scrivere, modificare file | strumenti `read_file`, `write_file`, `edit`, eseguiti in locale, con diff mostrato prima dell'approvazione | README «Agent»; `main.ts` (`printChange`) |
| Cercare nel progetto | `list_directory`, `glob`, `grep_search` | README |
| Eseguire comandi e installare dipendenze | `run_shell_command` | README |
| Ricerca web e generazione di immagini | strumenti di Lumo lato server; immagini salvate in `./lumo-images/` | README |
| Creare documenti | Markdown e Word (PDF su richiesta), presentazioni PowerPoint, pagine web, script, salvati nella cartella di lavoro, senza pandoc né LibreOffice | README |
| Guidare una sessione | modelli `lumo-max` (predefinito), `lumo-lite`, `apertus-15`, `lumo-preview`, `auto`; ragionamento attivabile; quattro modalità di permesso | README, `main.ts` (HELP) |
| Gestire il contesto | `/compact`, suggerito oltre il 75% e automatico oltre il 90%; `/rewind`, `/fork`, `/sessions`, `/rename`, `-r <id>` per riprendere | README |
| Ricordare | `/remember`, `/memory`; `./LUMO.md` e `AGENTS.md` nel progetto, `~/.config/lumo-cli/LUMO.md` per la persona | README |
| Estendersi | competenze (skills, formato Agent Skills), server MCP, hook, sotto-agenti, comandi `/` personalizzati, plugin di Claude Code | README |
| Dentro un editor | `lumo-cli --acp` (Agent Client Protocol), per Zed e altri | README «Editors (ACP)» |
| Dentro altri programmi | `--input-format stream-json --output-format stream-json`, NDJSON come Claude Code; ricetta per Reasonance IDE | README «Use from other programs» |
| Uso non interattivo | `-p "prompt"`, `--plan`, `--yolo`, `--json-schema`, `--max-turns` | README, HELP |

**Risultato concreto per la persona**: file del suo progetto cambiati (o una risposta), documenti e immagini nella cartella di
lavoro, il tutto pagato con la quota Lumo che ha già.

**Cosa non fa o non è ancora** (CODICE, ROADMAP, MEMORIA): nessun aggiornamento automatico (`lumo-cli update` è in ROADMAP M2, non
esiste); il portachiavi del sistema c'è su macOS e Linux, su Windows la sessione resta in un file; la sincronizzazione delle sessioni
con l'account Lumo non c'è (ROADMAP M2); l'interfaccia di Reasonance per caricare ricette esterne non c'è ancora, quindi
l'integrazione con Reasonance è una ricetta pronta, non un'integrazione che funziona da sola (MEMORIA: «#11/#12 bloccate»);
`--answer-now` non è stato visto dal vivo (PROTO).

**Attenzione al ROADMAP.** Le sezioni M1, M2, M3 elencano anche cose già fatte nella sezione v0.3 (MCP, portachiavi, binari e npm, ACP,
file in ingresso, lettura di `AGENTS.md`). La pagina non deve usare quegli elenchi come «prossimamente» senza prima aggiornarli.

---

## 3. Come lo fa

**Ingresso**: un comando nel terminale (`lumo-cli`, `lumo-cli -p`, `lumo-cli --acp`, o un programma che parla stream-json).

**Percorso dei dati**

1. *Accesso.* `lumo-cli login` stampa un link (e apre il browser salvo `--no-browser`). La persona accede con il proprio account
   Proton in un browser qualsiasi, su qualsiasi dispositivo; funzionano 2FA e passkey. È il «session fork» di Proton, lo stesso
   metodo dell'app desktop. lumo-cli non vede mai la password (README; `src/auth/fork.ts`). Attesa massima: 10 minuti, poi
   «Sign-in timed out» (CODICE).
2. *Sessione salvata.* Nel portachiavi del sistema (macOS Keychain; Secret Service su Linux tramite `secret-tool`); altrimenti nel
   file `~/.config/lumo-cli/session.json` con permessi 0600; `LUMO_CLI_SESSION_STORE=file` lo forza. `lumo-cli status` dice dove sta
   (README «Where the session is stored»; `src/auth/session.ts`, `keychain.ts`).
3. *Chat.* Ogni richiesta va a `POST lumo.proton.me/api/ai/v1/chat/completions`, lo stesso endpoint dell'app web, con la cifratura
   U2L per richiesta: chiave AES-GCM nuova, cifrata con la chiave pubblica di Lumo (OpenPGP). Il testo non esce in chiaro (README;
   `src/lumo/crypto.ts`; PROTO). Le definizioni degli strumenti viaggiano però **fuori** dai messaggi cifrati, come per ogni client
   tool: il README lo dice nella sezione MCP («don't put secrets in them»).
4. *Agente.* Lumo chiama le funzioni che lumo-cli espone come strumenti client nativi; lumo-cli le esegue in locale e rimanda i
   risultati. Ogni giro dell'agente conta come un messaggio Lumo (ROADMAP M1; README «Sub-agents»: «Each sub-agent step uses one Lumo
   message»); il massimo è 60 messaggi per prompt (HELP, `--max-turns`).
5. *Riga di stato e quota.* Dopo ogni risposta la sessione mostra la quota di contesto usata; i messaggi Max e Lite rimasti si
   leggono da `ai/v1/limits` (README; `screen.ts`).

**Regole che trasformano i dati**

- Quattro modalità di permesso (README, tabella): `ask` (predefinita: legge liberamente, chiede prima di scrivere file o eseguire
  comandi), `auto-edit`, `yolo`, `plan` (solo lettura e ricerca). Maiusc+Tab le fa girare nella sessione.
- Azioni **sempre** confermate, qualunque modalità: comandi da amministratore, cancellare fuori dal progetto, inviare dati in rete,
  `git push`, pubblicare pacchetti, toccare credenziali o file `.env`, modificare file fuori dal progetto (README; `src/agent/guard.ts`).
- Dopo che nella conversazione entrano risultati web o file da fuori progetto, in `yolo` e `auto-edit` ogni azione torna a essere
  confermata, perché il testo del web potrebbe contenere istruzioni per dirottare Lumo (README).
- Senza un terminale a cui chiedere (script, `-p` senza TTY, host) le azioni sempre confermate vengono rifiutate (README).
- «Questi controlli leggono il comando, non sono una sandbox» (README); `guard.ts` lo ripete: un comando determinato può aggirare
  qualsiasi elenco di schemi.

**Chi decide cosa**

| Che cosa | Chi decide | Natura |
|---|---|---|
| Quale strumento chiamare e con quali argomenti, che cosa scrivere | Lumo (il modello, sul server Proton) | AI, servizio esterno |
| Se una chiamata va confermata | le regole di lumo-cli (`guard.ts`, modalità) | deterministico, locale |
| Se una chiamata confermata viene eseguita | la persona (`y`, `n`, `a` sempre per questo strumento, `f` sempre per questo file) | manuale |
| Quanti messaggi restano, chi può accedere, quale modello risponde | Proton (account, piano, coda di Max) | servizio esterno |
| Quale modello fa un passo con immagini | lumo-cli: solo `lumo-lite` vede le immagini, il passo gira su lite con un avviso (README «Images») | deterministico |
| Quale modello per un ruolo di sotto-agente | tabella scelta da un benchmark (`haiku`→`lumo-lite`, `sonnet`→`lumo-lite` con ragionamento, `opus`→`lumo-max`), modificabile in `settings.json` (README; BENCH) | deterministico, configurabile |

---

## 4. Perché lo fa

| Funzione o scelta | Motivo | Stato della fonte |
|---|---|---|
| Un agente da terminale su un piano Lumo | «Un agente da terminale utile come Claude Code o Codex che gira sul tuo piano Proton Lumo, più supporto di prima classe dentro Reasonance» (ROADMAP, prima riga) | dichiarato |
| Nessun credito API | Il piano si paga già; Lumo Code chiede crediti API; l'app desktop è pesante (MEMORIA, 12/12/2026) | dichiarato dal proprietario in una nota; il README dice solo la prima parte |
| Accesso con il session fork | «Lo stesso metodo dell'app desktop», senza gestire la password, con 2FA e passkey (README) | dichiarato |
| Strumenti client nativi | «Lo stesso meccanismo che l'app desktop usa per i suoi connettori» (README); PROTO lo documenta | dichiarato |
| Compatibilità con i formati di Claude Code (hook, MCP, sotto-agenti, comandi, plugin, stream-json) | chi ha già quella configurazione la porta così com'è; «swissknife gira senza modifiche» (NOTE v0.3.0; ROADMAP v0.3); i programmi che già pilotano Claude Code pilotano lumo-cli allo stesso modo (README) | dichiarato per gli effetti; il motivo di fondo è **ipotesi** |
| Conferme, modalità, azioni sempre confermate, riconferma dopo contenuti web | evitare danni evidenti e istruzioni nascoste nel testo del web; «to stop the obvious damage and prompt-injection exfiltration» (`guard.ts`) | dichiarato nel codice |
| Il progetto è non ufficiale e lo dice | non far credere che Proton lo sostenga; rischio di deriva del protocollo e di politica d'uso (README; ROADMAP «Known risks») | dichiarato |
| Il sito vetrina | nessun motivo scritto nei documenti del progetto oltre alla richiesta (INCARICO). **Ipotesi**: il README oggi è l'unico ingresso e mescola in un solo file «che cos'è», installazione, riferimento e note tecniche; un sito può separare i livelli | ipotesi |

---

## 5. Persone e contesti

Nessun dato sui visitatori: il progetto è appena pubblico, non risultano analitiche, e non ho letto issue o discussioni (non
disponibili in locale). I livelli qui sotto vengono dal testo del README e dai comportamenti previsti dal codice, e sono dichiarati
come **ipotesi** dove manca una prova. Nessuna frase di utenti reali è disponibile: lacuna.

### 5.1 Le famiglie

**A. Chi ha un piano Lumo e vuole un agente da terminale** (la persona per cui il prodotto esiste).
- A1 *Ha Lumo, non ha mai usato un agente da terminale.* Indizi: il README offre l'eseguibile «senza Node.js» e spiega l'`xattr` per
  macOS; spiega a parte cosa sono le modalità. Vuole sapere cosa farà ai suoi file e quanto consuma. Teme di rompere qualcosa e di
  finire la quota. Competenza: apre un terminale, forse non ha Node. **Ipotesi**.
- A2 *Sviluppatore con un terminale, senza un agente.* Vuole il comando da copiare, le piattaforme, il primo avvio in due minuti.
  Teme un client non ufficiale che gli prenda l'account. **Ipotesi**.
- A3 *Chi usa ogni giorno Claude Code o Codex.* Indizi: «nello stile di Claude Code e Codex», Maiusc+Tab «come in Lumo Code e Claude
  Code» (commento in `main.ts`), formati identici, `--claude-plugins`. Cerca l'elenco di cosa c'è e cosa manca, i comandi, i limiti. Legge tabelle, non
  frasi. Porta con sé hook, MCP, sotto-agenti e plugin già scritti. **Ipotesi sul comportamento, indizio forte sul livello**.

**B. Chi controlla** (privacy, sicurezza, rispetto del marchio).
- B1 *Chi ha scelto Proton per la riservatezza e vuole capire cosa esce dal suo computer.* Indizi: il README scrive «lumo-cli never
  sees your password», «Your text never leaves the machine in clear», elenca le azioni sempre confermate, e avverte «these checks
  read the command, they are not a sandbox» e «don't put secrets in them». Vuole fatti con fonte, non rassicurazioni. **Ipotesi sul
  perché, indizio forte sul testo scritto per lui**.
- B2 *Chi legge il codice e le note del protocollo.* Ha bisogno di PROTO, delle fonti, della licenza e di sapere cosa è derivato da
  Proton. Nota: PROTO rimanda a cartelle `ref/` che il repository non pubblica (`.gitignore`).
- B3 *Chi verifica che non si spacci per Proton* (persona di Proton, un legale, la stampa). Indizi: il disclaimer e il vincolo «niente
  marchi Proton/Lumo» (INCARICO). **Ipotesi**.

**C. Chi integra** (editor, host, script).
- C1 *Chi usa Zed o un altro editor ACP*: vuole la configurazione da incollare e sapere che prima serve `lumo-cli login`.
- C2 *Chi guida lumo-cli da un programma* (stream-json) o da Reasonance: vuole formato, flag, esempio, ricetta
  `integrations/reasonance/lumo.json`.
Livello alto; leggono README e HELP.

**D. Chi segue il progetto o contribuisce.** Legge CONTRIBUTING (convenzione dei titoli che decide la versione), ROADMAP, release,
licenza. Contributori esterni: nessuno noto (lacuna).

**E. Chi arriva senza contesto** (un link condiviso, la stampa, curiosi, e dopo le decisioni del §16 anche chi trova il sito da un
motore di ricerca o dalla risposta di un assistente generativo). Non sa cosa sia un agente da terminale né Lumo; ha meno di mezzo
minuto. Gli serve una frase, la cosa «non ufficiale» subito, e un posto dove andare. Può leggere in una qualunque delle 24 lingue
ufficiali dell'UE (§16); nessun dato su quali.

**F. Chi pubblica e cura** (il proprietario e chi lo aiuta). Ogni merge su `main` può pubblicare una release da sola e cambiare
numero di versione (CONTRIBUTING; WORKFLOW `release.yml`). Il sito deve poter essere aggiornato con una pull request e non
restare con un numero di versione vecchio.

Chi decide e compra non esiste come figura: il software è libero e gratuito, si paga Proton. Se un responsabile di gruppo lo valuta
per altri, non c'è alcun dato: lacuna, non lo invento.

### 5.2 Dove ci incontrano

| Superficie | Chi la guarda | Scopo |
|---|---|---|
| README su GitHub e su npm | A, B, C, D | oggi il solo ingresso e il riferimento |
| Sito `site/` (da progettare) | E, A1, A2, B1, B3, poi A3, C | far capire, dare fiducia, far partire; rimandare al riferimento |
| Il terminale | A, C | usare; è anche ciò che il sito deve mostrare |
| `lumo-cli --help` | A3, C | riferimento rapido, in inglese |
| Pagina delle release e note | A, D | versioni, eseguibili |
| `docs/` (ROADMAP, BENCH, PROTO) | B2, D | stato, misure, protocollo |

### 5.3 La stessa cosa detta a chi

Una riga per cosa da dire, una colonna per famiglia. «Corto/subito» è un indizio per il registro, non una scelta di forma.

| Cosa dire | A1 (nuovo) | A2 / A3 (sviluppatore, esperto) | B1 (controlla) | C (integra) | E (da fuori) |
|---|---|---|---|---|---|
| Che cos'è e che cosa fa | una frase, poi un esempio che si vede | una frase, poi l'elenco delle capacità | una frase sobria con il suo limite | una riga | una frase |
| È ufficiale? | subito, in chiaro, vicino al nome | subito | subito, con il motivo e il vincolo sui marchi | breve | subito, prima di tutto il resto |
| Chi decide, cosa fa senza chiedere | le modalità con parole semplici; «ti chiede prima di scrivere» | tabella delle modalità e delle azioni sempre confermate | stessa tabella più il limite («non è una sandbox») | rifiuto senza TTY | a richiesta |
| Cosa succede ai dati | un paragrafo: non vede la password, il testo parte cifrato | idem, con endpoint e cifratura a richiesta | **fatti con fonte**: cosa viaggia cifrato, cosa no (definizioni degli strumenti), dove sta la sessione, che i dialoghi restano salvati in chiaro in locale (CODICE `sessions.ts`, non nel README) | dove sta la sessione | non ora |
| Quanto costa / quota | usa il tuo piano, ogni passo è un messaggio | idem, con `status`, `/usage`, `--max-turns` | idem | `--max-turns` | non ora |
| Come si installa | tre vie, quella senza Node per prima se non ha Node | un comando; le piattaforme | verificabile: sorgenti e workflow di rilascio (`.github/workflows`) | `npm i -g`, binario | link |
| Cosa funziona con cosa | no | tabella di compatibilità | no | tabella: ACP, stream-json, recipe | no |
| Cosa può smettere di funzionare | dichiarato semplice, senza allarmare | idem + rischio di deriva del protocollo | idem + politica d'uso (ROADMAP «Known risks») | idem | idem |
| Licenza e codice | link | link | **fonte primaria**: licenza GPL-3.0-only, repository, note del protocollo | link | link |

### 5.4 Registri

Da ricavare dalla ricerca (`references/riferimenti.md` §1, «I registri»): come cambiano linguaggio, densità, gerarchia e movimento
fra home, guida a passi, riferimento tecnico, pagina di fiducia. Non fisso il numero. Lacuna deliberata, per ora.

---

## 6. Superfici

| Superficie | Lavoro | Stato | Contratto di identità e adattamento |
|---|---|---|---|
| Terminale (`src/cli/main.ts`, `screen.ts`) | il prodotto: sessione interattiva, uno-prompt, ACP, stream-json | esiste, v0.4.0 | gira su colonne variabili; schermate: avvio, prompt con riga di stato, spinner, richieste di conferma con diff, menu per le domande a scelta multipla di Lumo; versione semplice con `LUMO_CLI_PLAIN=1`, `NO_COLOR` e senza TTY (README; `screen.ts`). Il sito non può cambiarlo, può mostrarlo |
| README (GitHub, npm) | ingresso e riferimento di fatto, 174 righe, inglese | esiste | resta la fonte per comandi e opzioni; il sito non deve contraddirlo |
| `lumo-cli --help` | riferimento rapido | esiste | inglese |
| Sito `site/` | vetrina: capire, fidarsi, installare, trovare il riferimento | **da progettare, cartella vuota** | statico (vedi §12); deve rimandare a repository, npm, release e licenza; lingua e identità visiva: non in questo documento |
| Il sito fuori dal sito: risultato di ricerca (titolo, descrizione), anteprima di un link condiviso (Open Graph e Twitter Card, immagine 1200×630 per lingua), risposta di un assistente generativo (JSON-LD, `llms.txt`) | farsi riconoscere e scegliere prima di essere aperto | **da progettare** (DECISIONI, §16) | sono superfici che vedono E e A prima di arrivare; devono dire le stesse cose del sito, con le stesse cautele sull'ufficialità |
| GitHub Releases | versioni, note, eseguibili per cinque piattaforme | esiste, automatico | le note le scrive `scripts/release.mjs` dai titoli dei commit, o a mano in `.github/release-notes/` |
| Pagina npm | README + metadati | esiste | `homepage` in package.json punta al repository, non al sito (da cambiare quando il sito esce, fuori dal mio incarico) |
| `docs/` | ROADMAP (inglese), BENCH e PROTO (italiano) | esistono | note tecniche; ROADMAP ha elenchi invecchiati (§2) |
| `integrations/reasonance/lumo.json` | ricetta dati per Reasonance IDE | esiste | caricabile solo quando Reasonance avrà il caricatore (MEMORIA) |

Passaggi fra superfici: oggi README → repository/npm/release. Il sito sarà un punto in più: nessun collegamento dal README
esiste ancora (il sito non c'è).

Nel repository non risultano un backoffice, e-mail, notifiche o documenti stampabili del progetto.

---

## 7. Piattaforme e motori

| Superficie | Dove gira | Fonte |
|---|---|---|
| lumo-cli (npm) | Node.js 22 o successivo (`engines`) | package.json |
| lumo-cli (eseguibile) | Linux x64 e arm64, macOS Apple e Intel, Windows x64; costruiti con `binaries.yml`; su macOS, se il sistema blocca il primo avvio: `xattr -d com.apple.quarantine lumo-cli` | README; WORKFLOW |
| Portachiavi | macOS e Linux (Secret Service); Windows: file 0600 per ora | README |
| Sito | documento statico servito da GitHub Pages (HTTPS, senza logica sul server, senza intestazioni personalizzate): lo apre qualunque browser, quindi i **tre motori** della skill (Chromium, Firefox, WebKit) e **tutti** i dispositivi di `dispositivi.mjs`. Nessun dato su quali browser usino i visitatori | skill; limite GitHub Pages: **da verificare** quando Pages sarà acceso |

**Lingue del sito** (DECISIONI, §16): le 24 lingue ufficiali dell'UE (bg, cs, da, de, el, en, es, et, fi, fr, ga, hr, hu, it, lt, lv, mt,
nl, pl, pt, ro, sk, sl, sv); lingua di partenza l'inglese, come il README. L'impaginazione deve reggere testi più lunghi (de, fi, hu), gli
alfabeti greco e cirillico (el, bg) e i segni diacritici di tutte. Il prodotto stesso (terminale, README, `--help`) è solo in inglese:
il sito tradotto descrive un prodotto che non lo è, e la pagina deve dirlo (§13).

**Come lo guarda il proprietario** — lacuna: nessun file dice con quali dispositivi, browser, dimensioni di schermo e input prova il
sito. La macchina su cui si lavora a questo progetto è Linux; non so con che cosa guardi il sito il proprietario. Va chiesto prima delle prove con Chrome MCP
(`references/browser.md`, «Il prodotto»).

---

## 8. I percorsi del prodotto

Formato: persona → bisogno → ingresso → azioni e dati → regole → esito → errore e recupero → motivo.

**P1. Primo accesso**
- Persona: A (tutti). Bisogno: poter usare il piano dal terminale senza dare la password a un programma non ufficiale.
- Ingresso: `lumo-cli login` (o `--no-browser` se non c'è un browser sul posto).
- Azioni e dati: stampa un link; la persona accede su account.proton.me, anche da un altro dispositivo, con 2FA o passkey; lumo-cli
  aspetta, riscatta il fork, salva la sessione, poi stampa la quota rimasta (`cmdLogin`).
- Regole: password mai vista; sessione nel portachiavi o in un file 0600; attesa massima 10 minuti.
- Esito: «Signed in. Session saved.» e la quota rimasta; `lumo-cli status` mostra sessione, quota e modelli.
- Errore e recupero: «Sign-in timed out» o «cancelled» (rilancia `login`); accesso riuscito ma controllo della quota fallito
  (avviso, si prosegue); non connesso (`status`: «not signed in. Run `lumo-cli login`»); `lumo-cli logout` dimentica la sessione.
- Motivo: senza accesso il resto non parte; è la parte che più spaventa chi controlla.

**P2. Una sessione di lavoro** (uso ricorrente)
- Persona: A2, A3. Bisogno: fare un lavoro nel proprio progetto con Lumo, restando in controllo.
- Ingresso: `lumo-cli` nella cartella del progetto (anche con un prompt iniziale).
- Azioni e dati: appare l'avvio con versione, modello, modalità e cartella; la persona scrive; la risposta scorre; durante l'attesa
  uno spinner dice che cosa sta girando e da quanto; per ogni scrittura o comando in `ask` compare la domanda
  «Allow … ? [y]es / [n]o / [a]lways for X / [f] always for this file», con il diff; la riga di stato sotto il prompt mostra
  modello, modalità, barra del contesto e messaggi rimasti; `@file` allega, `!comando` esegue, `/…` comanda, Maiusc+Tab cambia
  modalità, Ctrl+C ferma la risposta, Ctrl+D esce.
- Regole: modalità e azioni sempre confermate (§3); ogni passo un messaggio; oltre il 75% del contesto Lumo suggerisce `/compact`,
  oltre il 90% avviene prima del messaggio successivo.
- Esito: file cambiati o risposta ottenuta, sessione salvata e riprendibile; `/undo` annulla l'ultima modifica di Lumo a un file.
- Errore e recupero: `[stopped]` con Ctrl+C; risposta interrotta da una connessione caduta: ripresa dal punto in cui si era fermata;
  `/undo`, `/rewind [n]`; Max occupato: `--answer-now` (non visto dal vivo, PROTO); un comando di shell già eseguito non si annulla.
- Motivo: è il valore del prodotto; la fiducia nasce dalle conferme visibili.

**P3. Un solo prompt, da script**
- Persona: A3, C2. Ingresso: `lumo-cli -p "…" [--plan|--yolo|--json-schema …|-o stream-json]`.
- Dati: il prompt entra, esce testo, JSON secondo schema (senza strumenti, in un giro) o NDJSON.
- Regole: senza TTY le azioni sempre confermate sono rifiutate; `--json-schema` risponde solo con quel JSON.
- Errore: codice di uscita e messaggio su stderr (`error: …`). Motivo: usarlo come un comando nei programmi.

**P4. Riprendere e governare le sessioni**
- `lumo-cli sessions`, `-r <id>`, `/fork`, `/rewind`, `/compact`, `/rename`; titoli automatici (un messaggio Lite) disattivabili con
  `--no-title`. Le conversazioni stanno in `~/.config/lumo-cli/sessions/<id>.json`, permessi 0600, come testo semplice (CODICE
  `sessions.ts`; il README non lo dice). Motivo: lavori lunghi che non stanno in una sessione.

**P5. Estendere**
- Persona: A3. Cartelle `./.lumo/{skills,agents,commands}`, `~/.config/lumo-cli/…`, `--skill-dir`, `--mcp-config`, `lumo-cli mcp add`,
  `--plugin-dir`, `--claude-plugins`. Regole: ogni script o comando di una competenza segue le regole delle approvazioni; i risultati
  MCP contano come contenuto esterno; fino a 3 sotto-agenti in parallelo. Esito: gli strumenti arrivano a Lumo come
  `mcp__<server>__<tool>`. Errore: «MCP server "x" not available: …» in giallo, si prosegue senza. Motivo: portare con sé la
  configurazione già scritta.

**P6. Dentro un editor (ACP)**
- Persona: C1. Ingresso: voce `agent_servers` nei `settings.json` di Zed. Prima `lumo-cli login` in un terminale. L'editor mostra le
  richieste di permesso con il diff; sessioni nuove e salvate; annullamento della risposta. Errore: non ho verificato nel codice ACP che cosa veda l'editor se manca l'accesso (il README dice solo «Sign in first»).

**P7. Installare**
- Persona: A1, A2. Tre vie (README «Install»): `npm install -g @brianidavide/lumo-cli` (Node 22+); eseguibile da scaricare dalle
  release (cinque piattaforme), scompattare, mettere nel PATH; dai sorgenti (`git clone`, `npm install`, `npm run build`, `npm link`).
  Errore: Node troppo vecchio; macOS blocca il primo avvio (`xattr`); PATH. Motivo: chi non ha Node deve poter partire.

**P8. Documenti e immagini** (A)
- Lumo crea documenti (`create_artifact`) e immagini nella cartella di lavoro; `--aspect` sceglie le proporzioni. Solo `lumo-lite` vede
  le immagini che arrivano da `/image`, da `@file` o dagli strumenti.

---

## 9. I compiti di chi visita la pagina

Il sito è una superficie nuova: i compiti sono ricavati dai percorsi sopra e dalle famiglie, non da un sito esistente. Ogni compito
ha: persona → bisogno → ingresso → azioni → regole → esito → errore → motivo.

**T1. Capire in pochi secondi che cos'è, per chi, e che non è ufficiale**
- E, A1, B3. Ingresso: link condiviso, README, risultato di ricerca, risposta di un assistente (T11). Azioni: leggere il primo schermo. Regole: il «non ufficiale» non può essere
  nascosto né seguire la promessa; niente marchi Proton o Lumo (INCARICO). Esito: sa dire con parole sue cosa fa e che non è di
  Proton. Errore: crede che sia un prodotto Proton, o non capisce cos'è un agente da terminale e se ne va. Motivo: tutto il resto
  dipende da questo.

**T2. Capire se ci si può fidare**
- B1, A2. Ingresso: dal primo schermo o da un link «come funziona». Azioni: leggere cosa viaggia, cosa resta, come ci si accede,
  cosa lo ferma, che licenza ha; aprire il codice e le note del protocollo. Regole: dire solo ciò che sta nel README o nel codice;
  tenere i limiti dichiarati nel README («può smettere di funzionare», «non è una sandbox», «le definizioni degli strumenti non
  sono cifrate», politica d'uso); che le conversazioni restino salvate in locale in chiaro (CODICE) è un fatto che B1 vorrebbe sapere: se e come dirlo lo decide
  il proprietario (§15, punto 3). Esito: sa cosa accade ai suoi dati e dove verificarlo. Errore: scambia un sito vago per prova; non trova la fonte.
  Motivo: è ciò che un account Proton ha da perdere.

**T3. Vedere il prodotto al lavoro**
- E, A1, A2. Il prodotto è testo in un terminale, non una pagina. Azioni: guardare una sessione vera (domanda, strumenti, conferma,
  risultato). Regole (`references/presidi.md`): ciò che si mostra deve corrispondere al prodotto o essere dichiarato come esempio; una
  dimostrazione si riconosce come tale e non mostra un esito che non c'è stato (§14).
  Esito: capisce cosa farà al suo progetto e come lo controlla. Errore: pensa che sia un chatbot; non capisce che il testo dopo
  `?` è una richiesta del programma a lui. Motivo: è la sola cosa che un agente da terminale non spiega a parole.

**T4. Installare e fare il primo avvio**
- A1, A2. Azioni: scegliere la via (npm, eseguibile, sorgenti) per il proprio sistema, copiare un comando, eseguire `login`, aprire il link,
  tornare al terminale, lanciare `lumo-cli`. Regole: comandi esatti come nel README; Node 22+; macOS `xattr`; il link di login si
  apre su qualsiasi dispositivo. Esito: la sessione parte e la riga di stato mostra la quota. Errore: Node vecchio, quarantena di macOS,
  PATH, attesa di 10 minuti scaduta. Motivo: qui si perde chi non ha esperienza.

**T5. Capire cosa può fare l'agente senza chiedere**
- A1, B1. Azioni: leggere le quattro modalità e le azioni sempre confermate; capire come si cambia modalità. Regole: dire che sono
  controlli sul comando, non una sandbox. Esito: sceglie la modalità. Errore: usa `yolo` senza capire. Motivo: è il timore principale.

**T6. Cercare un'informazione precisa** (comando, opzione, compatibilità, configurazione di Zed, formato stream-json)
- A3, C. Azioni: cercare, saltare a una sezione, copiare un esempio. Regole: nessuna funzione che non esista; versione indicata.
  Esito: copia ed esegue. Errore: informazione vecchia rispetto alla versione. Motivo: la ripetizione quotidiana.

**T7. Orientarsi e tornare** — tutti. Link diretti a una sezione, indietro senza perdere il punto, lettura da telefono, tastiera.

**T8. Seguire il progetto** — D, F. Versione, release, roadmap, come contribuire, licenza, segnalare un problema.

**T9. Leggere un testo tecnico lungo con comodità** — B2, A3. Note del protocollo, benchmark, riferimento dei comandi.

**T10. Leggere un confronto di numeri** — A3, B2. La tabella del benchmark (6 configurazioni, 5 compiti, messaggi, tempi) e la riga di
stato (barra del contesto, messaggi rimasti). Dati reali in BENCH; non vanno abbelliti (BENCH dichiara due ripetizioni: varianza poco
stimata).

**T11. Riconoscere il sito prima di aprirlo** — E, A. Un risultato di ricerca, l'anteprima di un link in una chat o nei social, o la
risposta di un assistente generativo che cita il sito (DECISIONI, §16). Azioni: leggere titolo, descrizione, immagine e frase che li
accompagnano. Regole: dicono in chiaro cosa fa il prodotto e per chi, e che non è di Proton, con le stesse parole e le stesse cautele
del sito; niente che il sito non dica. Esito: chi clicca sa dove arriva. Errore: l'anteprima o la risposta dà l'impressione di un
prodotto ufficiale, o promette ciò che non esiste (§13). Motivo: per molti è il primo e unico contatto.

**T12. Leggere nella propria lingua e cambiarla** — tutti. 24 lingue UE (§16). Azioni: arrivare già nella propria lingua o scegliere,
cambiare lingua senza perdere il punto della pagina, tornare. Regole: il prodotto è solo in inglese (comandi, messaggi, `--help`): ciò
che il sito traduce non deve far credere il contrario; i comandi e i messaggi del programma restano com'erano. Esito: legge e copia i
comandi giusti. Errore: testo troncato o sovrapposto in una lingua lunga; una lingua con testo non tradotto senza dirlo; perdere il
punto. Motivo: decisione del proprietario.

---

## 10. Regole e conseguenze

| Che cosa | Dove | Reversibile? | Fonte |
|---|---|---|---|
| Sessione Proton (token) | portachiavi o `~/.config/lumo-cli/session.json` (0600) | sì, `lumo-cli logout` | README; `session.ts` |
| Conversazioni | `~/.config/lumo-cli/sessions/<id>.json` (0600), JSON semplice | si cancellano a mano; `/rewind` toglie scambi dalla conversazione, non cambia file | `sessions.ts` |
| Note per Lumo | `./LUMO.md`, `~/.config/lumo-cli/LUMO.md` | sì, a mano | README |
| File del progetto | scritti da `write_file` e `edit`, con diff | sì per l'ultima modifica di Lumo (`/undo`); non per quelle già fuori sessione | HELP; `main.ts` |
| Comandi di shell | eseguiti dopo conferma (modalità) | **no** | README |
| Dati verso Proton | testo cifrato per richiesta; definizioni degli strumenti non cifrate; richiesta di titolo (1 messaggio Lite); controllo della quota | non si ritirano | README; PROTO; gli unici indirizzi di rete scritti nel codice sono `lumo.proton.me` e `account.proton.me` (ricerca nei sorgenti) |
| Dati verso altri | solo se la persona configura server MCP, hook o comandi che li chiamano | sotto la sua responsabilità | README |
| Quota | un messaggio per giro; Max e Lite contati a parte; immagini a parte | no | README; ROADMAP |
| Attese | coda di Max; ripresa dello stream; spinner con tempo reale | — | PROTO; `screen.ts` |
| Errori | `error: …` su stderr, avvisi in giallo per MCP o quota | — | `main.ts` |

---

## 11. Esito utile e fallimento

**Per il prodotto** (da README e codice): la persona ha una sessione che parte, vede la quota, lavora con conferme visibili e ottiene
i file. Fallimento: un comando eseguito che non voleva, la quota finita senza accorgersene, un accesso rifiutato, un progetto che
smette di funzionare perché Proton ha cambiato il protocollo (ROADMAP «Known risks»).

**Per la pagina**: nessun segnale è misurabile dalla pagina (nessuna analitica, nessun backend). Segnali indiretti: chi legge sa dire
in una frase cos'è e che non è di Proton (T1); chi vuole installare arriva a `lumo-cli status` senza aprire il README (T4); le
domande che il sito dovrebbe già chiarire non tornano nelle issue (non misurabile oggi); stelle, scaricamenti npm e release sono segnali
di interesse, non di comprensione. **Fallimento per questa persona**: installare qualcosa credendolo ufficiale; non capire cosa
comanda l'agente; lasciare perdere senza trovare il codice; copiare un comando che non funziona sul suo sistema; scoprire dopo che
le conversazioni restano in chiaro sul disco quando la pagina parlava di riservatezza.

---

## 12. Vincoli e confini

| Vincolo | Fonte | Effetto sul sito |
|---|---|---|
| Sito statico su GitHub Pages, nessun backend | INCARICO | niente moduli che inviano, account, contatori, database; tutto è file |
| Posizione: cartella `site/` del repository | INCARICO | un workflow di Pages deve pubblicare quella cartella (non esiste: `WORKFLOW` ha solo `release.yml` e `binaries.yml`); la pubblicazione da ramo accetta solo la radice o `docs/` (regola di GitHub Pages, da verificare), e `docs/` è già occupato dalle note |
| Progetto non affiliato a Proton; niente marchi Proton o Lumo | INCARICO; README | nessun logo, nome di prodotto reso come marchio, mascotte o immagine di Proton o Lumo; i nomi compaiono solo come testo per dire con quale servizio funziona (come fa il README); il sito non deve sembrare ufficiale |
| Nota sul vincolo dei marchi | `screen.ts` (commento sul banner): «Lumo's mascot is a cat» | il banner del terminale richiama la mascotte di Lumo; quanto questo conti rispetto al vincolo «niente marchi» non è deciso in questo documento: lacuna (§15, punto 13) |
| Licenza nel repository: GPL-3.0-only | `LICENSE`; package.json | il sito è nel repository: ogni risorsa che contiene (codice, caratteri, immagini) deve avere una licenza compatibile e dichiarata; il testo della licenza e il rimando devono essere raggiungibili dal sito |
| Non inventare funzioni | INCARICO | ogni cosa che il sito dice del prodotto deve stare nel README o nel codice (registro al §13) |
| Convenzione dei titoli: `docs:` e `chore:` non pubblicano; `feat:` e `fix:` pubblicano una release; un merge su `main` può versionare da solo | CONTRIBUTING; `release.yml` | un cambiamento del sito deve avere un titolo `docs(site): …` o `chore(site): …`, altrimenti scatta una release |
| Indirizzo: per una pagina di progetto GitHub Pages è `https://brianidavide.github.io/lumo-cli/` | convenzione di GitHub Pages; **da verificare** quando Pages è acceso; dominio personalizzato non deciso | tutti i percorsi interni relativi, non assoluti dalla radice |
| Limiti dichiarati dal README da non attenuare | README; ROADMAP | «può smettere di funzionare», «non è una sandbox», «definizioni degli strumenti non cifrate», politica d'uso |
| Piattaforme e Node | package.json; README | le istruzioni di installazione seguono il README |
| Nessuna decisione presa su: analitiche, cookie, caratteri e script di terzi, dominio | — | **da decidere**; ipotesi per il pubblico B: nessuna richiesta a terzi |
| Reperibilità: titoli e descrizioni per pagina, intestazioni corrette, URL canonico, `hreflang` per ogni lingua, `sitemap.xml`, `robots.txt`, prestazioni e accessibilità (SEO); JSON-LD `SoftwareApplication` e `FAQPage` dove ci sono domande vere, `llms.txt`, testo che dica in chiaro che cosa fa il prodotto e per chi (GEO); Open Graph e Twitter Card complete con un'immagine 1200×630 per lingua | DECISIONI, punto 3 | il contenuto deve stare nell'HTML statico, non essere disegnato da JavaScript; un URL per lingua; ogni lingua ha la sua anteprima; le FAQ strutturate devono essere domande vere (le paure di §5.1) |
| Lingue: le 24 lingue UE, partenza in inglese | DECISIONI, punti 2 e 5 | impaginazione per testi lunghi, alfabeti greco e cirillico, diacritici; il selettore di lingua e gli URL fanno parte della navigazione |
| Il testo visibile lo scrive Codex con la skill `writer` di swissknife; i ruoli di design lavorano con segnaposto marcati o con testi di Codex e non riscrivono il copy | DECISIONI, punto 4 | nei documenti di design i testi sono dichiarati segnaposto; le affermazioni consentite sono quelle del §13 |
| Accessibilità | nessun vincolo del proprietario oltre le regole della skill | si applica `presidi.md`: tastiera, testo grande, movimento ridotto, senza JavaScript |

---

## 13. Che cosa la pagina può dire del prodotto

Affermazioni usabili (con fonte) e affermazioni da non fare.

| Affermazione | Fonte | Stato |
|---|---|---|
| «Usa il tuo piano Lumo, non crediti API» | README | usabile |
| «Non vede la tua password; 2FA e passkey funzionano» | README; `fork.ts` | usabile |
| «Il testo non esce in chiaro; cifratura AES-GCM per richiesta» | README; `crypto.ts` | usabile, con la riserva sulle definizioni degli strumenti |
| «Quattro modalità; azioni sempre confermate; non è una sandbox» | README; `guard.ts` | usabile |
| «Funziona su Linux, macOS, Windows; Node 22+, oppure eseguibile» | README; WORKFLOW | usabile |
| «Gli hook, i server MCP, i sotto-agenti, i comandi e i plugin di Claude Code funzionano senza modifiche» | README; NOTE v0.3.0 («verificato dal vivo su un piano Visionary») | usabile con la dicitura «verificato dal vivo il 12-13/12/2026 su un piano Visionary»; non c'è una prova registrata nel repository |
| «Verificato dal vivo su un account reale» | ROADMAP (12/12/2026) | usabile con la data e la dicitura; nessuna registrazione trovata |
| «Funziona in Zed (ACP)» | README | usabile; l'effetto in Zed non l'ho provato |
| «Funziona con Reasonance» | README (ricetta), ROADMAP M3 | **da limitare**: esiste la ricetta; il caricatore di Reasonance non c'è (MEMORIA) |
| «Aggiornamento automatico», «`lumo-cli update`» | ROADMAP M2 | **non esiste** |
| «Sincronizza le sessioni con l'app web» | ROADMAP M2 | **non esiste** |
| «Windows Credential Manager» | ROADMAP M2 | **non esiste** (Windows usa il file) |
| «Oltre alla sessione, sul tuo computer non resta niente» (o frasi equivalenti) | — | **da non dire**: le conversazioni restano in chiaro in `~/.config/lumo-cli/sessions` (CODICE `sessions.ts`) |
| «lumo-cli parla la tua lingua» (dopo la traduzione del sito in 24 lingue) | CODICE: messaggi, domande di conferma e `--help` sono in inglese e nei sorgenti non c'è un sistema di traduzione (ricerca di `i18n`, `locale`, `Intl`) | **da non dire**; i comandi da copiare restano quelli inglesi |
| Qualunque elenco «prossimamente» tratto da M1, M2, M3 | ROADMAP | **da aggiornare prima**: molte voci sono già fatte (§2) |
| Il rischio con i termini di Lumo | README; ROADMAP «Known risks»; MEMORIA (il tema è già stato discusso con il proprietario) | la pagina riporta ciò che dice il README, ROADMAP «Known risks» compreso, senza valutazioni legali proprie; quanto dirne è una decisione del proprietario |

---

## 14. Prove disponibili

- **Terminale reso senza account**: le funzioni di `screen.ts` (`banner`, `statusLine`, `contextBar`, `rule`) sono esportate e
  deterministiche, con i test in `test/screen.test.ts`; si possono far girare con `tsx` e fotografare in un terminale vero (anche in
  larghezze diverse: `statusLine` taglia i pezzi meno importanti sotto certe colonne). Possibile, non fatto.
- **Sessione interattiva senza account**: possibile con un piccolo server finto (`LUMO_CLI_BASE_URL`, `LUMO_CLI_ACCOUNT_URL`,
  `LUMO_CLI_SESSION_STORE=file`, configurazione in una cartella temporanea) che risponde con flussi SSE scritti a mano; oggi esiste
  solo il finto di `test/helpers/mock-lumo.ts`, che sostituisce `fetch` dentro i test. Le risposte sarebbero di scena, non di Lumo:
  vanno dichiarate come dimostrazione. Possibile, non fatto.
- **Sessione vera**: richiede l'account del proprietario e consuma la quota Max (MEMORIA: «tenerle brevi e dichiarare il consumo»).
  Decisione del proprietario, non di un worker.
- **Immagini del prodotto esistenti**: nessuna nel repository fuori da `bench/out/` (che sono prove del benchmark dei ruoli di design,
  non del prodotto). Nessuna registrazione, `.cast` o GIF. Lacuna.
- **Misure**: il benchmark (BENCH) è reale ma limitato; i punteggi sono dei controlli automatici.
- **Test**: 24 file di test in `test/` (vitest); l'esito di oggi non l'ho lanciato.
- **Release e versioni**: leggibili da `package.json`, dal git log e da `.github/release-notes`.

---

## 15. Lacune e domande

Chiedono una decisione del proprietario o una ricerca:

1. Dispositivi, browser, dimensioni e input con cui il proprietario guarda il sito (§7).
2. Lingue: decise (24 lingue UE, partenza in inglese: §16). Restano aperti: chi traduce e chi rivede le 24 traduzioni; che cosa si fa
   con i testi del prodotto, che sono solo in inglese; se BENCH e PROTO (in italiano) compaiono sul sito e in quale lingua.
3. Se il sito parla del salvataggio in chiaro delle conversazioni e se il README va aggiornato di conseguenza (§13).
4. Se il sito presenta Reasonance (è un progetto dello stesso autore, MEMORIA) e con che parole, visto che il caricatore non c'è.
5. Quanto dire del rischio con i termini d'uso (§13).
6. Chi mostra una sessione vera (consuma quota) e quando; altrimenti una dimostrazione dichiarata (§14).
7. Dominio, analitiche, cookie, caratteri e risorse di terzi (§12).
8. Chi aggiorna il numero di versione sul sito a ogni release; il sito non deve restare indietro (§5.1 F).
9. GitHub Pages è acceso? Il repository è pubblico per le parole del proprietario (DECISIONI, punto 1; la nota di progetto del 12/12
   lo dava ancora privato, MEMORIA). Non ho controllato su GitHub.
10. Nessun dato su visitatori, richieste degli utenti o issue: livelli e ipotesi dei §5.1 vanno corretti da chi ha quei dati.
11. PROTO cita `ref/…` (non pubblicato): un sito che rimandasse a quelle note avrebbe riferimenti spezzati.
12. ROADMAP con elenchi invecchiati (§2).
13. Il banner del terminale richiama la mascotte di Lumo (commento in `screen.ts`): se e come comparirà nel sito, rispetto al vincolo sui marchi, va deciso dal proprietario (§12).

---

## 16. Decisioni del proprietario arrivate a lavoro avviato (13/12/2026)

Dal file `decisioni-proprietario.md`, aggiunto mentre scrivevo questa scheda (01:08, dopo la prima stesura). Riporto qui le parole del
proprietario e ciò che cambiano; le decisioni sull'aspetto (marchio, colore) non sono qui perché non appartengono alla scheda del
progetto.

| Punto | Parole del proprietario | Che cosa cambia nella scheda |
|---|---|---|
| 1. Il sito | un sito statico su GitHub Pages, nel repository pubblico brianidavide/lumo-cli | conferma il vincolo del §12 e che il repository è pubblico |
| 2. Lingua di partenza | inglese, come il README (parte del punto 2, «ok per tutto») | §7 |
| 3. Qualità e reperibilità | «mi raccomando, fai anche una bella seo, geo, tutti gli ogtag etc. Voglio un lavoro fatto bene.» Con l'elenco SEO, GEO, Open Graph e Twitter Card del §12 | nuove superfici (§6), nuovi compiti T11 (§9), vincolo di contenuto nell'HTML statico e di un URL per lingua |
| 4. Il testo | «Il copy lascialo a codex da fargli fare con writer.» | i ruoli di design non scrivono il copy: segnaposto marcati o testi di Codex |
| 5. Le lingue | «Traduzione in tutte le lingue UE.» Le 24 lingue ufficiali: bg, cs, da, de, el, en, es, et, fi, fr, ga, hr, hu, it, lt, lv, mt, nl, pl, pt, ro, sk, sl, sv | §5.1 E, §7, compito T12, vincolo del §12 |

Conseguenze da tenere d'occhio, non decise: 24 versioni di ogni testo moltiplicano le prove (ogni lingua per tutti i dispositivi); gli URL
per lingua e `hreflang` sono navigazione (§12); un prodotto solo inglese descritto in 24 lingue è un rischio di promessa (§13): la pagina
non deve far credere che il programma parli la lingua del visitatore.
