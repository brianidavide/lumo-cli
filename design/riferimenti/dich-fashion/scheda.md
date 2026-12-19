# Scheda: DICH™ Fashion (id `dich-fashion`)

Convenzioni: **[M]** misurato (file in `valori/`, `mov/` o dal runtime), **[V]** visto in una foto o in un video salvati, **[S]** letto dal sorgente o dal DOM, **[I]** interpretazione mia, **[N]** non osservato.

## 1. Scheda tecnica
- Nome: DICH™ Fashion, «A New Era of Futuristic Fashion». URL: https://dich-fashion.webflow.io/ (finale uguale; sottopagine visitate `/oraniths` e `/404`; `/anturax` solo vista nel menu, non aperta). Data: 2026-12-13.
- Strumento: Chrome MCP sul Chrome della skill (Google Chrome 158.0.8127.107, schermo virtuale, uscita audio presente), posto `lumo-visita-3`, pagina 300003. Computer 1440x900x1 con mouse e tastiera; telefono 390x844x2 con `mobile,touch` (il tocco emulato arriva alla pagina come mouse, `browser.md`). Nessun accesso o blocco anti-bot: la pagina si apre subito.
- **Limite dichiarato (M)**: in questo Chrome WebGL non si crea (`getContext('webgl2')` null, errore «BindToCurrentSequence failed», vedi `../bruno-simon/scheda.md`). Il sito usa Spline (runtime `@splinetool/runtime`) e three r134 per tre oggetti 3D: quelli del primo schermo non li ho visti. Nella sezione «collezioni» (y 900) c'è un grande disco nero vuoto dove va l'oggetto (`foto/d-03-collections-y900.png`, `foto/t-02-collections.jpeg`), nella sezione «mission» (y 1800-4950) l'area centrale resta vuota con tre tappe numerate .001 .002 .003 (`foto/d-05-mission-y3000.png`). **Non so se il disco nero e il vuoto siano il fallback voluto o un oggetto non reso**: le due letture sono possibili. Il canvas del piede della pagina (linee che formano DICH) è 2D e si vede.
- Fluidità: la macchina disegna con la grafica in questa configurazione; i tempi dei video sono anche della macchina (`browser.md`). Il video del gate dura 9,97 s.
- Suono: due registrazioni con `chrome.mjs suono` (6 s al piede della pagina con interruttore «ON», e 6 s dopo aver spento e riacceso) danno **SILENZIO** (-91 dB, `audio/d-footer.wav`, `audio/d-dopo-toggle-on.wav`). La pagina dichiara musica di fondo, suono al passaggio e al clic (tre mp3 su Dropbox, letti nel `performance` del browser). Non so se non partano per un blocco di Dropbox, per l'autoplay, o perché il suono parte solo a certi gesti. **Il suono non è stato ascoltato.**

## 2. Premio
Webby 2026, Best User Interface (Features & Design), Webby Winner. Criterio ufficiale: «Sites that set an industry standard of excellence for user interface design by creating a seamless experience for end users.» Motivazione individuale: non disponibile (`ricerca/vincitori-B.md`). Entrant: BL/S (Blacklead Studio); nel piede della pagina: «SITE BY: SERHII POLYVANYI, BL/S®», «AWWWARDS MASTERCLASS BY: NICCOLO MIRANDA». Il prodotto è un caso di studio/concept di una casa di moda immaginaria («2024-2045»), non un negozio: nessun carrello, nessun prezzo.

## 3. Chi lo usa e per fare cosa
[I] Chi guarda come è fatta un'interfaccia: designer, sviluppatori, giurie. Il compito dichiarato è «scoprire» le collezioni (Oraniths, Anturax). Nessun compito di acquisto o di informazione tecnica. Per il nostro progetto è il caso opposto del lettore che deve capire e fidarsi (T1, T2): qui conta l'atmosfera, e gli unici fatti sono nomi di collezioni e crediti.

