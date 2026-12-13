# Scheda: Lonely Planet, articolo su Venezia (overtourism), campione n. 6

Visita del 13/12/2026, ruolo design-visual, posto `lumo-visita-2`. **[V]** visto in foto o video, **[M]** misurato (valori.js, runtime,
movimento-visibile), **[L]** letto (sorgente, testo), **[I]** interpretazione mia. Foto in `foto/`, video in `video/` (strisce in `video/m-*/`),
misure in `valori/`.

## 1. Scheda
- Nome: Lonely Planet, «Beat the Crowds: How to Navigate Venice's Overtourism Problem» (titolo `<title>`: «Guide to navigating overtourism in
  Venice - Lonely Planet»). Indirizzo: https://www.lonelyplanet.com/articles/venice-overtourism (arrivo e fine uguali). Articolo
  datato 11/08/2026, «12 MIN READ», autrice Virginia DiGaetano [V].
- Categoria: 4 Best Writing (Editorial). È un articolo di un sito grande (non un sito dedicato). Sito con framework Astro/Solid (classi `astro-…`,
  `data-hk`) [L].
- Strumento: Chrome MCP sul Chrome della skill, computer 1440x900x1 senza tocco, telefono 390x844x1 `mobile,touch` (gesti arrivati come mouse).
- Non visto: la lingua cambiata (le opzioni sono pulsanti, non seguiti), il pannello dei cookie (`lp_consent` nel DOM ma nessun banner in
  questa sessione: non so se dipenda dall'area), le pagine di destinazione, gli annunci (nessun iframe a riposo: `iframes: 0`), il tema scuro (non
  esiste un tema scuro visto), movimento ridotto separato (la pagina non ha animazioni a riposo: `getAnimations()` = 0 all'arrivo [M]), testo 200%,
  senza JavaScript (non spegnibile; sorgente letto con curl: 1,9 MB di HTML).

## 2. Premio
- People's Voice 2026, Best Writing (Editorial). Motivazione individuale non disponibile (`ricerca/vincitori-A.md` §4). Il criterio parla di
  scrittura editoriale; ciò che segue sulla forma è osservazione mia, non il motivo del premio.

## 3. Chi lo usa e per fare cosa
Chi sta pensando a un viaggio a Venezia e vuole consigli pratici (sette consigli numerati più una nota personale) e chi arriva da un
motore di ricerca. Per LUMO: T9 (testo lungo con riferimenti e link), T1/T2 (quando una voce commerciale dichiara cosa è IA e cosa guadagna), T7
(testata, breadcrumb), T11 (anteprima del link), T12 (selettore lingua) [I].

## 4. Il percorso, passo per passo
1. **Arrivo, computer** (`foto/001-desktop-arrivo.png`, `video/01-arrivo-desktop.mp4`). Testata grigio chiaro con marchio, cinque voci,
   ricerca, carrello, accesso; sotto, a sinistra il briciolo di pane (STORIES > EUROPE > ITALY > THE VENETO > VENICE), il tasto di
   condivisione e «ADD US ON G», il titolo in grassetto 48 px, data e tempo di lettura, un'etichetta gialla inclinata con foto e nome
   dell'autrice, poi il riquadro «HIGHLIGHTS · SUMMARIZED BY AI» con tre punti; a destra una grande foto a tutta altezza [V].
   Nessuna animazione all'arrivo: il video registra solo il ripaint della ricarica (pagina bianca per un fotogramma, poi composizione intera in
   499 ms) [M, `video/m01-arrivo`]: è il ricaricamento, non un effetto progettato.
2. **Scorrimento a 1000 px** (`foto/002`). Compare il testo in una colonna a sinistra, circa 818 px, 18 px/27 px; la colonna destra è vuota
   fino al box autore peach (appare a 4142 px, `foto/003`). Prima del testo: «Lonely Planet may earn a commission from affiliate links on
   our site. All recommendations and reviews reflect our own independent opinions.» in corsivo [V]. La testata non resta fissa [V `foto/002`].
3. **Consigli numerati** (`foto/003`): titoli in maiuscolo con un carattere con grazie («ABC Arizona Flare», 36 px), foto a larghezza
   piena con didascalia a destra in 12 px [V+M].
