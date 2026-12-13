# Scheda: FOLLOW.ART (id `follow-art`)

Convenzioni: **[M]** misurato (`valori/`, `mov/`, runtime), **[V]** visto in una foto o in una striscia salvate, **[S]** letto dal sorgente/DOM, **[I]** interpretazione, **[N]** non osservato, **[F]** stato forzato da me (vedi §1).

## 1. Scheda tecnica e blocchi
- Nome: FOLLOW.ART, «Your Creative Practice in One Card». URL: https://follow.art/ ; pagine visitate `/` (404 e poi home), `/about`, `/faq`, `/pricing`, `/our-product`. Non visitate: `/community-board`, `/signin`, `/signup`, «Brand Kit». Data: 2026-12-13.
- Strumento: Chrome MCP sul Chrome della skill (Google Chrome 158.0.8127.107, schermo virtuale, uscita audio presente), posto `lumo-visita-3`, pagina 300004. Computer 1440x900x1 (mouse), telefono 390x844x2 `mobile,touch` (il tocco emulato arriva come mouse).
- **Blocco 1: caricamento che non finisce [M].** Ogni pagina mostra sopra tutto un velo arancione fisso («loading-screen», z-index 9999, `.ui-orange.loading-screen`) con un segno a mano che cambia (fiore, spirale, smile, nodo: `mov/d-01-404-a-home/tratto-2.jpg`). Il velo non è sparito in oltre 25 s su nessuna delle cinque pagine; il documento resta alto 900 px e non si scorre. Nel CSS caricato compare il blocco `Landing1IntroWebGl`, e in questo Chrome WebGL non si crea (stesso errore di `../bruno-simon/scheda.md`): **ipotesi, non verificata**, che il velo aspetti la scena WebGL. Un visitatore con WebGL potrebbe vedere un'altra cosa.
- **Blocco 2: la home si apre come «PAGE NOT FOUND» [M].** Caricando `https://follow.art/` (3 volte su 3: arrivo, ricarica, terza volta) la pagina risponde 200 ma mostra «PAGE NOT FOUND» a tutta larghezza con una X bianca a pennello e il pulsante «Go to homepage» (`foto/d-01-arrivo.png`, `foto/d-02-ricarica-404.jpeg`); il titolo del documento passa da «Your Creative Practice in One Card» a «Next-gen Network of Curators and Artists». Il clic sul pulsante porta alla vera home (con il velo di caricamento del punto 1). La lingua del browser di questo posto è `it-IT`: possibile causa (scelta di lingua che non trova una rotta), **non verificata**.
- **Stato forzato [F]**: per vedere i contenuti ho nascosto il velo con `style.display='none'` (e per scorrere ho usato il contenitore interno `.scrollable__area`, 8457 px alla home, 12628 px alla pagina About). Tutte le foto marcate «overlay-nascosto» mostrano come si presentano le pagine una volta nascosto il velo, **non** quello che vede un visitatore in questo Chrome. L'introduzione della home (componente WebGL, 900 px) resta vuota e arancione (`foto/d-10-home-overlay-nascosto.png`) [V]: **non osservata**.
- Cookie: un banner in basso («This website uses cookies», Deny, Accept) è sempre presente; non ho cliccato né Deny né Accept.
- Suono: nessun suono dichiarato né cercato. Non registrato.
- Fluidità: macchina senza WebGL; i tempi dei video sono anche della macchina.

## 2. Premio
Webby 2026, Best Visual Design - Function (Features & Design), Webby Winner. Criterio ufficiale: «Only visual design functionality judged.» più una frase sull'uso del visual design come parte critica di un'esperienza funzionale (`ricerca/vincitori-B.md`). Motivazione individuale: non disponibile. Entrant: Vide Infra. Nella pagina About compare il marchio «The Webby Awards Winner 2026» (`foto/d-06-about-overlay-nascosto.png`) [V]. Nota: il premio giudica «function», ma la home intera, con il velo di caricamento e la 404, in questo Chrome non funzionava; la lettura va fatta con la cautela del blocco 1.

