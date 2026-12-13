# Scheda: Pentagram Archive (ID campione 3)

Incarico 03-1, ruolo design-visual. Visita del 2026-12-13. Legenda: **[M]** misurato (`valori/`, `video/m-*`), **[F]** visto in foto o sequenza salvata, **[L]** letto (testo, sorgente), **[I]** interpretazione nostra.

## 1. Scheda tecnica della visita
- Nome: Pentagram Archive. URL: https://www.pentagram.com/archive (poi `/archive/results?q=…`, `/archive/results?color=…`, `/archive/item/<id>`). Realizzato da AREA 17 e Pentagram (`ricerca/vincitori-A.md`).
- Strumento: Chrome MCP sul Chrome della skill (Chrome 158.0.8127.107, schermo virtuale, audio presente, «scheda grafica» come stampa `chrome.mjs stato`). Posto `lumo-visita-1`, una scheda, chiusa a fine sito.
- Dispositivi: computer 1440x900 densità 1 (mouse, tastiera); telefono 390x844 densità 2 `mobile,touch` (tocco emulato che arriva come mouse, `browser.md`). Movimento ridotto non provato su questo sito.
- Accesso: nessun blocco anti-bot. Banner dei cookie (CookieYes) in basso a destra al computer, a tutta larghezza in basso al telefono; **non l'ho accettato né rifiutato**, è rimasto in vista in tutte le foto (copre parte dei risultati). Nessun dato personale inviato.
- Struttura tecnica [M]: applicazione a pagina singola (`/build/deepspace/assets/app-*.js`), `<div id="app">`; il testo estratto dall'HTML ricevuto (senza JavaScript) è di 21 caratteri: **senza JavaScript la pagina è vuota** (`valori/u12-sorgente.json`, `srcTextLen`). Nessun canvas né video nel DOM; nessuna libreria globale (`window.gsap`, `three` assenti).
- Non visto / lacune: senza JavaScript non reso, ma l'HTML è vuoto; movimento ridotto, testo grande, zoom non provati; focus da tastiera non provato (ho solo letto che il pulsante «Explore the Archive» riceveva il focus all'apertura, snapshot `valori/snapshot-001.txt`); condivisione («Open sharing options») e pulsante «P» non aperti; filtri per periodo non cercati; suggerimenti («Toggle suggestions list», «Inspire me») non aperti; nessun suono (`audio`/`video` assenti); dialogo introduttivo al telefono: non comparso nella seconda visita (probabile ricordo della prima visita) quindi **non osservato al telefono**.

## 2. Premio
Webby 2026, «Best User Experience», Webby Winner (`ricerca/vincitori-A.md` §3). Criterio ufficiale: «Sites that offer the best user experience through innovative design, and useful functionality.» Motivazione individuale non disponibile. Il testo «About» lungo del sito (visto al telefono, `foto/013`) cita un riconoscimento del progetto, non letto per intero: non lo uso come motivazione.

## 3. Chi lo usa e per fare cosa
Designer, studenti, giornalisti, clienti che cercano ispirazione o esempi nei 2 000+ progetti di 50 anni (1972→oggi) [L: dialogo iniziale]. Il compito è un solo: trovare lavori con una descrizione («red posters») o un colore, aprirne uno, proseguire. Interessa al nostro progetto per T6 (cercare un'informazione precisa), T7 (tornare), T3 (un'interfaccia che si mostra al lavoro) e per «corto subito, lungo a richiesta».

