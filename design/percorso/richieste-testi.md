# Richieste di testi a Codex (dalla direzione, incarico 07)

Testi che l'impaginazione chiede e che `testi/en/site.md` non ha. Per ora la pagina usa ciò che c'è o un'etichetta provvisoria, indicata qui.

| Blocco | Dove | Motivo | Per ora |
|---|---|---|---|
| `hero.title` senza « \| » per il titolo visibile | h1 del primo schermo | « \| » è la forma del `<title>`; nel titolo grande resta un segno orfano a fine riga (lo si è attenuato di colore). Serve una forma per l'h1, per esempio nome e descrizione in due pezzi, decisa da Codex | testo com'è, pipe attenuata |
| `a11y.skip` | collegamento «salta al contenuto» | manca | «Skip to content» (provvisorio) |
| `nav.label` | nome del gruppo delle sezioni per i lettori di schermo | manca | «Sections» (provvisorio) |
| `copy.button`, `copy.done`, `copy.failed` | tasto di copia del comando | etichette per lettori di schermo e stato | «Copy», «Copied» (provvisori); errore senza testo |
| `demo.replay` | pulsante ↻ della sessione | manca | «Replay» (provvisorio) |
| `demo.mode` | nome del pulsante della modalità | serve un nome accessibile che dica che si può cambiare | «mode ask, press to switch» (provvisorio) |
| `demo.hint` | sotto la sessione | uso unito `example.edit` (ultima frase) e `permissions.modes` (prima frase): una frase sola che dica che y/n e la modalità si provano qui sarebbe più corta | i due testi interi |
| `nav.sections` in forma breve | testata al computer | le 8 voci non stanno con il selettore della lingua; uso 4 voci delle 8 così come sono | First session, Permissions, Data and storage, FAQ |
| `lang.unavailable` | lingue non ancora pubblicate nell'elenco | spiegare perché sono spente | nessun testo, solo colore attenuato |

# Richieste di testi a Codex (pagina intera, incarico 09)

| Blocco | Dove | Motivo | Lunghezza | Per ora |
|---|---|---|---|---|
| `nav.menu` | pulsante del menu al telefono | nome del pulsante che apre le sezioni | 1 parola | «Sections» (provvisorio, lo stesso di `nav.label`) |
| `demo.keys` | riga dei tasti della sessione al telefono | nome del gruppo dei tasti y, n, a, f, ⇧⇥ | 2-4 parole | «Answer keys» (provvisorio) |
| `install.tabs` | le tre schede dell'installazione | etichette brevi per npm, archivio, sorgenti | 1-2 parole l'una | «npm», «Archive», «Source» (provvisori) |
| `permissions.try` | sopra la tabella viva dei permessi | una frase che dica che la modalità si sceglie qui e le stesse sei chiamate si rifanno | 1 frase | nessun testo; il titolo della tabella è la colonna «Local tools» di `permissions.modes` |
| `permissions.web` | il comando `● web_search` della tabella | nome accessibile: aggiunge contenuto dal web alla sessione | 1 frase breve | «Add web content to the session» (provvisorio) |
| `permissions.rules` | Permessi, dopo `permissions.guards` | 0.7.0: regole salvate `allow`/`ask`/`deny`, tasto `s` (se il sito va alla 0.7.0, `domande.md` 1) | 2-3 frasi | `[testo da Codex]` |
| `permissions.trust` | Permessi | 0.7.0: fiducia del progetto, `lumo-cli trust` | 2 frasi | `[testo da Codex]` |
| `data.machine`, `data.lumo` | Dati, intestazioni delle due colonne | dire «su questo computer» e «verso Lumo» | 2-4 parole | i nomi del prodotto: `~/project` e `lumo.proton.me` (dal README) |
| `quota.apikey` | Modelli e quota | 0.7.0: chiave API, crediti API, `login --with-api-key` | 2-3 frasi | `[testo da Codex]` |
| `quota.try` | Modelli e quota, comando che rifà i giri | nome del pulsante che rimanda la richiesta | 1-2 parole | «↻» con nome «Replay» (come `demo.replay`) |
| `benchmark.caption` | Benchmark | didascalia della tabella per lettori di schermo | 1 frase | `benchmark.title` |
| `footer.install` | piede | un invito a installare prima dei collegamenti, come la chiusura dei riferimenti | 1 frase | `install.title` («Install lumo-cli») |

