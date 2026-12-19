# Scheda individuale: Pixis (ID campione 13)

Incarico 03-4, ruolo design-visual. Visita del 2026-12-13, Chrome MCP sul Chrome della skill (Chrome 158.0.8127.107, posto `lumo-visita-4`, schermo virtuale, audio presente; la grafica dichiara «scheda grafica» ma non è verificata: i tempi dei video sono anche della macchina). Le misure dei valori sono fatte con `pagina/valori.js` nella stessa sessione. Ogni affermazione rimanda a un file in `foto/`, `video/`, `valori/`, `movimento-*` (strisce di `movimento-visibile.mjs`). Separo: **[O]** osservato, **[M]** misurato, **[L]** letto nel sorgente o nel DOM, **[I]** interpretazione.

## 1. Scheda
- Nome: Pixis. URL iniziale `https://pixis.ai/`, finale `https://pixis.ai/` (nessun redirect visibile). Categoria: 10 Best Responsive/Adaptive Design for Mobile.
- Strumento: Chrome MCP. Computer 1440x900x1 senza tocco; telefono 390x844x2 con `mobile,touch`. Il tocco emulato arriva alla pagina come mouse (`browser.md`): non ho provato gesti solo-dito. Il burger del telefono è un `div` senza ruolo: l'ho aperto con `.click()` da `evaluate_script`, non con un clic di Chrome MCP (limite dichiarato).
- Non visto: pagine interne diverse da `/get-a-demo/` (Products, Solutions, Peer Stories, blog), la ricerca del sito, il modulo inviato (non si invia), il video YouTube riprodotto (iframe di terzi), l'audio (nessun suono proprio osservato; non registrato con `chrome.mjs suono`).

## 2. Premio
Webby Winner 2026, Best Responsive/Adaptive Design for Mobile. Voce del catalogo «Pixis - Digital Brand Experience», entrant Ryze Agency UK. Motivazione individuale non disponibile (`ricerca/vincitori-B.md`). Che il premio riguardi proprio la home di `pixis.ai` è **dedotto** dal collegamento «View the work» (ricerca B). Criteri della categoria: non letti da me; l'interpretazione sotto è nostra.

## 3. Chi lo usa e per fare cosa
[I] Responsabili marketing e performance di marchi di consumo: capire in un minuto che cosa fa la piattaforma (tre prodotti: Adroom per il creativo, Prism per le campagne, Visibility per la presenza nella ricerca con IA) e prenotare una demo. Il sito non permette di provare il prodotto: porta a un colloquio commerciale.

