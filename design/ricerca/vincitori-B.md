# Vincitori Webby, categorie 6-10 (gruppo B)

Data verifica: 2026-12-13. Fonte primaria: catalogo ufficiale `winners.webbyawards.com` (letto con WebFetch, che restituisce il testo della pagina, non l'HTML grezzo). Le pagine di prodotto sono state aperte con richiesta HTTP reale (curl, seguendo i redirect); Igloo anche con Chrome (sessione isolata, chiusa).

**Nota di scope**: la cartella `/workspace/LUMO CLI/design/` (dove erano l'incarico, `categorie.md` e la cartella `ricerca/`) non esiste più al momento della scrittura. Il file è stato salvato qui sotto lo scratchpad. Nessun file del progetto è stato toccato né creato.

## Discrepanze generali rispetto a categorie.md

- **Gruppo catalogo**: il catalogo chiama il gruppo «Features & Design» sotto **Websites and Mobile Sites** (`/winners/websites-and-mobile-sites/features-design/...`). Per le categorie 10 il gruppo è **Mobile Features & Design** (`/winners/websites-and-mobile-sites/mobile-features-design/...`). `categorie.md` dice «Features & Design» e «Mobile Features & Design»: coerente.
- **Technical Achievement** esiste in due gruppi con lo stesso nome: (a) Features & Design (`.../features-design/technical-achievement`, criterio: «This category is for any site that sets an industry standard by using new, innovative web technology...»), che è la categoria 6; (b) Video & Film › Performance & Craft (`winners.webbyawards.com/winners/video-film/performance-craft/technical-achievement`, criterio: «Original digital or streaming video or film content that sets an industry standard...»), **non** la categoria 6. Il vincitore 2026 di (b) è Watch Earth Live (Sen), non usato.
- **Criteri ufficiali**: la pagina di gruppo dà criteri solo per alcune sottocategorie; per le categorie 6-10 si leggono nelle singole pagine (vedi sotto). Il criterio di «Best Responsive/Adaptive Design for Mobile» **non compare** nella pagina dell'entry (campo «Criteria: Not shown on the page»).
- Nomi delle categorie 6-10 in `categorie.md`: coincidono con il catalogo (Best User Interface, Best Visual Design - Function, Best Visual Design - Aesthetic, Best Responsive/Adaptive Design for Mobile). «Best Visual Design - Function» e «Best Visual Design - Aesthetic» compaiono con il trattino come in `categorie.md`.
- Anche le pagine 2026 dei gruppi non sono state estratte in forma completa dalla pagina del gruppo: la pagina `websites-and-mobile-sites?years=` non mostra tutti i sottogruppi.

## Categoria 6. Technical Achievement

- **Nome/gruppo/edizione**: «Technical Achievement», Websites and Mobile Sites › Features & Design, 2026 (con sezioni 2025 e 2024 nella stessa pagina).
- **URL catalogo**: https://winners.webbyawards.com/winners/websites-and-mobile-sites/features-design/technical-achievement
- **Tipi di premio offerti**: Webby Winner, People's Voice Winner, Nominee, Honoree.
- **Criterio ufficiale (letto nella pagina)**: «This category is for any site that sets an industry standard by using new, innovative web technology in an outstanding way that improves the overall experience».
- **Vincitori 2026**:
  - **Bruno's Portfolio** — Webby Winner e People's Voice Winner. Entry: https://winners.webbyawards.com/2026/websites-and-mobile-sites/features-design/technical-achievement/370083/brunos-portfolio . Prodotto: https://bruno-simon.com/ (link «View the work»; «entrant» sullo stesso dominio). Entrant: Creative Journey, con Bruno Simon come developer. Motivazione: **motivazione individuale non disponibile**.
- **Nominee 2026 (non vincitori, solo per completezza)**: Aurel's Grand Theater, First AI-ID Kit (Accenture Song), Igloo Inc (Bureaux), StringTune (Fiddle.Digital). Honoree: Noomo ValenTime, basement.studio New Website.
- **2025 (solo catalogo, non verificato sul prodotto)**: Noomo Labs (Webby Winner); SIGNS (People's Voice, HELLO MONDAY/DEPT® & Nvidia). La pagina riporta «View All», quindi la lista 2025 può essere incompleta.
- **Non conferma** (Webby Winner e People's Voice coincidono nel 2026 per Bruno's Portfolio: una sola entry, due riconoscimenti).

## Categoria 7. Best User Interface

- **Nome/gruppo/edizione**: «Best User Interface», Websites and Mobile Sites › Features & Design, 2026 (con 2025 e 2024).
- **URL catalogo**: https://winners.webbyawards.com/winners/websites-and-mobile-sites/features-design/best-user-interface
- **Tipi**: Webby Winner, People's Voice Winner, Nominee, Honoree.
- **Criterio ufficiale**: «Sites that set an industry standard of excellence for user interface design by creating a seamless experience for end users.»
- **Vincitori 2026**:
  - **DICH™ Fashion** — Webby Winner. Entry: https://winners.webbyawards.com/2026/websites-and-mobile-sites/features-design/best-user-interface/363972/dich-fashion . Prodotto: https://dich-fashion.webflow.io/ (letto come pagina reale, HTTP 200). Entrant: BL/S® (Blacklead Studio, https://blacklead.studio/). Motivazione: **motivazione individuale non disponibile**.
  - **Google Store** — People's Voice Winner. Entry: https://winners.webbyawards.com/2026/websites-and-mobile-sites/features-design/best-user-interface/378591/google-store . Pagina entry: vince anche People's Voice in «Best Mobile Visual Design - Function» e nominee in «Best Mobile User Experience». **Nessun URL del prodotto nel catalogo**; l'unico link è all'agenzia BASIC/DEPT® (dept.global, deptagency.com). Motivazione: **motivazione individuale non disponibile**. Dedotto (non letto nel catalogo): https://store.google.com/ risponde HTTP 200 (reindirizzato a /it/, `<title>` «Google Store ufficiale per dispositivi e accessori Google»): è il negozio, non è dimostrato che sia il prodotto premiato.
- **2025**: Rijksmuseum Collection Online (Fabrique & Q42), Webby Winner e People's Voice; nessun URL nel catalogo.

## Categoria 8. Best Visual Design - Function

- **Nome/gruppo/edizione**: «Best Visual Design - Function», Websites and Mobile Sites › Features & Design, 2026.
- **URL catalogo**: https://winners.webbyawards.com/winners/websites-and-mobile-sites/features-design/best-visual-design-function
- **Tipi**: Webby Winner, People's Voice, Nominee, Honoree.
- **Criterio ufficiale**: «Only visual design functionality judged.» + frase sull'uso del visual design come parte critica di un'esperienza funzionale.
- **Vincitori 2026**:
  - **FOLLOW.ART** — Webby Winner. Entry: https://winners.webbyawards.com/2026/websites-and-mobile-sites/features-design/best-visual-design-function/383443/followart . Prodotto: https://follow.art/ (HTTP 200). Entrant: Vide Infra (https://videinfra.com/). Motivazione: **motivazione individuale non disponibile**.
  - **Affinity Studio Website** — People's Voice Winner. Entry: https://winners.webbyawards.com/2026/websites-and-mobile-sites/features-design/best-visual-design-function/373954/affinity-studio-website . Il link «View the work» punta a https://public.canva.site/affinity-case-study, che la pagina chiama «case study» (titolo «Affinity Webby Entry»): **è una pagina di caso di studio dell'entrant (Canva), non il prodotto Affinity**. Entrant: Canva (https://www.canva.com/en_gb/). Motivazione: **motivazione individuale non disponibile**.
- **2025 (sostituti disponibili se serve)**: Bézier (Build in Amsterdam, buildinamsterdam.com, Webby Winner); iMac (Apple, apple.com, People's Voice).

## Categoria 9. Best Visual Design - Aesthetic

- **Nome/gruppo/edizione**: «Best Visual Design - Aesthetic», Websites and Mobile Sites › Features & Design, 2026 (con 2025 e 2024).
- **URL catalogo**: https://winners.webbyawards.com/winners/websites-and-mobile-sites/features-design/best-visual-design-aesthetic
- **Tipi**: Webby Winner, People's Voice, Nominee, Honoree.
- **Criterio ufficiale**: «Only visual design judged. Geared toward sites and experiences where visual design is intended to be beautiful, emotional, and appeal to the senses».
- **Vincitori 2026**:
  - **Igloo Inc** — Webby Winner. Entry: https://winners.webbyawards.com/2026/websites-and-mobile-sites/features-design/best-visual-design-aesthetic/361001/igloo-inc . Prodotto: https://www.igloo.inc/ . Entrant: Bureaux (https://www.bureaux.us/). Motivazione: **motivazione individuale non disponibile**. Igloo compare anche come nominee in Technical Achievement.
  - **The Renaissance Edition** — People's Voice Winner (nel catalogo è anche Webby Winner in Best Home Page 2026). Entry: https://winners.webbyawards.com/2026/websites-and-mobile-sites/features-design/best-visual-design-aesthetic/372642/the-renaissance-edition . Prodotto: https://www.shopify.com/editions/winter2026 (pagina Shopify Editions, HTTP 200). Entrant: Shopify. Motivazione: **motivazione individuale non disponibile**.
- **2025 (sostituti disponibili se serve)**: Immersive Garden (immersive-g.com, Webby Winner); LMI: The Vincent van Gogh Experience (OddCommon, oddcommon.com, People's Voice).

## Categoria 10. Best Responsive/Adaptive Design for Mobile

- **Nome/gruppo/edizione**: «Best Responsive/Adaptive Design for Mobile», **Websites and Mobile Sites › Mobile Features & Design**, 2026 (la pagina mostra solo il 2026; nessun 2025).
- **URL catalogo**: https://winners.webbyawards.com/winners/websites-and-mobile-sites/mobile-features-design/best-responsiveadaptive-design-for-mobile (lo slug è `best-responsiveadaptive-design-for-mobile`, senza barra).
- **Tipi**: Webby Winner, People's Voice, Nominee, Honoree.
- **Criterio ufficiale**: **non mostrato** nella pagina (campo «Criteria: Not shown on the page»).
- **Vincitori 2026**:
  - **Pixis - Digital Brand Experience** — Webby Winner. Entry: https://winners.webbyawards.com/2026/websites-and-mobile-sites/mobile-features-design/best-responsiveadaptive-design-for-mobile/364964/pixis--digital-brand-experience . Link «View the work»: https://pixis.ai (che risolve in https://pixis.ai/, HTTP 200, titolo «Where creativity meets performance | Pixis», descrizione «The AI platform for marketers...»). **Dedotto**: pixis.ai è la home della piattaforma; la pagina entry non dice che il premio riguardi la home. Entrant: Ryze Agency UK (http://www.ryzeagency.co.uk). Motivazione: **motivazione individuale non disponibile**.
  - **Lady Gaga - A Digital Home for a Pop Icon** — People's Voice Winner. Entry: https://winners.webbyawards.com/2026/websites-and-mobile-sites/mobile-features-design/best-responsiveadaptive-design-for-mobile/374444/lady-gaga--a-digital-home-for-a-pop-icon . Prodotto: http://www.ladygaga.com (redirect a https://www.ladygaga.com/us-en, HTTP 200). Entrant: Morningview, Commerce-UI & Yung Studio, Viso Haus (team). La pagina entry elenca **4 vittorie**: Webby Winner e People's Voice in «Music», People's Voice in «Best Mobile Visual Design - Aesthetic» e in questa categoria. Motivazione: **motivazione individuale non disponibile**.
  - Discrepanza: la ricerca web mostra la stessa entry Lady Gaga (ID 374444) sotto lo slug `best-mobile-visual-design-aesthetic`. Nella pagina della categoria 10 compare sotto `best-responsiveadaptive-design-for-mobile`. Il catalogo la mette in entrambi.
- **2025 (solo catalogo)**: Noomo Labs ha una voce 2025 in Technical Achievement, non qui. Per Responsive 2025 la pagina della categoria non mostra vincitori; la ricerca ha trovato solo voci di altri anni (2021-2025: Maison Louis Marie, Visit California, MGM Resorts, Mazda Canada, Chrome.com, Kraft Heinz) che non sono state aperte, quindi non sono sostituti verificati.

## Per ogni URL di prodotto: esito e sorgente (HTTP reale con curl, o Chrome)

Legenda: «Si apre» = risposta HTTP 200 con HTML reale. «Shell JS» = corpo HTML quasi vuoto, contenuto renderizzato da JavaScript. «Non raggiungibile nel browser di prova» = il sito richiede una funzione che il browser non ha.

| URL prodotto (catalogo) | Esito | Lingua html / hreflang | title | meta description | OG | JSON-LD | Note |
|---|---|---|---|---|---|---|---|
| https://dich-fashion.webflow.io/ | Si apre (200) | lang=en; nessun hreflang | «DICH™ Fashion | A New Era of Futuristic Fashion» | sì, description | og:image 1 | 0 | nessuna lingua alternativa letta |
| https://follow.art/ | Si apre (200) | lang=en; nessun hreflang | «FOLLOW.ART | Your Creative Practice in One Card» | sì | og:image 1 | 1 | |
| https://public.canva.site/affinity-case-study | Si apre (200), **è un caso di studio, non il prodotto** | lang=en-AU; nessun hreflang | «Affinity Webby Entry» | assente | 2 tag, no og:image | 0 | pagina dell'entrant |
| https://www.igloo.inc/ | **Shell JS**: HTTP 200 ma 1.410 byte, `<body></body>`, bundle JS. Nel browser di prova (Chrome, sessione isolata): «Seems like WebGL2 is not supported by your browser... Please update it to access the experience.» | lang=en; nessun hreflang | «Igloo Inc.» | «Our mission is to create the largest onchain community...» | sì; twitter:card summary_large_image | 0 | **non renderizzato**: l'esperienza richiede WebGL2 |
| https://www.shopify.com/editions/winter2026 | Si apre (200) | lang=en; hreflang: de, en, en-AU, en-CA, en-GB, en-IE, en-NZ, es, fr, fr-CA, it, ja-JP | «Shopify Editions | Winter '26» | sì | og:image 1 | 0 | pagina con molte lingue (hreflang nel head) |
| https://bruno-simon.com/ | Si apre (200) | lang=en; nessun hreflang | «Bruno's» | «Bruno Simon's creative portfolio» | sì | og:image 1 | 0 | |
| https://pixis.ai (→ https://pixis.ai/) | Si apre (200) | lang=en; nessun hreflang | «Where creativity meets performance | Pixis» | sì | og:image 1 | 4 | home di piattaforma, dedotto |
| https://www.ladygaga.com (→ /us-en) | Si apre (200), redirect a /us-en | lang=en; nessun hreflang | «Lady Gaga | Home» | assente | 8 tag OG, og:image 1 | 1 | redirect a locale |
| http://www.ryzeagency.co.uk | **Pagina di agenzia** (entrant di Pixis), non il prodotto | — | non letto | — | — | — | non aperto come prodotto |
| https://store.google.com/ (dedotto, non dal catalogo) | Si apre (200), redirect a /it/ | lang=it | «Google Store ufficiale per dispositivi e accessori Google» | sì | sì (6 tag) | 1 | **negozio**, non il prodotto premiato |

Pagine di agenzia nel catalogo (non prodotti): deptagency.com / dept.global (BASIC/DEPT®, per Google Store); blacklead.studio (BL/S®); videinfra.com (FOLLOW.ART); canva.com/en_gb (Affinity); bureaux.us (Igloo); ryzeagency.co.uk (Pixis); fiddle.digital (StringTune, nominee); noomoagency.com (nominee/honoree). Nessuna di queste è stata valutata come prodotto.

## U11 lingue (domanda di §8 punto 5)

- Lettura solo del `<html lang>`, dell'`hreflang` nel `<head>` e di quello che il testo HTML scoperto mostra: nessun selettore di lingua è stato cercato nel DOM renderizzato, quindi l'assenza di hreflang non dimostra che il sito sia monolingue.
- Solo Shopify (Renaissance Edition) mostra hreflang multilingue nel `<head>`. Gli altri: lang singola, nessun hreflang nel `<head>` letto.
- Igloo, con shell JS e WebGL2, non ha lingue leggibili.
- Gli URL di prodotto non sono stati aperti tutti per la navigazione completa (menu, selettore) per limiti di tempo: la lettura di U11 è parziale.

## U12 sorgente (dal `<head>` HTML scaricato, non dal DOM renderizzato)

Vedi la tabella sopra: title, description, Open Graph, JSON-LD (numero di blocchi), hreflang. Non è stata letta la presenza di `robots.txt`, `sitemap.xml`, `llms.txt` né l'immagine di anteprima come file (only og:image tag presence).

## Sostituti 2025 per i bloccati

- Nessun vincitore del gruppo è bloccato per HTTP. **Igloo** (categoria 9) non è stato renderizzato nel browser di prova: sostituto 2025 candidato per la stessa categoria (non verificato): Immersive Garden (immersive-g.com).
- Non sono stati aperti i sostituti 2025 perché nessun altro prodotto è bloccato.

## Gaps e limiti

- Pagine entry con **motivazione ufficiale non pubblicata** in tutti i vincitori del gruppo: nel catalogo non compare alcun testo della giuria, solo la descrizione generica di categoria.
- Vincitori senza URL di prodotto nel catalogo: **Google Store** (solo agenzia). Affinity Studio: link a un caso di studio.
- Criterio ufficiale della categoria 10 non mostrato.
- WebFetch riassume la pagina con un modello, non restituisce l'HTML: i dati (title, meta, hreflang) vengono dalla richiesta curl diretta, non dal riassunto.
- Non letti: Video & Film Technical Achievement (fuori gruppo), 2024, Honorees completi.
- Il browser di prova non supporta WebGL2: Igloo non è visitabile.
