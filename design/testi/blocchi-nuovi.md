# Blocchi nuovi della pagina (incarico 13, design-build)

Testi che la pagina aveva ancora scritti nell'HTML o nel codice, o che la pagina chiede e `testi/en/site.md` non ha. Qui hanno
l'identificatore e un **testo inglese provvisorio**, che è anche ciò che la build usa quando una lingua non ha ancora il blocco
(`lavoro/site-build.mjs` lo scrive nel rapporto come «blocco mancante, uso l'inglese»). Le traduzioni li includono in `site.md`
con lo stesso identificatore; Codex li può anche riscrivere in `testi/en/site.md`: il testo di `site.md` vince su questo file.
Le righe fra `<!-- -->` sono note per chi scrive e non finiscono nella pagina.

| Blocco | Dove | Lunghezza | Perché |
|---|---|---|---|
| `nav.all` | menu delle sezioni al telefono e al tablet (sotto i 64rem) | 9 voci, 1-3 parole l'una | `nav.sections` ha le 4 voci della testata del computer; il menu ne ha 9. Stesso formato di `nav.sections`: collegamenti separati da « · ». Le 4 voci di `nav.sections` devono avere qui lo stesso testo |
| `data.replay` | pulsante ↻ della scena «Dati» (rifà la cifratura della richiesta) | 2-3 parole | nome accessibile del pulsante; era «Replay» nell'HTML |
| `notfound.title` | pagina 404 (`404.html`, una sola, in inglese) | 3-5 parole | prima non c'era una pagina d'errore |
| `notfound.text` | pagina 404 | 1-2 frasi | dice che l'indirizzo non esiste e rimanda all'inizio |
| `notfound.home` | pagina 404, collegamento | 2-4 parole | |

## nav.all

[Install lumo-cli](#installtitle) · [First session](#starttitle) · [Example edit](#exampletitle) · [Permissions](#permissionstitle) · [Data and storage](#datatitle) · [Integrations](#integrationstitle) · [Models and quota](#quotatitle) · [Benchmark](#benchmarktitle) · [FAQ](#faqtitle)

<!-- Le ancore sono gli identificatori delle sezioni e non si traducono. Le etichette sono brevi: stanno in una riga del menu da 44 px a 320 px di larghezza. -->

## data.replay

Replay encryption

<!-- Nome del pulsante ↻ nella scena «Dati»: lo legge un lettore di schermo, non si vede. -->

## notfound.title

Page not found

## notfound.text

This address does not exist on the lumo-cli site. Return to the start page or choose a language.

<!-- La pagina 404 è una sola per tutto il sito (GitHub Pages non sa la lingua di chi arriva): resta in inglese, con l'elenco delle lingue pubblicate. -->

## notfound.home

Go to the start page
