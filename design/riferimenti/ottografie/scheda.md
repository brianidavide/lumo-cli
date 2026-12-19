# Scheda: Ottografie (ID campione 2)

Incarico 03-1, ruolo design-visual. Visita del 2026-12-13. Legenda: **[M]** misurato (file in `valori/` o `video/m-*`), **[F]** visto in foto o sequenza salvata, **[L]** letto (testo, sorgente), **[I]** interpretazione nostra.

## 1. Scheda tecnica della visita
- Nome: Ottografie (titolo «Otto van den Toorn — Home»). URL: https://www.ottografie.nl/ . Agenzia: Exo Ape. Sito di un fotografo di moda e bellezza (Paesi Bassi), in inglese.
- Strumento: Chrome MCP sul Chrome della skill (Chrome 158.0.8127.107, schermo virtuale, audio presente, «scheda grafica» come stampa `chrome.mjs stato`). Posto `lumo-visita-1`, una scheda, chiusa a fine sito.
- Dispositivi: computer 1440x900 densità 1 (mouse e tastiera); telefono 390x844 densità 2 `mobile,touch` (verticale), 844x390 orizzontale e 768x1024 verticale con tocco emulato; computer con `prefersReducedMotion: reduce`. Il tocco emulato arriva come mouse (`browser.md`).
- Struttura: applicazione Nuxt (`_nuxt/…js`) a una sola schermata fissa: l'altezza della pagina è sempre 900 px (= viewport) e lo «scorrimento» è virtuale dentro un contenitore fisso [M]. Il testo è nel HTML del server: ~47 600 caratteri di testo nell'HTML ricevuto con `fetch('/')` [M].
- Accesso: nessun blocco o verifica anti-bot.
- **Blocco di visualizzazione dichiarato dal sito**: con un telefono in verticale (390x844) e con un tablet in verticale (768x1024) la pagina mostra solo «(Please rotate your device)» su fondo nero (`foto/015-mobile-home.png`). Il sito funziona in orizzontale (`foto/016-mobile-orizzontale-home.png`). Quindi **«il telefono» in senso proprio (verticale) non è osservabile**: ho osservato solo l'orizzontale a 844x390.
- Non visto / lacune: la rotella vera del mouse e il dito (Chrome MCP non li ha: gli eventi `wheel` sintetici dello script non hanno mosso la scena; ho usato la freccia giù, che sposta di 500 px); focus con Tab non provato; senza JavaScript non provato (il testo c'è nell'HTML, ma non ho visto il rendering); pagine «Editorial» e «Celebrities» non aperte (aperti: Beauty, Campaigns, due progetti, About); clic su «Skip» dell'introduzione non misurato con certezza; nessun suono (nessun `<audio>`/`<video>` nel DOM: `video` 0 [M]); schermo scuro del sistema non provato.

## 2. Premio
Webby 2026, categoria «Best Navigation/Structure», Webby Winner (`ricerca/vincitori-A.md` §2). Criterio ufficiale: «Sites that offer the best-possible user experience through superior navigation and site structure. Only information architecture will be judged.» Motivazione individuale non disponibile. Nota: il criterio premia l'architettura dell'informazione, non l'aspetto; la scheda qui sotto separa le due cose.

## 3. Chi lo usa e per fare cosa
Art director, redattori, agenzie e clienti che vogliono vedere il lavoro di un fotografo e contattarlo (indirizzo e telefono in About [F 014]). Compiti: esplorare le quattro categorie, aprire un progetto, tornare, scrivere. Per il nostro progetto interessa la struttura (categorie → progetti → ritorno, un indirizzo per ciascuno), non il contenuto.