## 4. Il percorso, passo per passo
1. **Arrivo, prima visita** (`video/01-arrivo-desktop.mp4`, `foto/001`, `foto/002`): schermo nero con «Archive» in alto a sinistra e «About / pentagram.com» a destra; al centro una scheda grigia scura «Welcome to our Archive. Explore more than 2,000 projects spanning over 50 years of design work, from 1972 to the present, through an immersive AI-powered experience. Search by color, shape, form, object type, concept, aesthetic, historical moment… What will you discover?» e un pulsante a pillola «Explore the Archive» (grigio su grigio: testo `#767676` su `#282828`, [M] `valori/desktop-primo-schermo.json`). Il dialogo è `role=dialog` modale con il focus già sul pulsante [M: snapshot].
2. **Clic su «Explore the Archive»** (`video/02-esplora-archivio.mp4`): la scheda scompare in 533 ms (tratto 1) e al centro resta una barra di ricerca a pillola «Show me ▮» in cui un testo di esempio («geometric logos») si scrive da solo una lettera per volta (un carattere ogni ~0,3-0,5 s, tratti 2-7) [M]. Sotto la barra una piccola freccia «⌄» (suggerimenti). Dopo circa 5 s compare il banner dei cookie [F 003].
3. **Cerca «red posters» + Invio** (`video/03-ricerca-logo.mp4`, `foto/004`): la barra sale in alto al centro della testata, appaiono 25 immagini in griglia a quattro colonne con scarti verticali, l'indirizzo diventa `/archive/results?q=red%20posters` (un indirizzo per ricerca) [M]. Ingresso dei risultati: 1534 ms visibili, il 62% dei punti sfuma [M tratto 4]. La barra ha ora «Show me red posters», una × «Clear input» e l'invio.
4. **Passaggio del mouse su un risultato** (`foto/005`): l'immagine cresce di qualche pixel (da 234 a 246 px di larghezza) e in basso al centro compare la didascalia «London Design Festival 2021 / Domenic Lippa» **sovrapposta alle immagini sottostanti** (illeggibile in parte) [F].
5. **Aprire un risultato** (`video/04-apri-elemento.mp4`, `foto/006`): clic → indirizzo `/archive/item/33136`; l'immagine grande al centro (913x610 circa), sotto titolo, autore, categorie «Brand Identity, Signage & Environmental Graphics / Arts & Culture / London 2021», un collegamento «Learn more about this project» alla pagina di progetto sul sito principale; un dock di tre cerchi (P, palette, condivisione) e, sotto, un'altra griglia di elementi affini (scorrendo, `foto/007`, «Loading…» a fine pagina) [F/M]. Tempi: dissolvenza dell'immagine 666 ms, poi 167 ms di un salto (testo), poi 901 ms [M tratti 1-3].
6. **Palette del progetto** (`video/05-palette-colore.mp4`, `foto/008`): il pulsante «Open color palette» (`aria-expanded` passa a true [M]) apre una pillola con **cinque colori** estratti dall'immagine (#090606, #ce413e, #280e0d, #62201e, #f70806); la pillola compare in 283 ms ma **copre la riga «Arts & Culture»** del titolo (`foto/008`).
7. **Cercare per colore** (`video/06-ricerca-per-colore.mp4`, `foto/009`): clic su `#f70806` → `/archive/results?color=f70806`, la barra mostra «Show me ●» con un pallino rosso al posto del testo e 25 risultati prevalentemente rossi; ingresso in 1430 ms [M].
8. **Fine dei risultati** (`video/07-scorri-risultati.mp4`, `foto/010`): scorrendo fino in fondo il numero di immagini del DOM passa da 25 a 49 (carica altre) [M]; il testo «Loading…» è nel DOM fra una pagina e l'altra [M].
9. **Ricerca senza senso** («qzxvkwj nonsense», `foto/011`): restituisce comunque 25 immagini (nessuno stato «nessun risultato») [M].
10. **Telefono** (`foto/012-015`, `video/08-mobile-menu-e-ricerca.mp4`): la barra è in basso (a 790-900 px) con il testo d'esempio che si scrive («billboards in New York»); la testata ha un hamburger «Toggle modal» che apre il **testo lungo** di About («Conceived as an open resource for research and inspiration, Archive is an AI-powered search experience…»; si apre in 1272 ms e si chiude in 416 ms [M]); la ricerca «blue logos» porta a una griglia a due colonne con scarti verticali; il banner dei cookie copre il 40% inferiore dello schermo.

