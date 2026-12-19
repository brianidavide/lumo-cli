# Decisioni del proprietario

Valgono per tutti gli incarichi. Si aggiungono qui con la data e le sue parole; gli incarichi rimandano a questo file.

## 2026-12-13

1. **Il sito.** «Fai anche un sito carino su github pages già che ci sei va». Sito statico su GitHub Pages, nel repository pubblico brianidavide/lumo-cli.
2. **Proposte accettate.** «ok per tutto». Marchio: il gattino disegnato per il banner del terminale (`src/cli/screen.ts`), un disegno originale e non la mascotte di Lumo; niente logo di Proton o di Lumo. Lingua di partenza: inglese, come il README. (Le preferenze di aspetto accettate quel giorno sono visione e stanno in `visione.json`, fuori dagli incarichi di ricerca, visita e confronto.)
3. **Qualità e reperibilità.** «mi raccomando, fai anche una bella seo, geo, tutti gli ogtag etc. Voglio un lavoro fatto bene.» Il sito deve avere:
   - **SEO**: titoli e descrizioni per pagina, intestazioni corrette, URL canonico, `hreflang` per ogni lingua, `sitemap.xml`, `robots.txt`, prestazioni e accessibilità;
   - **GEO** (reperibilità da parte dei motori generativi): dati strutturati JSON-LD (`SoftwareApplication`, `FAQPage` dove ci sono domande vere), `llms.txt`, testo che dica in chiaro che cosa fa il prodotto e per chi;
   - **Open Graph e Twitter Card** complete, con un'immagine 1200×630 per lingua.
4. **Il testo.** «Il copy lascialo a codex da fargli fare con writer.» I testi visibili li scrive Codex con la skill `writer` di swissknife, non i ruoli di Claude. I ruoli di design lavorano con segnaposto marcati o con testi già scritti da Codex, e non riscrivono il copy.
5. **Le lingue.** «Traduzione in tutte le lingue UE.» Le 24 lingue ufficiali dell'Unione europea: bg, cs, da, de, el, en, es, et, fi, fr, ga, hr, hu, it, lt, lv, mt, nl, pl, pt, ro, sk, sl, sv. L'impaginazione deve reggere testi più lunghi (de, fi, hu), gli alfabeti greco e cirillico (el, bg) e i segni diacritici di tutte.
6. **Tono dei testi del sito**: «Sobrio» (scelta fra colloquiale, diretto, sobrio; 13/12/2026). Salvato con `tono.py` della skill `writer`.
7. **Direzione approvata** (13/12/2026): «approva la direzione, poi correggi i problemi del telefono». La direzione «La pagina ti chiede il permesso» (`direzione/`) è il termine di confronto di ogni passo successivo. Da correggere per primi i problemi del telefono segnalati dal giudice (`giudizio/riassunto.md`): domanda di permesso sotto la piega a 390×844, tasti y/n/a/f troppo piccoli per il dito, navigazione assente senza menu.

## 8. Le dieci scelte del completamento (13/12/2026)
Il proprietario: «decidi tu qual è la cosa migliore e non aspettare la mia approvazione, passando direttamente allo step 5». Il coordinatore ha deciso così (numeri di `percorso/progresso.md`, «Scelte per il proprietario»):
1. Domanda nel primo schermo: fra 40 e 64rem la sessione va sopra i comandi come sotto i 40rem; a 390×844 si recuperano i 4 px perché il file stia nel primo schermo. Telefono girato e schermi quadrati restano come sono.
2. Benchmark al telefono: «Mean score» con le barre subito dopo il nome della configurazione.
3. Terminale vuoto: la prima riga si stampa all'ingresso del tratto.
4. Permessi: altezza fissa, come ora (niente salti sotto il dito).
5. Contrasto: si adottano `#7a7a7d` e `#8d8a88` (accessibilità prima della fedeltà di un gradino).
6. Segno «esce dal sito»: no.
7. Titolo a 820 px: niente sillabazione automatica nei titoli.
8. Scene più alte degli schermi piccoli: si accettano.
9. Movimenti di menu e permessi: restano come sono.
10. Terminale come tappa di Tab: resta.
Il giudizio della pagina intera e la presentazione al proprietario sono saltati per sua scelta.
