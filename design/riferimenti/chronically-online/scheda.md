# Scheda: Chronically Online Magazine (Manychat), campione n. 5

Visita del 13/12/2026, ruolo design-visual, posto `lumo-visita-2`. Le foto stanno in `foto/`, i video in `video/` (con le strisce
di `movimento-visibile.mjs` in `video/m-*/`), le misure dei valori in `valori/`. Distinzione usata: **[V]** visto in una foto o un
video, **[M]** misurato (valori.js, runtime, movimento-visibile), **[L]** letto (sorgente, testo), **[I]** interpretazione mia.

## 1. Scheda
- Nome: Chronically Online Magazine (COM) by Manychat. Indirizzo: https://com.manychat.com/ (arrivo e fine uguali; gli articoli stanno
  in `/article/<slug>`). Costruito con Webflow, GSAP + ScrollTrigger + SplitText, Swiper (nel sorgente) [L: elenco degli script].
- Categoria: 4 Best Writing (Editorial). Il sito è una rivista di un'azienda, non una pagina di prodotto.
- Strumento: Chrome MCP sul Chrome della skill (Chrome 158, schermo virtuale, audio presente, grafica: `stato` dice «scheda grafica»,
  ma la macchina non ne ha una dedicata: tempi anche della macchina). Computer 1440x900x1 senza tocco; telefono 390x844 con `mobile,touch`
  (a densità 3 per la prima foto, poi a densità 1 per i gesti e le foto). I gesti del telefono arrivano alla pagina come mouse
  (`browser.md`): lo scorrimento e il tocco col dito non sono provati.
- Non visto: il modulo Substack (non inviato per regola), gli articoli oltre il primo letto, video YouTube collegati, la versione
  senza JavaScript (non si può spegnere JS con Chrome MCP; letto solo dal sorgente scaricato con `curl`), testo ingrandito al 200%,
  tema scuro/colori forzati (il sito è già nero), rete lenta, suono (nessun suono: non cercato con `chrome.mjs suono`, nessun elemento
  audio/video nella pagina: `video: 0` [M]).

## 2. Premio
- Webby Winner 2026, Best Writing (Editorial). Motivazione individuale non disponibile (`ricerca/vincitori-A.md` §4). Criterio della
  categoria: «Sites that demonstrate excellence in editorial, whether in journalism, breaking news, opinion or blog writing, humor writing,
  analysis, etc. Only editorial writing will be judged» [L, catalogo]. Il criterio parla di scrittura, non di forma: ciò che segue sulla
  forma è mia osservazione, non il motivo del premio.

## 3. Chi lo usa e per fare cosa
Chi lavora o sta in rete come creator o come addetto al marketing sociale legge articoli lunghi e di opinione sulla cultura dei social
[L: «creators and social media marketers»]. **Per LUMO**: nessun compito è lo stesso; si studia come un testo lungo e tecnico-colloquiale
regge la lettura (T9), come un sito di un'azienda si dichiara non neutrale (T1, T2, U2) e come una pagina molto espressiva si ferma quando
serve (movimento ridotto, U7).

## 4. Il percorso, passo per passo
1. **Arrivo, computer** (`foto/001-desktop-arrivo.png`, `video/01-arrivo-desktop.mp4`). Tutto nero. In alto una pillola con HOME, un
   sigillo tondo e un'icona a due righe. Al centro il titolo dell'ultimo articolo («If Social Went Down, Would You Survive?») e l'autore. Il
   titolo si compone carattere per carattere (strisce `video/m01-arrivo/tratto-2.jpg`): da 3,67 s a 4,49 s nel video, ma la
   pagina era già caricata da prima; la durata include l'attesa di caricamento [M, con questo limite]. Non c'è nessun invito scritto («READ
   NOW» esiste nel DOM, `uid READ NOW`, ma non si vede) [V+L].
2. **Primo scorrimento** (`foto/003-desktop-scroll-900.png`, `foto/004-desktop-scroll-400.png`). Dopo 900 px compare «CHRONICALLY ONLINE» in
   grande e una griglia di quattro colonne di copertine quadrate con angoli molto arrotondati; la seconda cella è un invito a Substack
   con due icone che sporgono dal riquadro. Il primo schermo è quindi un titolo e una mano di vuoto nero; il contenuto vero sta sotto la
   piega [V]. Altezza pagina 14078 px al computer, 40029 al telefono [M].