## 5. Come guida la persona
- **Quante cose chiede per schermata**: una (la barra di ricerca). Tutto il resto è rimandato: info, colore, condivisione. [F]
- **Scelta principale**: scrivere; il testo d'esempio che si scrive da solo mostra il modo di formulare («Show me geometric logos»). Il «Show me» fisso nella barra dà il tono di una richiesta. [F]
- **Dove si è**: la testata dice «Archive»; l'indirizzo cambia con la ricerca e con l'elemento; la barra ripete la domanda. **Quanto manca**: nessun conteggio dei risultati; fine con «Loading…». [M]
- **Indietro**: nessuna freccia propria; il tasto Indietro del browser è il percorso (indirizzi veri). Non provato il comportamento dello scorrimento al ritorno.
- **Corto subito, lungo a richiesta**: sì, nel modo più netto fra i quattro riferimenti: dialogo introduttivo di 70 parole alla prima visita, poi «About» apre il testo lungo (`foto/013`). [F]
- **Risposta a ogni azione**: la barra cambia di posto e di contenuto; i risultati entrano con dissolvenza; il colore diventa un pallino nella barra. [F]
- **Errore/vuoto**: non esiste uno stato vuoto: una frase senza senso restituisce 25 immagini [M]. **Attesa**: «Loading…» a fondo pagina; durante la ricerca la pagina è nera per 1-3 s (`foto/014` catturata a metà) [F].
- **Senza JavaScript**: non funziona (HTML vuoto). [M]

## 6. L'interfaccia al servizio del compito
- **Colore** [M]: nero `#000000` (fondo 61-85% della schermata), grigio scuro semitrasparente `#282828bf` (barra, scheda), bianco `#ffffff` (testo 88-94%), grigio `#767676` (testo secondario, 2-6%). Nessun accento dell'interfaccia: **il solo colore è quello delle immagini del contenuto** (media 23-25% delle schermate di risultati). [I] L'interfaccia scompare per lasciare il colore ai lavori.
- **Carattere** [M]: «Plain» 400/700, 16, 18 px (97-100% del testo); un solo carattere, nessun maiuscolo per etichette. Titoli non esistono: il titolo «Archive» è 16 px.
- **Forma** [M/F]: pillole con raggio 9999 px (barra, pulsante «Explore the Archive» alto 44 px, cerchi del dock), schede con angoli grandi (~28 px), immagini rettangolari senza arrotondamento; pulsanti dei cookie rettangolari con raggio 4 px (non della marca) alti 44 px.
- **Spazi**: griglia a 4 colonne a 1440, 2 a 390; ogni immagine ha un proprio scarto verticale (offset casuali), altezza uniforme ~156 px (a 1440).
- **Movimento**: vedi `movimento.md`; tutto è dissolvenza e scala, nessuna traslazione lunga.

## 7. Cosa insegna e cosa no
- **Chi deve far trovare qualcosa in una massa di contenuti**: una sola barra con «Show me», risultati con un indirizzo ciascuno, e il colore come ricerca. Per T6: ogni ricerca è un link condivisibile; la frase d'esempio che si scrive da sola mostra come usare lo strumento senza istruzioni.
- **Corto subito, lungo a richiesta**: la gerarchia dialogo breve → About lungo è il modello più chiaro dei quattro.
- **L'interfaccia che si ritira per far vedere il contenuto**: nero e grigi, un solo carattere. Per un sito dove il contenuto è il terminale (colore dei token del terminale), un'interfaccia neutra regge.
- **Cosa non prendere**: HTML vuoto senza JavaScript (il nostro sito deve funzionare senza); nessuno stato vuoto o errore; la didascalia che si sovrappone alle immagini al passaggio; il pannello del colore che copre il testo; il testo del pulsante principale grigio su grigio (contrasto basso, vedi sotto); le descrizioni alternative che sono nomi di file («Dl Ldf21 Web 2» [M snapshot]); il banner dei cookie che copre il 40% dello schermo al telefono.

## 8. Il pubblico, con i livelli
Un registro: professionisti del design. Un solo livello di spiegazione (il dialogo) e un testo lungo opzionale. Nessuna porta per un pubblico diverso. [F]

## 9. Esperienza e sensazioni
- **Primi cinque secondi**: nero, un testo di benvenuto, un solo pulsante; poi una barra che si scrive da sola.
- **Ritmo**: quieto, con attese brevi (risultati in 1-3 s).
- **Chi ha il controllo**: la persona, con una sola domanda alla volta.
- **Con che sensazione si esce**: di aver sfogliato un archivio sorprendente. [I]
- **Tre aggettivi**: sobrio, esplorativo, futuristico-discreto. [I]
- **Tono dei testi**: invito diretto in seconda persona («What will you discover?»), nomi concreti («red posters»); nessuna promessa quantitativa tranne «2,000 projects».
- **Per chi non è il suo pubblico**: chi vuole un indice o un filtro per categoria non lo trova: c'è solo la ricerca libera. [I]