# Testi provvisori dello stato e degli errori (completamento, incarico 11)

Etichette che la pagina ha dovuto avere per stati ed errori e che non stanno in `testi/en/site.md`. Sono mie e provvisorie: Codex le sostituisce (o le conferma). Nel codice stanno in un solo punto per ciascuna: gli attributi `data-copia-*` del `body` e la nota delle lingue nell'HTML.

| Blocco | Dove | Motivo | Per ora |
|---|---|---|---|
| `copy.done` (già richiesto) | nome del tasto di copia dopo la copia, e annuncio per i lettori di schermo | `body[data-copia-fatta]` | «Copied» |
| `copy.failed` (già richiesto, era «errore senza testo») | avviso sotto il comando quando la copia non riesce, nome del tasto e annuncio | la persona deve capire che cosa è successo e che cosa fare: il testo è già selezionato | «Copy failed. Select the text and copy it by hand.» (`body[data-copia-fallita]`) |
| `lang.unavailable` (già richiesto, era «solo colore attenuato») | nota in fondo all'elenco delle lingue aperto | il grigio da solo non dice perché le lingue non rispondono | «Greyed-out languages are not published yet.» |
| `a11y.language` | nome del pulsante della lingua al telefono, dove la scritta non si vede | «English» da solo non dice che cosa si sceglie | «Page language» (è già la scritta visibile al computer: nessun testo nuovo) |


# 21/12/2026 — struttura del sito (incarico 20, fase 1)

Blocchi nuovi che la pagina chiede e che non stanno in `testi/en/site.md`. Nella pagina sono segnaposto gialli `[[TESTO: …]]` (classe `.segnaposto`, attributo `data-testo` = il blocco). Le lunghezze sono quelle che il disegno regge a 320 px e che tengono la pagina a 390 sotto i 10 schermi (misurata a 9,8 con testo di prova di queste lunghezze): più lunghe vanno a capo e allungano la pagina. Nessun numero del benchmark va scritto nei testi: voto, posto, data, giri, lavori, minuti, messaggi, controlli, versione provata e stato della roadmap la pagina li prende da `site/assets/benchmark.json`; nei modelli `{posto}`, `{totale}`, `{name}`, `{n}` sono riempiti dalla pagina.

Secondo giro (105 blocchi; «nuovo» = chiesto in questo giro):