## 3. Chi lo usa e per fare cosa
[S/I] Creativi (artisti, curatori) che vogliono una «Card» con un link e un QR per farsi trovare e sostenere; il pubblico che la scansiona; chi valuta se pagare il piano PRO. Compiti reali del sito: capire che cos'è la Card (About, Our Product), confrontare piani (Pricing), togliersi un dubbio (FAQ), iscriversi (Join), accedere (Login). È l'unico dei quattro riferimenti con un compito di **conversione e informazione** vicino a T1, T2, T10.

## 4. Il percorso
1. Arrivo su `/`: 404 (vedi §1), poi home dopo il pulsante.
2. Home (stato forzato) [V]: sezioni a schermo intero che si sovrappongono come carte con bordo superiore a mano libera, ciascuna di un colore (verde-grigio, rosa, blu, arancione), titoli «HEY CREATIVES», «THE CARD» (`foto/d-11-home-y1600.jpeg`); testo letto: «One Card. Share it. Get connected. Be supported.», «Being seen is the start. Being supported is the point.» [S]. Ordine di sezioni dal DOM: `ui-green` 1800 px, `ui-pink` 2375, `ui-green`, `ui-pink`, `ui-blue`, `ui-green` 2482, `ui-orange` 900 [S].
3. About (`d-06`, `d-07`): «OUR STORY» a caratteri enormi, testo in colonna, video con pulsante play su foto inclinata, marchio Webby; «MEET THE TEAM» con ritratti virati in blu e riga «Managing Director / diana@follow.art» con un pulsante «+».
4. Our Product (`d-15`): «CHOOSE YOUR PRO», tre colonne Event PRO / Annual PRO / Monthly PRO con elenco di benefici.
5. Pricing (`d-12`, `d-13`, `d-14`): titolo «SUBSCRIPTION & Pricing» (corsivo a pennello), due schede affiancate (PRO Card su nero, Starter Card trasparente) con elenco di funzioni a gruppi (Presentation, Sharing, Support, Connections, Insights); segno bianco (inclusa in entrambe), arancio (solo PRO) o X spenta (non inclusa); un interruttore Annual / Monthly / Event che cambia il prezzo («Get your PRO Card for just 3,99 €/mo.» → 9,99 €/mo. al clic su Monthly; il pulsante in basso porta «Give a Card · 47,88 €» per l'annuale) [V][M]. I «?» accanto a ogni funzione: non aperti.
6. FAQ (`d-08`, `d-09`): fisarmonica per gruppi («About FOLLOW.ART», «Getting started», …), una risposta aperta alla volta? **non verificato** (ne ho aperta una sola); in fondo «Need to talk through something specific? Reach out anytime at help@follow.art».
7. Telefono: «Menu» apre una tela arancione con le voci a tutto schermo e «Login» «Join» (`foto/t-02-menu-aperto.jpeg`); pricing a colonna unica (`foto/t-01-pricing.jpeg`).
Non percorsi: iscrizione, accesso, community board, Brand Kit, chiusura del banner, indietro del browser, tastiera.

## 5. Come guida la persona
- Una testata sempre visibile con sette voci in chiaro (About, Our Product, Community Board, Pricing, FAQ | Login, Join); la voce della pagina corrente è nera, le altre bianche [V] (`d-12`: «Pricing» nero). Sul telefono un'icona a due righe che apre una tela.
- Dove sono: voce nera in testata; titolo enorme di pagina. Quanto manca: barra di scorrimento fine a destra (visibile nelle foto come lineetta scura a destra) [V].
- Come spiega: corto subito (sottotitolo «Your creative practice, centralized» sotto il logo), lungo a richiesta (FAQ a fisarmonica, «?» accanto alle funzioni).
- Risposta a ogni azione: l'interruttore dei piani cambia subito il prezzo; la FAQ si apre con una piccola animazione (`movimento.md`).
- Errore: la 404, con «Go to homepage».
- Attesa: velo con segno a mano animato.

## 6. L'interfaccia al servizio del compito
- **Colore** [M, `valori/`; pixel dalle foto]: un colore pieno per sezione: arancione `#f4793a` (home e 404, pixel), rosa-malva `#c5939d` (pricing, product, about, valori), verde-grigio `#8e9487` (FAQ, pixel), blu-grigio `#8498ac` (About, team, valori); nero `#000000` per schede e testo, bianco per testo su colore. Accento arancio sulle spunte «solo PRO» e sul disegno della fiamma [V]. Il colore della pagina cambia a ogni sezione e il testo nero/bianco cambia di conseguenza.
- **Tipografia** [M]: titoli in Hardbop 700 (condensed ultra, 257 px al primo schermo di About, 228 px in Our Product, 143 px al telefono) e testi in HeadingNow 400 (13, 16, 20, 26, 51 px); una scritta a pennello come terza voce per accenti («& Pricing») [V]. Maiuscolo nei titoli.
- **Forme**: schede nere rettangolari spigolose, riquadri con bordo sottile, pulsanti rettangolari (nessun raggio visibile), pillole assenti [V]; segni a mano libera (X, fiamma, scintille, spirali) come marchio.
- **Spazi/densità**: elenco di funzioni con righe da ~50 px, un filetto fra le righe; colonne larghe [V].
- **Movimento**: vedi `movimento.md`.
Cosa fa per la persona: i colori dividono le parti, i segni a mano rendono caldo un prodotto da pagare, l'elenco con spunte rende il confronto tra piani leggibile in una occhiata.

## 7. Cosa insegna
- Chi deve far confrontare due livelli di un prodotto (T10, T5: modalità di permesso; il benchmark) potrebbe usare **un confronto a due colonne con gruppi e un segno per riga**, con tre stati (incluso in entrambi, solo nel livello alto, non incluso) come in Pricing: si legge scorrendo con l'occhio, senza testo lungo (`d-13`).
- Chi deve rispondere a dubbi precisi (T2, T6) potrebbe usare una **fisarmonica per gruppi con domande reali**, come la FAQ: 733 ms per aprirsi (§ movimento).
- Chi deve spiegare un prodotto che non si conosce potrebbe far leggere **«One Card. One link. One scan. Everything people need to follow up.»** come frase unica tradotta in tre gesti: è la forma della frase, non il contenuto.
- **Non prendere**: il velo di caricamento che resta senza una uscita (qui si perde la pagina intera); la 404 sulla home; i titoli a 250 px che da soli occupano uno schermo (T1 vuole contenuto subito); il colore pieno per sezione come unico segnale di dove sei.

## 8. Pubblico e livelli
Un solo tono, quello di una piattaforma di artisti: caldo, in prima persona («Share it. Get connected.»). Livelli: chi arriva e non sa cos'è (frase breve e sottotitolo), chi valuta (Pricing, FAQ), chi è già dentro (Login). Nessuna differenza tecnica. Una sola lingua (inglese; `lang="en"`, nessun hreflang).

## 9. Esperienza e sensazioni
- Primi cinque secondi in questo Chrome: pagina arancione con un segno a mano che cambia e un banner di cookie, oppure una 404 enorme: **non** la prima impressione voluta. Nello stato forzato: titoli enormi neri su colori pieni, tono da manifesto.
- Tre aggettivi [I]: **sfrontato, artigianale, caldo**.
- Tono dei testi: conversazione diretta, ironia («That's less than a taxi ride. | a poke bowl. | a bouquet of tulips.», testo letto in Pricing).
- Perché serve al pubblico: artisti e curatori, per i quali un sito che sembra un cartellone è un segno di appartenenza. Per chi non è di quel mondo (uno sviluppatore con un terminale) il registro è lontano.

## 10. Scheda degli elementi
| Famiglia | Elemento | Dove e quando | Cosa fa per la persona | Sensazione | Foto |
|---|---|---|---|---|---|
| navigazione | testata con sette voci, voce corrente nera | tutte le pagine | orienta | pulita | `d-12`, `d-13` |
| navigazione | menu a tela intera con voci enormi | telefono | porta alle sezioni | franco | `t-02` |
| struttura | sezioni a tutta pagina di colore diverso, a carte sovrapposte con bordo a mano | home | separa le idee | ritmato | `d-11` |
| tipografia | titoli giganti in maiuscolo condensato | ogni pagina | gerarchia, identità | manifesto | `d-06`, `d-12`, `d-15` |
| tipografia | scritta a pennello come accento | pricing | calore | personale | `d-12` |
| immagine | ritratti virati in blu | team | persone vere | professionale | `d-07` |
| immagine | foto del fondatore con pulsante play | About | invita al video | umano | `d-06` |
| dati | tabella a due colonne con spunte, tre stati | pricing | confronto | leggibile | `d-13` |
| gesto | interruttore Annual / Monthly / Event | pricing | cambia il prezzo | immediato | `d-13`, `d-14` |
| gesto | fisarmonica di domande | FAQ | risponde a richiesta | ordinata | `d-08`, `d-09` |
| aiuto | «?» accanto a ogni funzione | pricing | spiegazione corta a richiesta | discreta | `d-13` (non aperto) |
| risposta | 404 «PAGE NOT FOUND» con pulsante | home (fuori posto) e pagine mancanti | rimanda | vistosa, ma sbagliata sulla home | `d-01` |
| risposta | velo di caricamento con segno a mano | all'ingresso di ogni pagina | dice che sta caricando | giocoso, ma non finisce | `mov/d-01-404-a-home` |
| fiducia | marchio Webby Winner 2026, nomi del team, indirizzo email | About | prova | orgogliosa | `d-06`, `d-07` |
| fiducia | banner cookie con Deny e Accept | sempre | consenso | secco | tutte |
| forma | pulsante nero rettangolare «Go to homepage» con freccia in cerchio | 404 | uscita | netto | `d-01` |

## 11. Cosa serve al sistema
- **Tabella di confronto a due livelli con spunte** (T5, T10): stati: incluso in entrambi, solo nel livello alto, non incluso (testo attenuato); descrizione `valori/d-pricing-top-overlay-nascosto-valori.json`, foto `d-13`. Non visto: focus da tastiera, apertura dei «?».
- **Fisarmonica** (U6): stati chiuso, aperto, aria-expanded corretto (`true`/`false` letto dal DOM); focus non provato; durata nei movimenti.
- **Interruttore segmentato** (U6): selezionato/non selezionato, il radio nativo è nascosto e si attiva dall'etichetta (clic sull'input nativo respinto dallo strumento: «did not become interactive»).
- **Menu telefono** (T7): tela intera, X in alto a destra.
- **404** e **velo di caricamento** (come esempi da non seguire per la durata).
- Base estetica: sei file in `valori/`, due di questi al telefono e uno solo per «stato forzato».

## 12. Immagini in movimento, 3D, video, suono
- WebGL: l'introduzione della home (`Landing1IntroWebGl`): non vista.
- Video: nella pagina About, un video con «Play video» (non avviato); non è in `<video>` all'arrivo.
- Segni a mano animati (spirale, fiore, smile, nodo, fiamma) a fotogrammi (`steps(1)` 450 ms dal runtime [M]) nel velo e nel menu.
- Suono: nessuno dichiarato.

## 13. Inventario del motion design
Vedi `movimento.md`.

## 14. Copertura delle 21 dimensioni
| Dimensione | Stato | Evidenza |
|---|---|---|
| impaginazione | O/F | colonne 1:1 con filetto verticale, titoli a tutta larghezza; mobile a colonna unica |
| navigazione | O | testata, menu telefono; indietro, tastiera non provati |
| avanzamento | O | barra di scorrimento sottile; nessun passo numerato |
| colore | O | sei colori pieni più nero e bianco, per sezione |
| materiali | O (assente) | nessuna ombra, sfocatura o gradiente visti; segni a pennello come texture [V] |
| forme | O | rettangoli spigolosi, segni a mano libera |
| dimensioni | O | titoli 143-257 px, testo 13-26 px, righe da ~50 px |
| tipografia | O | Hardbop 700, HeadingNow 400, pennello |
| immagini | O | ritratti virati, foto inclinata, segni vettoriali |
| movimento | O | `movimento.md` |
| interazione | O | clic su fisarmonica, interruttore, menu; passaggio del mouse non registrato |
| risposta | O | prezzo che cambia, 404, velo |
| parole | O | testi da manifesto, ironia; FAQ con domande vere |
| persone | O | team con nome, ruolo, email; fondatore nel video |
| dati | O | prezzi, confronto a spunte |
| fiducia | O | Webby, nomi, email; Content-Signal in robots (ai-train=no) |
| aiuto | O | FAQ, «?», email di aiuto |
| tecnologie | S | Nuxt, Lenis, GTM, Cloudflare, WebGL introduttivo |
| accessibilita | O/M | X di chiusura del menu senza nome accessibile (`elementFromPoint` → svg `use`, nessun ruolo/etichetta); radio nascosti; movimento ridotto: nessuna regola `prefers-reduced-motion` nei fogli leggibili (conteggio 0); testo piccolo 13 px |
| suono | N | non cercato |
| prestazioni | parziale | caricamento che non termina (M); 111 risorse alla home |

## 14b. Unità U1-U12
- **U1** primo schermo: in questo Chrome 404 gigante (home) o velo arancione; nello stato forzato, non visibile (intro WebGL). Non si capisce che cos'è dal solo primo schermo osservato.
- **U2** chi è: sottotitolo «Your creative practice, centralized» sotto il logo (visibile in 404 e in ogni pagina) [V]; «An audience connection tool for creative professionals.» in About [V].
- **U3** navigazione: testata, menu telefono, canonical per pagina; indietro del browser non provato; link diretti a sezioni: non visti.
- **U4** percorso principale: Join/Login (non percorsi); percorso informativo Pricing → Join non provato.
- **U5** parte più densa: confronto di Pricing (due schede, 5 gruppi, 11 funzioni) [V].
- **U6** comandi: fisarmonica, interruttore a tre posizioni, banner cookie.
- **U7** movimento che spiega un processo: nessuno osservato (intro WebGL non vista).
- **U8** senza JavaScript: non provato; con WebGL assente: blocco (§1); testo grande, rete lenta: non provati.
- **U9** parole: FAQ con domande vere, errori solo 404, ironia nei prezzi.
- **U10** dimostrazione: Webby, team con nome ed email, indirizzo di aiuto, prezzo scritto; nessuna fonte tecnica.
- **U11** lingue: `lang="en"`, `hreflang` 0, nessun selettore; una sola lingua.
- **U12** sorgente (`fonte/sorgente-head.json`): titoli diversi per pagina; description per pagina; `og:image` `https://follow.art/manifest/og.png`; `og:url` `https://follow.art` (uguale per tutte, non per pagina); `twitter:card summary_large_image`; **canonical** per pagina; **nessun JSON-LD**; `robots.txt` 200 con `Content-Signal: ai-train=no, search=yes, ai-input=no`; `sitemap.xml` 200; `llms.txt` 200 [M]. È l'unico dei quattro con `llms.txt`.

## 15. Peculiarità
1. **Colore pieno per sezione, con sezioni che si sovrappongono come carte dal bordo irregolare**, e il testo che inverte nero/bianco col fondo.
2. **Titoli smisurati** che occupano da soli lo schermo, con un accento a pennello.
3. **Segni a mano libera** (X, fiamma, scintille, spirali) come linguaggio di marca e persino come caricamento e 404.
4. **Tabella di confronto con tre stati per riga** (bianco, arancio, spento).
5. **Interruttore del prezzo** che cambia il valore sul posto.
6. **robots.txt con Content-Signal** e `llms.txt` pubblicati: una dichiarazione sulle condizioni d'uso del testo da parte di assistenti.
7. **404 che prende il posto della home** (difetto, non scelta: dichiarato come osservazione del solo mio Chrome).

## Lacune
Intro della home (WebGL), home reale senza velo, Community Board, pagine di iscrizione/accesso, uscita del velo, tastiera, passaggio del mouse sulle voci, «?» aperti, stato aperto simultaneo di più risposte FAQ, chiusura reale con input del mouse del menu telefono, movimento ridotto emulato, testo grande, senza JS, tracce di prestazioni, versione tablet.