## 4. Percorso, passo per passo
1. **Primo accesso, intro** (cookie `introSeen` assente) [O, `video/d-intro-primo-accesso.mp4`, `video/fotogrammi-intro/foglio-1fps.png`]: schermo chiaro con un segno che gira (loader, ~2 s), poi una finta casella di testo con il bordo di selezione: «Better ad performance needs bigger budgets», il cursore, «bigger budgets» evidenziato in scuro, sostituito dalla parola «Pixis!». In basso «Skip intro ›» (foto `d-01-primo-schermo.png`, durante la scritta). Dopo circa 5 s la scena sfuma sul sito. Il cookie `introSeen=yes` la salta dalle visite successive [L: cookie; O: dopo il reload non è tornata].
2. **Primo schermo** (`d-02-hero-dopo-intro.png`): testata trasparente fissa (logo, cinque voci, ricerca a icona, pulsante «Get a demo» scuro con icona), titolo a 80 px «Welcome [foto] to the AI era of advertising [foto]» con due immagini in linea e un segno a raggi che pulsa, sottotitolo, tre schede alte (Adroom arancio, Prism verde-rosa, Visibility ciano-verde) con persone ritagliate che escono dal bordo della scheda.
3. **Scorrimento** (`video/d-scroll-pagina.mp4`, foglio `video/fotogrammi-scroll/foglio-20.png`): una scena fissa in cui il titolo «Your ads gain the winning edge» attraversa lo schermo da destra a sinistra, cartoncini inclinati («More wins, less waste», «Be the brand AI recommends», «Jaw-dropping creative, on demand») galleggiano, una freccia disegnata a mano porta a un pulsante «Solutions» (`d-03-scroll-1900-pin.png`); poi «Powering [img] ad performance for global brands» con marchi inclinati sullo sfondo; carosello orizzontale di casi («Nomad reduces CAC by 28%...») su schede colorate inclinate; blocchi testo + immagine a due colonne; «Wins, in their words» con otto video; «Go further» con tre articoli; un fascione sfumato lilla-menta «Enter a new era of advertising»; piè di pagina scuro.
4. **Menu al passaggio del mouse** (`d-04-menu-knowledge-hover.png`): sotto la testata si apre un pannello largo con titolo grande, elenco di collegamenti e una scheda promozionale a destra; il resto della pagina si oscura.
5. **Scheda del prodotto al passaggio del mouse** (`d-05-card-adroom-hover.png`): il cursore diventa un cerchio scuro «Explore» con freccia e l'interfaccia disegnata nella scheda (Prism, Visibility) mostra elementi che prima non c'erano.
6. **Prenota una demo** (`d-06-get-a-demo.png`): titolo «See what Pixis can do for you», quattro spunte, striscia di marchi che scorre, modulo in un pannello scuro con campi a pillola (email, telefono con prefisso, prodotto, nome, cognome, azienda, paese, tre caselle di consenso, «Submit»). Non inviato.
7. **Video** (`d-09`, `d-10`): il clic su una miniatura apre una finestra scura con il lettore YouTube, e un pulsante di chiusura tondo.

## 5. Come guida la persona
- [O] Prima del primo schermo la persona deve guardare un'intro di ~7 s, con un pulsante «Skip intro ›» piccolo (14-16 px) e centrato in basso; poi tre porte di prodotto nello stesso schermo.
- [O] Un'azione principale: «Get a demo» è sempre in testata, anche al telefono accanto al burger (`m-01`, `m-02`). Ripetuto a fine pagina («Book a demo»).
- [O] Orientamento: nessuna barra di avanzamento; la sequenza a scorrimento è lunga (~1500 px di scorrimento per far attraversare il titolo) senza indicazione di quanto manca. Il piè di pagina ripete tutta la mappa.
- [O] Risposta ai comandi: il modulo mostra il contorno menta a due pixel quando un campo prende il fuoco (`d-07`); scrivendo «non-una-email» e passando oltre con Tab non è comparso alcun errore in linea, che tace fino all'invio (non provato: non si invia).
- [O] Spiegazione: titoli brevi a vista («More wins, less waste»), paragrafi da una o due righe a richiesta nelle sezioni; i risultati sono numeri nel titolo dei casi («Reduces CAC by 28%»).
- Tempo: dal ricaricamento al sito in vista circa 10 s con l'intro la prima volta (video, tempi anche della macchina), circa 1,7 s senza intro (`movimento-d-intro/misura.txt`, tratto 1: arrivo visibile 1049 ms da 0,60 s).

## 6. L'interfaccia al servizio del compito
- [M] Fondo caldo chiarissimo `#f5f5f0` (93% dello schermo), testo verde-petrolio quasi nero `#072929`, accenti arancio `#ff7755` e menta `#1ef4b4` solo dove c'è un prodotto o un'azione; pannello del modulo e piè di pagina nel verde scuro (`#072929`, campi `#1e3c3b`) (`valori/d-hero-valori.json`, `valori/d-form-demo-focus-valori.json`).
- [M] Due caratteri: PP Agrandir 400 per titoli (80 px nel primo schermo, 200 px nel titolo che attraversa, 40 al telefono) e GT America 400/500 per testo e comandi (14-16 px). Spaziatura 0,8 px (0,4 al telefono) sul titolo. Nessun corsivo né maiuscolo continuo.
- [M] Forme: testata alta 91 px, trasparente, `position: fixed`; schede prodotto con raggio 20 px (427x459 al computer); pulsanti e campi a pillola (raggio 100000 px); i campi del modulo alti 50 px; pulsante «Submit» alto 40 px.
- [I] Il verde scuro è il colore di ciò che si può premere (pulsanti, modulo); le tinte vivaci stanno sulle immagini dei prodotti e non sui comandi.