3. **Gesto sulla card** (`foto/007-desktop-hover-card.png`, `video/04-hover-card-desktop.mp4`). Il passaggio del mouse fa comparire un
   pannello grigio scuro attorno alla card, la copertina cresce e perde parte dell'arrotondamento; il testo si sposta di pochi pixel [V].
   Visibile 333 ms; metà del cambiamento in 100 ms [M, `video/m-04-hover/misure.json`].
4. **Menu** (`foto/005-desktop-menu-aperto.png`, `video/02-menu-desktop.mp4`, `03-menu-chiusura-desktop.mp4`). Il click sull'icona
   fa crescere la pillola in un pannello bianco verticale (360x842 px) che contiene la descrizione («passion project started by creators who
   work at Manychat.com»), l'ultimo numero, il pulsante Substack arancione e tre icone social [V+M]. Si apre in 974 ms visibili, si chiude
   in 366 ms [M]. **Esc non chiude**; si chiude solo col clic sull'icona [V, `foto/006`].
5. **Intermezzi** (`foto/008-desktop-citazione-intermezzo.png`). Fra gruppi di card, una citazione in maiuscolo monospazio di circa 100 px
   a pagina piena. 74 elementi di elenco in tutto [M].
6. **Piè di pagina** (`foto/009-desktop-footer.png`, `video/05-footer-bolle-desktop.mp4`). Modulo e-mail (campo con bordo arancione e
   pulsante «I'M IN!»), sigillo, testo di presentazione e quattro icone social; attorno, tredici ritratti tondi come bolle di vetro che
   fluttuano di continuo [V+M].
7. **Articolo** (`foto/010-desktop-articolo-apertura.png`, `video/06-apri-articolo-desktop.mp4`). Clic su una card: si va a una pagina nuova
   (`/article/...`). Ha il colore proprio dell'articolo (viola `#7b34ce`): pillola viola, titolo in grassetto su fasce viola, ritratto
   duotono con alone, griglia curva viola sullo sfondo [V+M]. Il testo sta in una colonna di 360 px, corpo 13,5-15 px [M].
   Titoli di sezione nello stesso monospazio del sito, centrati. Una pagina senza scorrimento della finestra: scorre un contenitore
   interno (`.co_main`, 18297 px) e `scrollHeight` del documento è 900 px [M].
8. **Indicatore di lettura** (`foto/011-desktop-articolo-testo.png`): una linea ondulata sotto la pillola cresce con la lettura [V+L,
   `co-nav_progress`].
9. **Telefono** (`foto/013..016`). Stessa pagina in una colonna, pillola a tutta larghezza (si espande a 374x828 con margine di 8 px),
   il corpo scorre bloccato mentre il menu è aperto e si ripristina la posizione [M: `overflow` del body hidden/visible, `scrollY` 900
   prima e dopo].

## 5. Come guida la persona
- **Quante cose chiede**: il primo schermo non chiede nulla; l'icona del menu è l'unico comando insieme a HOME. Scelta principale: non c'è,
  la persona deve scorrere [V].
- **Dove sono**: sulla home nessun indicatore; sull'articolo la linea ondulata nella pillola indica quanto è letto [V].
- **Indietro**: la pillola ha HOME. Nessun «torna alla lista» nell'articolo oltre al link in fondo («All Stories») [L: titoli H2].
- **Corto subito, lungo a richiesta**: la descrizione del magazine sta soltanto dentro il menu e in fondo [V]. Chi arriva non legge «che
  cos'è» finché non apre il menu o scorre al fondo.
- **Risposta alle azioni**: il passaggio sulla card risponde in 100 ms (metà del cambiamento); il clic sul menu risponde in 283 ms a metà
  al telefono [M]. Fuoco da tastiera: contorno `auto` 1 px scuro (`rgb(16,16,16)`) su fondo nero, quasi invisibile [M, valutazione].
- **Se sbagli**: non provato (nessun modulo inviato). Il collegamento NEXT del primo schermo, col tasto Invio, non cambia nulla [V].
- **Attesa**: il titolo del primo schermo arriva dopo un'animazione di circa 0,8 s [M].

## 6. L'interfaccia al servizio del compito
- Nero pieno `#000` come fondo di tutto il sito (89% della superficie nell'articolo [M]); bianco `#fff` per il testo (87%); arancione
  `#ff4b00` solo sull'azione di iscrizione (pulsante, campo, icona) [M: `valori/desktop-menu-aperto.json`]; ogni articolo porta un solo
  colore proprio (qui `#7b34ce`) che tinge pillola, titolo, bordi e griglia [M+V]. Il colore dice «questa è la pagina dell'articolo X».
- Due voci: un monospazio (CoFo Sans Mono, 400) per titoli, etichette e interventi, e un grottesco (Rooftop 400/700) per il corpo del testo e
  per i titoli di articolo [M]. Il monospazio dà il tono; il grottesco regge la lettura.
- Forme: card con raggio grande (stima dalla foto, non misurato: circa 28 px), pillole, tasti rettangolari arrotondati nel pie' pagina, ritratti tondi [V].
- Movimento: serve soprattutto a dare tono (titolo che si compone, bolle) e a collegare due stati (pillola che diventa pannello).

## 7. Cosa insegna, persona per persona
- **A3 (chi legge tabelle)**: chi deve scorrere molto testo potrebbe volere un indicatore di avanzamento come qui, piccolo e dentro la testata
  fissa, e non una barra di pagina.
- **A1 (chi non conosce)**: chi arriva senza sapere cos'è potrebbe ricevere la definizione subito, non in un menu come qui: da non prendere.
- **B (chi controlla)**: la dichiarazione «progetto di passione nato fra i creator di Manychat» sta in un solo paragrafo ripetuto nel menu e
  in fondo, con un link all'azienda: è un modo breve di dire chi c'è dietro [L]. Da prendere come formula, non come posizione.
- **Non prendere**: primo schermo quasi vuoto, uscita dal menu solo col clic, fuoco da tastiera invisibile, scorrimento in un contenitore
  interno (rompe «trova nella pagina», la barra del browser, la ricarica alla posizione).

## 8. Il pubblico, con i livelli
Creator e addetti al marketing (competenti nel digitale, abituati al linguaggio dei social); il tono ironico («totally professional opinions»)
presuppone chi conosce la cultura. Un lettore esterno al settore troverebbe il titolo comprensibile ma non saprebbe cosa sia il sito [I].
Un solo livello: nessuna porta per pubblici diversi [V].

## 9. Esperienza e sensazioni [I]
Primi cinque secondi: buio, un titolo che si scrive da solo, calma. Poi un muro di copertine a colori acidi su nero. Ritmo: alternanza di
card, citazioni giganti e bolle. Chi controlla: lo scorrimento, ma l'apertura è guidata. Si esce con la sensazione di una rivista pensata
per la propria tribù. Tre aggettivi: **sfrontato, tattile, scuro**. Tono dei testi: colloquiale, ironico, titoli da gruppo di chat («Prove
You're Human», «Dumb and Lazy»), con parolacce nei titoli. Serve a un pubblico che parla così; a chi non lo è farebbe l'effetto di un
sito non per lui, e non fornirebbe fiducia tecnica.

## 10. La scheda degli elementi

| Famiglia | Elemento | Dove e quando | Cosa fa per la persona | Sensazione | Foto |
|---|---|---|---|---|---|
| navigazione | pillola fissa con HOME, sigillo e icona del menu | in alto, sempre; si scurisce con sfocatura quando c'è contenuto dietro | dà un punto fermo e un unico comando | leggera, quasi un gioiello | 001, 004 |
| navigazione | pannello-menu che nasce dalla pillola | clic sull'icona | descrive il sito, mostra l'ultimo numero e l'iscrizione | sorpresa, poi chiusa su sé stessa | 005, 015 |
| avanzamento | linea ondulata nella pillola | pagina articolo | dice quanto si è letto | discreta | 011 |
| struttura | griglia di card quadrate a 4 colonne (1 al telefono) | home | scelta fra 74 pezzi | abbondante | 003 |
| gesto | card che si solleva e si cornicia | passaggio del mouse | promette che si può aprire | tattile | 007 |
| struttura | citazione gigante a pagina piena | fra gruppi di card, home | scandisce il ritmo, spezza l'elenco | forte | 008 |
| tipografia | titolo composto carattere per carattere | primo schermo | porta l'attenzione sul solo titolo | teatrale | 001, video 01 |
| immagine | ritratti duotono con grana | card e testata articolo | dà un volto all'autore o al soggetto | acido, tattile | 003, 010 |
| colore | un colore per articolo che tinge pillola, bordi e titolo | pagina articolo | segna l'identità dell'articolo | giocoso | 010 |
| forma | ritratti tondi a bolla, in volo | piè di pagina | decorativo; mostra le persone dietro | vivo, tenero | 009 |
| risposta | campo e-mail + pulsante arancione «I'M IN!» | piè di pagina e card | iscrizione | netto | 009 |
| testo | titoli di sezione in monospazio centrati; corpo in grottesco 13,5-15 px in colonna di 360 px | articolo | scandisce la lettura lunga | ariosa | 011, 012 |
| aiuto | descrizione del sito nascosta nel menu e nel fondo | menu e fondo | dice chi c'è dietro | tardiva | 005, 009 |

## 11. Cosa serve al sistema (catalogo)
- **Navigazione**: pillola con comando unico che diventa pannello; stati visti: riposo, scurita con sfocatura, aperta (bianca), chiusa col
  clic. Non visti: stato premuto, fuoco visibile. Misure: 360x45 chiusa, 360x842 aperta al computer; 374x828 aperta e 374x50 chiusa al
  telefono [M]. Esc non chiude.
- **Card**: riposo, passaggio (pannello `#ffffff1a`-simile, scala 1,04 [M, `.wg-img_wrap`: `matrix(1.04...)`], transizione 400 ms ease; card
  350 ms `cubic-bezier(.23,1,.32,1)`). Non visti: premuto, fuoco.
- **Indicatore di lettura**: linea ondulata (SVG) da 0 al 100% nella testata.
- **Citazione grande**, **testo lungo** (colonna 360 px), **modulo e-mail** (campo con bordo arancione 1 px, pulsante pieno).
- Valori in `valori/`: desktop-primo-schermo, desktop-feed-scroll900, desktop-menu-aperto, desktop-articolo-testo, telefono-feed,
  telefono-articolo-testo.

## 12. Immagini in movimento, 3D, video, suono
Un canvas di 300x150 posato a pagina intera nel primo schermo (`.gallery_wrapper`), vuoto per quanto visto: non so a cosa serva (non
osservato) [M]. Nessun video, nessun audio [M]. Bolle del piè di pagina: elementi `img` in tonde cornici, animazione continua con durate
7800 e 10400 ms `ease-in-out` [M, valori.js]. Senza immagini il testo e i titoli restano (il sorgente li contiene) [L]; la composizione
del primo schermo no (galleria nascosta).

## 13-14. Inventario del movimento e copertura delle 21 dimensioni
Inventario in `movimento.md`. Copertura (dimensioni di `storico/dimensioni.json`):

| Dimensione | Osservazione | Prova |
|---|---|---|
| impaginazione | home: titolo al centro in un mare nero, poi griglia a 4 colonne, citazioni a pagina piena; articolo: colonna di 360 px con titoli centrati | 001, 003, 008, 011 |
| navigazione | una pillola in alto con 2 comandi (HOME, menu); nessuna sezione; articoli per clic sulla card | 001, 005 |
| avanzamento | linea ondulata dentro la pillola nell'articolo; assente sulla home | 011 |
| colore | nero + bianco; arancione solo sull'azione; un colore per articolo; copertine ad alta saturazione | valori/*.json |
| materiali | sfocatura e ombra sotto la pillola, grana nelle foto, vetro sui ritratti tondi, alone arancione dietro il ritratto | 004, 009, 010 |
| forme | raggio grande per le card, pillole, cerchi, griglia curva | 003, 010 |
| dimensioni | titolo home 31 px (monospazio) e titolo di marca circa 100 px (stima dalla foto); corpo 13,5-15 px, colonna 360 px | valori/desktop-articolo-testo.json |
| tipografia | CoFo Sans Mono (titoli, etichette) + Rooftop (corpo, titoli articolo), niente corsivi se non nel testo | valori |
| immagini | foto duotono con grana (illustrazione-fotografia), ritratti tondi | 003, 009, 010 |
| movimento | vedi `movimento.md` | video/ |
| interazione | passaggio sulle card, clic sul menu; nessun trascinamento | 007, 005 |
| risposta | stati dei pulsanti 200 ms; modulo non provato | valori |
| parole | tono colloquiale, parolacce nei titoli, etichette in maiuscolo | 003 (snapshot) |
| persone | gli autori hanno nome sotto la card e box con profilo social nell'articolo | 011 |
| dati | un sondaggio citato nel testo («survey»); nessun grafico visto | non visto |
| fiducia | dichiara l'origine («creators who work at Manychat»); nessuna fonte tecnica | 005 |
| aiuto | nessuna guida; la descrizione è nel menu | 005 |
| tecnologie | Webflow, GSAP+ScrollTrigger+SplitText, Swiper, Finsweet; Clarity e Google Tag Manager | sorgente |
| accessibilita | movimento ridotto: il titolo si anima ancora, le bolle si fermano; fuoco quasi invisibile; Esc non chiude il menu | video 08, valutazione |
| suono | assente (nessun media) | M |
| prestazioni | home 223 KB di HTML; 74 card; GSAP e bolle sempre in moto | curl, getAnimations |

## 15. Peculiarità
1. **La pillola che diventa pannello**: l'unico comando di navigazione cresce e si trasforma nel menu, non c'è una pagina o un
   cassetto separato. Contribuisce a un'identità da «oggetto» più che da sito.
2. **Il colore proprio di ogni articolo**: il tema della pagina cambia con il contenuto, e tinge perfino la pillola. È un modo per dire
   «dove sei» senza etichette.
3. **L'indicatore di lettura ondulato nella pillola**: piccolo, dentro la testata, non una barra a tutta larghezza.
4. **Il primo schermo vuoto con un solo titolo che si compone**: scelta radicale che sacrifica la comprensione immediata.
5. **I ritratti a bolla che galleggiano nel piè di pagina**: movimento decorativo di cui è l'unico effetto continuo; si ferma con il
   movimento ridotto, a differenza del titolo.

## 16. U1-U12

| Unità | Osservazione |
|---|---|
| U1 primo schermo | Titolo dell'ultimo articolo e autore; non dice cosa sia il sito; nessuna azione evidente. Al telefono identico, titolo a tre righe in 36 px [V `foto/013`]. |
| U2 chi è | «Chronically Online Mag (COM) is a passion project started by creators who work at Manychat» in un paragrafo dentro il menu e nel fondo; link a Manychat.com; `© 2026 MANYCHAT, INC.`. Non sul primo schermo. [V+L] |
| U3 navigazione | Pillola: HOME + icona menu; menu con descrizione, ultimo numero, iscrizione, social. Link diretti: ogni articolo ha un URL. Ricarica: non verificata sull'articolo oltre il caricamento. Indietro del browser: non provato. |
| U4 percorso principale | Non pertinente (non c'è un percorso di installazione). Percorso di lettura: card → articolo → fondo con «All Stories». Iscrizione: Substack, non inviato. |
| U5 parte più densa | Articolo lungo (3327 parole [M]) in colonna 360 px, corpo 13,5-15 px. Intestazioni ogni 400-700 parole circa. Nessuna tabella né codice. |
| U6 comandi | Card (riposo, passaggio); pulsante Substack arancione; campo e-mail; icone social a tasto quadrato arrotondato. Nessuno stato «copiato», nessun selettore. |
| U7 movimento che spiega | Nessun movimento spiega un processo; il movimento dà tono. Non pertinente. |
| U8 senza JS / lento | Titoli e link delle card sono nel sorgente HTML (223 KB, titoli leggibili nel sorgente scaricato [L]); lo schermo iniziale è una galleria animata che senza JS non so descrivere. Testo grande 200%: non provato. |
| U9 parole | Titoli giocosi, etichette in maiuscolo («JOIN US», «FEATURED», «YOUTUBE»), bottoni brevi («I'M IN!»), nessun errore visto. |
| U10 prove | Autori con nome e profili social; nessuna fonte tecnica; l'origine aziendale è dichiarata nel paragrafo e nel © |
| U11 lingue | solo inglese (`lang=en`, nessun `hreflang`); nessun selettore [L+V]. Non reggere altri alfabeti: non misurabile. |
| U12 fuori dalla pagina | `<title>` «Chronically Online Magazine»; meta description, `og:title/description/image/type`, `twitter:card summary_large_image` e `twitter:*`; canonical `https://com.manychat.com` (senza barra); icona 32/256; robots.txt con `Allow: /` e `Disallow` per pagine di prova; `sitemap.xml` presente con `lastmod`; `llms.txt` assente (404 con pagina HTML «Not Found»); nessun JSON-LD; nessun hreflang. [L, curl del 13/12/2026] |

## Lacune e limiti
- Registrazioni: tempi dello screencast di Chrome (fotogrammi ogni 33-150 ms): precisione di un fotogramma, macchina carica (carico ~3-4).
- Il titolo animato del primo schermo non ha un inizio misurabile dal clic: il video parte prima del caricamento.
- Nessun blocco di accesso (nessuna verifica anti-bot) incontrato.
- Il canvas vuoto, il comportamento dei collegamenti PREV/NEXT e la raggiungibilità dell'«All Stories» non sono chiariti.
- Il tocco col dito, il testo grande e la rete lenta non sono provati.

## 17. Scheda di giudizio (`references/giudizio.md`, descrittiva; il giudizio del cancello non è mio)
Prima i problemi, poi i punti forti. Gravità: bloccante / importante / minore (per un riferimento: «da non prendere»).

**Problemi**
- Importante: il primo schermo non dice cosa sia il sito né cosa fare (`foto/001`). A3 mancato su cosa e per chi.
- Importante: fuoco da tastiera quasi invisibile e Esc non chiude il menu (D9, C3) (`valori/desktop-primo-schermo.json`).
- Importante: l'animazione di arrivo non rispetta il movimento ridotto (D4/accessibilità) (`video/m-08-ridotto`).
- Minore: il documento non scorre sull'articolo (contenitore interno): rompe la ricerca nella pagina e la barra del browser.

**A. Idea.** A1: una rivista nera dove ogni articolo ha il suo colore e le copertine sono foto acide. A2: il menu che nasce dalla pillola
(`video/m-02-menu-desktop`). A3: cosa è: no; per chi: no; cosa fare: no (solo scorrere). A4: sì, per il monospazio, il nero e le copertine con
grana. A5: non c'è prodotto, ci sono articoli; mostrati come copertine.

**B. Estetica (mia stima).** Semplicità: B1 sì sulla home; B2 sì (un solo mondo); B3 non è fitta; B4 la struttura è chiara a griglia.
Varietà: B5 inventiva; B6 ritmo con le citazioni giganti; B8 viva (bolle). Colore: B9 attraente su nero; B11 ruoli riconoscibili (arancione =
azione). Mestiere: B12 sì; B13 attuale; B14 curata; B15 ha un concetto (la rivista come oggetto tattile).

**C. Uso.** C1 in parte (articolo sì, home no); C2 no sul primo schermo; C3 stati visibili sulle card, non sul fuoco; C4 sì; C5 sì (pillola che
diventa pannello); C6 le convenzioni restano; C7: contenuto e scrittura (criterio della categoria), aspetto e interattività forti, innovazione
nel menu; funzionamento con difetti di accessibilità.

**D. Movimento.** D1 titolo composto carattere per carattere (816 ms); D2 sulla card (333 ms), sul menu (974/366 ms); D3 dare carattere e
collegare due stati; D4 togliendo il menu animato si perde il legame comando-luogo; togliendo le bolle, solo bellezza; D5 misure sopra;
D6 sì: il pannello che cresce; D7 forma, tipografia e movimento sono coerenti (arrotondamenti, monospazio); D8 l'uscita del menu al computer
è meno della metà dell'entrata (366 contro 974 ms); D9 menu e card funzionano con mouse e clic; tastiera: Esc no.

**Punti forti**: scrittura a voce propria; identità colore per articolo; pillola trasformabile; indicatore di lettura piccolo; citazioni
grandi come ritmo; dichiara l'origine aziendale.