| Blocco | Dove | Che cosa e quanto | |
|---|---|---|---|
| `status.grade` | first screen, status strip | grade, 2 w. |
| `status.rank` | first screen, status strip | {posto} of {totale} |
| `status.unofficial` | first screen, status strip | unofficial |
| `status.link` | first screen, status strip | see bench, 2 w. |
| `benchmark.lead` | Benchmark section | one line: same request, fresh folder, no time limit, graded blind |
| `benchmark.judges.both` | Benchmark section | both judges, 2 words |
| `benchmark.judge` | Benchmark section | «{name}'s grade», 3 words |
| `benchmark.method.title` | Benchmark section | how we measure, 3 words |
| `benchmark.method.tasks` | Benchmark section | tasks, 1 word |
| `benchmark.method.runs` | Benchmark section | runs per agent, 3 words |
| `benchmark.method.jobs` | Benchmark section | jobs and blind judgements, 3 words |
| `benchmark.method.judges` | Benchmark section | blind judges, 2 words |
| `benchmark.method.criteria` | Benchmark section | graded on, 2 words |
| `benchmark.criteria` | Benchmark section | the 5 criteria translated, 5 words |
| `benchmark.method.checks` | Benchmark section | automatic checks, 2 words |
| `benchmark.method.checks.what` | Benchmark section | what they do: hidden tests, page at 320 px, 1 line |
| `benchmark.method.limit.title` | Benchmark section | limits, 1 word |
| `benchmark.method.limit` | Benchmark section | judges are two of the agents compared; 2 runs only, 1 sentence |
| `benchmark.tasks.title` | Benchmark section | grade per task, 3 words |
| `benchmark.tasks.caption` | Benchmark section | table: blind grade per task and agent, 1 sentence |
| `benchmark.tasks.head` | Benchmark section | task, 1 word |
| `benchmark.task.ambigua-clienti` | Benchmark, per-task table, row name | task name: what it asks, 6-10 words |
| `benchmark.task.browser-modulo` | Benchmark, per-task table, row name | task name: what it asks, 6-10 words |
| `benchmark.task.codice-bug` | Benchmark, per-task table, row name | task name: what it asks, 6-10 words |
| `benchmark.task.codice-debug-log` | Benchmark, per-task table, row name | task name: what it asks, 6-10 words |
| `benchmark.task.codice-feature` | Benchmark, per-task table, row name | task name: what it asks, 6-10 words |
| `benchmark.task.documento` | Benchmark, per-task table, row name | task name: what it asks, 6-10 words |
| `benchmark.task.report` | Benchmark, per-task table, row name | task name: what it asks, 6-10 words |
| `benchmark.task.ricerca-web` | Benchmark, per-task table, row name | task name: what it asks, 6-10 words |
| `benchmark.task.web-css-fix` | Benchmark, per-task table, row name | task name: what it asks, 6-10 words |
| `benchmark.task.web-dashboard` | Benchmark, per-task table, row name | task name: what it asks, 6-10 words |
| `benchmark.work.title` | Benchmark section | work and speed, 3 words |
| `benchmark.work.caption` | Benchmark section | table: minutes, messages and checks per series of tasks, 1 sentence |
| `benchmark.work.minutes` | Benchmark section | minutes per 10 tasks, 4 words |
| `benchmark.work.messages` | Benchmark section | messages per 10 tasks, 4 words |
| `benchmark.work.checks` | Benchmark section | automatic checks passed, 3 words |
| `benchmark.loses.title` | Benchmark section | where it still loses, 4 words |
| `benchmark.loses.1` | Benchmark section | where lumo-cli loses: task and what went wrong, 1 line |
| `benchmark.loses.2` | Benchmark section | where lumo-cli loses: task and what went wrong, 1 line |
| `benchmark.loses.3` | Benchmark section | where lumo-cli loses: task and what went wrong, 1 line |
| `benchmark.loses.4` | Benchmark section | where lumo-cli loses: task and what went wrong, 1 line |
| `benchmark.roadmap.state.doing` | Benchmark, roadmap (keys and status come from benchmark.json → roadmap) | «in progress», 1-2 words | nuovo (2° giro)
| `benchmark.roadmap.numbers` | Benchmark, roadmap (keys and status come from benchmark.json → roadmap) | what «numbers» changes, 1 line | nuovo (2° giro)
| `benchmark.roadmap.steps` | Benchmark, roadmap (keys and status come from benchmark.json → roadmap) | what «steps» changes, 1 line | nuovo (2° giro)
| `benchmark.roadmap.images` | Benchmark, roadmap (keys and status come from benchmark.json → roadmap) | what «images» changes, 1 line | nuovo (2° giro)
| `benchmark.roadmap.state.planned` | Benchmark, roadmap (keys and status come from benchmark.json → roadmap) | «planned», 1-2 words | nuovo (2° giro)
| `benchmark.roadmap.details` | Benchmark, roadmap (keys and status come from benchmark.json → roadmap) | what «details» changes, 1 line | nuovo (2° giro)
| `start.first` | First session | type a first request in the project, 1 sentence |
| `start.more.title` | First session | while it works, 3 words |
| `start.keys.steer` | First session | steer the reply while it works, 4-6 words |
| `start.keys.queue` | First session | queue for the next reply, 4 words |
| `start.keys.stop` | First session | stop the reply, 3 words |
| `start.keys.image` | First session | attach a clipboard image, 4 words |
| `start.cmd.attach` | First session | attach a PDF or Office file, 5 words |
| `start.cmd.thinking` | First session | switch reasoning off, 3 words |
| `start.cmd.schedule` | First session | schedule a weekday run (Linux, macOS); add --mode plan for read-only, 1 line |
| `start.watch` | First session | see these steps in the terminal, 6 words | nuovo (2° giro)
| `permissions.list.title` | Permissions: compact list under the modes | approvals, saved rules and trust, 5 words | nuovo (2° giro)
| `permissions.list.flagged` | Permissions: compact list under the modes | flagged actions (git push, uploads, .env, outside the project) ask even with an allow rule, 1 line | nuovo (2° giro)
| `permissions.list.untrusted` | Permissions: compact list under the modes | after outside content enters, auto-edit asks again, 1 line | nuovo (2° giro)
| `permissions.list.save` | Permissions: compact list under the modes | save an allow rule for later sessions, 6 words | nuovo (2° giro)
| `permissions.list.order` | Permissions: compact list under the modes | deny beats ask, ask beats allow; an ask rule holds in yolo, 1 line | nuovo (2° giro)
| `permissions.list.trust` | Permissions: compact list under the modes | enable this project's hooks and allow rules, 6 words | nuovo (2° giro)
| `quota.table.caption` | Models and quota | table: models and which allowance they use, 1 sentence |
| `quota.table.model` | Models and quota | model, 1 word |
| `quota.table.allowance` | Models and quota | allowance used, 2 words |
| `quota.table.for` | Models and quota | when to use it, 3 words |
| `quota.model.lumo-max` | Models and quota | default; strongest, 1 line |
| `quota.model.lumo-lite` | Models and quota | what it is good for, 1 line |
| `quota.model.apertus-15` | Models and quota | what it is good for, 1 line |
| `quota.model.lumo-preview` | Models and quota | what it is good for, 1 line |
| `quota.model.auto` | Models and quota | what it is good for, 1 line |
| `quota.cmd.title` | Models and quota | commands for quota, limits and keys, 6 words | nuovo (2° giro)
| `quota.cmd.limits` | Models and quota | check the plan balance, 4 words |
| `quota.cmd.reserve` | Models and quota | stop before the reserve (50), 4 words |
| `quota.cmd.turns` | Models and quota | set a step limit, 4 words |
| `quota.cmd.keys` | Models and quota | list API keys, 3 words |
| `quota.cmd.apikey` | Models and quota | use API credits instead of the plan, 6 words |
| `quota.cmd.notitle` | Models and quota | skip automatic titles (1 Lite message), 4 words |
| `data.warning` | Data | with --provider, messages and tool results leave without Lumo encryption, 1 sentence | nuovo (2° giro)
| `data.stays` | Data | stays on disk: files, tool runs, saved sessions, 1 line | nuovo (2° giro)
| `data.encrypted` | Data | message content: encrypted, 3 words | nuovo (2° giro)
| `data.clear` | Data | tool definitions: in clear, 4 words | nuovo (2° giro)
| `data.goes` | Data | goes to Lumo: your message and tool results, encrypted per request, 1 line | nuovo (2° giro)
| `data.history.title` | Data | saved sessions and resuming, 4 words | nuovo (2° giro)
| `data.providers.title` | Data | other providers (Ollama, OpenAI-compatible), 4 words | nuovo (2° giro)
| `integrations.cmd.title` | Integrations | Claude Code plugins and MCP servers, 6 words | nuovo (2° giro)
| `integrations.cmd.plugin` | Integrations | install a Claude Code plugin, 4 words |
| `integrations.cmd.market` | Integrations | add a plugin marketplace, 3 words |
| `integrations.cmd.claude` | Integrations | use plugins installed in Claude Code, 5 words |
| `integrations.cmd.proton` | Integrations | list the bundled Proton plugins, 4 words |
| `integrations.cmd.enable` | Integrations | enable one, 2 words |
| `integrations.cmd.mcp` | Integrations | check MCP servers, 3 words |
| `integrations.cmd.oauth` | Integrations | sign in to an MCP server, 5 words |
| `integrations.cmd.mail` | Integrations | Proton Mail through Bridge; sending asks each time, 1 line |
| `integrations.zed.title` | Integrations | Zed and other ACP editors, 5 words | nuovo (2° giro)
| `faq.official.question` | Questions, one collapsible question | question: is lumo-cli made by Proton?, at most 6 words | nuovo (2° giro)
| `faq.official.answer` | Questions, one collapsible question | no, independent; what that means for support, 2 sentences | nuovo (2° giro)
| `faq.update.question` | Questions, one collapsible question | question: how do I update it?, at most 6 words | nuovo (2° giro)
| `faq.update.answer` | Questions, one collapsible question | lumo-cli --version, update --check, update (from footer.project), 2 sentences | nuovo (2° giro)
| `faq.providers.question` | Questions, one collapsible question | question: can I use another model or a local one?, at most 6 words | nuovo (2° giro)
| `faq.providers.answer` | Questions, one collapsible question | --provider: what you lose (encryption, quota, web search, images), 2 sentences | nuovo (2° giro)
| `faq.images.question` | Questions, one collapsible question | question: does image generation use my quota?, at most 6 words | nuovo (2° giro)
| `faq.images.answer` | Questions, one collapsible question | its separate allowance (from quota.models), 1-2 sentences | nuovo (2° giro)
| `benchmark.judges.label` | Benchmark section | accessible name of the judge selector, 3 words |

