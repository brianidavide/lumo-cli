# Incarico 16: tradurre l'aggiornamento v0.16.1 nelle lingue UE (Codex, skill writer)

Seguito dell'incarico 14 (`design/incarichi/14-traduzioni.md`): **stesse regole** (skill `writer` per intero nella lingua di arrivo, tono sobrio, cosa non si traduce, forma di cortesia già scelta nel `report.md` di ogni lingua, niente affermazioni nuove, FAQ uguali nei tre posti, lunghezze SEO).

## Cosa è cambiato in inglese
Il testo inglese (`design/testi/en/`) è stato aggiornato per v0.16.1. Le differenze esatte:
- `design/incarichi/16-en-site.diff`: in `site.md` sono cambiati **solo** questi 10 blocchi: `start.run`, `work.files`, `permissions.modes`, `permissions.guards`, `permissions.rules`, `data.history`, `integrations.claude`, `integrations.mail`, `quota.models`, `quota.rounds`;
- `design/incarichi/16-en-seo-llms.diff`: in `seo.json` la descrizione di `SoftwareApplication`; in `llms.txt` la riga di presentazione, il paragrafo sui dati e una riga nuova (guida ai plugin).

## Cosa fare, per ogni lingua assegnata
1. In `design/testi/<codice>/site.md` riscrivi nella lingua **solo** quei 10 blocchi, partendo dal nuovo testo inglese (non dalla tua traduzione vecchia, che resta però il riferimento per terminologia e registro). Gli altri blocchi non si toccano.
2. In `seo.json` e `llms.txt` porta le stesse modifiche. Tutto il resto resta com'è.
3. I link restano quelli dell'inglese, compresi `v0.12.0` nei link ai tag (la build mette l'ultima versione) e `releases/latest`.
4. In `report.md` della lingua aggiungi in fondo una sezione «Aggiornamento v0.16.1»: conteggi dei controlli sui blocchi nuovi, frasi rese liberamente, al massimo due dubbi.

## Regole
Scrivi solo in `design/testi/<codici assegnati>/`. Nessun comando git. Lavoro non interattivo.
