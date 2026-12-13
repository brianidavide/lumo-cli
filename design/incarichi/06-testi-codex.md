# Incarico 06: i testi del sito, in inglese (Codex, skill writer)

Decisione del proprietario (13/12/2026, `design/decisioni-proprietario.md` punto 4): «Il copy lascialo a codex da fargli fare con writer». Tono: **sobrio**, già salvato in `.swissknife/writer.json` (genere `sito`): non chiederlo di nuovo.

## Che cosa
I testi del sito vetrina di lumo-cli su GitHub Pages, **in inglese** (lingua di partenza; le traduzioni nelle 24 lingue UE sono un incarico successivo). Usa la skill `writer` di swissknife, modo «from the product», per intero: brief con i fatti e il file da cui vengono, `questions` al ruolo `swissknife_writer`, `assemble`, controlli con `controlli.py --tone sobrio`, revisione con il ruolo `swissknife_editor` e `applica.py`.

## Materiale
- Il prodotto: `README.md`, `CONTRIBUTING.md`, `docs/ROADMAP.md`, `docs/benchmark-modelli.md`, `docs/protocollo-lumo.md`, il codice in `src/` dove serve per verificare un fatto, le release su GitHub (`gh release list -R brianidavide/lumo-cli`).
- Chi visita la pagina e che cosa deve poter fare: `design/progetto.md` (persone; compiti T1-T12; §16 SEO, GEO, Open Graph, lingue; registro di ciò che la pagina può e non può affermare). Rispetta quel registro.
- Vincoli: progetto non ufficiale, non affiliato a Proton (va detto in chiaro); niente marchi Proton o Lumo oltre al nome del servizio; nessun numero, cliente o citazione che le fonti non dicano.

## Consegna (tutto in `design/testi/en/`)
1. `brief.md`: il brief della skill, con i fatti e i file da cui vengono.
2. `site.md`: i testi della pagina, a blocchi con un identificatore stabile (`## hero.title`, `## hero.lead`, `## install.npm`, …), uno per ogni parte che i compiti T1-T12 chiedono: che cos'è, per chi, installazione (npm ed eseguibili, comandi esatti), che cosa fa, come tratta i dati (cifratura, sessioni locali, portachiavi), compatibilità con i formati di Claude Code e con gli editor (ACP), modelli e quota del piano Lumo, limiti e ciò che non fa, non affiliazione, domande frequenti vere, piè di pagina. Testi brevi dove la pagina li chiede brevi: l'impaginazione la decide il design.
3. `seo.json`: `title` (≤ 60 caratteri), `description` (≤ 155), `og_title`, `og_description`, `og_image_alt`, `twitter_title`, `twitter_description`, i campi testuali del JSON-LD `SoftwareApplication` (`name`, `description`, `applicationCategory`, `operatingSystem`, `offers` solo se vero: è gratuito e open source, licenza dal file `LICENSE`), e `faq`: le domande e risposte per `FAQPage`, le stesse di `site.md`.
4. `llms.txt`: secondo il formato llmstxt.org (titolo, riassunto, sezioni con link a README, docs, release), solo fatti.
5. `report.md`: i conteggi di `controlli.py`, la lista di ciò che non ha una fonte (deve essere vuota), al massimo tre domande aperte per il proprietario, ciascuna con il passo che cambierebbe.

## Regole
Scrivi solo in `design/testi/en/`. Non toccare codice, README o altri file. Niente git. Lavora in modo non interattivo: non aspettare risposte, le domande vanno in `report.md`.
