# Incarico 13: decisioni, 24 lingue, SEO/GEO/OG e GitHub Pages (ruolo design-build)

Passo 5 del lavoro del sito. La pagina in `design/percorso/` è completa (incarico 11, `progresso.md`). Il proprietario ha delegato al coordinatore le scelte rimaste: sono in `design/decisioni-proprietario.md` §8. Nessun giudizio e nessuna presentazione intermedia: si va alla pubblicazione.

## 1. Applica le dieci decisioni (§8)
Solo quelle, senza ridisegnare. Rifai le prove che toccano (`references/prove.md`, «dopo una correzione»), `confronta-scelta.mjs` con le nuove differenze dichiarate in `ammesse.json`, catalogo e `controlla-sorgenti`/`controlla-valori` verdi.

## 2. Pagina multilingue costruita dai testi
- Uno script di build (Node, senza dipendenze nuove oltre a ciò che c'è) produce il sito pubblicabile in `site/` alla radice del repo: `site/index.html` (inglese, x-default) e `site/<codice>/index.html` per le altre 23 lingue ufficiali UE (bg cs da de el es et fi fr ga hr hu it lt lv mt nl pl pt ro sk sl sv), più CSS, JS, font, immagini.
- I testi vengono da `design/testi/<lang>/` (`site.md`, `seo.json`, `llms.txt`), con gli stessi identificatori di blocco dell'inglese. Una lingua che non c'è ancora non si pubblica (l'elenco delle lingue la mostra come non pubblicata, stato che esiste già). Codex sta scrivendo l'inglese definitivo per v0.12.0 (incarico 12) e dopo le traduzioni: costruisci con ciò che c'è e rendi la build ripetibile, la rilancerò io.
- Testo che la pagina ha ancora scritto dentro l'HTML o in JS (etichette di stato, `richieste-testi.md`): spostalo nei blocchi e scrivi gli identificatori nuovi in `design/testi/blocchi-nuovi.md` (le traduzioni li includeranno).
- `lang` e `dir` giusti, caratteri: `alfabeti-qa.mjs` per greco e bulgaro (cirillico) e i diacritici di tutte; `controlla-lingue.mjs` per l'integrità. Le parole lunghe (de, fi, hu, el) con la pagina tedesca come prova: tutte le lingue alle larghezze di `soglie.mjs` nei tre motori, una volta.
- Il programma resta in inglese: righe del terminale, comandi e tasti non si traducono.

## 3. SEO, GEO, OG
Da `seo.json` di ogni lingua: `<title>`, description, canonical, `hreflang` per tutte le lingue pubblicate più `x-default`, Open Graph e Twitter con immagine (una sola immagine 1200×630 in inglese, creata dalla pagina vera con il marchio del banner, va bene per tutte; se `og_image_alt` è tradotto, usalo), JSON-LD `SoftwareApplication` (con `softwareVersion` 0.12.0) e `FAQPage` nella lingua. `site/sitemap.xml` con le alternative, `site/robots.txt`, `site/llms.txt` (inglese) e `site/<lang>/llms.txt` dove c'è, `site/404.html`. URL base: `https://brianidavide.github.io/lumo-cli/`. Controlla che i percorsi funzionino sotto `/lumo-cli/`.

## 4. GitHub Pages
`.github/workflows/pages.yml`: su push a `main` con cambi in `site/**` (e a mano), carica `site/` con `actions/upload-pages-artifact` e `actions/deploy-pages`, permessi minimi. Non fare commit né push: lo faccio io. Prova la build servendo `site/` sotto un prefisso `/lumo-cli/` in locale.

## Consegna
`site/`, lo script di build (in `design/percorso/lavoro/` o `scripts/site-build.mjs`, a tua scelta, documentato), `.github/workflows/pages.yml`, `design/testi/blocchi-nuovi.md`, prove e `progresso.md` aggiornato. Niente git; non toccare il codice di lumo-cli né `design/direzione/`; `design/testi/` solo per `blocchi-nuovi.md`. Al termine libera il posto Chrome `lumo-direzione`.