## 10. Scheda degli elementi

| Famiglia | Elemento | Dove e quando | Cosa fa per la persona | Che sensazione dà | Foto |
|---|---|---|---|---|---|
| aiuto | scheda di benvenuto modale (70 parole) | alla prima visita, centro | spiega cosa si può cercare | accogliente, scura | 002 |
| aiuto | «About» che apre il testo lungo | testata, sempre | lungo a richiesta | pacato | 013 |
| navigazione | barra di ricerca a pillola con «Show me» fisso | centro all'arrivo, poi in testata | l'unica entrata | elegante | 003, 004 |
| risposta | testo d'esempio che si scrive da solo | barra vuota | insegna come chiedere | vivace, quasi teatrale | 003, 012 |
| gesto | ricerca per colore: pallino nella barra | dopo un clic su una tinta | cerca per colore | semplice | 009 |
| immagine | griglia di risultati con scarti verticali | risultati | colpo d'occhio visivo | galleria | 004, 009 |
| risposta | didascalia al passaggio del mouse | risultati | nome del progetto e autore | informativa ma sporca | 005 |
| immagine | immagine grande e didascalia in colonna | elemento | contesto del lavoro | museale | 006 |
| dati | cinque colori estratti dall'immagine | dock «palette» | ricerca per colore | utile, giocoso | 008 |
| navigazione | dock di tre cerchi (P, ◐, condividi) | sotto la didascalia | link al progetto, colori, condivisione | compatto | 008 |
| avanzamento | «Loading…» e altre 24 immagini a fondo pagina | fine risultati | carica altro | neutro | 010 |
| fiducia | link «Learn more about this project» al sito principale | elemento | verifica l'originale | corretto | 006 |
| fiducia | banner dei cookie con Reject All | fondo a destra | consenso | invadente su telefono | 003, 012 |
| navigazione | hamburger «Toggle modal» | telefono | apre About lungo | standard | 012, 013 |

## 11. Cosa serve al sistema (per sezione del catalogo)
- **Dialogo modale**: stati: apertura con il focus sul pulsante, chiusura 533 ms [M]. Mancano: Esc, ritorno del focus.
- **Pulsante a pillola**: riposo grigio su grigio (`#767676` su `#282828`, contrasto calcolato da me sui due esadecimali ~3,2:1 [I], senza contare la trasparenza di `#282828bf`: non verificato con `contrasto-qa.mjs`). Hover: classe `hover:bg-button-hov` nel codice [L]; il colore reso all'hover non è stato misurato.
- **Campo di ricerca con testo d'esempio animato**: 1 carattere ogni 0,3-0,5 s [M]; × per svuotare; invio.
- **Ricerca come indirizzo**: `?q=` e `?color=`, entrambi aprono con il campo precompilato.
- **Griglia/risultati**: 25 per pagina, altri 24 alla fine dello scorrimento [M]; ingresso 1,4-1,5 s.
- **Tipografia**: 16/18 px, Plain 400/700. **Colore**: `#000000`, `#282828bf`, `#ffffff`, `#767676`.
- **Movimento**: transizioni da 150 a 1000 ms (`valori/desktop-risultati.json`): 1000 ms `ease` su `transform, opacity` (24 elementi), 500 ms `cubic-bezier(0.4,0,0.2,1)` su `opacity` (12), 500 ms `cubic-bezier(0,0,0.65,1)` (12), 150 ms `cubic-bezier(0.4,0,0.2,1)` (2), 300 ms lineare (1).

## 12. Immagini in movimento, 3D, video, suono
Nessun video né audio. Le immagini sono servite da imgix con `h=256&q=60` (miniature compresse) [L]. Se non si caricano: non provato. Il «movimento» sono dissolvenze e il testo che si scrive.

## 13. Inventario del movimento
Vedi `movimento.md`.

## 14. Copertura delle 21 dimensioni