4. **Menu «DESTINATIONS» al passaggio del mouse** (`foto/004`, `video/02`): pannello a larghezza piena con colonna sinistra (TRENDING, EUROPE, ASIA…),
   tre colonne di 21 destinazioni, una scheda promo e un pulsante scuro; la pagina sotto si oscura. Resta aperto dopo che il mouse è andato
   altrove (aria-expanded `true` a 1,8 s) e si chiude con Esc (`video/03`) [V+M].
5. **Condividere** (`foto/005`): il clic sul tasto apre in linea le icone (Facebook, X, e-mail, Pinterest, Reddit, collegamento), spostando il resto
   di 62 px [V].
6. **Fondo pagina** (`foto/006`): carosello di libri (frecce, su telefono `foto/011`), moduli promozionali, pie' di pagina scuro con app, social,
   newsletter, link di legge («Do Not Sell or Share My Personal Information», «Consumer Health Data Privacy Policy») e **selettore «LANGUAGE:
   ENGLISH»** con altre cinque lingue (`foto/007`) [V].
7. **Telefono** (`foto/008..011`): testata a tre pulsanti (ricerca, carrello, menu); l'immagine passa sotto il titolo; il menu è un elenco a tutta
   pagina con «SIGN IN» in basso (`foto/009`), si apre in 184 ms e si chiude con Esc subito; il corpo si blocca mentre è aperto.

## 5. Come guida la persona
- Quante cose chiede: il primo schermo ha 8 comandi di testata, 5 di breadcrumb, 2 di condivisione/Google: tutto compete con il titolo [V].
- Dove sono: breadcrumb a cinque livelli; nessun indice dei sette consigli e nessuna barra di avanzamento (cercato: `progress` assente) [M].
- Indietro: breadcrumb e testata; nessun «torna all'indice».
- Corto subito, lungo a richiesta: il riquadro Highlights dà il riassunto in tre-sei punti sopra l'articolo, dichiarato «SUMMARIZED BY AI» con
  link alla politica [V+L] — la forma più vicina a «corto subito» osservata finora.
- Risposta alle azioni: menu aperto da hover in 134 ms; chiusura con Esc istantanea; carosello 629 ms [M].
- Se sbagli / niente da trovare: non provato.
- Attesa: nessuna attesa vista; la foto grande carica con la pagina.

## 6. L'interfaccia al servizio del compito
- Il testo corre in nero grafite `#1f2528` su bianco; i link nel testo sono blu `#0046ba` e sottolineati (leggibilità del link); testata `#f2f2f2`;
  breadcrumb `#dcdbd8`; footer `#1f2528` [M, `valori/colori-risolti-*.json`]. **Limite**: `valori.js` legge male i colori `oklch()` di questo sito (dà
  `#0000e5` e `#010000`): i valori attendibili sono quelli risolti con canvas nei file `colori-risolti-*.json`.
- Un solo accento caldo per ruolo: giallo `#fece1e` per l'autrice, azzurro `#87d2ff` per il filo del riquadro Highlights, crema `#fdebd5` per il
  box autore, salvia `#ccdab8` per le promozioni, blu notte `#01255c` per il chip [M]. Gli accenti segnano ruoli (persona, riassunto, scheda) e non
  il tema.
- Quattro famiglie: American Grotesk 700 (titolo), ABC Monument Grotesk 400/700 (testo, 16-18 px), ABC Arizona Flare (titoli di sezione in
  maiuscolo, 24-36 px), ABC Monument Grotesk Mono (etichette, bottoni e briciole, 12-16 px, maiuscole) [M]. Il monospazio tiene i comandi.
- Forme: pillole (raggio 9999, altezza 48 px al computer, 40 al telefono) per i comandi secondari; rettangoli pieni scuri per le azioni; etichetta
  inclinata di pochi gradi [M+V].

## 7. Cosa insegna, persona per persona
- **A1/E (chi legge per la prima volta)**: chi deve capire un testo lungo potrebbe avere un riassunto in punti sopra e la dichiarazione
  di cosa è IA, come qui (Highlights con «Summarized by AI» e link).