Blocchi chiesti nel primo giro e non più usati: `benchmark.roadmap.1`, `benchmark.roadmap.2`, `benchmark.roadmap.3`, `benchmark.roadmap.4`, `benchmark.roadmap.5`, `benchmark.roadmap.state.corso`, `benchmark.roadmap.state.fatto`, `benchmark.roadmap.state.previsto`. (La roadmap ora ha le chiavi dei dati, `benchmark.roadmap.numbers|steps|images|details`, e gli stati `done|doing|planned` al posto di `1-5` e `fatto|corso|previsto`.)

## Prosa che la pagina non mostra più

Restano in `site.md` ma non sono nella pagina; il loro contenuto è passato in un comando, una riga di tabella, un tasto o una domanda. Codex decide se qualcosa va recuperato nei blocchi nuovi, il proprietario se va tolto:

- primo giro: `start.run` paragrafi 2-3; `work.files` (tre paragrafi: ora i comandi `@report.pdf` e i tasti); `work.schedules` paragrafo 2; `quota.models` (la quota separata della generazione di immagini ora va in `faq.images.answer`), `quota.apikey`, `quota.rounds` paragrafi 2-3, `quota.limits` paragrafo 2 (feedback, /sign on); `integrations.claude` paragrafi 2-4, `integrations.mail` (ora `integrations.cmd.mail`); `benchmark.results` paragrafi 1-3 e i paragrafi di `benchmark.roadmap` (numeri scritti a mano);
- secondo giro: `permissions.guards` (resta solo l'ultima frase del primo paragrafo, «These checks do not sandbox the shell.», in evidenza; il resto è ora `permissions.list.flagged` e `permissions.list.untrusted`), `permissions.rules` (ora `permissions.list.save` e `permissions.list.order`), `permissions.trust` (ora `permissions.list.trust`); `data.network` (resta solo il collegamento alle note sul protocollo; il contenuto è ora `data.goes`, `data.encrypted`, `data.clear`); `footer.project` paragrafo 1 (versione e aggiornamento: ora `faq.update.answer`).
- ancora nella pagina ma dentro un elemento richiudibile: `data.history` (sotto `data.history.title`), `data.providers` (sotto `data.providers.title`; la prima frase è anche l'avviso `data.warning` in cima ai dati).

## Dati

- `site/assets/benchmark.json` ora ha `version` e `roadmap` (aggiunti dal coordinatore): la pagina li legge. Se `roadmap` manca, l'elenco resta vuoto e la build lo scrive nel log.