## 4. Il percorso, passo per passo
1. **Arrivo** (`video/01-arrivo-desktop.mp4`, `video/foglio-01-arrivo.jpg`, `foto/001-desktop-arrivo.png`): schermo nero; un contatore 00 → 99 a cifre grandi con quattro etichette (CAMPAIGNS, EDITORIAL, CELEBRITIES, BEAUTY) che scorrono orizzontalmente; poi la parola «Ottografie» in carattere con le grazie che sale; poi un'introduzione a tutto schermo con foto che si susseguono e un pulsante «Skip» (un DIV, `tabindex` -1 [M]); poi la home. Durata dall'inizio alla home: ~6,4 s (video 13: i tratti finiscono a 6,35 s; cache ignorata, comprende rete). **L'introduzione si ripete a ogni arrivo diretto su qualsiasi indirizzo**, anche su `/about` (`foto/013-desktop-about.png`).
2. **Home «Beauty (09)»** (`foto/002-desktop-home.png`): fondo `#f5f0eb`; il nome della categoria «Beauty» al centro in carattere con le grazie enorme (180 px) con la cifra «(09)» in corsivo piccola in alto a destra; tre foto verticali di dimensioni diverse sparse intorno; in alto al centro la riga «OTTO VAN DEN TOORN ↗ IS A BEAUTY & FASHION PHOTOGRAPHER FROM THE NETHERLANDS.»; in basso al centro una pillola scura con la miniatura di una foto e il nome della categoria.
3. **Passaggio del mouse su una foto** (`foto/003-desktop-hover-progetto.png`): sulla foto compare un cerchio scuro con «+» che segue il mouse; la pillola in basso si trasforma e mostra «View Project / For Those With Character →», con il nome che scorre.
4. **Scorrimento** (freccia giù, `video/05-freccia-giu-singola.mp4`): le foto salgono di 500 px per pressione e passano sopra il titolo, che resta fermo e viene coperto (`foto/004-desktop-dopo-freccia-giu.png`). Per ogni pressione 2269 ms visibili [M]. Altri tasti (PageDown, End) non hanno mosso più della prima freccia nella prova (`foto/005-desktop-dopo-end.png` identica a `004`), mentre ogni ArrowDown successiva ha spostato di altri 500 px [M].
5. **Pillola delle categorie** (`foto/007-desktop-pill-aperta.png`, `video/06-pill-categorie-apertura.mp4`): al passaggio/al clic la pillola si allarga in «‹ Category: Beauty ›», il fondo si ombra, le foto si rimpiccioliscono e il titolo si riduce alla sola iniziale «B». Clic su «›»: il titolo diventa «C», la categoria cambia in «Campaigns», l'indirizzo diventa `/campaigns` (`foto/008-desktop-categoria-campaigns.png`, `video/07-cambio-categoria-desktop.mp4`, 832 ms visibili [M]). Quando il mouse esce, la pagina torna al riposo con il titolo «Campaigns» intero (`foto/009-desktop-campaigns-riposo.png`).
6. **Aprire un progetto**: clic su una foto. Indirizzo `/campaigns/fifth-house-fw23`, la foto riempie lo schermo, il titolo bianco enorme in carattere con le grazie sopra, la pillola in basso mostra «Fifth House FW23 ⌄» e un cerchio con ×. (`foto/011-desktop-progetto-fifth-house.png`). Apertura: 999 ms visibili (`video/10-apertura-progetto-clic.mp4`, `video/m-10-apertura`). Nel primo tentativo il clic non ha aperto nulla (stato ancora in transizione dalla pagina precedente); al secondo sì [F: `video/08-apertura-progetto-desktop.mp4` mostra 883 ms di cambiamento senza cambio di indirizzo].
7. **Dentro il progetto** (`foto/012-desktop-progetto-scorso.png`): con due frecce giù la scena cambia: il titolo si rimpicciolisce a sinistra, compare una foto-scheda al centro e una colonna di crediti a destra («for. FIFTHHOUSE / model. JOYCE, EMILY, FLOOR / styling. ANNA BONKOWSKA / category. CAMPAIGNS»). 4836 ms visibili per due pressioni (`video/09-progetto-scorri-e-chiudi.mp4`).
8. **Uscire**: Esc non fa nulla [M: indirizzo invariato dopo 2,5 s]. Il cerchio × riporta a `/campaigns` in 1284 ms visibili (tratto 5 di `m-09-progetto`). Il tasto Indietro del browser torna a `/campaigns` (provato, `navigate_page back`).
9. **About** (`foto/014-desktop-about-dopo-skip.png`): fondo arancio con un ritratto in controluce, «Otto» enorme in bianco, contatti in alto (OTTO@OTTOGRAFIE.NL, +31 (0)6 53635255, Instagram, Facebook), testo di presentazione in carattere con le grazie grande, indirizzi di visita e studio. In basso la pillola con «About ×» **si sovrappone al testo** (`foto/014`: «…interplay of styles, lighting, and colors» è coperto dalla pillola).
10. **Telefono orizzontale** (`foto/016-mobile-orizzontale-home.png`): la home identica in proporzione. **Verticale: blocco «Please rotate your device»**.

