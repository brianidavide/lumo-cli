# Scheda individuale: Suno Studio (ID campione 14)

Incarico 03-4, ruolo design-visual. Visita del 2026-12-13, Chrome MCP sul Chrome della skill (Chrome 158.0.8127.107, posto `lumo-visita-4`, schermo virtuale, audio presente; la macchina disegna in software, i tempi dei video sono anche suoi). Sigle: **[O]** osservato, **[M]** misurato, **[L]** letto nel DOM o nel sorgente, **[I]** interpretazione. File: `foto/`, `video/`, `valori/`, `movimento-*` (strisce di `movimento-visibile.mjs`).

## 1. Scheda
- Nome: Suno Studio. URL iniziale `https://suno.com/studio`, finale `https://suno.com/studio-welcome` (reindirizzamento). Categoria: 11 Best Use of AI.
- Strumento: Chrome MCP. Computer 1440x900x1 senza tocco, telefono 390x844x2 `mobile,touch` (il tocco emulato arriva come mouse). Accesso: nessun account creato. «Open Studio» apre una finestra di registrazione (foto `d-05`), che ho chiuso con Esc. «Try it now» è un collegamento a un indirizzo di pagamento (`/redirect?plan_key=premier&…checkout_source=splashPage`): non l'ho aperto.
- Non visto: il prodotto Studio vero (dietro l'account), le pagine «Pricing», «Resources»; il selettore di lingua del piè di pagina aperto; il banner dei cookie al telefono (il rifiuto fatto al computer è rimasto nel contesto); il video YouTube dei tutorial riprodotto; il suono (vedi §12); gesti solo-dito.

## 2. Premio
Webby Winner 2026, Best Use of AI; entrant Suno; motivazione individuale non disponibile (`ricerca/vincitori-C.md`). «View the work» porta a `suno.com`; la pagina che ho visitato (`/studio` → `/studio-welcome`) è quella indicata dal campione.

## 3. Chi lo usa e per fare cosa
[I] Chi fa musica e conosce già una stazione di lavoro audio digitale (DAW) o vuole passare dalla generazione di brani alla produzione controllata: la pagina vende «controllo» a chi teme che l'IA scelga al posto suo. Azione: aprire Studio (accesso) o passare all'abbonamento Premier.

## 4. Percorso, passo per passo
1. **Arrivo** (`d-01-primo-schermo.png`, `video/d-arrivo.mp4`): fondo quasi nero, testata con logo, due menù a tendina («Products», «Resources»), «Pricing», «Careers», «Log in» (contorno) e «Open Studio» (pieno chiaro); titolo serif condensato «Studio 2.0: / Be a control freak.» a 90 px; sottotitolo; pulsante «Try it now»; un video del programma, inclinato nello spazio, in una cornice arrotondata a sfondo bianco. In basso il banner cookie (tre pulsanti: Customize, Reject All, Accept All e un selettore lingua).
2. **Lingue nel banner** (`d-02`): l'elenco mostra sei lingue (Deutsch, American English, Español de España, Français, Nederlands, Português europeu); il resto dei 29 indirizzi per lingua del sorgente non si vede lì.
3. **Rifiuto cookie** (`d-03`, `video/d-cookie-rifiuta.mp4`): un clic su «Reject All» chiude il banner e la pagina prosegue.
4. **Scorrimento** (`video/d-scroll-pagina.mp4`, `video/fotogrammi-scroll/foglio-16.png`): «Made in Suno Studio» (carosello di copertine di brani con conteggio ascolti e «Remix»), tre blocchi video + testo alternati («Play it how you mean it.», «Plugins you can design yourself.», «Say the word, build your sound.»), «Let your work flow» (cinque schede video: Start from anywhere, Edit anything…, Automate…, Stem separation, Take your work with you), «Dive deeper» (sette tutorial), domande frequenti (dieci), chiusura «Be a control freak. Try Studio now.», piè di pagina.
5. **Menu Products** (`d-04`): pannello a tre colonne (elenco, scheda «V6», scheda «Suno Studio») sotto la testata; la pagina sotto si sfoca.
6. **Open Studio** (`d-05`): finestra «Ready to make music? Create an account to get started» con sei accessi (Google, Apple, telefono, Discord, Facebook, Microsoft). Non proseguito.
7. **FAQ** (`d-06`): ogni domanda è un elemento nativo apribile; la risposta si apre sotto; si chiude con Invio.
8. **Brani** (`d-07`): un clic sulla copertina fa partire un brano (il tasto diventa pausa).
9. **Telefono** (`m-01`, `m-02`): testata con burger a sinistra, «Log in», «Open Studio»; il menu è a tutto schermo con «Products» già aperto.

## 5. Come guida la persona
- [O] Due azioni sempre in testata (accedi, apri Studio) più «Try it now» nel corpo e a fine pagina: tre passaggi che portano a registrazione o pagamento; nessun percorso «prova senza account» osservato.
- [O] Orientamento: nessun indice né avanzamento; i blocchi sono titoli grandi, ognuno un tema. «Frequently asked questions» fa da indice delle obiezioni (dieci).
- [O] Spiegazione: titolo corto, una frase di testo, un video di 6-12 s che mostra il gesto («Plug in a MIDI controller…», «Say the word…»); a richiesta, la domanda aperta con un paragrafo di nove righe (`d-06`).
- [O] Risposta ai comandi: pulsanti a pillola con cambio di colore e di scala rapido (150 ms, curva `cubic-bezier(0.4,0,0.2,1)`), contorno del fuoco visibile (anello azzurro-viola sul pulsante dopo Esc, `foto/d-04`/strisce), carosello con frecce disabilitate quando non si può andare oltre (`Scroll left` disabled nel DOM).
- [O] Errori: nessuno incontrato (non si invia niente).

## 6. L'interfaccia al servizio del compito
- [M] Fondo `#101012` (89% dello schermo), testo `#f7f4ef` crema (88%), secondario `#c2c2c1`; il colore vero sta nei video (arancio, azzurro, giallo, magenta) e nelle copertine: la pagina è neutra e il prodotto è colorato. Nessun colore di accento nell'interfaccia (`valori/d-hero-valori.json`); la quota di media è del 31% nel primo schermo.
- [M] Caratteri: un serif condensato leggero (`Editorial New` 300, riportato da `valori.js` come `ui-serif`) a 90 px con spaziatura −1,8 px per i titoli (48/40 px al telefono); `Neue Montreal` 400/500/600 e `Neue Montreal Book` 400 per testo e comandi (14-20 px).
- [M] Forme: pulsanti a pillola alti 40 e 48 px (raggio 9999), pillole di 28 px dentro le copertine (conteggio, Remix), cornici dei video con raggio grande, bordi 1 px al 10% di bianco (`#ffffff1a`).
- [I] Lo scuro sta in secondo piano per far risaltare il colore dei video e delle copertine; il serif dà il tono di «strumento da artista» mentre il sans mantiene la leggibilità dei comandi.

## 7. Cosa insegna
- Chi deve mostrare un prodotto fatto di interfaccia: **video brevi e muti in loop dentro cornici arrotondate**, un gesto per video, accanto a una frase corta; partono solo quando si vedono (vedi movimento.md).
- Chi deve dichiarare un limite: la sezione **FAQ con dieci domande reali** (quanti scaricamenti, se contano nell'abbonamento, se i vecchi progetti si aprono) mette i limiti dentro la pagina.
- Chi deve mostrare «prova sociale» senza testimonial: **copertine di brani veri con ascolti e il tasto Remix**: la prova è il prodotto dei clienti, ascoltabile.
- Da **non** prendere: «Try it now» che porta a un pagamento senza dirlo; l'unico accesso al prodotto è un account; rifiuto dei cookie e lingue limitati a sei nell'interfaccia contro 29 indirizzi nel sorgente.

## 8. Il pubblico, con i livelli
[I, nessun dato] Il sito parla a un solo livello (chi conosce una DAW: «DAW», «stems», «MIDI», «sidechain compression», «convolution reverb» senza spiegazioni). Il livello più basso è raggiunto dai video e dalle FAQ («What is Suno Studio?»).

## 9. Esperienza e sensazioni
- Primi 5 secondi: scena scura e solenne, titolo grande, il programma che si muove. Ritmo: lento, cinematografico. Controllo: pieno (i video si fermano da soli quando si esce dallo schermo; le copertine si suonano con un clic).
- Tre aggettivi: professionale, cupo-elegante, orientato al mestiere. Tono: frasi corte e confidenti («Be a control freak.», «Say the word, build your sound.»).
- Perché serve: i musicisti che temono la generazione automatica vogliono vedere controllo e strumenti. A chi non fa musica dà poco accesso (gergo non spiegato).

## 10. Scheda degli elementi
| Famiglia | Elemento | Dove e quando | Cosa fa per la persona | Sensazione | Foto |
|---|---|---|---|---|---|
| tipografia | Titolo serif condensato leggero a 90 px | primo schermo | carattere di artigiano, contrasto con il sans dei comandi | elegante | `d-01` |
| immagine | Video del programma inclinato in cornice bianca | primo schermo | mostra il prodotto prima di spiegarlo | tecnica, lucida | `d-01` |
| struttura | Blocchi testo + video alternati a sinistra e a destra | scorrimento | un tema alla volta | ordinata | `video/fotogrammi-scroll/foglio-16.png` |
| gesto | Carosello a scorrimento con scatto (scroll-snap) e frecce | «Made in», «Let your work flow», «Dive deeper» | sfoglia i brani o i flussi | fluida | `d-07` |
| risposta | Copertina che suona con icona di pausa e conteggio ascolti | «Made in Suno Studio» | ascolta senza lasciare la pagina | immediata | `d-07` |
| navigazione | Pannello a tre colonne con anteprima di prodotto | «Products» | vede due prodotti prima di aprirli | ricca | `d-04` |
| navigazione | Menu a tutto schermo con sezione aperta | burger al telefono | tutte le voci in una volta | pulita | `m-02` |
| risposta | Finestra di accesso con sei metodi | «Open Studio» | porta all'account | ordinata, ma blocca | `d-05` |
| aiuto | Dieci domande con risposta lunga a richiesta | in fondo | scioglie dubbi su abbonamento e scaricamenti | esauriente | `d-06` |
| fiducia | Banner cookie con tre pulsanti di peso pari e scelta lingua | primo schermo | scelta consapevole | onesta | `d-01` |
| lingua | Selettore lingua dentro il banner e nel piè di pagina | banner, piè di pagina | cambia lingua | discreto | `d-02` |
| movimento | Video muti in loop che partono se visibili | blocchi | mostrano gesti d'uso | quieta | `video/d-scroll-pagina.mp4` |
| colore | Interfaccia monocromatica + colore nei media | ovunque | il prodotto è colorato, la pagina no | sobria | `d-01`..`d-07` |
| avanzamento | Assente | — | — | — | — |
| suono | Brani in anteprima sulle copertine | «Made in…» | provare il prodotto con l'orecchio | invitante (non verificata l'uscita audio) | `d-07` |
| accessibilità | Movimento ridotto: i video si fermano | tutta la pagina | non muove nulla a chi non vuole | rispettosa | `d-08` |

## 11. Cosa serve al sistema (catalogo)
Testata con voci a tendina e pannello (aperto, chiuso, fuoco dopo Esc); pulsanti a pillola (pieno, contorno; stati sopra e fuoco non misurati a parte); carosello con frecce disabilitate; copertine con stati (riposo, in riproduzione, passaggio del mouse mostra «Remix» e conteggio); finestre modali (cookie, accesso) chiudibili con Esc (accesso sì; banner non provato); elenco di domande apribili (nativo); menu telefono a tutto schermo; piè di pagina in colonne. Misure: `valori/`.

## 12. Immagini in movimento, 3D, video, suono
- **Video** [L]: nove `<video>` muti in loop (`muted`, `loop`, senza controlli): hero 12,6 s, MIDI 6,4 s, effetti 12 s, chat 5,8 s, flusso di lavoro 5,9/11,1/11 s e due non ancora caricati (`readyState` basso), tutti 1920x1080 o 1920x1920; **solo il primo gira all'arrivo; gli altri sono in pausa finché non entrano nello schermo** [O, `paused`: true fuori vista]. Con movimento ridotto il primo resta fermo [M: avanza 0 s in 1 s].
- **3D**: assente (la prospettiva è nel video).
- **Audio**: un elemento `<audio>` con file `.m4a` per brano; il clic su una copertina lo avvia (`paused:false`, volume 1, `currentTime` avanza). **La registrazione con `chrome.mjs suono` ha dato SILENZIO tre volte** (con e senza `--posto`), mentre il DOM dice che suonava: quindi il livello non è verificato; limite dell'uscita audio di questo posto, non del sito [non attribuito: non so quale dei due]. Ciò che si ascolta a orecchio resta al proprietario.
- Se i media non si caricano: restano le copertine statiche (le immagini sono presenti, `d-07`).

## 13. Inventario motion
Vedi `movimento.md`.

## 14. Copertura delle 21 dimensioni
1. **impaginazione** [O]: contenitore di 1200 px centrato (margini 120 a 1440), titoli a due colonne con video a destra e a sinistra alternati; sezioni da 570 px circa; telefono una colonna (scrollWidth 390; pagina alta 6603 px al computer e 6194 px al telefono).
2. **navigazione** [O]: testata fissa con sfocatura dello sfondo sotto, due tendine, due collegamenti, due pulsanti; telefono: burger a sinistra + menu a tutto schermo (`m-02`); piè di pagina a tre colonne più social.
3. **avanzamento** [O]: assente.
4. **colore** [M]: `valori/d-hero-valori.json`: fondo `#101012` 88,6%; testo `#f7f4ef` 88% del testo; secondario `#c2c2c1`; bordi `#ffffff1a`; un solo tema (scuro). Tema chiaro: non osservato (nessun interruttore visto).
5. **materiali** [O]: sfocatura dello sfondo dietro il pannello del menu (`d-04`) e sotto la testata (frammento sfocato in `d-08`); ombre assenti; i video portano riflessi e prospettiva; nessuna grana.
6. **forme** [M]: pillole 40/48/28 px, cornici video con raggio ampio (~24-32 px da foto), pulsanti freccia circolari del carosello.
7. **dimensioni** [M]: h1 90 px (48/40 al telefono), sottotitolo 20 px, testo comandi 14-17 px; pulsanti 40 e 48 px (il 48 è «Try it now»); copertine 228x311 px circa [dalle foto].
8. **tipografia** [M/L]: `Editorial New` 300 (display), `Neue Montreal` 400/500/600 e `Neue Montreal Book` 400; spaziatura stretta (−1,8 px sul display, −0,2 px sul testo Book); nessun maiuscolo continuo (eccetto titoli di brani).
9. **immagini** [O]: video del prodotto, copertine fotografiche e di arte generata; quota media 31% (computer) e 23% (telefono).
10. **movimento** [M]: `movimento.md`.
11. **interazione** [O]: clic su copertina per ascoltare, frecce e scroll-snap orizzontale, pannello a clic (non al passaggio), tastiera: Esc chiude pannello e finestra.
12. **risposta** [O]: banner che scompare; elementi sopra fuoco; elenco che si apre.
13. **parole** [O]: azioni «Try it now», «Open Studio», «Log in», «Remix»; titoli con verbo («Play it how you mean it.»).
14. **persone** [O]: nomi degli autori dei brani sotto le copertine, con avatar; non ci sono volti del team.
15. **dati** [O]: conteggi di ascolti sulle copertine (166K, 91K, 49K, 46K, 37K); nessun grafico.
16. **fiducia** [O]: brani veri con autore e ascolti; FAQ con limiti; banner cookie con rifiuto alla pari dell'accettazione; collegamento «Your Privacy Choices» nel piè di pagina; nessuna prova di sicurezza o fonte tecnica.
17. **aiuto** [O]: FAQ con dieci voci, «Dive deeper» con sette tutorial, collegamento alla guida di assistenza (`help.suno.com`).
18. **tecnologie** [L]: pagina server-rendered (SSR ≈ 6.100 caratteri di testo, 314 KB di HTML), Tailwind (classi `snap-x snap-mandatory`), video HTML5, audio HTML5, finestre `role=dialog`, `<details>/<summary>`; JSON-LD 2 blocchi.
19. **accessibilità** [O/L]: movimento ridotto rispettato dai video (fermi) e dalle animazioni (0 in corso), nessuna regola CSS `@media (prefers-reduced-motion)` nei fogli leggibili → è gestito da script; burger con nome «Open menu» e `aria-expanded`; elenco FAQ nativo; Esc chiude pannello, menu telefono e finestra di accesso; il banner cookie sposta il fuoco sul selettore lingua (non sul primo pulsante, `focused` nell'albero); contrasto: testo secondario `#c2c2c1` su `#101012` (alto, non misurato con strumento).
20. **suono** [O/L]: presente, a richiesta (brani), nessun suono automatico; uscita non verificata.
21. **prestazioni** [L]: 9 video da 6-12 s, di cui il primo parte subito e gli altri in pausa fuori vista (`#t=0.1` poster); peso totale non misurato.

## 15. Peculiarità
1. **Video muti, uno per gesto, che si fermano fuori vista**: la dimostrazione del prodotto è una raccolta di scene da 6-12 s, mai un unico film; il video si ferma da sé e con movimento ridotto non parte.
2. **Prova sociale ascoltabile**: copertine di brani degli utenti con ascolti, che suonano al clic sulla stessa pagina, con «Remix» come ponte verso il prodotto.
3. **Pannello del menu con anteprime di prodotto** (V6, Studio) e fondo sfocato.
4. **Serif condensato leggero su fondo quasi nero** per un prodotto software di musica (scelta di tono, contro il sans usuale).
5. **Banner cookie con scelta di lingua incorporata** e pulsanti di peso pari.

## 16. Lacune e blocchi
Nessun blocco anti-bot. Lacune: suono non verificato; banner al telefono; footer language aperto; l'interno di Studio (account); riproduzione dei video dei tutorial; tema chiaro; stati di fuoco e pressione dei pulsanti misurati a parte; rete lenta/senza JS (non provati, solo lettura del sorgente).

## 17. Le 12 unità (U1-U12)
- **U1**: [O] si capisce «un programma di produzione musicale dentro il browser»; l'azione principale «Try it now» sotto il titolo e «Open Studio» in alto a destra. Telefono: titolo, sottotitolo, «Try it now», video ritagliato (`m-01`).
- **U2**: [O] la testata porta solo il logo «SUNO»; «Studio 2.0» nel titolo; nessuna dichiarazione di autore/ufficialità nella pagina oltre al piè di pagina («© 2026 Suno, Inc.»). Limiti: nelle FAQ (download, abbonamento).
- **U3**: [O] testata fissa con tendine; ritorno «Suno logo» → `/home`; indietro e ricarica: la pagina riparte dall'alto o dal punto salvato (la ricarica ha riportato in basso nel test con movimento ridotto: `d-08`).
- **U4**: [O] home → «Try it now» (checkout non aperto) oppure «Open Studio» → registrazione; nessun errore incontrato.
- **U5**: [O] la parte più densa è la FAQ (paragrafi da 9 righe); nessun codice o tabella.
- **U6**: [O] pannello, carosello con frecce, copertine che suonano, elenco apribile, finestre; copia: non c'è.
- **U7**: [O] i video spiegano un gesto per volta; controllati dalla visibilità, non dalla persona; interrompibili solo scorrendo; con movimento ridotto fermi.
- **U8**: [L] l'HTML del server ha ≈ 6.100 caratteri di testo: senza JS si legge il testo e si vedono i titoli (le immagini/video non testate); testo grande e rete lenta non provati.
- **U9**: [O] titoli con verbo, pulsanti in due parole, nessun errore, piè di pagina con diciassette voci.
- **U10**: [O] copertine vere con ascolti; FAQ; collegamento alla guida di assistenza; note di rilascio nel piè di pagina; nessun codice.
- **U11**: [L/O] 29 lingue + `x-default` negli `hreflang` del sorgente, un indirizzo per lingua (`/es/studio-welcome`, `/fr/…`), `og:locale` en_US; nell'interfaccia il banner elenca 6 lingue e il piè di pagina ha un selettore «English» (non aperto); cosa resta cambiando lingua, testi lunghi e altri alfabeti: non provati.
- **U12**: [L, `curl` 13/12/2026, non è una visita] titolo «Suno Studio — Be a control freak»; description 71 caratteri; canonical `https://suno.com/studio-welcome`; `hreflang` 30 (29 lingue + x-default); Open Graph con immagine 1920x1080, alt, tipo; Twitter Card `summary_large_image` con `twitter:site`; JSON-LD 2 blocchi; `robots.txt` 200 (consente tutto tranne profili, `/login`, `/voice/`; 4 mappe del sito); `sitemap.xml` 200; `llms.txt` 200 da 11.816 byte (inizia con una descrizione del prodotto in prosa).

## 18. Scheda di giudizio (A-D)
**A. L'idea.** A1 «Un programma di produzione musicale in cui si decide tutto», detto con una frase imperativa. A2 Il programma inclinato che si muove nella cornice del primo schermo; la copertina che suona. A3 Cos'è: sì; per chi: sì (DAW, MIDI, stems); che fare: sì («Try it now»). A4 Coprendo il logo: in parte, si riconosce il serif condensato su nero con i video colorati, ma è un registro diffuso nel software creativo. A5 Il prodotto si vede al lavoro: sì, in video (nove scene).

**B. Estetica.** B1 sì. B2 sì: un solo registro. B3 sì: ogni schermata ha un solo oggetto. B4 sì. B5 in parte: l'impianto è classico; l'invenzione sta nei video. B6 sì: ritmo di blocchi alternati. B7 sì. B8 sì (i video). B9 sì: neutri + colore dei media. B10 sì. B11 in parte: l'interfaccia non ha un colore di ruolo (pulsante crema, contorno); i ruoli stanno nella forma. B12 sì. B13 sì. B14 in parte: sotto la testata un velo sfocato taglia i titoli a 80 px (`d-08`); al telefono il video del primo schermo è ritagliato su un dettaglio poco leggibile (`m-01`). B15 sì: «controllo» (titolo e video).

**C. Esperienza.** C1 sì. C2 sì. C3 sì: apertura, fuoco, riproduzione visibili. C4 sì. C5 in parte (copertine che suonano sulla pagina di prodotto). C6 sì (convenzioni: tendine, elenco, Esc). C7 contenuto: concreto; struttura e navigazione: chiara; aspetto: raffinato; funzionamento: stabile; interattività: copertine e carosello; innovazione: prova sociale ascoltabile e video per gesto; esperienza complessiva: coerente (criteri della categoria «Best Use of AI» non letti; inferenze nostre).

**D. Movimento.** D1 nei primi cinque secondi si muove il video del programma (loop di 12,6 s); il resto è fermo. D2 risponde: pannello (sfocatura e dissolvenza), carosello (scorrimento con scatto), FAQ (apertura immediata, chiusura animata), copertine. D3 scopo: mostrare il prodotto (video), orientare (pannello), rispondere (carosello). D4 rimozione: senza i video si perde il significato (il prodotto non si vede); senza il blur o il carosello morbido si perde bellezza. D5 qualità: pannello 150 ms a metà e 283 a nove decimi (apertura), carosello 466 ms visibili con metà a 200 (`movimento-d-carosello.txt`); FAQ: apertura in un fotogramma, chiusura 366 ms. D6 momento da ricordare: la copertina che suona. D7 stesso linguaggio: sì, movimento calmo e serif elegante. D8 entrata/uscita: il pannello entra con sfocatura e dissolvenza e **esce quasi come un taglio** (entro un fotogramma da 150 ms); il banner cookie esce rapidamente; le FAQ si aprono di scatto e si chiudono in 366 ms (inverso della convenzione). D9 input: tutto funziona a mouse e tastiera; al telefono burger e carosello; gesti solo-dito non osservati.

**E.** Non si applica.

## 19. File
`foto/` (10), `video/` (11 file + fotogrammi), `valori/` (5 misure + 2 snapshot), `movimento-*`, `movimento.md`, `osservazioni.json`.
