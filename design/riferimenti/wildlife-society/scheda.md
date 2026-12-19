# Scheda: The Wildlife Society (ID campione 4)

Incarico 03-1, ruolo design-visual. Visita del 2026-12-13. Legenda: **[M]** misurato (`valori/`, `video/m-*`), **[F]** visto in foto o sequenza salvata, **[L]** letto (testo, sorgente), **[I]** interpretazione nostra.

## 1. Scheda tecnica della visita
- Nome: The Wildlife Society (TWS), associazione professionale di biologi della fauna (Stati Uniti). URL: https://wildlife.org/ (da `http://` con redirect). Agenzia: Chariot.
- Strumento: Chrome MCP sul Chrome della skill (Chrome 158.0.8127.107, schermo virtuale, audio presente, «scheda grafica» come stampa `chrome.mjs stato`). Posto `lumo-visita-1`, una scheda, chiusa a fine sito.
- Dispositivi: computer 1440x900 densità 1 (mouse, tastiera); telefono 390x844 densità 2 `mobile,touch` (tocco emulato che arriva come mouse); computer con `prefersReducedMotion: reduce`.
- Struttura tecnica [M]: sito WordPress con tema proprio, jQuery 3.7.1, Fancybox 3.5.7, plugin «interactive-hotspots», moduli HubSpot, CookieYes, Cleantalk; nessun GSAP (`window.gsap` falso); 2 `<video>` (`Earth-Outline-Video-Green-Cyan.webm`, autoplay, muto, in loop). Pagina alta 9486 px al computer, 9287 px al telefono. Il testo nell'HTML ricevuto senza JavaScript è di 5734 caratteri.
- Accesso: nessuna verifica anti-bot. Banner dei cookie (CookieYes) in basso a destra (computer) o a tutta larghezza in basso (telefono): **non l'ho accettato né rifiutato**, resta in tutte le foto e copre parte dello schermo.
- Non visto / lacune: senza JavaScript non reso (HTML con 5734 caratteri di testo, ma non visto); testo grande/zoom non provati; il passaggio fra pagine interne (News, Membership, Get Involved) non percorso: ho visitato solo la home, il menu e il pannello donazioni; ricerca (icona lente) non provata; form di donazione non inviato (non toccato oltre l'apertura); video del globo non osservato in riproduzione continua (a 0 s `paused: true` per entrambi i video nella lettura iniziale, con movimento ridotto il primo è risultato `paused: false`: lettura non affidabile); nessun suono registrato (i video sono muti e `muted` true [M]); movimento di scena della pagina intera guardato solo in `video/02` a 3 s di intervallo.

## 2. Premio
Webby 2026, «Best User Experience», People's Voice Winner (`ricerca/vincitori-A.md` §3). Criterio ufficiale: «Sites that offer the best user experience through innovative design, and useful functionality.» Motivazione individuale non disponibile. Nota: è la home di un'organizzazione, non un progetto di prodotto.

## 3. Chi lo usa e per fare cosa
Tre pubblici dichiarati dal sito [L: titolo dell'eroe]: professionisti della fauna, studenti, sostenitori. Compiti: leggere notizie, trovare un lavoro, certificarsi, iscriversi, donare. Interessa al nostro progetto per: navigazione con molte voci (mega menu), pannello di azione fisso (donazione), numeri come prova, tre pubblici in una home (famiglie di persone), cookie.

## 4. Il percorso, passo per passo
1. **Arrivo, computer** (`video/01-arrivo-desktop.mp4`, `foto/001-desktop-arrivo.png`): in alto barra bianca con logo (un gufo in un cerchio + «THE WILDLIFE SOCIETY») e cinque voci maiuscole (NEWS, WHAT WE DO, GET INVOLVED, MEMBERSHIP, ABOUT US) più una lente; titolo «Join Our Herd. Data-Driven Wildlife Conservation» in Cormorant, il corsivo «Join Our Herd.» e due righe tondo, **ogni riga su una striscia verde scuro** (un'evidenziazione a blocchi) sopra una foto di bisonti nella neve; sotto un paragrafo «Get centralized wildlife news, peer-reviewed journals, job listings and more **for wildlife professionals, students and wildlife advocates.**»; a destra una linguetta verticale «DONATE»; in basso a destra il banner dei cookie. Nell'arrivo: 216 ms di un salto (0,71-0,92 s) e 1499 ms in cui compaiono i blocchi del titolo (1,27-2,77 s, 16% dello schermo, metà entro 500 ms) [M].
2. **Menu: passaggio del mouse su «WHAT WE DO»** (`video/03-hover-menu-desktop.mp4`, `foto/002`): si apre un pannello scuro a tutta larghezza di 650 px con tre colonne (TWS Certifications, Wildlife Policy, See Our Impact; Professional Development, Wildlife Jobs, Leadership Institute…; Annual Conference, Publications + Journals…) e, sotto, una seconda riga con social, «BECOME A MEMBER», «CERTIFICATION DIRECTORY», «LOGIN», «DONATE» (in corallo). La voce attiva diventa ciano e sottolineata. Appare una × a destra [F]. Apertura 299 ms visibili [M].
3. **Chiusura del menu**: Esc non lo chiude [M]; la × lo chiude in 300 ms visibili (`video/04-menu-chiusura-esc-desktop.mp4`, `m-04-chiusura`) [M]. Se il menu si chiuda anche spostando il mouse fuori non l'ho provato.
4. **Linguetta «DONATE»** (`video/05-donate-pannello.mp4`, `foto/003`): clic → un pannello verde-grigio chiaro entra da destra in 299 ms (72% dei punti salta: è un bordo che passa): «DONATE», un interruttore «One Time | Monthly» (preselezionato «Monthly»), sei importi con casella ($10, $25, $50, $100, $500, $1,000) e «Other»; una × per chiudere. **Il banner dei cookie copre la parte bassa del pannello** (`foto/003`). Il pannello non ha preso il focus (activeElement `BODY`) [M]. Non ho inviato nulla.
5. **Scorrimento** (`video/02-scorrimento-desktop.mp4`, `video/foglio-02.jpg`, 33 s): dopo il bianco dell'eroe la pagina passa a verde foresta `#272e1d` per quasi tutto il resto: «STRENGTH IN NUMBERS» a lettere grandi (contorno) con un globo wireframe che gira (video) e quattro numeri in ciano; una foto aerea di un ponte faunistico dentro un cerchio che cresce fino a riempire lo schermo (`foto/004`); una citazione di Aldo Leopold («When we see land as a community to which we belong…»); notizie (una colonna con una grande + schede + lista di titoli, pulsante ciano «SEE + FILTER ALL NEWS»); due foto (giraffa e geco) che scorrono in orizzontale; «Development for Professionals & Students», «TWS Certification», «Policy Toolkit», «Publications & Journals» con pulsanti «LEARN MORE» a contorno ciano; «TWS MEMBERSHIP» come parola enorme sopra una foto aerea di un fiume; «The Leading Wildlife Management Association Since 1936» con cinque vantaggi e «JOIN OUR HERD» ciano; «Wildlife Conservation & Management Jobs»; convegno annuale a Des Moines; «There Is Strength in Numbers.»; footer con link, indirizzo (Nashville), social e un carosello di notizie [F].
6. **Numeri che si contano** (`video/07-contatori-desktop.mp4`): quando la sezione arriva in vista i quattro contatori salgono da 0 al valore finale (2 000 / 32 / 900 / 10 000…) in ~2,1 s in passi quasi uguali (100 → 233 → 399 → 550 … → 2 000 ogni 150 ms) [M]. **Con movimento ridotto i numeri compaiono già al valore finale** (2 000 / 32 / 900 al primo campione a 200 ms) [M].
7. **Tastiera**: il primo Tab entra nel banner dei cookie («Customize», «Reject All», «Allow All»), poi «Skip to content» (link presente [M: snapshot]), il logo, «NEWS»…; **non appare nessun anello di focus**: `outline: none`, `box-shadow: none`, nessuna sottolineatura sul link «News» focalizzato (`foto/006`) [M/F].
8. **Telefono** (`foto/007-mobile-arrivo.png`, `foto/008-mobile-menu-aperto.png`, `video/06-menu-mobile.mp4`): in alto logo, lente e hamburger; il titolo è su tre strisce verde scuro centrate; **il banner dei cookie occupa il 43% inferiore dello schermo** (da 956 a 1688 px su 1688) e nasconde la foto dei bisonti: sul primo schermo al telefono si vede solo nebbia bianca; il menu si apre in 300 ms come pannello scuro a tutto schermo con cinque voci grandi con chevron (accordion); anche qui il banner copre il fondo (la quinta voce «ABOUT US» è tagliata). La linguetta «DONATE» è a destra, verticale.

## 5. Come guida la persona
- **Quante cose chiede per schermata**: una nell'eroe (titolo + una frase + nulla di cliccabile oltre la nav). Mancano un pulsante principale nel primo schermo: l'azione è nella nav e nella linguetta «DONATE». [F]
- **Scelta principale**: non c'è un pulsante principale al primo schermo; «Join Our Herd» è il titolo e anche l'invito, ma non è un comando. Il comando «JOIN OUR HERD» ciano compare solo più in basso (`video/foglio-02.jpg`, sezione membership). [F]
- **Dove si è / quanto manca**: la nav fissa in alto cambia fondo (bianco → verde) con la sezione; nessuna evidenziazione della sezione corrente nella home; nessun indicatore di avanzamento. [F]
- **Indietro**: collegamenti normali. **Spiegare**: corto subito (una riga d'eroe + sottotitoli), lungo a richiesta (mega menu con tutte le sezioni, pulsanti «LEARN MORE»). [F]
- **Risposta a ogni azione**: la voce di menu diventa ciano e sottolineata, i pulsanti hanno `transition 300 ms ease` [M], il pannello donazioni entra da destra. [F/M]
- **Errore/vuoto**: non provati.
- **Attesa**: nessuna schermata di attesa; contenuti subito.

## 6. L'interfaccia al servizio del compito
- **Colore** [M]: verde foresta `#272e1d` (fondo di quasi tutta la home e testo sui bianchi), pergamena `#e8e8df` e `#dadacc` (testo sui verdi, pannelli), ciano elettrico `#00fbff` (numeri, pulsanti e voce attiva: il solo colore d'accento dell'interfaccia), corallo per «DONATE» nella barra secondaria (valore non misurato), bianco `#ffffff` solo nell'eroe. Il verde fa da «terra» e il ciano da «dati/azione». [I] Limite: la quota di «fondo» a primo schermo (verde 90%) conta il colore di fondo sotto le immagini e sotto il gradiente bianco dell'eroe: vale quanto si vede nelle foto.
- **Carattere** [M]: Cormorant (serif a contrasto, 64 px nell'eroe al computer, 30 px al telefono, **corsivo** nel «Join Our Herd.») per i titoli, DM Sans (14-26 px, pesi 300-800; 66 px peso 800 per i numeri) per testo, nav e pulsanti; maiuscolo per la nav e per i pulsanti (10% del testo).
- **Forma** [M]: pulsanti rettangolari con raggio 2 px e altezza 44 px, a contorno o pieni; pannelli e banner con angoli molto più arrotondati (~16-24 px, stima da foto); il cerchio di maschera dell'immagine a tutto schermo come unica forma grande.
- **Spazi**: margini larghi nell'eroe (testo a 105 px dal bordo), sezioni di 400-1400 px, molto vuoto verticale.
- **Movimento**: vedi `movimento.md`.

## 7. Cosa insegna e cosa no
- **Chi deve far arrivare pubblici diversi a cose diverse**: il mega menu a tre colonne con titoli e sotto-voci organizza 25 destinazioni in una sola apertura; la seconda riga ha le azioni (iscriviti, accedi, dona). Per T6 e T7: un indice della documentazione che si apre senza cambiare pagina.
- **Numeri come prova**: quattro cifre grandi in ciano con un'etichetta ognuna, che si contano all'ingresso e restano finali con movimento ridotto. Per T2/T10: cifre che arrivano subito al valore con `prefers-reduced-motion`.
- **Il passaggio bianco → verde con testo a blocchi evidenziati**: titolo in strisce piene che garantiscono il contrasto su una foto. Per un sito di strumenti il titolo a strisce garantisce la leggibilità su qualsiasi fondo.
- **Cosa non prendere**: il banner dei cookie che copre fino al 43% dello schermo al telefono e il fondo del pannello donazioni; l'assenza di focus visibile; Esc che non chiude il menu; il primo Tab nel banner cookie prima di «Skip to content»; 26 immagini su 32 senza testo alternativo [M]; un eroe senza pulsante.

## 8. Il pubblico, con i livelli
Tre porte dichiarate («wildlife professionals, students and wildlife advocates») ma una sola home; la differenza è nelle sezioni più in basso: sviluppo professionale e studenti, certificazione, policy toolkit, pubblicazioni, lavori, membership. Non ci sono livelli di dettaglio per chi ha poca dimestichezza, ma il linguaggio è semplice (frasi di 10-20 parole). [F]

## 9. Esperienza e sensazioni
- **Primi cinque secondi**: bianco pulito, un titolo a blocchi, una foto di bisonti nella neve; si capisce che è un'associazione e che c'è una mandria da unirsi.
- **Ritmo**: regolare, a sezioni; l'apertura bianca contrasta con il lungo verde.
- **Chi ha il controllo**: la persona; nessun movimento obbligatorio.
- **Con che sensazione si esce**: di serietà accogliente e un po' scientifica. [I]
- **Tre aggettivi**: istituzionale, caldo, ordinato. [I]
- **Tono dei testi**: diretto, con il gioco della «herd/mandria» («Join Our Herd»); numeri precisi; emoji nei cookie («🦩🦌🦎»).
- **Per chi non è il suo pubblico**: chi cerca una cosa precisa trova subito il menu; chi non conosce il tema vede un sito ben tenuto ma generico. [I]

## 10. Scheda degli elementi

| Famiglia | Elemento | Dove e quando | Cosa fa per la persona | Che sensazione dà | Foto |
|---|---|---|---|---|---|
| navigazione | barra in alto con cinque voci maiuscole e lente | sempre, fissa; cambia fondo con la sezione | accesso a tutto | stabile | 001, 004 |
| navigazione | mega menu a tre colonne + riga di azioni | al passaggio sulle voci, desktop | mostra tutte le destinazioni insieme | ricco, ordinato | 002 |
| navigazione | menu a tutto schermo con chevron per voce | telefono, hamburger | sezioni a fisarmonica | semplice | 008 |
| gesto | linguetta verticale «DONATE» → pannello a destra | sempre, bordo destro | donazione senza cambiare pagina | discreta ma presente | 001, 003 |
| forma | pulsanti rettangolari raggio 2 px, contorno o pieni, maiuscoli | ovunque | azioni | formali | 001, foto-02 |
| tipografia | titolo Cormorant con strisce piene | eroe | leggibile su foto | distintivo | 001 |
| dati | quattro numeri grandi ciano con etichetta, che si contano | sezione «Strength in Numbers» | prova di dimensioni | sicura | foglio-02, 004 |
| immagine | globo wireframe (video in loop) | dietro ai numeri | tema globale | tecnico | foglio-02 |
| immagine | foto aerea in un cerchio che cresce fino a tutto schermo | dopo i numeri | transizione, impatto | cinematografica | 004 |
| immagine | foto a scorrimento orizzontale (giraffa, geco) | sezione sviluppo | colore e vita | gioiosa | foglio-02 |
| testo | citazione di Aldo Leopold | a metà pagina | valori | letteraria | foglio-02 |
| struttura | notizie: una grande + schede + lista | sezione blog | ultime notizie | da quotidiano | foglio-02 |
| fiducia | «Leading Wildlife Management Association Since 1936», cinque vantaggi dell'iscrizione | membership | perché iscriversi | affidabile | foglio-02 |
| aiuto | «Skip to content» | all'inizio del DOM | salto al contenuto | invisibile | snapshot |
| risposta | banner cookie con «Reject All» al primo livello e «Allow All» come unico pulsante pieno | in basso, fisso | consenso | invadente | 001, 007 |
| avanzamento | nessuno | | | | |

## 11. Cosa serve al sistema (per sezione del catalogo)
- **Navigazione a mega menu**: stati: riposo, voce attiva ciano e sottolineata, pannello aperto 299 ms, chiuso con × 300 ms; mancano: focus da tastiera (nessun anello), Esc, apertura con la tastiera.
- **Pannello laterale**: 299 ms in ingresso da destra; mancano chiusura registrata e focus dentro.
- **Contatori animati**: ~2,1 s lineari, con valore finale immediato con movimento ridotto.
- **Pulsanti**: raggio 2 px, 44 px, transizione 300 ms `ease` su colore/sfondo/ombra/opacità/trasformazione [M].
- **Colori**: `#272e1d`, `#e8e8df`, `#dadacc`, `#00fbff`, `#433f3a`; **tipo**: Cormorant 64/30 px, DM Sans 14-26 px, 66 px/800 per i numeri.
- **Cookie**: banner con tre pulsanti: «Customize» e «Reject All» a contorno, «Allow All» pieno (l'accettazione è l'unico pulsante pieno).

## 12. Immagini in movimento, 3D, video, suono
Due video muti in loop (globo wireframe, `webm`); nessun suono [M: `muted` true]. A cosa servono: tema grafico dei numeri, non portano informazione. Controllo: nessun pulsante di pausa visibile [F]. Se non si caricano: non provato. Il movimento del globo non è stato misurato.

## 13. Inventario del movimento
Vedi `movimento.md`.

## 14. Copertura delle 21 dimensioni

| Dimensione | Esito | Prova |
|---|---|---|
| impaginazione | osservata: sezioni a tutta larghezza, colonne 2-3, molto spazio verticale | foglio-02 |
| navigazione | osservata: nav fissa, mega menu, hamburger, linguetta donate, skip link | 001, 002, 008 |
| avanzamento | assente verificata | foglio-02 |
| colore | misurata | `valori/` |
| materiali | osservata: gradiente bianco dell'eroe, fondi pieni, pannelli arrotondati, nessuna ombra marcata (lieve sotto il banner) | 001, 003 |
| forme | misurata: pulsanti 2 px, cerchio di maschera, pannelli grandi | valori |
| dimensioni | misurata: titolo 64/30 px, pulsanti 44 px, numeri 66 px | valori |
| tipografia | misurata: Cormorant + DM Sans | valori |
| immagini | osservata: fotografia di fauna e paesaggio, aerea, a cerchio, video globo | foglio-02 |
| movimento | osservata e misurata | `movimento.md` |
| interazione | osservata: hover menu, clic linguetta, tastiera (focus invisibile), contatori | 002-006 |
| risposta | osservata: voce attiva, pannello; errori non provati | 002, 003 |
| parole | osservata: «Join Our Herd», frasi brevi | 001 |
| persone | parziale: tre pubblici dichiarati nell'eroe, una sola home | 001 |
| dati | osservata: quattro numeri con etichetta, contati | 004, `video/07` |
| fiducia | osservata: dal 1936, 2 000+ professionisti, 10 000+ membri in 49 paesi (testo del sito, non verificato) | foglio-02 |
| aiuto | parziale: skip link; nessun testo di aiuto | snapshot |
| tecnologie | misurata: WordPress, jQuery, Fancybox, HubSpot, CookieYes, Cleantalk, video webm | evaluate |
| accessibilita | parziale: skip link, h1 unico, movimento ridotto rispettato dai contatori; focus invisibile; Esc non chiude; 26/32 immagini senza alt; banner cookie davanti allo skip link | `foto/006`, `u12` |
| suono | assente verificata (video muti) | DOM |
| prestazioni | non misurate | |

## 15. Peculiarità
1. **Titolo a strisce piene** che segue le righe del testo (blocchi verdi sull'eroe bianco/foto). [F]
2. **Foto aerea in un cerchio che cresce fino a coprire lo schermo** come passaggio fra sezioni. [F]
3. **Mega menu con seconda riga di azioni** (iscriviti, accedi, dona, social). [F]
4. **Linguetta «DONATE» a destra che apre un pannello laterale** con scelta ricorrenza/importo senza lasciare la pagina. [F/M]
5. **Contatori a vista che salgono linearmente e saltano al valore con movimento ridotto**. [M]
6. **Banner cookie con emoji e tono di marca** («Cookies help our wildlife cause. 🦩🦌🦎»), con «Reject All» al primo livello (l'accettazione resta l'unico pulsante pieno) ma invadente. [F]
7. Difetti da non copiare: focus invisibile, Esc, alt mancanti, banner che copre il 43% al telefono e la parte bassa del pannello, eroe senza comando.

## 16. Giudizio (`giudizio.md`, parti A-D)
**Problemi, per gravità**
- *Importante*: nessun anello di focus visibile (nav, pulsanti), Esc non chiude il menu, il banner cookie è il primo punto di Tab, 26 immagini su 32 senza alt; il pannello donazioni non prende il focus.
- *Importante*: al telefono il banner dei cookie occupa il 43% del primo schermo e nasconde l'immagine dell'eroe (`foto/007`); il menu a tutto schermo ha l'ultima voce coperta (`foto/008`).
- *Minore*: il primo schermo non ha un comando primario (l'azione vive nella nav e nella linguetta).
- *Minore*: il pannello donazioni è parzialmente coperto dal banner (`foto/003`).

**A**: A1 «l'associazione dei professionisti della fauna: unisciti alla mandria, i dati lo provano». A2 il cerchio con il ponte faunistico che cresce a tutto schermo (`foto/004`). A3 che cos'è: sì; per chi: sì (nominato nell'eroe); che cosa fare: in parte (nessun pulsante). A4 senza nome: in parte (serif a contrasto + verde + ciano; gufo nel logo). A5 prodotto al lavoro: sì, con numeri e notizie vive.
**B**: B1 in parte (la home è lunga, ma ogni sezione si legge). B2 sì. B3 non fitta: sì. B4 sì. B5 inventiva: media (cerchio, numeri contati). B6 ritmo: sì. B7 sì. B8 viva: sì. B9, B10 sì (verde, pergamena, ciano). B11 ruoli: sì (ciano = numeri/azione/attivo). B12 professionale: sì. B13 attuale: sì. B14 curata: in parte (banner sul pannello, voce tagliata al telefono). B15 concetto: sì (mandria).
**C**: C1 sì. C2 in parte. C3 stati: sì al mouse; non da tastiera. C4 invoglia: sì. C5 novità: media. C6 convenzioni: sì (nav, mega menu, hamburger). C7 criteri: contenuto ricco; navigazione solida; aspetto curato; funzionamento buono; interattività media; innovazione media; esperienza alta per chi cerca il suo percorso.
**D**: D1 nei primi cinque secondi: compaiono i blocchi del titolo (1499 ms) e nient'altro (il video è sotto). D2 risponde a hover (menu 299 ms), clic (pannello 299 ms), scorrimento (cerchio, contatori). D3 scopo: orientare (voce ciano), collegare (menu e pannello), mostrare (contatori e cerchio). D4 rimozione: senza i contatori si perde la sensazione di crescita ma non il dato; senza il cerchio solo bellezza. D5 qualità: ingressi e uscite di ~300 ms simmetrici (menu 299/300 ms); contatori lineari ~2,1 s. D6 sì: il cerchio. D7 sì: serif in corsivo, rettangoli a 2 px e ciano parlano la stessa lingua sobria. D8 entrata e uscita: il menu apre in 299 ms e chiude in 300 ms: l'uscita non è più corta (nessuna asimmetria). D9 mouse e tastiera: il mega menu si apre solo con il mouse (non provata l'apertura con Tab/Invio); Esc non lo chiude; nessun focus visibile; il dito non provato.

## 17. Unità U1-U12 di `categorie.md` §7 (computer e telefono)

| Unità | Osservato |
|---|---|
| U1 primo schermo | Computer: «Join Our Herd. Data-Driven Wildlife Conservation», una frase («centralized wildlife news, peer-reviewed journals, job listings… for wildlife professionals, students and wildlife advocates»), nav; si capisce cos'è e per chi; nessun comando primario. Telefono: il banner cookie copre il 43% e l'immagine (foto 007). |
| U2 chi è | Logo e nome; «The Leading Wildlife Management Association Since 1936»; Nashville nel piè; limiti: nessuno. |
| U3 navigazione | Nav fissa a cinque voci, mega menu, hamburger con fisarmonica, linguetta donazioni, skip link; indietro/ricarica/deep link non provati. |
| U4 percorso principale | Donazione: linguetta → pannello (One Time/Monthly + importi); fermato all'apertura. Iscrizione («JOIN OUR HERD») non aperta. |
| U5 parte densa | Non percorsa (pagine interne non aperte); in home: elenco dei cinque vantaggi, notizie, pubblicazioni. |
| U6 comandi operativi | Voci di menu (stati: riposo, attiva ciano e sottolineata), pulsanti 2 px 44 px (a contorno o pieni), interruttore One Time/Monthly, importi con casella, hamburger con accordion. Focus visibile: assente. |
| U7 movimento che spiega | Contatori che salgono (valore finale subito con movimento ridotto); cerchio che cresce; nessun processo da spiegare. |
| U8 senza JS, testo grande, rete lenta | Senza JS: HTML con 5734 caratteri di testo, non reso e non guardato; testo grande/rete: non provati. |
| U9 parole | «Join Our Herd», «STRENGTH IN NUMBERS», «LEARN MORE», «DONATE», cookie con emoji; errori non provati; piè con indirizzo e social. |
| U10 come dimostra | Quattro cifre (2 000+, 32, 900+, 10 000+, 220), «since 1936», citazione di Aldo Leopold; nessuna fonte per le cifre. |
| U11 lingue | Solo en-US, nessun hreflang. |
| U12 sorgente | Titolo «Home - The Wildlife Society»; og:*, twitter:card, canonical, JSON-LD Organization; nessuna meta description; robots.txt e sitemap sì, llms no; 26/32 immagini senza alt. |