| Dimensione | Esito | Prova |
|---|---|---|
| impaginazione | osservata: griglia a 4/2 colonne con scarti, barra al centro o in testata | 004, 015 |
| navigazione | osservata: barra, indirizzi per ricerca ed elemento, hamburger al telefono; nessun indice | 003-009 |
| avanzamento | assente verificata (nessun conteggio né barra); «Loading…» a fondo pagina | 010 |
| colore | misurata | `valori/` |
| materiali | osservata: grigio semitrasparente `#282828bf` con sfocatura del fondo sotto il banner dei cookie; nessuna ombra | 004 |
| forme | osservata e misurata: pillole 9999 px, schede ~28 px, pulsanti cookie 4 px | valori |
| dimensioni | misurata: testo 16/18, pulsante 44 px | valori |
| tipografia | misurata: Plain | valori |
| immagini | osservata: opere del contenuto, uniche fonti di colore | tutte |
| movimento | osservata e misurata | `movimento.md` |
| interazione | osservata: scrittura, clic, hover, scorrimento; tastiera solo il focus iniziale | 002, 003 |
| risposta | osservata: ingressi dei risultati, barra che sale; errori assenti | 004, 011 |
| parole | osservata: «Show me», «What will you discover?» | 002, 003 |
| persone | assente verificata: un solo registro | tutte |
| dati | osservata: palette di cinque colori per elemento; nessun conteggio risultati | 008 |
| fiducia | parziale: link al progetto originale; «2,000 projects»; nessun'altra prova | 006 |
| aiuto | osservata: dialogo breve + About lungo + testo d'esempio animato | 002, 013 |
| tecnologie | misurata: applicazione JS a pagina singola, imgix, GTM e CookieYes; ricerca «AI-powered» dichiarata dal sito (meccanismo non visibile) | `valori/u12-sorgente.json` |
| accessibilita | parziale: dialogo con focus iniziale [M]; senza JavaScript pagina vuota [M]; alt delle immagini = nomi di file [M]; contrasto del pulsante principale basso; Esc, movimento ridotto non provati | snapshot |
| suono | assente verificata | DOM |
| prestazioni | non misurate; risultati 25 immagini a 256 px di altezza, caricamento a fondo pagina | valori |

## 15. Peculiarità
1. **Il testo d'esempio che si scrive da solo** nella barra («Show me geometric logos»), una lettera ogni 0,3-0,5 s: insegna la grammatica dello strumento senza istruzioni. [M/F]
2. **Ricerca per colore**: la palette di cinque tinte di ogni lavoro è un'entrata; il pallino rosso nella barra al posto del testo. [F]
3. **Un indirizzo per ogni ricerca e per ogni elemento**, con il campo già compilato. [M]
4. **Interfaccia monocromatica che lascia il colore al contenuto**. [M/F]
5. **Dialogo breve alla prima visita, testo lungo a richiesta**. [F]
6. **Nessuno stato vuoto**: ogni frase ha risultati (ricerca semantica). [M]
7. Difetti da non copiare: HTML vuoto senza JS, didascalia/palette che coprono altro testo, pulsante principale a basso contrasto, alt = nome file, banner cookie che copre i risultati.

## 16. Giudizio (`giudizio.md`, parti A-D)
**Problemi, per gravità**
- *Bloccante (per il nostro caso)*: senza JavaScript la pagina è vuota (HTML di 21 caratteri di testo).
- *Importante*: contrasto del pulsante «Explore the Archive» e dei testi secondari `#767676` su `#282828` (calcolo mio ~3,2:1, da verificare con `contrasto-qa.mjs`); alt delle immagini = nomi di file; nessuno stato vuoto o errore; nessun conteggio dei risultati; il banner cookie occupa fino al 40% dello schermo al telefono.
- *Minore*: didascalia al passaggio sovrapposta alle immagini; la pillola dei colori copre la riga «Arts & Culture».

