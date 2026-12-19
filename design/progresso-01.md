# Progresso incarico 01: scheda del progetto e categorie Webby

Incarico: `incarichi/01-progetto-e-categorie.md`. File miei: `progetto.md`, `categorie.md`, questo.

## Fatto

- Unità 0 (lettura): SKILL.md, `references/progetto.md`, `metodo.md`, `riferimenti.md`, `esecuzione.md`, `esecuzione-claude.md`,
  `catalogo.md` (ambiti), `presidi.md` (inizio), `scrittura.md`, `collaborazione.md`. Progetto: README, CONTRIBUTING, ROADMAP,
  benchmark-modelli, protocollo-lumo, `src/cli/screen.ts`, parti di `main.ts`, `guard.ts`, `config.ts`, `sessions.ts`, `auth/*`,
  `lumo/crypto.ts`, workflow GitHub, `package.json`, LICENSE (GPL-3.0). Nota di progetto dell'utente (obiettivo e motivo).
- Unità 1: `progetto.md` scritto (15 sezioni: cosa, come, perché, persone, superfici, piattaforme, percorsi P1-P8, compiti della pagina
  T1-T10, regole, esito, vincoli, registro delle affermazioni, prove, lacune). Riletto e corretto: fonti verificate nel codice
  (cifratura AES-GCM, sessione 0600, portachiavi, conversazioni in chiaro in `sessions/`, guard, host di rete, timeout di 10 minuti),
  citazioni, nessun colore/carattere/forma, nessun rimando a `visione.json`.
- Unità 2: `categorie.md` scritto (14 categorie in 3 fasce, edizioni 2026 e 2025, categorie escluse con motivo, ricerca per settore,
  copertura dei compiti, unità U1-U10 da osservare, istruzioni per l'incarico di ricerca). Riletto e corretto.

- Unità 3 (decisioni arrivate a lavoro avviato): letto `decisioni-proprietario.md` (01:08). Aggiunti in `progetto.md` il §16, le superfici
  fuori dal sito, le lingue (§7), i compiti T11 e T12, i vincoli di SEO/GEO/Open Graph, di lingue e di copy; in `categorie.md` i compiti
  T11-T12, le unità U11-U12 e i punti «lingue». Il punto 2 del file (marchio e colore) non è stato copiato: è aspetto, non scheda.

## In corso

- Niente. Consegna fatta con la risposta.

## Prossimo passo

- Incarico di ricerca (`swissknife:research`): verificare nomi, gruppi, criteri e vincitori nel catalogo ufficiale; cercare le categorie
  di settore (§5 di `categorie.md`).
- Il coordinatore decide sulle domande del §15 di `progetto.md`.

## Ultimo comando

- Correzioni finali con python (`progetto.md`, `categorie.md`); nessuno script della skill eseguito: `controlla-direzione.mjs` e
  `confronta-riferimenti.mjs --controlla` non si applicano (nessuna direzione né osservazioni in questo incarico).

## Problemi aperti

- WebFetch e WebSearch sono bloccati per questo ruolo da un hook («delega la ricerca a swissknife:research su Haiku»), e l'incarico mi
  vieta di creare altri agenti. Non ho aggirato il blocco. I nomi delle categorie vengono da `storico/edizioni/*.json` della skill
  (raccolti dal catalogo ufficiale il 20-25/10/2026) e **non sono stati riletti nel catalogo oggi**; i criteri ufficiali di 4, 11, 13,
  14 sono sconosciuti.
- Lacune del progetto: dispositivi e browser del proprietario; nessun dato sui visitatori; nessuna immagine o registrazione del
  prodotto; stato di GitHub Pages e del repository (pubblico o no) non controllato; lingua del sito non decisa qui.