## 5. Come guida la persona
- **Quante cose chiede per schermata**: una (il nome della categoria) con tre-quattro foto; la pillola e la riga in alto sono l'unica interfaccia. [F]
- **Scelta principale**: aprire una foto; la pillola dice «View Project» solo al passaggio. [F]
- **Dove si è**: il titolo enorme è il «dove sono»; la pillola ripete il nome; l'indirizzo cambia con la categoria e il progetto [M]. **Quanto manca**: nessun indicatore (non c'è contatore di foto rimaste); il numero tra parentesi accanto al titolo è il totale della categoria «(09)». [F]
- **Indietro**: × del progetto, Indietro del browser; Esc no. [M]
- **Spiegare**: una frase in alto («is a beauty & fashion photographer») e i crediti nel progetto. Nessun testo lungo tranne About.
- **Risposta a ogni azione**: cursore a cerchio con «+», pillola che cambia contenuto, titoli che si rimpiccioliscono; la risposta è sempre un cambiamento di scena. [F]
- **Errore/vuoto**: non provato (nessun indirizzo inesistente visitato: `robots.txt` risponde con la pagina del sito [M u12]).
- **Attesa**: ~6 s di introduzione a ogni arrivo diretto (inclusa la rete). [M]

## 6. L'interfaccia al servizio del compito
- **Colore** [M]: fondo `#f5f0eb` (avorio), testo `#181716` (quasi nero); sulle pagine di progetto e di About tutto il colore viene dalla fotografia (arancio saturo in About, beige nel progetto), con testo bianco; fondi scuri `#000000` quando si apre la pillola (velo `#000000cc` al ~1%).
- **Carattere** [M]: Big Caslon 400 (titoli a 180 px, 20 px) e Suisse Int'l 400/500 (14 px, maiuscolo per le etichette, 57-78% del testo piccolo). Un carattere con le grazie ad alto contrasto per tutto ciò che si legge come «titolo», un grottesco neutro per gli strumenti. Nota per il confronto con il nostro progetto: qui il serif con le grazie è la scelta del sito di un fotografo; per il nostro progetto è un tratto dello stile di default da non adottare senza una ragione (`giudizio.md` E).
- **Forma** [M/F]: foto rettangolari senza arrotondamento; la pillola ha raggio pieno, a riposo ~222x53 px (da foto 002), al passaggio 289x68 px [M: `getBoundingClientRect`], fondo scuro con testo bianco; il cerchio del cursore 52 px circa (stima da foto 003).
- **Spazi**: nessuna griglia visibile; le foto sono sparse in una composizione a 9 elementi con scarti verticali (offset da 0 a ~2 000 px) [M: posizioni `getBoundingClientRect`].
- **Movimento**: vedi `movimento.md`. Un'unica regola: ogni cambio di scena è una dissolvenza/slittamento di 0,8-1,3 s, ogni scorrimento è una scivolata di ~2,3 s.

## 7. Cosa insegna e cosa no
- **Chi deve far navigare molte cose con poche parole**: una sola pillola fissa raccoglie categoria, titolo del progetto, azione «View Project», × di uscita. Un solo elemento che cambia funzione secondo lo stato. Per il progetto: una barra di navigazione che dice dove sei e cosa fa il clic, senza cambiare di posto.
- **Un indirizzo per categoria e per progetto** (`/campaigns`, `/campaigns/fifth-house-fw23`) anche in una scena senza pagine vere: indietro, ricarica e collegamento diretto funzionano. [M]
- **Cosa non prendere**: l'introduzione ripetuta a ogni arrivo diretto (~6 s) davanti a chi vuole un comando; lo scorrimento virtuale che non è la rotella né la barra del browser e non si può cercare con Ctrl+F nel viewport; i comandi che sono DIV senza ruolo (la pillola e il × sono DIV, «Skip» è un DIV con `tabindex` -1 [M]; la raggiungibilità con Tab non è stata provata tasto per tasto); il blocco del telefono verticale; Esc che non chiude; il bottone che copre il testo in About.
- **Per i compiti** T7 (orientarsi e tornare): ottimo il meccanismo URL + × + Indietro. T12 (lingue): non c'è, solo inglese. T9 (testo lungo): non c'è.

## 8. Il pubblico, con i livelli
Un solo registro, per professionisti dell'immagine: un'aspettativa implicita di curiosità e tempo; nessun livello per chi ha fretta. L'introduzione di 6 s è accettabile per un portfolio, non per uno strumento. [I]

