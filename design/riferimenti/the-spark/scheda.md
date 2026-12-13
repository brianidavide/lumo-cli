# Scheda: The Spark (The Digital Panda), campione n. 8

Visita del 13/12/2026, ruolo design-visual, posto `lumo-visita-2`. **[V]** visto in foto/video, **[M]** misurato, **[L]** letto (DOM, console, sorgente scaricato con curl),
**[I]** interpretazione mia.

## 0. Avviso (da leggere prima)
**Il Chrome del posto non ha WebGL** (`getContext('webgl2')` = `false`; console: «[cgl_context] NO_WEBGL sorry, could not initialize WebGL», «made with https://cables.gl»).
The Spark è un'esperienza a scorrimento costruita con cables.gl su canvas WebGL («glcanvas»). Ho visto: la schermata d'ingresso, l'avvio del capitolo 01
con il suo cruscotto, e nient'altro. **Non sono riuscito a far avanzare il racconto**: PageDown, ArrowDown e rotellina sintetica non hanno cambiato lo schermo.
Nessun mezzo di Chrome MCP produce una rotellina vera (`browser.md`), e i fotogrammi 3D non si vedono senza WebGL. Quindi la visita copre l'ingresso, il gesto «tieni premuto» (sintetico) e il
telefono; il resto del racconto è **non osservato**.

## 1. Scheda
- Nome: The Spark by The Digital Panda. Indirizzo: https://spark.thedigitalpanda.com/ (arrivo e fine uguali). Webflow + cables.gl (`patch.gz.js` da cloudfront), GSAP 3.15 con SplitText e TextPlugin,
  jQuery, PostHog (analisi) [L].
- Categoria: 5 Best Use of Animation or Motion Graphics (People's Voice); nel catalogo anche come Honoree in Best Visual Design - Aesthetic (`ricerca/vincitori-A.md`).
- Strumento: Chrome MCP, computer 1440x900x1 senza tocco (anche 1024x768 e 768x1024, non conclusivi), telefono 390x844x1 `mobile,touch`.
- **Non visto**: i capitoli oltre il primo, il suono (nessun suono ascoltato: `SOUND ON/OFF` presente; non registrato con `chrome.mjs suono`), la fine del racconto, la scena 3D, lo scorrimento vero, le interruzioni.

## 2. Premio
- People's Voice 2026, Best Use of Animation or Motion Graphics. Motivazione individuale non disponibile. Criterio: «Sites that integrate animation or motion graphics in a seamless, superior way that enhances the user experience. Only animation and motion graphics judged» [L, catalogo].
  Il premio non è verificabile con questa visita, perché il movimento premiato (racconto a scorrimento) non è stato visto.
- Description della pagina: «From a cold, creative-less city, a small idea emerges, growing louder and louder: The Spark.» [L].

## 3. Chi lo usa e per fare cosa
Chi guarda un'esperienza di narrazione di un'agenzia (non un prodotto): la pagina dice di essere «a sophisticated online scrolling experience» e raccomanda «a minimum of a laptop and headphones» [L, V]. Per LUMO: T3 (mostrare nel tempo), T7 (dire dove si è),
T8/T1 (ripiego per chi non può), come caso di **esclusione dichiarata dei piccoli schermi**.

## 4. Il percorso, passo per passo
1. **Ingresso, computer** (`foto/001`, `video/01-arrivo-desktop.mp4`). Fondo nero con grana mobile e croci di allineamento, in alto a sinistra «SYS DOWNLOADING DATA PACKAGE...», in alto a destra «SOUND /// [ON|OFF]»,
   al centro un blocco di tre righe su fondo bianco («This is a sophisticated online scrolling experience, Exploring the limits of what's possible in web-based storytelling. To fully appreciate it, we recommend a minimum of a laptop and headphones.»),
   in basso al centro «PRESS & HOLD TO START» tra due mirini con tacche, in basso a destra «PROPERTY OF: TDP CORPORTATION / NEURAL COMMUNICATION SYSTEMS» (con la grafia «CORPORTATION») [V].
   Le righe si compongono carattere per carattere (SplitText/TextPlugin): 3217 ms visibili, metà entro 1608 ms, nove decimi entro 2885 ms nel video di arrivo [M, `video/m01-arrivo/tratto-2.jpg`].
2. **Tieni premuto** (`foto/002`, `video/02-tieni-premuto-desktop.mp4`). Con un gesto **sintetico** (pointerdown/mousedown sull'elemento `.intro__cta` per 4 s, poi rilascio; Chrome MCP non ha un gesto «tieni premuto» reale) l'ingresso
   si dissolve e compare il capitolo 01: una foto di nuvole viola e blu a tutto schermo, un riquadro «CHAPTER // 01» in alto a sinistra, una riga di tacche in alto con un indicatore, un elenco di stato a destra («SIGNAL: NORMAL, CODE: ******, ENCRYPTION: QUANTUM-PHASE, CLEARANCE: LEVEL-1, ACCESS: GRANTED, NODES: SYNCRONIZED, BANDWIDTH: ALLOCATED»), un registro in basso a sinistra
   («NEURAL NETWORK INITIALIZED, MAINFRAME CONNECTION ESTABLISHED, …») e «AI SCANNING...» [V]. La transizione dura 4241 ms visibili, metà a 2334 ms (con il gesto sintetico di 4 s dentro), poi un tratto di 1699 ms e uno di 5217 ms [M, `video/m-02-hold`].
   **Non so se un tocco vero a lungo ottenga lo stesso**; non so se la pagina attende il pacchetto («DOWNLOADING DATA PACKAGE...» resta nel DOM).
3. **Scorrimento** (`foto/003`, `foto/004`, `video/03`, `video/04`). PageDown ×2 e ArrowDown, poi 30 eventi `wheel` sintetici da 120 px: lo schermo non cambia (nessun tratto visibile) e `scrollY` resta 0 (html e body `overflow: hidden`, altezza documento 900 px) [M]. Il racconto a scorrimento non è stato avviato; blocco dichiarato.
4. **Telefono** (`foto/005-telefono-arrivo.png`). Nessuna esperienza: un blocco «OH SNAP! THIS BROWSER WINDOW IS TOO SMALL FOR SUCH A FUN EXPERIENCE. PLEASE MOVE TO A LARGER SCREEN TO BE ABLE TO ENJOY IT AS MUCH AS WE THINK YOU WILL.» su fondo nero con grana, e in basso la targa
   «PROPERTY OF: TDP CORPORTATION…» [V]. Il testo dell'ingresso resta nel DOM sotto. Il sito **esclude i telefoni** a 390 px. La soglia non è stata individuata: a 1024x768 e 768x1024 le mie letture non hanno trovato né il messaggio né l'invito (stato non conclusivo, senza ricaricare).

## 5. Come guida la persona
- Quante cose chiede: una sola azione al centro (tenere premuto) con il suo mirino, più il comando del suono [V].
- Dove sono / quanto manca: un riquadro «CHAPTER // 01» e una riga di tacche con un indicatore in alto (come il righello di un orologio) [V]; non so come avanzano. Le animazioni `indicator` di 4500 ms `linear` infinite al telefono e al computer sono animazioni lette dal runtime [M].
- Come spiega: l'ingresso dichiara in anticipo cosa sia («a sophisticated online scrolling experience») e cosa serve (laptop, cuffie); poi nessuna spiegazione: il cruscotto di linee di stato fa da ambientazione.
- Risposta alle azioni: il tenere premuto ha un esito, ma l'indicatore di avanzamento della pressione non l'ho visto in una foto (video: sfuma in 4,2 s).
- Se si sbaglia / non si può: lo schermo piccolo viene respinto con una frase scherzosa e nessuna alternativa (nessun testo del racconto) [V].
- Attesa: «DOWNLOADING DATA PACKAGE...» come titolo di caricamento e stato permanente a ingresso fermo; l'avanzamento non è mostrato.

## 6. L'interfaccia al servizio del compito
- Nero con grana animata, bianco per testo e linee, nessun colore proprio nei comandi; le immagini (cielo viola-blu del capitolo 01) portano il colore [V]. `valori.js` non misura il fondo del canvas (fondo `#ffffff` letto per il capitolo è un errore del DOM sotto il canvas: usare `foto/003`) [M con limite].
- Un solo carattere: VT323 (monospazio a pixel), 13 px nel cruscotto e 38 px nel numero di capitolo, 70% maiuscolo [M].
- Forme: riquadri a spigolo vivo con doppia cornice, mirini ad angolo, croci di allineamento su griglia, interruttore ON/OFF a due celle [V].
- Movimento: grana a 200 ms `linear` (spostamento dello sfondo), indicatore 4500 ms `linear` infinito, transizioni `opacity/transform` 500 ms `ease` e `opacity` 1000 ms `ease` [M, valori.js].

## 7. Cosa insegna
- **Da prendere (osservato)**: dichiarare prima che l'esperienza richiede cuffie e uno schermo grande (frase in tre righe); un gesto di ingresso unico che dà l'avvio; un cruscotto che dà il tempo di lettura al movimento.
- **Da non prendere (osservato)**: escludere i telefoni con una frase («Oh snap!») senza ripiego (nessun testo del racconto, nessun link), una schermata di caricamento che non dice quanto manca, uno scorrimento che non risponde a tastiera.
- Tutto il resto del movimento premiato: non osservato.

## 8. Il pubblico
Creativi e committenti di agenzie, con cuffie e schermo grande; livelli non distinti; un solo registro scherzoso («Oh snap!», «a fun experience»).

## 9. Esperienza e sensazioni [I, limitata a ingresso e avvio]
Primi cinque secondi: buio con grana, una dichiarazione d'intenti scritta a macchina, un gesto chiaro da fare. Chi controlla: la persona, tenendo premuto. Tre aggettivi: **cinematografico, tecnico, esigente**. Tono: gergo da terminale di fantascienza («NEURAL COMMUNICATION SYSTEMS»,
«QUANTUM-PHASE»). Per chi non è il suo pubblico (telefono, chi cerca un'informazione) il tono è respingente.

## 10. La scheda degli elementi

| Famiglia | Elemento | Dove e quando | Cosa fa per la persona | Sensazione | Foto |
|---|---|---|---|---|---|
| gesto | «PRESS & HOLD TO START» fra due mirini | ingresso, in basso al centro | avvia | solenne | 001 |
| testo | blocco di tre righe su fondo bianco con avvertenza (laptop e cuffie) | ingresso, al centro | prepara | franco | 001 |
| risposta | «SYS DOWNLOADING DATA PACKAGE...» | in alto a sinistra | dice che sta caricando, senza misura | tecnica | 001 |
| suono | interruttore «SOUND /// ON o OFF» | in alto a destra, sempre | decide il suono prima di iniziare | secca | 001, 003 |
| avanzamento | «CHAPTER // 01» e righello con indicatore | in alto, dal capitolo 01 | indicano il capitolo e la posizione | strumentale | 003 |
| risposta | elenco di stato a destra e registro in basso | capitolo 01 | ambientazione | fantascienza | 003 |
| immagine | cielo di nuvole viola-blu a tutto schermo | capitolo 01 | scena | grandiosa | 003 |
| fiducia | targa «PROPERTY OF: TDP CORPORTATION» | in basso a destra | firma di chi l'ha fatto | gioco di ruolo | 001 |
| aiuto | blocco «OH SNAP!» | telefono | spiega perché non c'è | scherzoso, chiuso | 005 |

## 11. Cosa serve al sistema
- Un **ingresso con gesto unico e avvertenza** (T3): se mai LUMO avesse una dimostrazione, sull'avvertenza «serve …» e sull'interruttore del suono prima dell'inizio.
- Un **ripiego esplicito**: qui è il contrario (nessun ripiego): è da non ripetere.
- Valori: `valori/desktop-capitolo-01-hud.json` (fondo non misurabile), `valori/telefono-intro.json`.

## 12. Immagini in movimento, 3D, video, suono
- 3D/WebGL: cables.gl (`cgl_context`, `glcanvas`); non disponibile in questo Chrome. Il cielo del capitolo 01 si vede senza WebGL: non ho determinato se sia un'immagine, un video o un canvas 2D (nessun elemento `video` nel DOM al computer: `video: 0`; un solo `canvas` 1440x900 [M]).
- Suono: interruttore ON/OFF; non provato; `chrome.mjs suono` non lanciato.
- Se non si caricano: sul telefono il testo si sostituisce con un messaggio; senza WebGL il percorso parte comunque (osservato col gesto sintetico) ma non avanza.

## 13-14. Copertura delle 21 dimensioni

| Dimensione | Osservazione | Prova |
|---|---|---|
| impaginazione | schermo unico fisso a tutta pagina con ornamenti ai quattro angoli; il racconto nel canvas | 001, 003 |
| navigazione | nessuna navigazione tradizionale; un solo comando di ingresso | 001 |
| avanzamento | numero di capitolo e righello con indicatore; non so come avanza | 003 |
| colore | nero e bianco nell'ingresso; viola e blu nel capitolo 01 (immagine) | 001, 003 |
| materiali | grana animata, croci a griglia, cornici doppie | 001 |
| forme | riquadri a spigolo vivo, mirini | 001 |
| dimensioni | VT323 13 e 38 px | valori |
| tipografia | un solo carattere pixel, maiuscolo al 70% | valori |
| immagini | fotografia di nuvole nel capitolo 01 | 003 |
| movimento | vedi `movimento.md` | video |
| interazione | tieni premuto (sintetico); scorrimento non provato | video 02 |
| risposta | dissolvenza in 4,2 s; nessuna risposta a tasti | video 03/04 |
| parole | gergo da terminale di fantascienza, tono scherzoso al telefono | 001, 005 |
| persone | nessuna persona; targa dell'agenzia | 001 |
| dati | nessuno | – |
| fiducia | targa «PROPERTY OF» (gioco), nessun dato | 001 |
| aiuto | avvertenza prima dell'ingresso | 001 |
| tecnologie | cables.gl, GSAP, SplitText, TextPlugin, Webflow, PostHog | console, sorgente |
| accessibilita | nessuna alternativa al racconto; telefono respinto; tastiera non risponde allo scorrimento; testo nel DOM dell'ingresso | 003, 005 |
| suono | interruttore ON/OFF; non provato | 001 |
| prestazioni | `patch.gz.js` da cloudfront, `Organic lines.json` (Lottie?) in cartella del sito; pagina 27 KB di HTML | curl |

## 15. Peculiarità
1. **L'avvertenza di ingresso che dice di cosa c'è bisogno** (laptop e cuffie) prima di chiedere il gesto: il sito dichiara i suoi requisiti e il suo registro.
2. **Il gesto di avvio «tieni premuto»** con mirini disegnati attorno alla scritta.
3. **Il blocco «Oh snap!» per chi ha uno schermo piccolo**: dichiarata esclusione, con tono ironico.
4. **Il cruscotto di stato a più campi** (SIGNAL, CODE, ENCRYPTION, NODES) come ambientazione del capitolo.

## 16. U1-U12

| Unità | Osservazione |
|---|---|
| U1 primo schermo | Si capisce che è un'esperienza a scorrimento e cosa serve; non si capisce di cosa parli («The Spark» sta solo nel titolo e nella description). Azione principale: tenere premuto. |
| U2 chi è | «PROPERTY OF: TDP CORPORTATION» con link a thedigitalpanda.com [V+L]; nessuna dichiarazione di ufficialità. |
| U3 navigazione | nessuna; non provati indietro e ricarica oltre all'arrivo. |
| U4 percorso principale | ingresso → tieni premuto → capitolo 01; poi bloccato (nessun avanzamento ottenuto). |
| U5 parte più densa | cruscotto di stato; non testo da leggere. |
| U6 comandi | tieni premuto, interruttore del suono ON/OFF (il suono non provato), nessun stato «copiato». |
| U7 movimento che spiega | il racconto è il movimento; non osservato oltre l'ingresso e il capitolo 01; controllo del tempo: la persona con lo scorrimento (non provato). |
| U8 senza JS / lento | l'ingresso è nel DOM, il racconto no; senza WebGL parte ma non avanza; telefono respinto. |
| U9 parole | gergo da terminale; avvertenza chiara; messaggio scherzoso al telefono. |
| U10 prove | nessuna (non serve al genere). |
| U11 lingue | solo inglese (lang vuoto, nessun selettore, nessun hreflang) [L]. |
| U12 fuori dalla pagina | title «The Spark by The Digital Panda»; description «From a cold, creative-less city, …»; og:title/description/image/type; twitter:card summary_large_image; nessun canonical né JSON-LD; `/robots.txt` 200; `/sitemap.xml` 404; `/llms.txt` 404 [L, `valori/sorgente-u12.txt`]. |

## Lacune e limiti
- Capitoli oltre il primo, scorrimento reale (rotellina, tocco), suono, fine del racconto: **non osservati**.
- La pressione vera di lunga durata non è provata (gesto sintetico, `isTrusted` falso).
- Senza WebGL il racconto non avanza; non so se su una macchina con WebGL avanzi con i tasti.
- `valori.js` non misura il canvas: i valori del capitolo sono quelli del DOM sotto.
- Nessun blocco anti-bot. Soglia dell'«Oh snap» non determinata.

## 17. Scheda di giudizio (limitata)
Problemi: importante: telefoni esclusi senza ripiego; importante: nessun ripiego senza WebGL né a tastiera (lo scorrimento non risponde); minore: caricamento senza misura; minore: «CORPORTATION» scritto così nella targa (verosimilmente un refuso).
A. A1: un ingresso da terminale di fantascienza per un racconto a scorrimento. A2: il tenere premuto che apre il capitolo 01 (`video/02`). A3: cos'è sì, per chi sì (laptop, cuffie), cosa fare sì (tenere premuto). A4: sì, per VT323 e le croci. A5: l'esperienza non si è vista oltre il capitolo 01.
B (stima su ingresso e cap. 01): B1 sì; B2 sì; B9 forte contrasto; B12-B15 curato e con concetto. C: C1/C2 sì all'ingresso; C3 manca la risposta alla tastiera; C5 sì. D: D1 grana e righe che si compongono; D2 la pressione ha esito; D3 dare carattere e preparare; D4 togliendo la composizione il testo c'è lo stesso; D5 misure in `movimento.md`; D6 la dissolvenza dell'ingresso nel cielo; D8 non valutabile; D9 la tastiera non scorre, il tocco non provato.

---

# Seconda visita con WebGL (13/12/2026)

Ruolo design-visual, posto `lumo-webgl`, Chrome MCP. **WebGL verificato**: `webgl2` non nullo, renderer ANGLE SwiftShader (Vulkan) [M]. Il racconto ora **si vede per intero, fino alla schermata finale**: la prima visita era ferma al capitolo 01 per due ragioni
(nessun WebGL e, scoperto adesso, lo scorrimento non è quello della finestra). **Questa sezione corregge e completa la prima visita.**

## ⚠ LENTO e altri limiti
- Fotogrammi al secondo con `requestAnimationFrame` per 3 s: **2,5 fps a 1440x813, 3,1 fps a 1024x576** [M]. Ho lavorato a 1024x576 (la misura minima: sotto i 1024 px di larghezza alla **partenza** la pagina non carica la scena, `loadScriptByScreenSize(1024)` nel sorgente [L]). Tutte le durate sono anche della macchina.
- **I gesti «tieni premuto» sono sintetici** (`pointerdown`/`mousedown` mandati con `evaluate_script`, rilasciati dopo 9-10 s; `isTrusted` falso): Chrome MCP non ha un gesto di pressione vera. Con questi il racconto parte e avanza; **non so quanto tempo di pressione serva davvero** (la pagina ha una variabile `button-hold-progress`, letta sempre 0 nei miei campioni a 3 fps).
- **Lo scorrimento l'ho fatto con `scrollTop` sul contenitore interno**, in passi da 100 px ogni 0,5-1,5 s, non con la rotellina: la rotellina sintetica e PageDown non avanzano nulla. **Scoperta**: il racconto non scorre sulla finestra (`html` e `body` hanno `overflow: hidden`, altezza 576 px) ma su un `div.scroll-container` con `overflow: scroll` (altezza 3165 px nel capitolo 01) letto da un operatore `ScrollPosition` del patch cables.gl [L, M]. Con una rotellina vera sopra al contenitore dovrebbe avanzare (non provato). Per questo la prima visita non vedeva nulla muoversi.
- Suono: registrazione di 6 s con `chrome.mjs suono --posto=lumo-webgl` **in silenzio** (interruttore ON letto, nessun suono) [M]; non confermato.

## Il racconto, passo per passo (foto in `foto/w*.png`)
1. **Ingresso** (`foto/w01`, 1440x813). Come nella prima visita. «PRESS & HOLD TO START».
2. **Primo tieni premuto** → la prima scena (`foto/w02`, 1024x576): fotografia/pittura di nuvole viola e rosa con una torre blu al centro, due riquadri «DRONE.01 / DRONE.02 TRACKING» con linee di richiamo, «TOWER.00 TRACKING», il titolo **«T H E  S P A R K»** in bianco a lettere spaziatissime, un registro in basso a sinistra («NEURAL NETWORK INITIALIZED, MAINFRAME CONNECTION ESTABLISHED, …»), «AI SCANNING…» a sinistra, e di nuovo «PRESS & HOLD TO START THE JOURNEY» tra i mirini [V]. Ogni elemento dell'HUD ha una cornice a doppio filo e croci di griglia; sul tutto, linee di scansione orizzontali e un leggero rumore.
3. **Secondo tieni premuto** → la torre si accende: un anello di scariche elettriche azzurre le gira attorno, i riquadri spariscono, in alto a destra compare **«PROGRESS: 0%»**, in basso «USR  START SCROLLING» (`foto/w03`) [V]. Sul foglio di fotogrammi `video/foglio-w01-hold.png`: titolo che compare, anello elettrico che pulsa.
4. **Capitolo 01** (scorrimento 0-2604 px, `foto/w04`-`w08`). La camera **scende dal cielo** lungo il fulmine sul tetto di una torre con un enorme riquadro giallo con un panda (`w04`), poi per i vicoli di una città neon-organica (`w05`), fino al panda in giacca gialla che tiene in mano un oggetto a stella nera con una sfera azzurra, «lo Spark» (`w06`-`w08`; il panda cambia espressione da corrucciato a sorridente fra `w07` e `w08`). In basso a sinistra una **didascalia a riquadri bianchi con testo nero in VT323**, a righe spezzate: «I DON'T REMEMBER WHEN IT BEGAN. ONLY THE LIGHT. AND THE COLD. AS IF THE WORLD WAS CALLING ME AGAIN.», poi «THIS PLACE WAS ONCE FREE. PEOPLE LAUGHED IN THE STREETS, AND BIRDS FILLED THE SKIES. DREAMS HAVE BECOME A DISTANT ECHO SILENCED BY THE OPPRESSORS OF OUR CITY.» e sopra un elenco «IDENTIFYING SUBJECT / SUBJECT: SPARK / CAPTURING NEURAL ACTIVITY / TRANSCODING OUTPUT» che si accende riga per riga (la riga attiva è evidenziata) [V]. «KEEP SCROLLING» con tre `>` in basso. Alla fine, in basso al centro: **«PRESS & HOLD TO CONTINUE»** tra i mirini.
5. **Capitolo 02** (`foto/w09`, `w10`; scorrimento 0-1552 px). Un vicolo notturno con luci al neon (rosa, arancio) e drone-ragno; la didascalia «SURVEILLANCE TRACKS OUR EVERY THOUGHT. WHERE WE ONCE SHARED IDEAS, WE MUST NOW HIDE. THEY ARE EVERYWHERE.»; lo Spark vola in primo piano. CTA: **«PRESS & HOLD TO RUN AWAY»**.
6. **Capitolo 03** (`foto/w11`-`w13`; scorrimento 0-2954 px). Il colore cambia: **verde acqua e arancio** (un corridoio di servizio con una porta e un condizionatore), nella parte centrale i droni neri entrano in scena («THEY FOUND US!!! I KNOW HOW TO OUTRUN THEM… FOLLOW ME!»). Compare un indicatore «SCROLL» con doppio `v` in basso. CTA: **«PRESS & HOLD TO ESCAPE»**.
7. **Capitolo 04** (`foto/w14`-`w16`; scorrimento 0-1131 px). Tre statue di panda in armatura con le braccia alzate su una scalinata, droni neri enormi in primo piano ai lati, il panda in giacca gialla: «MY WORLD WILL NOT BE RULED. BY ENGINEERED CONFORMITY.». CTA: **«PRESS & HOLD TO FIGHT»**. Dopo la pressione le variabili `fight` e `start-fight` passano a 1 e il capitolo successivo arriva dopo circa 20 s (a 3 fps) [M]; **la scena di lotta in sé non l'ho vista** (campionata solo con numeri).
8. **Scena 5, «Balance Restored»** (`foto/w16`-`w19`). **Cambia tutto il linguaggio dell'interfaccia**: luce del giorno, case arancio e cielo rosa, decine di panda di colore diverso che salgono la scalinata; il titolo **«Balance Restored»** in un **serif di display** (PP Eiko) al centro; due elenchi di spunte puntate «● Joy levels increasing among citizens / Sense of community restored / Insights expanding beyond previous limits / Universal harmony achieved» e «● Vitality restored / Balance replenished / Creative flow unlocked / Your journey is complete»; l'interruttore del suono diventa una **pillola tonda** e il riquadro del capitolo e le croci spariscono per far posto a un grande reticolo circolare di filini [V]. CTA: **«PRESS & HOLD TO SAY GOODBYE»** (a y=476, non a 524: il comando sta in un'altra posizione).
9. **Scena 6** (`foto/w21`, `w22`; scorrimento 0-5058 px, il più lungo). Un dialogo fra il panda e lo Spark, a sinistra le domande («Do you have to go? / What about us? / Will I lose you? / Flood the city.») e a destra le risposte («From the tower the signal reaches everyone. / We lit the first fire. Now spread it. / You keep the ember. I become the beacon. / Break the locks.»). In fondo: il cielo da cui si era partiti con lo Spark in controluce e il testo che compare parola per parola: **«A Great Idea Just Needs Someone Brave Enough…»** (poi «to help it shine. Let us help yours», «Visit the Digital Panda ↗»), con il comando **«RESTART THE EXPERIENCE»** [V, testo nel sorgente].
10. **Telefono / schermo stretto**: non rifatto (stesso risultato della prima visita: sotto i 1024 px all'avvio la scena non viene caricata e compare «OH SNAP!»).

## Come guida la persona (aggiornamento)
- Una sola azione per volta: tenere premuto per continuare, e il testo del comando **cambia a ogni capitolo** secondo il racconto: START THE JOURNEY → CONTINUE → RUN AWAY → ESCAPE → FIGHT → SAY GOODBYE → RESTART [V]. Il comando compare soltanto alla fine dello scorrimento di quel capitolo (variabile `show-next-button`).
- Dove sono: numero di capitolo in alto a sinistra (01-04), «PROGRESS: n%» **per capitolo** (si azzera a ogni capitolo), un righello con indicatore; nelle scene 5-6 non c'è più il numero.
- La lunghezza dei capitoli è molto diversa (a 1024x576: 2604, 1552, 2954, 1131, ~1131, 5058 px): la persona non sa quanto manca.
- Il tempo è sotto il controllo della persona (scorre quanto vuole) salvo i passaggi di capitolo, che chiedono una pressione.
- Se si sbaglia: nessun errore possibile; si può solo non andare avanti.

## Valori misurati (`valori/w-1024x576-finale-tema-2.json`)
- Scena finale (tema 2): testo `#ffffff` 77%, `#000000` 23% (le didascalie nere sui riquadri bianchi del tema 1); caratteri **PP Eiko** 400 a 22 px (titoli serif), **VT323** 400 a 9 px (HUD), **PP Mori** 400 a 9-20 px (testo corrente) [M]. Il fondo è il canvas: non misurato da `valori.js`.
- Transizioni: 500 ms `ease` su `opacity, transform, color` (17 elementi), 300 ms `linear`, 1000 ms `ease`, grana 200 ms `ease` [M].
- **I colori delle scene non sono nel DOM**: dipendono dall'immagine: capitolo 01 viola-rosa e blu elettrico; 02 notte con rosa e arancio; 03 verde acqua e arancio; 04 notte blu con rosso; 05-06 pastello da giorno con arancio e rosa [V].

## Cosa insegna (aggiornamento)
- **Peculiarità confermate**: (1) il **comando di avanzamento dal testo cambiante**, che è anche un'azione di racconto («run away», «fight», «say goodbye»); (2) un racconto illustrato a **cambio di linguaggio dell'interfaccia** alla svolta (HUD tecnico → serif editoriale); (3) l'HUD che annuncia il compito mentre la camera scende (il registro in basso a sinistra come voce narrante); (4) la fine che porta all'azione commerciale con un solo collegamento.
- **Da prendere solo per il tono**: un'intera scena che spiega un prodotto con un personaggio. LUMO è un agente da terminale: l'equivalente sarebbe un registro (log) che racconta, non una pittura.
- **Da non prendere**: pressione prolungata come unico modo per passare capitolo (T4: installare in fretta); tre misure di lunghezza dei capitoli che non si capiscono; nessuna alternativa per chi non ha WebGL né 1024 px.

## Esperienza e sensazioni (seconda visita)
Primi cinque secondi: nero con grana e un testo scritto a macchina. Il racconto: **cinematografico, tenero, un po' ingenuo** (il tono scherzoso dell'agenzia diventa una fiaba politica). Il passaggio al giorno e al serif nella scena 5 è il momento che resta in mente. Chi controlla: la persona con lo scorrimento e con le pressioni.

## Lacune rimaste
- Pressione vera non provata; rotellina vera non provata; scena di lotta (cap. 04 → 05) e fine del capitolo 06 oltre il testo finale non viste in sequenza; suono in silenzio; telefono non rifatto.