**A**: A1 «chiedi a un archivio come se parlassi, e il colore è una domanda». A2 la frase d'esempio che si scrive da sola nella barra (`video/02`). A3 che cos'è: sì; per chi: in parte (designer, dedotto); che cosa fare: sì (un solo campo). A4 senza nome: sì (nero, pillola, «Show me»). A5 prodotto al lavoro: sì, la ricerca stessa.
**B**: B1 sì. B2 sì. B3 non fitta: sì. B4 sì. B5 inventiva: media-alta (ricerca per colore, testo d'esempio). B6 ritmo: in parte (scuro uniforme). B7 non piatta: in parte (monocromatica). B8 viva: sì (testo che si scrive). B9, B10 colori: attraenti grazie alle immagini; l'interfaccia è neutra. B11 ruoli dei colori: l'interfaccia non ha colori; il grigio `#767676` è il secondario. B12 professionale: sì. B13 attuale: sì. B14 curata: in parte (sovrapposizioni di didascalia e palette). B15 concetto: sì.
**C**: C1 sì (indirizzo, barra). C2 sì. C3 stati: in parte (hover, focus iniziale; errore assente). C4 invoglia: sì. C5 novità: sì (colore come domanda). C6 convenzioni: sì (modale, hamburger, link). C7 criteri: funzionamento alto (ricerca, indirizzi), interattività alta, struttura essenziale, contenuto ricco, aspetto sobrio, innovazione alta, esperienza alta tranne senza JS.
**D**: D1 nei primi cinque secondi: il dialogo compare con dissolvenza (350 ms di cambiamento nel tratto 1) e sullo sfondo una luce tenue (zona 513-930 x 180-717). D2 risponde a digitazione, invio, hover (scala + didascalia), clic. D3 scopo: orientare (barra che sale), collegare (risultato → elemento), mostrare l'uso (testo che si scrive). D4 rimozione: senza il testo che si scrive si perderebbe l'insegnamento dell'uso; senza la dissolvenza dei risultati solo morbidezza. D5 qualità: ingressi di 1,4-1,5 s con metà del cambiamento entro 300-450 ms (misure); uscita del dialogo 533 ms; al telefono About si apre in 1272 ms e si chiude in 416 ms. D6 sì: la barra che si scrive da sola. D7 sì: pillole, dissolvenze e Plain parlano la stessa lingua tenue. D8 entrata e uscita: al telefono l'uscita (416 ms) è un terzo dell'entrata (1272 ms); al computer il dialogo esce in 533 ms ma non ho misurato la sua entrata come gesto (c'è all'arrivo). D9 mouse e tastiera: la ricerca è identica; hover non ha equivalente da tastiera (non provato); il dito non provato.

## 17. Unità U1-U12 di `categorie.md` §7 (computer e telefono)

| Unità | Osservato |
|---|---|
| U1 primo schermo | Computer: dialogo «Welcome to our Archive…» con «Explore the Archive» (grigio su grigio); poi una barra «Show me…». Si capisce cosa fa (cerca in 2 000+ progetti) e che cosa fare (scrivere). Telefono: barra in basso con il testo d'esempio che si scrive; banner cookie su un terzo dello schermo (foto 012). |
| U2 chi è | «Pentagram Archive», «pentagram.com» in testata; «AI-powered» dichiarato; nessun limite dichiarato. |
| U3 navigazione | Barra, About, indirizzi per ricerca/colore/elemento, link al sito principale; Indietro non provato; ricarica su `/archive/results?q=` conserva la ricerca (provato con URL diretto). |
| U4 percorso principale | Scrivere → Invio → risultati → elemento → palette/colore → nuovi risultati. Nessun invio di dati; nessun errore possibile. |
| U5 parte densa | Pagina elemento: titolo, autore, categorie, anno; griglia di affini; nessun testo lungo (il lungo è in About). |
| U6 comandi operativi | Barra (testo animato, ×, invio), hamburger, dock di tre cerchi, palette di cinque colori, «Open sharing options» (non aperto). Stati: riposo, hover (scala + didascalia), `aria-expanded`. |
| U7 movimento che spiega | Il testo che si scrive da solo mostra come chiedere; nessun controllo per fermarlo (si ferma digitando); movimento ridotto non provato. |
| U8 senza JS, testo grande, rete lenta | Senza JS: HTML vuoto (21 caratteri di testo): pagina inutilizzabile. Testo grande, rete lenta non provati. |
| U9 parole | «Show me», «What will you discover?», «Explore the Archive», «Learn more about this project», «Loading…»; errori: nessuno (ogni frase ha risultati); piè: nessuno. |
| U10 come dimostra | «2,000 projects / 50 years / 1972», collegamento alla pagina del progetto originale; nessuna fonte per l'indicizzazione AI. |
| U11 lingue | Solo inglese, nessun hreflang. |
| U12 sorgente | Titolo «Archive — Pentagram» / «Search results for '…' Archive - Pentagram»; meta description sì; og/canonical/JSON-LD no; robots.txt e sitemap sì, llms no. |