## 7. Cosa insegna
- Chi deve far capire un prodotto con tre facce: **mettere tre porte uguali nello stesso schermo**, ognuna con la propria tinta e un frammento di interfaccia vero.
- Chi deve dimostrare risultati: il **numero nel titolo del caso** («reduces CAC by 28%») e un volto o un oggetto del cliente, non un elenco di funzioni.
- Chi deve fare un primo accesso memorabile: un'intro che **si prende in giro da sola** (la frase si corregge davanti a chi la guarda, evidenzia, riscrive) e che si salta per sempre con un cookie.
- Da **non** prendere: pagina il cui sfondo e movimento restano attivi con `prefers-reduced-motion` (vedi movimento.md); burger del telefono senza ruolo di pulsante; modulo con campi a pillola e testo segnaposto chiaro su verde scuro di basso contrasto (non misurato con strumento, solo visto in `d-06`).

## 8. Il pubblico, con i livelli
[I, nessun dato] Livello 1: chi scopre (leggere titolo e tre schede). Livello 2: chi valuta (casi, video, «Knowledge Hub»). Livello 3: chi decide (demo, Compliance, Integrations nel piè di pagina). Il sito parla a tutti con la stessa voce vivace; la differenza di livello sta solo nella profondità di scorrimento.

## 9. Esperienza e sensazioni
- Primi 5 secondi: un gioco con il testo, poi un'esplosione di colore ordinata. Ritmo: allegro, teatrale, sempre in movimento. Controllo: poco; scorrendo, il sito è in mano alla coreografia (il titolo attraversa lo schermo al ritmo dello scorrimento).
- Tre aggettivi: giocoso, patinato, assertivo. Tono dei testi: frasi corte con battuta («Now, that's cool.», «Super juicy.», «Oh. My. Gosh.»).
- Perché serve al pubblico: marketer abituati a creatività e annunci vogliono vedere sicurezza di mestiere. A chi non è il pubblico (uno sviluppatore che cerca come funziona) dà poco: nessun dettaglio tecnico nella home.

## 10. Scheda degli elementi
| Famiglia | Elemento | Dove e quando | Cosa fa per la persona | Sensazione | Foto |
|---|---|---|---|---|---|
| movimento | Intro con finta casella di testo che si autocorregge | primo accesso, 5-7 s | presenta il tono prima del prodotto; saltabile | spiritosa, un po' lunga | `d-intro-primo-accesso` (video), `d-01` |
| struttura | Tre schede prodotto uguali nel primo schermo | sotto il titolo | tre porte, ognuna con tinta propria | chiara, vistosa | `d-02` |
| immagine | Persone ritagliate che escono dal bordo della scheda | schede prodotto | porta il volto del cliente nel prodotto | energica | `d-02`, `d-05` |
| gesto | Cursore che diventa cerchio «Explore» sulle schede | hover al computer | dice che la scheda è cliccabile e dove porta | giocosa | `d-05` |
| navigazione | Pannello grande al passaggio sulla voce di menu, con scheda promozionale | hover su Knowledge Hub | mostra la sezione prima di aprirla | ampia | `d-04` |
| navigazione | Menu a pannello con fisarmoniche (+ / freccia) al telefono | burger | voci grandi con segni più/freccia; il demo resta accanto | leggibile | `m-02` |
| movimento | Titolo gigante che attraversa lo schermo mentre si scorre | scena fissa, ~1500 px di scorrimento | racconta in tre frasi i benefici | cinematografica | `d-03`, `d-08` |
| struttura | Cartoncini inclinati con «+» che galleggiano | scena fissa | frasi a sé, come note appuntate | giocosa | `d-03` |
| immagine | Marchi dei clienti inclinati sullo sfondo del titolo «Powering...» | dopo la scena fissa | prova sociale senza elenco | discreta | `d-03` |
| fiducia | Casi con il numero nel titolo, schede colorate in carosello | home | prova con risultato misurabile | trionfale | `video/d-scroll-pagina.mp4` |
| immagine | Immagini piccole incastrate nel titolo | titolo, ogni sezione | ritmo visivo nella riga | spiritosa | `d-02` |
| dati | Frammenti di interfaccia con numeri («32% → 47%») nelle schede | schede prodotto | mostra il prodotto al lavoro | concreta | `d-05` |
| risposta | Contorno menta di 2 px sul campo con il fuoco | modulo | dice dove si scrive | netta | `d-07` |
| avanzamento | Nessuno (nessun indicatore) | tutta la pagina | — | — | `video/d-scroll-pagina.mp4` |
| aiuto | Modulo con spunte «cosa ottieni» accanto | `/get-a-demo/` | rassicura prima di dare i dati | rassicurante | `d-06` |
| risposta | Finestra con YouTube e chiusura tonda | clic su miniatura | guarda un caso senza lasciare la pagina | ordinata | `d-10` |
| fiducia | Logo Meta Business Partner e Google Partner nel piè di pagina | piè di pagina | credenziali di terzi | formale | `video/fotogrammi-scroll/foglio-20.png` |
| tipografia | Titolo a 80 px in PP Agrandir con spaziatura 0,8 | primo schermo | personalità del marchio | ampia, morbida | `d-02` |
| colore | Fondo caldo + verde petrolio + accenti arancio e menta | ovunque | coerenza con tinte vive solo sui prodotti | calda | `d-01`..`d-06` |
| suono | Non osservato | — | — | — | — |

## 11. Cosa serve al sistema (catalogo)
Testata trasparente fissa con voci piatte e pulsante a pillola (stati visti: riposo, hover di sezione con pannello e scrim; focus non provato); pannello di navigazione ampio con titolo, elenco, scheda promozionale; menu a fisarmonica al telefono (aperto, chiuso; sotto-voci non aperte, lacuna); schede prodotto (riposo, hover con cursore «Explore»); campi di modulo a pillola (riposo, fuoco; errore non provato); casella di consenso; menù a tendina nativi (Product, Country, non aperti); finestra video (aperta, chiusa con pulsante; Esc non ha chiuso, vedi movimento.md); carosello (frecce, punti al telefono); piè di pagina scuro. Misure: `valori/`.

## 12. Immagini in movimento, 3D, video, suono
Nessun 3D. Immagini ritagliate (PNG con trasparenza) animate in sovrapposizione alle schede; video dei casi come miniature con lettore YouTube-nocookie in finestra (autoplay=1); se non si caricano, resta la miniatura con «Read story» [O/L]. Suono: nessuno osservato, il video parte a richiesta.

## 13. Inventario motion
Vedi `movimento.md`.

## 14. Copertura delle 21 dimensioni
1. **impaginazione** [O]: contenitore largo 1320 px (margini 60), tre colonne uguali per le schede prodotto, due colonne per i blocchi testo-immagine, una per titoli; scene fisse a tutto schermo. Telefono: una colonna, nessuno scorrimento orizzontale (`scrollWidth` 390; `valori/m-hero-valori.json`). Pagina alta 8232 px (computer) e 10053 px (telefono).
2. **navigazione** [O]: testata con cinque voci, ricerca a icona, demo; pannelli al passaggio; telefono: burger con fisarmoniche; piè di pagina con mappa completa (`d-04`, `m-02`).
3. **avanzamento** [O]: assente nella pagina (nessun indicatore o capitolo); nel carosello dei video punti al telefono (`video/fotogrammi-scroll/foglio-m.png`).
4. **colore** [M]: `valori/d-hero-valori.json`: fondo `#f5f5f0` 93%, `#ff7755` 3%, `#1ef4b4` 3%; testo `#072929`. Modulo: fondo scuro `#072929` 25%, campi `#1e3c3b`. Un solo tema (chiaro) osservato; tema scuro del sistema non provato (nessun `prefers-color-scheme` osservato).
5. **materiali** [O]: sfumature morbide arancio→crema, verde→rosa, ciano→menta sulle schede (`d-02`); ombre morbide sulle carte interne (`d-05`); scrim grigio sotto i pannelli (`d-04`); nessuna grana osservata.
6. **forme** [M]: schede 20 px, pulsanti e campi a pillola, cartoncini inclinati con raggio circa 20 px (visivo), immagini quadrate piccole nel titolo con raggio piccolo.
7. **dimensioni** [M]: h1 80/88 px (40 px al telefono); testo corrente 16/25,6; voci di menu 14 px 500; testata 91 px; campo modulo 50 px; Submit 40 px; scheda prodotto 427x459.
8. **tipografia** [M]: PP Agrandir 400 (titoli), GT America 400/500 (testo); caricati: `GT-America`, `PP-Agrandir`. Nessun maiuscolo continuo nel testo corrente; marchi dei clienti usano loro caratteri.
9. **immagini** [O]: fotografie di persone ritagliate, prodotti su fondo colorato, illustrazioni di interfaccia, video in lightbox; quota media 18% del primo schermo (`valori/d-hero-valori.json`, campo `media`).
10. **movimento** [M/O]: `movimento.md`.
11. **interazione** [O]: hover con pannelli, cursore personalizzato sulle schede, trascinamento del carosello (non provato col dito), clic su miniatura per aprire il video.
12. **risposta** [O]: contorno di fuoco nel modulo; nessun errore in linea al fuoco perso; stato dei pulsanti: il demo ha icona animata (non scomposta).
13. **parole** [O]: frasi brevi con gioco («Now, that's cool.»); azioni: «Get a demo», «Book a demo», «Read story», «Discover the platform», «Explore».
14. **persone** [O]: i volti dei clienti compaiono nei casi e nei video; una sola voce per tutti i pubblici.
15. **dati** [O]: numeri di risultato nei titoli dei casi e nelle schede («32% → 47%», «+15%»); nessun grafico vero.
16. **fiducia** [O]: marchi di clienti, casi con numeri, badge Meta Business Partner/Google Partner; nessun codice o fonte verificabile.
17. **aiuto** [O]: spunte di beneficio accanto al modulo, titoli che spiegano; nessuna guida né FAQ nella home (esiste «Prism FAQ» nel piè di pagina).
18. **tecnologie** [L/O]: Nuxt (`window.__NUXT__`), form Marketo (`mktoFormCol`), nessuna libreria globale GSAP/Lenis/ScrollTrigger; scorrimento nativo (`scroll-behavior: auto`), movimento legato allo scorrimento con trasformazioni JS; YouTube nocookie nel lightbox.
19. **accessibilità** [O/L]: `prefers-reduced-motion` non cambia la scena (15 animazioni in corso, nessuna regola `@media (prefers-reduced-motion)` nei fogli leggibili; `foto/d-08`); burger del telefono è un `div` senza ruolo né nome; campi con etichetta e `required`; Esc non ha chiuso il lightbox (provato una volta, con il fuoco non verificato); le tre voci col pannello compaiono nell'albero come testo non collegamento («Knowledge Hub», «Company») [L].
20. **suono** [O]: assente.
21. **prestazioni** [L]: SSR: l'HTML iniziale contiene circa 6.000 caratteri di testo e 222 KB; JSON-LD 4 blocchi; immagini da CloudFront. Peso totale e tempi di rete non misurati.

## 15. Peculiarità
1. **L'intro che si corregge da sola**: una finta casella di testo scrive la frase di marketing, evidenzia le due ultime parole e le sostituisce con il nome del prodotto («bigger budgets» → «Pixis!»). L'idea: far *vedere* il mestiere (testo, editing, ritocco) invece di dirlo. Realizzazione: sequenza di ~7 s con cursore e selezione, saltabile e una sola volta (cookie).
2. **Il titolo che attraversa lo schermo**: una frase di 2892 px di larghezza si sposta di ~2900 px mentre si scorrono circa 1500 px, con cartoncini che si muovono a velocità diverse e un pulsante raggiunto da una freccia disegnata a mano. Un solo gesto (scorrere) fa leggere tre frasi in sequenza.
3. **Cursore «Explore»** sulle schede prodotto, con elementi di interfaccia animati che compaiono dentro la scheda.
4. **Immagini incastrate nella riga del titolo** («Welcome [volto] to the AI era of advertising [scarpa]»), che al telefono vanno a capo come parole.
5. **Titoli dei casi con il numero e una battuta** («Super juicy.», «Oh. My. Gosh.»).

## 16. Lacune e blocchi
Nessun blocco anti-bot. Lacune: sotto-voci del menu telefono, pagine interne, ricerca, errori del modulo all'invio, tema scuro, gesti solo-dito, suono, riproduzione del video, `Esc` nel lightbox con il fuoco certo, tempi di rete.

## 17. Le 12 unità (U1-U12)
- **U1 primo schermo**: [O] cosa si capisce: «piattaforma di pubblicità con IA» dalla riga sotto il titolo; azione principale: «Get a demo» in alto a destra, sempre visibile; porte secondarie: tre schede prodotto. Al telefono: titolo, sottotitolo, scheda Adroom a metà schermo (`m-01`).
- **U2 chi è**: [O] logo e nome in testata, «Pixis»; autore non dichiarato come agenzia; ufficialità non pertinente; limiti: nessuno dichiarato in home. Partner Meta/Google nel piè di pagina.
- **U3 navigazione**: [O] testata a cinque voci con pannelli; indietro/ricarica: l'intro non ritorna (cookie); ritorno in cima: nessun pulsante. Al telefono burger.
- **U4 percorso principale**: [O] home → «Get a demo» → modulo da 8 campi e 3 caselle di consenso, non inviato; errori: nessun errore in linea al fuoco perso (invio non provato); attesa: non osservata.
- **U5 parte più densa**: [O] i blocchi testo + elenco di tre spunte; nessuna tabella o codice nella home.
- **U6 comandi operativi**: [O] menu a pannello, carosello con frecce (`d-09`), campi del modulo con fuoco, selettore prefisso telefonico, tendine native (non aperte); copia: non c'è.
- **U7 movimento che spiega un processo**: [O] la scena a scorrimento non spiega un processo ma enuncia i benefici; controllata dallo scorrimento: si inverte scorrendo all'indietro (a 1650 px la posizione del titolo è −2352 px scendendo e −2380 salendo, quindi con un piccolo ritardo di inseguimento); movimento ridotto non lo rispetta.
- **U8 senza JS, testo grande, rete lenta**: [L] l'HTML del server contiene i testi (≈6.000 caratteri), quindi leggibile senza JS in parte; non provato con JS spento in Chrome; testo grande e rete lenta non provati.
- **U9 parole**: [O] titoli brevi e spiritosi; azioni in due parole; nessun errore osservato; piè di pagina con mappa e tre politiche («Leapus CSR Policy», «Fulfillment Policy»).
- **U10 come dimostra**: [O] marchi dei clienti, percentuali nei titoli dei casi, video; nessuna fonte dei numeri visibile in home; nessun codice o versione.
- **U11 lingue**: [L] una lingua (en), `<html lang="en" dir="ltr">`, nessun `hreflang`; nessun selettore visto nella testata; testi lunghi e altri alfabeti non applicabili.
- **U12 sorgente**: [L, `curl` del 2026-12-13] titolo «Where creativity meets performance | Pixis»; description di 140 caratteri; canonical `https://pixis.ai/`; hreflang nessuno; Open Graph (title, type, url, image `social-card.jpg`, site_name, description); Twitter Card `summary_large_image` con immagine; JSON-LD 4 blocchi; `robots.txt` 200 con commento «Maximum AI visibility (GEO)» e blocchi per crawler specifici; `sitemap.xml` 200 (indice di sitemap); `llms.txt` risponde 302 (reindirizza; destinazione non seguita). Non è una visita.

## 18. Scheda di giudizio (giudizio.md, A-D)
**A. L'idea.** A1 Il prodotto spiegato da un sito che si comporta come un annuncio ben fatto. A2 L'intro che riscrive «bigger budgets» in «Pixis!» e il titolo che attraversa lo schermo mentre si scorre. A3 Cos'è: sì (sottotitolo sotto l'h1); per chi: in parte («consumer brands» nel sottotitolo); che fare: sì, «Get a demo». A4 Coprendo nome e logo: in parte; i tre colori di scheda e le persone ritagliate sono riconoscibili, ma il genere (SaaS con persone ritagliate su sfumature) si somiglia. A5 Il prodotto si vede al lavoro: in parte, come frammenti disegnati dentro le schede (`d-05`) e non come interfaccia reale.

**B. Estetica.** B1 sì (a colpo d'occhio: fondo pulito, titolo grande). B2 sì: un solo sistema di colore e caratteri in tutta la pagina. B3 in parte: il primo schermo respira, la scena fissa è densa di elementi galleggianti. B4 sì (struttura a blocchi). B5 sì (intro, titolo che attraversa). B6 sì (ritmo: scena fissa, carosello, blocchi, fascione). B7 sì. B8 sì (sempre qualcosa che si muove). B9 sì. B10 sì: tinte vive su fondo neutro. B11 in parte: il verde scuro vale come pulsante, le tinte come identità di prodotto. B12 sì. B13 sì. B14 in parte: a 1900 px di scorrimento la testata ha una maschera che taglia il contenuto a 91 px (`d-03`), e col passaggio sulla scheda il titolo si sovrappone alle voci della testata trasparente (`d-05`); al telefono il testo del menu lascia vedere «Adroom» dietro (`m-02`). B15 sì: il concetto è «il marketing come gioco con la parola e l'immagine».

**C. Esperienza.** C1 sì al computer; il telefono ha tutto in una colonna. C2 sì: demo sempre in vista. C3 in parte: hover e fuoco visibili, errori non provati. C4 sì. C5 sì: l'intro e il titolo scorrevole sono rari nel genere. C6 in parte: il burger non è un pulsante, il menu non si chiude con Esc (non provato), il lightbox non si è chiuso con Esc. C7 contenuto: informativo ma promozionale; struttura e navigazione: chiara; aspetto: curato; funzionamento: stabile; interattività: ricca; innovazione: intro e scorrimento; esperienza complessiva: coinvolgente (criteri della categoria dedotti dal nome «Responsive/Adaptive Design for Mobile», non letti).

**D. Movimento.** D1 senza toccare nulla: il segno a raggi accanto al titolo pulsa, le immagini in linea e le schede si assestano con un arrivo di ~1 s, striscia infinita di marchi (`movimento-d-intro/tratto-1.jpg`). D2 risponde: pannelli al passaggio, cursore, scorrimento. D3 scopo: orientare (pannello), rispondere (cursore), raccontare (scena fissa), dare carattere (intro). D4 rimozione: la scena fissa diventerebbe tre frasi statiche (si perde ritmo, non significato); l'intro si perde solo il carattere; i pannelli del menu senza dissolvenza perdono poco. D5 qualità: apertura del pannello 583 ms visibili con metà a 234 ms, chiusura 350 ms con metà a 183 ms (`movimento-d-menu.txt`). D6 momento memorabile: sì, la riscrittura nell'intro. D7 una sola lingua visiva: sì (curve e raggi arrotondati con titoli larghi e tondi). D8 entrata/uscita: entrambe sfumano; l'uscita è circa il 60% dell'entrata in durata visibile. D9 input: hover al computer e tocco al telefono hanno comandi diversi (cursore Explore solo al computer, burger solo al telefono); funzioni uguali, nessun gesto solo-dito osservato.

**E.** Non si applica (non è un prodotto nostro).

## 19. File
`foto/` (12 foto), `video/` (8 registrazioni + fotogrammi), `valori/` (4 misure + snapshot), `movimento-*` (strisce e misure di `movimento-visibile.mjs`), `movimento.md`, `osservazioni.json`.
