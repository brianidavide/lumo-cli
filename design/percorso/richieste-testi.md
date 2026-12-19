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
