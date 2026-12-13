# Il sito pubblicabile: come si costruisce (incarico 13)

`site/` alla radice del repo è ciò che GitHub Pages pubblica (`.github/workflows/pages.yml`): 24 lingue, ognuna una pagina sola costruita
dai testi di Codex con gli stessi componenti, token e script della pagina del percorso. **Non si modifica a mano**: si rifà.

## Rifare la build

```
export PLAYWRIGHT=/workspace/test-playwright/node_modules/playwright/index.mjs   # serve solo per --og
node design/percorso/lavoro/site-build.mjs            # site/ dai testi di design/testi/<lingua>/
node design/percorso/lavoro/controlla-sito.mjs        # controlli statici (collegamenti, hreflang, sitemap, JSON-LD, 404…)
node design/percorso/lavoro/prova-pages.mjs chromium  # il sito sotto /lumo-cli/ in un browser (anche firefox, webkit)
```

Opzioni di `site-build.mjs`: `--testi <cartella>`, `--uscita <cartella>`, `--lingue it,de` (solo quelle; l'inglese c'è sempre), `--og` (rifà
`assets/og.png` e l'icona dalla pagina vera), `--base <url>` (predefinito `https://brianidavide.github.io/lumo-cli/`), `--percorso` (scrive
`design/percorso/index.html`, l'inglese per le prove e il catalogo, invece del sito), `--rapporto <file>`, `--severo` (esce con 1 se una lingua non è pubblicabile).
Dopo `--percorso` si rifà `prova-de.html` con `node lavoro/genera-prova-de.mjs` (dalla cartella del percorso).

Il rapporto (`design/percorso/prove/lingue-seo/build/rapporto.json`) dice per ogni lingua se è pubblicata, i motivi se non lo è e gli avvisi.
La build **non cancella niente**: se una lingua esce dall'elenco, la sua cartella in `site/` resta e il rapporto la segnala fra i «file di troppo».

## Quando una lingua si pubblica

Solo se `design/testi/<codice>/` ha `site.md`, `seo.json` e `llms.txt` **e**:
- ogni identificatore di blocco di `testi/en/site.md` c'è, non vuoto, con la stessa forma (paragrafi, recinzioni di codice, tabelle con le stesse colonne);
- le recinzioni di codice sono identiche all'inglese (comandi e uscite del programma non si traducono; unica eccezione: la richiesta di esempio, prima recinzione di `example.edit`);
- i collegamenti puntano agli stessi indirizzi e i numeri della tabella del benchmark sono gli stessi (la virgola decimale va bene);
- `seo.json` ha titolo, descrizione, titoli e descrizioni social, testo alternativo dell'immagine, `SoftwareApplication` e le stesse domande dell'inglese;
- `llms.txt` comincia con «# titolo».
Gli avvisi (non bloccano): domande di `seo.json` diverse da quelle visibili, titolo oltre 70 caratteri, descrizione oltre 170, blocchi nuovi non tradotti.

I blocchi che la pagina aveva scritti nell'HTML e che non stavano in `site.md` sono in `design/testi/blocchi-nuovi.md` (`nav.all`, `data.replay`,
`notfound.*`). Il testo di `site.md` vince su quel file; per una lingua che non li ha la build usa i titoli delle sezioni (menu) o l'inglese marcato `lang="en"`.

## Come sta fatta la pagina

- `lavoro/md.mjs`: legge `site.md` (blocchi `## id`: paragrafi, recinzioni, tabelle) e il suo Markdown (`codice`, collegamenti, **forte**).
  Le parole con il trattino e le date non vanno a capo nel mezzo (`.intero`), tranne `lumo-cli`.
- `lavoro/pagina.mjs`: il modello della pagina (era `index.html`). Ciò che il programma stampa (righe del terminale, comandi, tasti, nomi dei modelli) resta in
  inglese e, nelle lingue diverse dall'inglese, è marcato `lang="en"`. La scena della sessione si legge dalle due recinzioni di `example.edit`.
- `lavoro/site-build.mjs`: la build; il capo della pagina (titolo, descrizione, canonical, `hreflang`, Open Graph, Twitter Card, JSON-LD `SoftwareApplication` con
  `softwareVersion` 0.12.0 e `FAQPage`), `sitemap.xml` con le alternative, `robots.txt`, `llms.txt` per lingua, `404.html`, l'immagine 1200×630.
- Percorsi: relativi (`assets/…` dall'inglese, `../assets/…` dalle altre lingue), quindi il sito funziona sotto qualunque prefisso; gli indirizzi assoluti (canonical,
  hreflang, sitemap, Open Graph) vengono da `--base`. La 404 usa percorsi dalla radice del sito (`/lumo-cli/…`) perché vale a ogni profondità.
- La versione che il sito racconta è la costante `VERSIONE` in `site-build.mjs`.

## Pubblicare

Impostazioni del repository → Pages → Source: **GitHub Actions** (una volta). Poi `pages.yml` pubblica a ogni push su `main` che cambia `site/**`, o a mano. Prima di
caricare lancia `controlla-sito.mjs`: se qualcosa non torna il deploy si ferma.

## Le prove (cartella `design/percorso/prove/lingue-seo/`)

`lavori-1.json` è la coda di tutte le prove (`node <skill>/scripts/coda.mjs prove/lingue-seo/lavori-1.json --corsa=<nome nuovo> --uscita=prove/lingue-seo/corse`):
la pagina del percorso nei tre motori e le 24 lingue (`metodo.lingue.config.mjs`, `METODO_RADICE=../../site`) nei tre motori alle larghezze di `soglie.mjs`.
`lavoro/controlla-accessibilita.mjs` prova su 24 lingue × 3 larghezze le due regole di Lighthouse che avevano trovato difetti; `lavoro/equivalenza.mjs <sito provato> <sito di adesso> <motore>` dice se dopo una correzione di soli attributi l'impianto è lo stesso (rettangolo di ogni elemento).
`lavoro/controprova-sito.mjs <cartella nuova>` mette quindici difetti in copie del sito e verifica che `controlla-sito.mjs` li veda.