- **B1 (chi controlla)**: una riga di dichiarazione commerciale («may earn a commission… independent opinions») prima del testo è un
  modo breve di dire un interesse; potrebbe valere per la nota di non ufficialità.
- **A3**: la colonna di testo a 18/27 px con link blu sottolineati è leggibile e scansionabile; i titoli numerati permettono di saltare
  anche senza indice.
- **Non prendere**: promozioni intorno al testo (carrelli, libri, newsletter), testata che non resta, assenza di indice o avanzamento in 12 minuti
  di lettura, menu che resta aperto dopo il passaggio del mouse (non intuitivo).

## 8. Il pubblico, con i livelli
Viaggiatori occasionali; il testo spiega ogni termine locale (es. «Farmacia Morelli», tassa d'accesso da 5 euro); nessuna porta per pubblici
diversi nell'articolo. Il pubblico professionale (agenzie, stampa) ha il link «Trade and Advertising» in fondo [V].

## 9. Esperienza e sensazioni [I]
Primi cinque secondi: una grande foto affollata di Venezia a destra e un titolo che parla; chiaro, quasi da giornale. Ritmo: foto a piena
larghezza fra i consigli, poi carosello commerciale. Chi controlla: la persona; niente si muove da sé. Tre aggettivi: **editoriale, ordinato,
commerciale**. Tono: personale («I was introduced to him by…», «Why I love Venice»), prima persona. Serve a chi legge un consiglio di viaggio;
a chi non è il suo pubblico (chi cerca un comando) darebbe l'effetto di un sito di vendita con un articolo dentro.

## 10. La scheda degli elementi

| Famiglia | Elemento | Dove e quando | Cosa fa per la persona | Sensazione | Foto |
|---|---|---|---|---|---|
| navigazione | testata a cinque voci, ricerca, carrello, accesso | in cima, non fissa | porta al resto del sito | solida | 001 |
| navigazione | menu a pannello largo al passaggio del mouse | hover su DESTINATIONS | scelta fra destinazioni, anche con una foto promo | ricco | 004 |
| navigazione | briciole STORIES > … > VENICE | sopra il titolo | dice dove sta l'articolo nel sito | ordinata | 001 |
| risposta | tasto condividi che si apre in linea | clic | porta fuori il link | immediata ma spinge il testo | 005 |
| aiuto | riquadro Highlights con filo azzurro e dichiarazione IA | sopra il testo | riassume in punti | utile, trasparente | 001 |
| fiducia | riga in corsivo su commissioni e indipendenza | prima del testo | dichiara l'interesse | onesta | 002 |
| persone | etichetta gialla inclinata con foto dell'autrice | sotto il titolo | dà un volto | giocosa | 001 |
| persone | box autore con biografia | colonna destra, dal consiglio 2 in poi | dice chi scrive | caldo (crema) | 003 |
| tipografia | titoli di sezione in maiuscolo con grazie | testo | scandisce i sette consigli | classica | 003 |
| immagine | foto a larghezza piena con didascalia a destra | fra i consigli | mostra il luogo | giornalistica | 003 |
| struttura | carosello libri con frecce | fondo, provato al telefono | vendita | commerciale | 011 |
| navigazione | selettore lingua: 5 altre lingue | piè di pagina | cambia lingua | discreto | 007 |
| accessibilità | link «Skip to main content» che appare al fuoco | primo Tab | salta la testata | utile | 012 |

## 11. Cosa serve al sistema (catalogo)
- **Menu di navigazione largo** (aperto da hover, chiuso da Esc, pannello oscurante): stati visti: riposo, aperto con voce attiva (sfondo grigio e
  puntino sotto), voce attiva «TRENDING» in chip blu. Non visti: fuoco di tastiera sulle voci.
- **Condividi in linea**; **riquadro di riepilogo con filo laterale**; **etichetta autore**; **box biografia** (crema); **carosello** con
  frecce (disabilitata la «Previous»: `disabled` letto) [L]; **selettore lingua** a elenco di pulsanti con `hover:font-bold` e fondo
  grigio.
- Valori: `valori/desktop-primo-schermo.json`, `desktop-testo-lungo.json`, `telefono-primo-schermo.json`, `telefono-testo-lungo.json`, con
  `colori-risolti-*.json` per i colori attendibili. Transizioni: `color` 150 ms `cubic-bezier(0,0,.2,1)` e `all` 150 ms `cubic-bezier(.4,0,.2,1)` [M].

## 12. Immagini in movimento, 3D, video, suono
Nessun video, canvas, 3D né suono [M: `video: 0`, `canvas: 0`]. 26 immagini nel documento al computer [M]. Se le immagini non si caricano il testo
resta: sono immagini decorative con didascalia testuale [L].

## 13-14. Copertura delle 21 dimensioni

| Dimensione | Osservazione | Prova |
|---|---|---|
| impaginazione | due colonne con foto a tutta altezza nel primo schermo; poi colonna di testo ~818 px più colonna laterale; una colonna al telefono | 001, 002, 008 |
| navigazione | testata di cinque voci con mega menu, breadcrumb, footer ricco; al telefono menu a tutta pagina | 001, 004, 009 |
| avanzamento | assente (nessun indice, nessuna barra) | `progress` assente |
| colore | grafite su bianco/grigio; accenti per ruolo (giallo, azzurro, crema, salvia); link blu | colori-risolti |
| materiali | nessuna ombra né sfocatura osservate; velo scuro dietro il menu | 004 |
| forme | pillole, rettangoli a spigolo vivo nelle bande, etichetta inclinata | 001 |
| dimensioni | h1 48 px (40 al telefono), corpo 18/27 px, titoli di sezione 36 px, comandi alti 48 px | valori |
| tipografia | quattro famiglie (due grottesche, un'umanista con grazie, un mono) | valori |
| immagini | fotografie a piena larghezza, nessuna illustrazione | 001, 003 |
| movimento | solo transizioni di 150 ms e l'apertura del menu; vedi `movimento.md` | video/ |
| interazione | hover aprente, clic, Esc, Tab con skip link | 004, 012 |
| risposta | menu 134 ms, condividi immediato, carosello 629 ms | video/m-* |
| parole | titoli informativi in maiuscolo/minuscolo, voce personale nel testo | 002, 003 |
| persone | autrice con foto, nome e biografia; intervistati nominati | 001, 003 |
| dati | cifre nel testo («47,652», «53 visitors per Venetian»); nessun grafico visto | 002 |
| fiducia | dichiarazione di commissione; IA dichiarata; JSON-LD Article/Person; copyright | 001, 002 |
| aiuto | Highlights come riassunto | 001 |
| tecnologie | Astro con isole (`astro-`, `data-hk`), Tailwind (classi utilitarie), carosello | sorgente |
| accessibilita | skip link, aria-expanded, `aria-label` sui pulsanti, Esc chiude i menu; fuoco visibile non verificato | 012, snapshot |
| suono | assente | M |
| prestazioni | 1,9 MB di HTML; nessun annuncio a riposo; altezza pagina 11466 px al computer, 18644 al telefono | curl, M |

## 15. Peculiarità
1. **Riassunto IA dichiarato in testa** con filo azzurro e un link alla politica: la sola dichiarazione di IA letta qui sul contenuto stesso.
2. **Riga di indipendenza/commissione** prima del testo: l'interesse commerciale detto subito e a parole.
3. **Etichetta autore gialla inclinata**: l'unico gesto di gioco sulla pagina, che dà un volto senza peso.
4. **Menu di navigazione che resta aperto** fino a Esc o clic fuori (non solo al passaggio): insolito rispetto a un hover classico.

## 16. U1-U12

| Unità | Osservazione |
|---|---|
| U1 primo schermo | Titolo grande, data, tempo di lettura, autrice, riquadro riassunto e foto; sai cosa leggi e quanto ci vuole. Al telefono: testata, briciole, titolo a 5 righe di 40 px, data, condividi, foto [V]. |
| U2 chi è | Marchio in testata; dichiarazione commerciale e IA sopra il testo; «a Red Ventures company» nel © in fondo [V+L]. |
| U3 navigazione | testata non fissa, mega menu, breadcrumb a 5 livelli, indietro del browser non provato, link diretti: gli h2 non hanno ancore visibili (non verificato). |
| U4 percorso principale | Non pertinente; il percorso commerciale è il carosello libri, START PLANNING (non seguiti). |
| U5 parte più densa | Testo con cifre e nomi propri, colonna di ~818 px, 18/27 px: circa 14 parole per riga [stima]. Nessuna tabella o codice. |
| U6 comandi | condividi, carosello (frecce, una disabilitata), campo e-mail con bottone «SIGN UP», selettore lingua, pillole. Stato «copiato» solo per il collegamento condividi (non provato). |
| U7 movimento che spiega | assente. |
| U8 senza JS / lento | non provato; il sorgente è di 1,9 MB e contiene il testo [L]. |
| U9 parole | etichette in monospazio maiuscolo («ADD US ON», «SIGN IN», «START DISCOVERING»), titoli informativi; avvertenze legali in coda. |
| U10 prove | autrice e persone nominate con link, cifre con link («current count»), disclosure commerciale e IA [V+L]. |
| U11 lingue | selettore a pulsanti con 5 lingue (Deutsch, Français, Español, Italiano, Česky) nel piè di pagina; nessun `hreflang` nel sorgente [L]; non verificato cosa cambia scegliendo (il percorso resta per lacuna). |
| U12 fuori dalla pagina | title, description, canonical, og:title/description/image 1200x630 con `og:image:alt`, `og:type article`, `twitter:card summary_large_image`, `twitter:site`; JSON-LD: Article, Person, Organization×2, WebPage, ImageObject×3; robots.txt con sitemap-index; `/sitemap.xml` 404; `/llms.txt` 404; nessun hreflang [L, `valori/sorgente-u12.txt`]. |

## Lacune e limiti
- `valori.js` non legge i colori `oklch()` (correzione con canvas nei file `colori-risolti-*.json`).
- Misure di movimento con lo screencast, macchina con carico ~3-4; fotogrammi ogni 33-150 ms.
- Cambio lingua, cookie, pubblicità, scorrimento con il dito, testo ingrandito, senza JS: non provati.
- Nessun blocco di accesso incontrato.

## 17. Scheda di giudizio (descrittiva)
**Problemi**: importante: il menu a pannello resta aperto dopo l'uscita del mouse (non intuitivo); importante: nessun indice o avanzamento per un
testo di 12 minuti; minore: il tasto condividi sposta il testo di 62 px; minore: promozioni attorno al testo.
**A.** A1: un articolo di viaggio con consigli numerati e un volto d'autore. A2: il riquadro Highlights «summarized by AI». A3: cosa è sì, per chi
sì, cosa fare sì (leggere). A4: sì, per il marchio e il monospazio. A5: non c'è prodotto.
**B (stima).** B1 sì; B2 sì nel testo, meno attorno (commercio); B3 non fitta nell'articolo; B4 chiara. B5/B6: ritmo di foto e testo; B8 poco
viva (niente si muove). B9/B11: grafite, bianco e accenti con ruolo. B12-B14: professionale, attuale, curata; B15: concetto editoriale con
etichetta d'autore.
**C.** C1 sì; C2 sì (continuare a leggere); C3 menu e carosello rispondono, fuoco non verificato; C4 sì; C5 in parte (IA dichiarata); C6 sì.
C7: contenuto e scrittura; struttura chiara; aspetto classico.
**D.** D1 niente si muove; D2 hover del menu 134 ms, carosello 629 ms; D3 collegare due stati; D4 togliendo il carosello si perde un po' di
guida visiva, senza menu animato niente; D5 misure in `movimento.md`; D6 nessun momento memorabile di movimento; D7 coerente (nessun movimento
decorativo); D8 il menu si chiude in 1 fotogramma contro 134 ms in apertura; D9 mouse, tastiera e Esc funzionano, il tocco non provato.
**Punti forti**: testo leggibile, dichiarazioni di interesse e di IA, un volto d'autore, skip link, selettore lingua.