## 9. Esperienza e sensazioni
- **Primi cinque secondi**: nero, un contatore, una parola che sale, poi un'introduzione fotografica con un pulsante «Skip».
- **Ritmo**: lento e uniforme; ogni gesto ha una coda lunga.
- **Chi ha il controllo**: il sito all'inizio (introduzione), poi la persona con quattro tasti/gesti: scorrere, scegliere categoria, aprire, uscire.
- **Con che sensazione si esce**: di aver sfogliato una rivista. [I]
- **Tre aggettivi**: editoriale, elegante, esclusivo. [I]
- **Tono dei testi**: minimo, in inglese neutro, solo etichette e crediti.
- **Per chi non è il suo pubblico**: chi cerca un'informazione precisa si perde: non c'è ricerca, non c'è testo da copiare, non c'è un indice di tutti i progetti in una volta. [I]

## 10. Scheda degli elementi

| Famiglia | Elemento | Dove e quando | Cosa fa per la persona | Che sensazione dà | Foto |
|---|---|---|---|---|---|
| struttura | quattro categorie con numero di progetti tra parentesi | home, titolo grande | dice cosa c'è e quanto | ordinata | 002 |
| navigazione | pillola scura fissa in basso al centro | ovunque | nome corrente; al passaggio diventa selettore di categoria o «View Project»; nei progetti nome + × | compatta, versatile | 002, 003, 007, 011 |
| navigazione | riga in alto «OTTO VAN DEN TOORN ↗ IS A…» | in alto al centro, sempre | chi è; collega a About | sobria | 002 |
| navigazione | cerchio × nella pillola | pagina progetto e About | esce e torna alla categoria | chiaro | 011, 014 |
| gesto | foto sparse che salgono con la freccia giù | home e categorie | sfoglia | fluida | 004 |
| risposta | cursore a cerchio con «+» sulla foto | passaggio del mouse | dice che si può aprire | giocosa | 003 |
| tipografia | titolo di categoria a 180 px | centro, home | orienta; è l'elemento più grande | monumentale | 002, 009 |
| tipografia | titolo del progetto che si rimpicciolisce | dentro il progetto | passa da titolo a intestazione | cinematografica | 011, 012 |
| dati | crediti «for. / model. / styling. / category.» | dentro il progetto | attribuisce | di rivista | 012 |
| immagine | foto a tutto schermo di progetto e di About | progetto, About | contenuto | immersiva | 011, 014 |
| avanzamento | cifra «(09)» accanto al titolo | home | quanti progetti | discreta | 002 |
| avanzamento | contatore 00 → 99 | introduzione | attesa | teatrale | foglio-01-arrivo |
| risposta | introduzione fotografica con «Skip» | ogni arrivo | racconto d'apertura; si può saltare con il mouse | invadente alla seconda volta | 001 |
| fiducia | elenco di clienti e due decenni di lavoro | About | credenziali | asciutta | 014 |
| testo | testo di About a corpo grande con grazie | About | presentazione | letteraria | 014 |
| aiuto | blocco «Please rotate your device» | telefono verticale | dice di ruotare | escludente | 015 |