## 4. Il percorso
1. **Gate (prima visita della sessione)**: fondo nero, anello con sfumato rosa-viola-pesca, al centro «‹‹‹ DISCOVER ›››»; due blocchetti di testo da terminale a sinistra e destra («C://SYSTEM_FILES … <ACCESS GRANTED>», «D://DATA_CORE … <FILE DECRYPTED>»); in basso «TURN UP THE VOLUME, BABY. THE FUTURE WON'T WAIT.» (`foto/d-01-arrivo.png`) [V]. Sull'albero di accessibilità: «100 %» e centinaia di lettere sparse (il contatore e lo scrambling del testo) prima del link «enter / DISCOVER».
2. **Clic su DISCOVER** → l'anello si rimpicciolisce, appare la home: cielo di nuvole rosa, titolo gigante «FUTURE MODE OF DICH» che scorre in orizzontale, «NEW ERA» in basso ai lati, pulsante DISCOVER al centro in basso (`mov/d-01-discover/tratto-1.jpg`, `foto/d-02-home-dopo-discover.png`) [V][M]. Questa porta non è più comparsa alle ricariche successive nella stessa sessione (desktop, telefono): la home si apre direttamente [V]. Causa (sessione, memoria locale) non verificata.
3. **Scorrimento** (pagina alta 7498 px al computer, 6074 al telefono, scorrimento morbido con Lenis 1.3.1 [S]): sei sezioni, ognuna con un proprio colore di fondo e un'etichetta nella tacca in alto che cambia (`DICH`, `DICH // COLLECTIONS`, `DICH // MISSION`, `DICH // PAST_DROP`, `DICH // GALLERY`, `DICH // BOTTOM`):
   - **Collezioni** (y 900): fondo pesca, disco nero 3D, «.01», testo «Radiant rebels of light…», pulsante DISCOVER, quattro figurini 01-04 (03 e 04 con nastro «COMING SOON») (`foto/d-03-collections-y900.png`).
   - **Mission** (y 1800-4950, 3150 px): fondo lilla, «OUR MISSION», testo «DICH stands as a beacon of creativity and bold solutions…», poi tre tappe .001 REVOLT, .002, .003 FUTURE ETERNITY con un indicatore a puntini che cambia forma (`d-04`, `d-05`, `d-06`).
   - **Past drop** (y 4950): fondo orchidea, titolo DROP, tre ritratti in dischi, nome «SIRIUS» e coordinate stellari (`d-07`).
   - **Gallery** (y 5698): fondo antracite, cinque figure su fila scorrevole, titolo ANTURAX e un interruttore a due posizioni (`d-08`).
   - **Piede** (y 6598): fondo nero, «INTO THE FUTURE», un campo di linee orizzontali che deformandosi disegna DICH, pulsante «SUBMIT_IDEA», crediti, «BACK TO TOP», «STUDY: 404 PAGE» (`d-09`).
4. **Menu** (in alto a destra «MENU», diventa «CLOSE»): tela nera con tre voci giganti, «00. INDEX», «CASE STUDY», «01. ORANITHS», «02. ANTURAX», e a ogni lato un figurino che cambia con la voce sotto il mouse; crediti in basso (`d-10`, `d-11`) [V].
5. **Sottopagina /oraniths** (arrivo diretto, senza gate): titolo ORANITHS, scheda tecnica da pannello di controllo («PLANET», «POPULATION: 1.2B», «TIME PERIOD: ETERNAL SUNSET», «STYLE: FUTURE-RETRO»), ritratto grande; a metà pagina due ritratti affiancati con titoli «V4.5.M» e «C3.1.N» (`d-13`, `d-14`). Tacca: «BACK TO INDEX».
6. **Pagina 404**: «ERROR // 404 // PAGE», «IT SEEMS YOU'VE WANDERED OFF THE BEATEN PATH / BUT FEAR NOT! / YOU CAN STAY, HERE AND ENJOY THE VIEW FROM THE CLOUDS», pulsante «GO TO DICH™» e una striscia «NOT FOUND PAGE» che scorre (`d-15`) [V].
Non percorsi: `/anturax` (aperto solo come anteprima nel menu), ritorno con il tasto indietro del browser (non provato), tastiera completa (solo Tab non provato), formulario «SUBMIT_IDEA» (non inviato: regola).

## 5. Come guida la persona
- Una azione per schermo: un pulsante DISCOVER nel punto più basso e centrale, la stessa forma ovunque (ottagono nero con l'ottagono giallo `›››`).
- Dove sono: l'etichetta nella tacca in alto («DICH // MISSION») e le coordinate nella tacca in basso («X.0940 // Y.0433») [V]. Le coordinate cambiano con la posizione del mouse (da .0940/.0433 a .0719/.0335 quando il mouse è sull'elenco del menu; `d-11`) [V]. Non c'è indicatore di quanto manca.
- Indietro: «BACK TO INDEX» nella tacca delle sottopagine, «BACK TO TOP» nel piede. L'indietro del browser: non provato.
- Come spiega: niente testo lungo; frasi corte in maiuscolo («SHIFT THE VISION / EVOLVE», «TOUCH THE VOID / TRANSCEND») e un testo di due righe per collezione. Nessuna spiegazione di come si usa il sito.
- Errori: pagina 404 con gioco di parole e un solo pulsante di ritorno.
- Attesa: il contatore «100 %» del gate; dopo il clic il primo cambiamento di schermo compare a 0,82 s dall'inizio della registrazione, l'anello è ancora visibile a 2,77 s e la home a 4,57 s (`mov/d-01-discover/tratto-1.jpg`; l'istante esatto del clic nella registrazione non è noto) [M].

## 6. L'interfaccia al servizio del compito
- **Cornice** (HUD): tutta la pagina è dentro una cornice nera fissa con angoli smussati, due tacche (in alto e in basso) che portano l'etichetta e le coordinate, comandi suono e menu negli angoli alti. Dice «sei dentro uno schermo di comando» e orienta (sezione corrente) senza dover aggiungere una barra [I].
- **Colore**: tre ruoli. Il fondo è un colore pieno per sezione, campionato dai pixel delle foto: pesca `#ffdfc4`, lilla `#cfb8ff`, orchidea `#e8a5f3`, antracite `#383534`, nero `#070707` [M, pixel]. Testo `#070707` sui fondi chiari e `#ffdfc4` sui scuri (quote 0,98-1 in `valori/`) [M]. Giallo limone (nel pulsante, nella voce attiva) e crema `#ffebb0`/`#ffffcc` per i testi nel menu e nei pulsanti [M, `valori/t-menu-aperto-valori.json`]. Le fotografie portano gli altri colori (arancio, rosso, azzurro).
- **Tipografia**: un carattere display proprietario in maiuscolo stretto e geometrico, mai sotto 142 px nei titoli (285 e 142 px al primo schermo) [M] con piccole etichette «G_021» attorno alle lettere come glifi di calibrazione [V]; Nbarchitektstd monospazio per i testi di sistema (10-13 px, spaziatura 0,31 px) [M]; Space Grotesk 300 per i paragrafi; Fkrastergrotesk Rounded e Drukwide 900 caricati [S].
- **Forme**: pulsante a ottagono smussato con la testa gialla, tacche smussate, dischi per ritratti e 3D, riquadri con angoli «a mirino» (quattro tacche) [V].
- **Movimento**: vedi `movimento.md`. Ogni spostamento sposta l'attenzione al centro, tranne il titolo che scorre.
- Cosa non fa per la persona: non dichiara che è un concept; non dà prezzi né contatti; i testi nel piede sono quasi tutti crediti.

## 7. Cosa insegna
- Chi deve far sentire a una persona «dove sono» in una pagina lunga potrebbe tenere una tacca fissa con il nome della sezione corrente e una coordinata che segue il mouse, come qui: orienta senza barra di avanzamento (`d-03` … `d-09`).
- Chi deve proporre un'azione sola potrebbe darle sempre la stessa forma e posizione, come il pulsante DISCOVER (stessa forma nel gate, nella home, nelle collezioni, nella 404 con testo diverso).
- Chi ha un prodotto fatto di testo in un terminale potrebbe attingere al **linguaggio dei blocchetti di console** (`C://SYSTEM_FILES … <ACCESS GRANTED>`, `<BODY {`, `STYLE#BOLD`) senza copiare l'estetica del sito: qui sono decorazione, per noi sarebbero contenuto reale (non è una cosa da prendere identica: [I]).
- **Non prendere**: il gate che nasconde la pagina dietro un pulsante (il nostro T1 vuole il contenuto subito); il titolo che scorre in orizzontale come unico titolo (non si legge intero nei primi cinque secondi); il testo in lettere sparse che l'albero di accessibilità vede come lettere isolate (vedi §14); la mancanza di tutti i riferimenti al movimento ridotto; il disco nero senza alternativa quando il 3D non parte.

## 8. Pubblico e livelli
Un solo registro, per chi sa già leggere un'interfaccia da fantascienza. Nessuna porta per chi è alla prima volta, nessuna spiegazione, nessun testo lungo. L'inglese è l'unica lingua.

## 9. Esperienza e sensazioni
- Primi cinque secondi: il gate nero ha un unico punto luminoso e una frase che chiede il volume; dopo il clic, un cielo rosa pieno e un titolo enorme che scorre [V].
- Ritmo: una sezione per schermata di scorrimento, con cambi di colore netti; controllo alla persona (nessun blocco automatico dell'avanzamento osservato).
- Tre aggettivi: **sognante, tecnico, ostentato** [I].
- Tono dei testi: slogan imperativi e frasi da fantascienza («TOUCH THE VOID», «TRANSCEND»); nessun fatto verificabile [V].
- A chi serve: giurie e persone che cercano ispirazione per un'interfaccia. A chi non è il suo pubblico (chi deve installare un programma) toglierebbe fiducia: non c'è una frase che dica che cosa sia.

## 10. Scheda degli elementi
| Famiglia | Elemento | Dove e quando | Cosa fa per la persona | Sensazione | Foto |
|---|---|---|---|---|---|
| struttura | cornice nera fissa con tacche | sempre | contiene tutto, porta etichetta e coordinate | schermo di comando | `d-02`, `d-03`, `d-09` |
| navigazione | etichetta della sezione nella tacca alta («DICH // MISSION») | scorrendo | dice dove sei | orientata, discreta | `d-04`, `d-07`, `d-08` |
| navigazione | coordinate X/Y in basso che seguono il mouse | sempre, desktop | segnale di vita, nessuna funzione | gioco | `d-10` vs `d-11` |
| navigazione | pulsante MENU / CLOSE in alto a destra | sempre | apre una tela con tre voci | netto | `d-10`, `t-03` |
| navigazione | voci del menu con figurino che cambia al passaggio | menu aperto, desktop | anticipa la destinazione | ricco | `d-10`, `d-11` |
| gesto | pulsante DISCOVER ottagonale, testo che scorre in verticale al passaggio | ovunque | invita al passo successivo | meccanico, soddisfacente | `d-12`, `mov/d-03-hover` |
| risposta | contatore «100 %» e anello che si restringe | gate | segnala il caricamento | cerimoniale | `d-01`, `mov/d-01-discover` |
| tipografia | titoli giganti con etichette «G_021» | tutte le sezioni | identità, gerarchia | futuristica | `d-02`, `d-04` |
| tipografia | testo che si ricompone da lettere sparse | titoli, link | effetto di arrivo | decifrazione | albero `fonte/a11y-footer.txt` |
| colore | fondo a tinta unita per sezione | scorrendo | separa le sezioni | morbido, pastello, poi notte | `d-03`…`d-09` |
| immagine | cielo di nuvole a tutto schermo | home, 404 | atmosfera | sognante | `d-02`, `d-15` |
| immagine | ritratti dentro dischi neri | past drop | mostra la collezione | iconico | `d-07` |
| immagine | fila di cinque figure scorrevole con interruttore S/→ | gallery | sfoglia | ordinata, teatrale | `d-08` |
| immagine | linee che formano DICH nel piede, reattive | piede | firma | ipnotica | `d-09`, `mov/d-02-menu` |
| dati | pannello «PLANET / POPULATION / DECLINATION» | /oraniths | scheda tecnica inventata | finta scienza | `d-13` |
| suono | interruttore ON/OFF con forma d'onda animata in alto a sinistra | sempre | accende il suono (non udito) | ludico | `d-01`…`d-15` |
| risposta | pagina 404 con testo giocoso e striscia che scorre | /404 | rimanda a casa | affettuosa | `d-15` |
| fiducia | crediti «SITE BY» e «AWWWARDS MASTERCLASS BY» | piede, menu | dichiara chi l'ha fatto | professionale | `d-09`, `d-10` |
| aiuto | nessuna | | | | |

## 11. Cosa serve al sistema
- **Navigazione**: tacca di sezione e coordinate (nostro: potrebbe essere «sezione corrente» in testata, informa U3).
- **Pulsante primario**: forma costante, stato di passaggio con testo che scorre in 183 ms (misura in `mov/d-03-hover/misure.json`), uno stato premuto non osservato, focus non osservato.
- **Menu**: apertura 883 ms visibili e chiusura 982 ms visibili con ritmi diversi (§13). Stati del menu: aperto, voce sotto il mouse; focus da tastiera non provato.
- **404**: testo, un solo pulsante di ritorno.
- **Misure per la base estetica**: `valori/` (6 stati, 3 al computer, 2 al telefono, più uno del gate al computer).
- Non visto: stati di errore dei moduli, stati vuoti, tabella, codice, lingue.

## 12. Immagini in movimento, 3D, video, suono
- Cielo di nuvole della home/404: immagine o video di fondo (l'albero dice `img` 183, nessun `<video>`: [S] 0 video, 3 canvas, 183 img). Non è stato verificato se le nuvole siano una sequenza di immagini o una singola foto con movimento di camera; la foto a tutto schermo cambia leggermente tra i fotogrammi del video del gate [V].
- 3D: tre oggetti Spline (uno nel primo schermo, uno nella mission, un campo di linee 2D nel piede). Controllo: nessuno osservato. Se non si caricano: vuoto o disco nero (§1).
- Lottie: sette animazioni JSON (preloader, onda del suono, cerchi, geometrie) [S].
- Suono: vedi §1; interruttore con onda; **non udito**.

## 13. Inventario del motion design
Vedi `movimento.md`.

## 14. Copertura delle 21 dimensioni
| Dimensione | Stato | Evidenza |
|---|---|---|
| impaginazione | O | sei sezioni a schermo intero in cornice fissa; telefono: stessa sequenza, 6074 px (`foto/t-02`), colonna unica |
| navigazione | O | MENU, voci con anteprima, tacche, BACK TO TOP/INDEX; indietro del browser non provato |
| avanzamento | O (assente) | nessun indicatore di quanto manca; solo l'etichetta di sezione |
| colore | O | pesca, lilla, orchidea, antracite, nero; giallo di accento (`valori/`, pixel) |
| materiali | O | puntini di griglia sul fondo (passo non misurato, circa 24 px a occhio), vetro nero della cornice, nastro «COMING SOON», linee incise nel piede [V] |
| forme | O | ottagoni smussati, dischi, riquadri a mirino |
| dimensioni | O | titoli 285 e 142 px, etichette 10-13 px (`valori/d-home-primo-schermo-valori.json`); pulsante 180x52 px (misurato nel runtime) |
| tipografia | O | un display proprietario, un monospazio, Space Grotesk |
| immagini | O | cielo, ritratti, figurini ritagliati su fondo trasparente, linee |
| movimento | O | vedi `movimento.md` |
| interazione | O (parziale) | clic, passaggio, scorrimento, menu; trascinamento della fila di figure non provato |
| risposta | O | passaggio sul pulsante, 404, gate con contatore; focus e premuto non provati |
| parole | O | slogan e testi da console, nessun fatto |
| persone | O (assente) | nessuna persona che guida; crediti dell'autore |
| dati | O | finti dati stellari («RIGHT: 06H 45M 08.9173S»), nessun dato reale |
| fiducia | O (limitata) | crediti e Awwwards Masterclass; nessuna fonte, nessun prezzo |
| aiuto | O (assente) | nessun aiuto, nessuna istruzione |
| tecnologie | O/S | Webflow, GSAP 3.13, ScrollTrigger, Lenis 1.3.1, SplitType, Spline, three r134, Lottie, Swiper 11, Unicorn Studio, jQuery |
| accessibilita | O/M | movimento ridotto **ignorato** (§13); albero di accessibilità con lettere isolate; nessun CSS `prefers-reduced-motion`; tastiera non provata |
| suono | S/N | tre mp3 dichiarati, SILENZIO nelle due registrazioni |
| prestazioni | parziale | 183 immagini, tre canvas; pagina carica con il contatore; nessuna traccia `performance` registrata |

## 14b. Unità U1-U12
- **U1** primo schermo: gate poi home, in entrambe l'azione sta al centro in basso (DISCOVER). Cosa si capisce: «moda futuristica» dal titolo; chi, per chi, che cosa fare: non detto oltre DISCOVER. [V]
- **U2** chi è: il testo «DICH stands as a beacon of creativity and bold solutions. We aim to craft fashion…» in «OUR MISSION»; «SITE BY» nel piede; non dichiara che è un concept.
- **U3** navigazione: testata minima (suono, logo, menu), menu a tela intera, tacche; link diretti a una sezione: `#section-collections`, `#section-index`; indietro del browser non provato.
- **U4** percorso principale: gate → home → collezioni → sottopagina; nessuna attesa dopo il gate; nessun errore possibile oltre la 404.
- **U5** parte più densa: pannello «PLANET» in `/oraniths` (testi a 10-13 px in monospazio), non denso né tecnico per davvero.
- **U6** comandi operativi: pulsante DISCOVER, interruttore suono, menu, interruttore S/→ nella gallery; stati: passaggio sì (183 ms), focus, premuto, disabilitato non provati.
- **U7** movimento che spiega un processo: la mission è un percorso in tre tappe numerate con indicatore a puntini (visto fermo, non registrato).
- **U8** senza JavaScript: non provato. Senza WebGL: vedi §1 (disco nero/vuoto). Testo grande: non provato. Rete lenta: non provata.
- **U9** parole: slogan imperativi; errori solo nella 404.
- **U10** dimostrazione: nessuna (crediti).
- **U11** lingue: `lang="en"`, nessun hreflang, nessun selettore [S].
- **U12** sorgente: title «DICH™ Fashion | A New Era of Futuristic Fashion»; meta description 217 caratteri; `og:title`, `og:description`, `og:image` (webp), `og:type website`, `twitter:card summary_large_image`; **assenti**: canonical, og:url, hreflang, JSON-LD; `robots.txt` 200; `sitemap.xml` e `llms.txt` 404 (pagina di errore Webflow) [S, M].

## 15. Peculiarità
1. **La cornice come interfaccia**: una scatola nera fissa con tacche funzionali (sezione e coordinate) che rende ogni sezione «dentro lo stesso schermo», invece di una testata.
2. **Un colore di fondo per sezione, con passaggio morbido** e fotografie ritagliate che stanno sul colore: la separazione fra le parti è il colore, non una linea.
3. **Il pulsante-ottagono**, stessa forma ovunque, con testo che scorre al passaggio.
4. **Il testo si ricompone da lettere casuali** quando entra (scrambling), anche nei link del menu.
5. **Coordinate del mouse** nella tacca in basso come segno di vita.
6. **La pagina 404** come momento d'autore.
7. **Menu a tela intera con anteprima della collezione** che cambia con la voce sotto il mouse.

## Lacune
Disco 3D e mission nel primo schermo (WebGL assente); suono; tastiera (Tab, focus visibile); trascinamento e interruttore della gallery; `/anturax`; indietro del browser; uscita del gate al telefono (non c'era); movimento della mission registrato; testo grande; senza JS; tracce di prestazioni.

---

# Seconda visita con WebGL (13/12/2026)

Ruolo design-visual, posto `lumo-webgl`, Chrome MCP. **WebGL verificato** (`webgl2` non nullo, ANGLE SwiftShader). Questa sezione **sostituisce la lettura «disco nero vuoto» della prima visita**: gli oggetti 3D di Spline ora si vedono e sono quattro canvas (1440x813, 505x505 e due ancora 1440x813) [M].
**⚠ LENTO**: 1,9 fps a 1440x813, **3,3 fps a 1024x576**, 3,8 fps a 390x844 (telefono) [M]. Ho lavorato a 1024x576 (dichiarato: non è la misura della prima visita, 1440x900, e le sezioni cadono a scorrimenti diversi). Il gate è comparso di nuovo perché la pagina è aperta in un contesto nuovo: la mancanza del gate alle ricariche della prima visita era dovuta alla memoria della sessione.
Le azioni sui comandi sono state fatte con eventi del mouse sintetici da `evaluate_script` (il `click` di Chrome MCP scade a 3 fps); lo scorrimento con `window.scrollTo` (Lenis lo segue).

## Che cosa si è visto che prima non c'era (foto `foto/w*.png`, video `video/w*.mp4`)
1. **Gate** (`foto/w01`, `w02`). Fondo nero; al centro un **anello a gradiente conico rosa-viola-pesca, fatto di decine di linee concentriche sottili** (disegnato nel canvas), dentro «‹‹‹ DISCOVER ›››» in giallo crema su nero; due blocchetti di console a sinistra e a destra; in basso «TURN UP THE VOLUME, BABY. THE FUTURE WON'T WAIT.»; croci agli angoli del riquadro centrale [V]. Il testo del DOM è un contatore «100 %» e centinaia di lettere sparse che si ricompongono (testo cifrato) [L].
2. **Hero 3D** (`foto/w03`, `w09`; telefono `w10`). Dopo il clic su DISCOVER: cielo di nuvole rosa e azzurro (fotografia), il titolo **«FUTURE MODE OF DICH» a lettere da 203 px** (carattere «T 012») che scorre in orizzontale **dietro** un **oggetto 3D di Spline: una figura umanoide in pelle arancio-rosata granulosa senza volto, con la testa sostituita da un anello, dentro l'anello un pianeta d'oro con un satellite nero, cristalli neri sparsi sulle spalle, due mani alzate**; sotto, un banco di nuvole 3D (`w10`, telefono); «NEW» e «ERA» in basso ai lati, il pulsante ottagonale «DISCOVER ›››» al centro in basso [V]. **La figura cambia posa con il mouse**: tra `w03` (mouse fermo) e `w09` (mouse mosso da sinistra a destra) le braccia e l'anello cambiano angolo, mentre le coordinate in basso passano da «X.0124 // Y.1367» a «X.0230 // Y.0300» [V, mouse sintetico].
3. **Collezioni** (`foto/w05`). Fondo pesca; in alto un **soffitto di nuvole 3D rosa che coprono la parte alta dello schermo** e dentro un **disco nero con un ritratto** (donna con occhiali arancio e fiori arancio) nel tondo di 360 px; a sinistra un blocco di «codice» («DARE_TO_DISRUPT», `<META CHARSET=…>`, `<BODY {`, `SERIE#BOLD`, `STYLE-DNA: FUTURE-PLAYFUL`); a destra «.01» a corpo grande e DISCOVER. Il **disco non è vuoto**: è una finestra tonda sull'oggetto/immagine; la prima visita lo vide nero perché senza WebGL [V].
4. **Mission** (`foto/w06`, `w07`, `w08`). Fondo lilla; **un grande masso nero granuloso (scultura 3D) con anelli rosa sottili che orbitano**, la cui posizione, rotazione e dimensione cambiano da `.001` («SUSTAINABLE», testo «We cracked the code of ancient Egyptian luxury…», masso a destra, grande) a `.003` (masso al centro, anello verticale, miniatura a puntini sul bordo) [V]. È l'«area centrale vuota» della prima visita.
5. **Past drop** (`foto/w08`, parte destra). Tre dischi con ritratti (immagini), «SIRIUS», coordinate stellari «RIGHT: 06H 45M 08.9173S / LEFT: −16° 42′ 58.017″» [V].
6. **Menu** (`video/w02`, foglio `video/mw02-menu/foglio.png`). Cliccando «MENU» una **tendina nera scende dall'alto** coprendo la home (il titolo e l'hero restano visibili in trasparenza in basso nel primo fotogramma); dentro: «00. INDEX», «CASE STUDY», «01. ORANITHS», «02. ANTURAX» al centro e due figurini in 3D/immagine ai lati (uno a destra con abito rosso e copricapo, uno a sinistra bianco-oro); la chiusura la riporta alla home [V]. Misure sul video a ~7 fps di disegno: tre tratti di 451-499 ms con metà del cambiamento fra 0 e 251 ms; **non so attribuirli** con certezza a entrata di una voce o alla tendina; tratto iniziale di 3,3 s con 87% dello schermo cambiato (include l'hero che scorre) [M, ⚠ LENTO].
7. **Telefono** (`foto/w10`, 390x844, 3,8 fps, `mobile,touch`). Il titolo si spezza su tre righe «FUTURE / MODE OF / DICH» a 22-23 px, la figura 3D occupa metà dello schermo, un **banco di nuvole 3D** copre il basso, il pulsante DISCOVER al centro in basso; l'interruttore del suono mostra «OFF» [V]. Il gate non è ricomparso alla ricarica.

## Suono
Registrazione di 6 s con `chrome.mjs suono --posto=lumo-webgl` sulla home del telefono: **SILENZIO** (-91 dB) [M]. Ripetuta la prova negativa della prima visita (anche lì silenzio): il suono non è confermato.

## Valori misurati (`valori/w-1024x576-hero-webgl.json`)
- Hero a 1024x576: fondo (DOM) `#ffdfc4`; testo `#070707` 99,9%; carattere **«T 012» 400 a 203 e 101 px** e Nbarchitektstd 7-13 px; la quota di canvas è l'86% dello schermo [M]. I colori del cielo, della figura e del masso sono immagini/3D: non misurati.
- Transizioni lette dal runtime: 1000 ms `cubic-bezier(0.2, 1, 0.3, 1)` su `color, text-shadow`; 300 ms `ease` su `transform, opacity`; 200 ms `ease` su `transform`; 1000 ms `ease` su `background`; animazione 350 ms `ease-out` (`transform`, `opacity`); continue: `opacity` 1670 ms e 900 ms `linear`; **40 000 ms `linear` su `transform`** (il titolo che scorre in orizzontale: un giro in 40 s) [M].

## Cosa insegna, adesso
- **Peculiarità confermate dal vivo**: (1) **il titolo che scorre dietro l'oggetto 3D**, così che l'oggetto sta «in» una frase e non sopra; (2) **l'oggetto che segue il puntatore e le coordinate X/Y in basso che lo dicono** (l'effetto è dichiarato come dato); (3) **un oggetto 3D diverso per sezione**, con finestre tonde sullo schermo; (4) **il masso che si trasforma con lo scorrimento**; (5) **la tendina con figurini** al posto di un elenco di voci.
- **Da non prendere**: il gate che nasconde la pagina dietro un anello; il titolo gigante che non si legge intero; il testo cifrato letto lettera per lettera dall'albero di accessibilità; nessun ripiego se Spline non parte.
- **Per LUMO**: l'idea che **una sola cornice nera con etichetta e coordinate** orienta una pagina a oggetti 3D; l'oggetto per sezione è meno utile a chi deve installare un programma da terminale.

## Esperienza e sensazioni (seconda visita)
Primi cinque secondi: un anello colorato su nero, poi un cielo rosa con una figura enorme e un titolo che le passa dietro: **sognante, ostentato, scultoreo**. A 3 fps il movimento è inservibile come sensazione.

## Lacune rimaste
- Fluidità vera, risposta del disco di collezioni al puntatore, `/oraniths` e `/anturax` con WebGL, la sezione Gallery con la fila di figure, il piede, la 404 (non rifatti); suono; tocco vero; movimento ridotto.