## 11. Cosa serve al sistema (per sezione del catalogo)
- **Navigazione persistente (pillola)**: stati visti: riposo (categoria), hover su foto («View Project»), hover sulla pillola (selettore), progetto (nome + ×). Mancano: focus da tastiera (DIV), disabilitato.
- **Transizioni di pagina**: apertura progetto 999 ms, uscita 1284 ms (la risalita è più lunga dell'entrata) [M]. Cambio categoria 832 ms [M]. Colore di fondo che cambia in 5000 ms `cubic-bezier(0.215,0.61,0.355,1)` e overlay 500 ms lineare (da `valori`) [M].
- **Misure di tipo**: titolo 180 px/20 px, corsivo per i numeri, maiuscolo per le etichette. [M]
- **Dati di struttura**: 37 progetti in 4 categorie (9, 8, 6, 14) [L].
- Limite: `valori.js` dà `media` 0 su tutte le schermate di Ottografie, quindi la quota delle foto non è contata e i colori misurati sono solo quelli dell'interfaccia (avorio, quasi nero, nero); i colori delle foto si guardano nelle foto.

## 12. Immagini in movimento, 3D, video, suono
Nessun video, nessun audio, nessun canvas, nessun 3D [M: `video` 0, `canvas` 0]. Le foto sono servite da Storyblok con ridimensionamento (`/m/100x100/smart/filters:quality(50)` per le anteprime, [L]). Se non si caricano: non provato.

## 13. Inventario del movimento
Vedi `movimento.md`.

## 14. Copertura delle 21 dimensioni

| Dimensione | Esito | Prova |
|---|---|---|
| impaginazione | osservata: una scena a schermo intero, foto sparse a scarti verticali, titolo al centro | 002, 004 |
| navigazione | osservata: pillola, URL per categoria e progetto, ×, Indietro | 007, 008, 011 |
| avanzamento | parziale: numero totale tra parentesi; nessuna posizione né barra | 002 |
| colore | misurata | `valori/` |
| materiali | osservata: velo scuro con sfocatura assente (non sfocato), foto di fondo; nessuna ombra | 007 |
| forme | osservata: foto rettangolari, pillola, cerchi | 003, 011 |
| dimensioni | misurata: titolo 180 px, testo 14 px, pillola 289x68 al passaggio | valori |
| tipografia | misurata: Big Caslon + Suisse Int'l | valori |
| immagini | osservata: fotografia editoriale come contenuto e come interfaccia | tutte |
| movimento | osservata e misurata | `movimento.md` |
| interazione | osservata: hover con cursore personalizzato, frecce, clic; rotella e dito non provati | 003, 005 |
| risposta | osservata: ogni azione cambia scena; errore non provato | 004-012 |
| parole | osservata: due righe di testo di marca, crediti, About | 002, 012, 014 |
| persone | assente verificata: un solo registro, nessuna porta | tutte |
| dati | osservata: numero di progetti; nessun grafico | 002 |
| fiducia | osservata: clienti elencati in About, nessuna fonte | 014 |
| aiuto | assente verificata (nessun aiuto sui gesti; «Skip» e «View Project» soli) | 001, 003 |
| tecnologie | misurata: Nuxt, SSR, immagini Storyblok; nessuna libreria GSAP/Lenis globale (`window.gsap` false, `lenis` false [M]); il movimento è fatto con la libreria del sito (non identificata) | snapshot, valuta |
| accessibilita | parziale: movimento ridotto emulato → l'introduzione parte uguale (5,2 s); pillola e Skip non da tastiera; Esc non chiude; blocco verticale; `lang` en | `video/12`, valori |
| suono | assente verificata | DOM |
| prestazioni | non misurate; HTML con testo SSR ~47 600 caratteri; 85 immagini nel DOM della home | evaluate |

## 15. Peculiarità
1. **Una sola pillola che cambia funzione** secondo lo stato (categoria, selettore, «View Project», nome del progetto + ×). [F]
2. **Il titolo come ambiente**: il nome della categoria (180 px) resta fermo e le foto gli passano sopra; entrando in un progetto il titolo diventa intestazione. [F]
3. **Cursore a cerchio «+»** che si aggancia alla foto. [F]
4. **Indirizzo per ogni scena** pur essendo una scena fissa, così Indietro/ricarica/collegamento funzionano. [M]
5. **Blocco consapevole della verticale** del telefono con un messaggio («Please rotate your device»). Peculiarità da non copiare per il nostro pubblico, che arriva anche da telefono. [F]
6. **Introduzione di contatore + parola + foto**, ripetuta a ogni arrivo. [F]

## 16. Giudizio (`giudizio.md`, parti A-D)
**Problemi per gravità**
- *Bloccante (per il nostro caso)*: la pagina non si usa in verticale al telefono (foto 015) né su tablet in verticale.
- *Importante*: introduzione di ~6 s a ogni arrivo diretto, saltabile solo con un clic su un DIV senza ruolo né tastiera.
- *Importante*: comandi principali (pillola, ×, Skip) senza ruolo e fuori dalla tastiera; Esc non chiude; nessun nome per i lettori di schermo.
- *Importante*: lo scorrimento è virtuale; senza rotella o frecce non si procede; non ho potuto verificare il dito.
- *Minore*: in About la pillola copre il testo (foto 014).
- *Minore*: la risposta al primo clic su un progetto si perde se la pagina è ancora in transizione (provato una volta).

**A**: A1 «una galleria dove il nome della categoria è il paesaggio». A2 il titolo «Beauty» coperto dalle foto che salgono (foto 004). A3 che cos'è: sì (riga in alto + titoli); per chi: in parte; che cosa fare: in parte («View Project» solo al passaggio). A4 senza nome: sì, per carattere con grazie + pillola + foto sparse. A5 prodotto al lavoro: sì, le foto sono il prodotto.
**B**: B1 sì. B2 sì. B3 sì (poco testo). B4 sì per la struttura; la composizione dei fotogrammi è libera. B5 sì. B6 sì (sparsità e scarti). B7 sì. B8 sì. B9, B10 attraenti e in accordo: sì (avorio + quasi nero; i colori vengono dalla fotografia). B11 ruoli dei colori: in parte (il colore è nelle foto, l'interfaccia è neutra). B12 sì. B13 attuale: sì. B14 curata nei dettagli: in parte (pillola sul testo in About). B15 concetto: sì.
**C**: C1 sì (titolo + indirizzo). C2 prossima azione evidente: in parte (la foto è cliccabile solo se lo si scopre). C3 stati visibili: sì al mouse; non da tastiera. C4 invoglia: sì. C5 novità: sì (pillola mutevole + titolo ambiente). C6 convenzioni: in parte (URL, Indietro sì; scorrimento e Esc no). C7 criteri: struttura e navigazione alta (è la categoria vinta); contenuto selezionato; aspetto alto; funzionamento con difetti; innovazione media; esperienza alta per chi ha tempo.
**D**: D1 nei primi cinque secondi: contatore, parola, inizio dell'introduzione fotografica (`foglio-01-arrivo.jpg`). D2 risponde a freccia, mouse (cerchio, pillola), clic. D3 scopo: orientare (titolo, pillola), collegare scene (apertura progetto), mostrare (foto). D4 rimozione: senza la pillola mutevole si perde il sistema di navigazione; senza lo scorrimento a 2,3 s si perde solo morbidezza; senza il contatore si perde solo scena. D5 qualità: tutti i gesti hanno code lunghe (metà del cambiamento entro 233 ms su 2269 visibili nello scorrimento; 383 ms su 999 nell'apertura); ciò che c'era viene coperto/spostato più che dissolto (56-72%). D6 sì: il titolo che viene coperto dalle foto. D7 sì: serif a contrasto, foto e movimento lento dicono la stessa cosa. D8 entrata 999 ms, uscita 1284 ms: l'uscita è più lunga dell'entrata (contrario alla convenzione di uscite più brevi), con metà cambiamento a 683 ms. D9 mouse e tastiera: frecce e mouse sì; Tab non arriva ai comandi; dito non provato; telefono verticale escluso.

## 17. Unità U1-U12 di `categorie.md` §7 (computer e telefono)

| Unità | Osservato |
|---|---|
| U1 primo schermo | Computer: dopo ~6 s d'introduzione, «Beauty (09)» in 180 px con tre foto e la riga «OTTO VAN DEN TOORN ↗ IS A BEAUTY & FASHION PHOTOGRAPHER FROM THE NETHERLANDS.»; l'azione si scopre al passaggio sulla foto. Telefono verticale: solo «(Please rotate your device)» (foto 015); orizzontale: come il computer (foto 016). |
| U2 chi è | La riga in alto, il link ad About, clienti e due decenni di lavoro in About; limiti: nessuno. |
| U3 navigazione | Pillola con categoria/selettore, URL per categoria e progetto, × per uscire, Indietro del browser sì, Esc no; arrivo diretto su qualsiasi URL ripete l'introduzione; ricarica non provata a metà scena. |
| U4 percorso principale | Home → categoria → progetto → scena credits → ×. Nessun invio; contatti in About (email e telefono come testo). |
| U5 parte densa | About (testo corpo grande, indirizzi, storia in sezioni «§1 Story»); crediti dei progetti in colonna; nessun codice, tabella. |
| U6 comandi operativi | Pillola (stati: riposo, selettore, «View Project», progetto+×), cursore «+»; nessun copia/tab. Div senza ruolo, non da tastiera. |
| U7 movimento che spiega un processo | Non applicabile: il movimento è di scena; controllo: freccia/mouse; interruzione non provata; movimento ridotto: nessuna variante (introduzione identica). |
| U8 senza JS, testo grande, rete lenta | Senza JS: il testo c'è nell'HTML (47 600 caratteri, SSR Nuxt) ma non l'ho visto reso; testo grande/rete: non provati. |
| U9 parole | Solo etichette e crediti («for. / model. / styling. / category.»), «View Project», «Skip», «Please rotate your device»; nessun errore/avvertenza oltre al blocco. |
| U10 come dimostra | Clienti elencati («Nikkie, Esqualo, Talkies Magazine, Ibana, Rino & Pelle»), progetti con crediti; nessuna fonte esterna. |
| U11 lingue | Solo inglese, nessun hreflang, nessun selettore. |
| U12 sorgente | Titolo «Otto van den Toorn — Home»; og:*, twitter:card, canonical sì; JSON-LD no; robots/sitemap/llms rispondono 404 con la pagina del sito (`valori/u12-sorgente.json`). |
