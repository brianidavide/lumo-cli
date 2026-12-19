# Movimento: DICH™ Fashion

Strumenti: Chrome MCP (screencast) e `movimento-visibile.mjs` per i tratti; `valori.js` per le durate dichiarate nel runtime; `getAnimations()` non rivela le animazioni GSAP. Tutto al computer 1440x900x1 salvo dove scritto. **Limite**: WebGL assente, gli oggetti Spline non sono stati visti; la macchina disegna in software, i tempi dei video sono anche della macchina. Nessuna curva GSAP letta (nessun accesso alle timeline: **non misurato**).

Convenzioni: **[M]** misurato sul video con `movimento-visibile.mjs`; **[V]** visto in una striscia; **[R]** letto da `valori/*.json` (durate e curve dichiarate dalle transizioni CSS e dalle animazioni del runtime); **[N]** non osservato.

## Durate e curve dichiarate nel runtime [R]
Da `valori/d-home-primo-schermo-valori.json` (identiche negli altri stati, con conteggi diversi):
| Durata | Curva | Tipo | Proprietà |
|---|---|---|---|
| 1000 ms | `cubic-bezier(0.2, 1, 0.3, 1)` | transizione CSS | color, text-shadow |
| 1670 ms | linear | animazione continua | opacity |
| 300 ms | ease | transizione | transform, opacity |
| 900 ms | linear | animazione continua | opacity |
| 40000 ms | linear | animazione continua | transform (3 elementi: probabilmente le strisce che scorrono) |
| 1000 ms | ease | transizione | background (cambio del colore di sezione) |
| 200 ms | ease | transizione | transform |
| 350 ms | ease-out | animazione | transform, opacity |
Il resto (scrambling, scorrimenti orizzontali, menu, linee del piede) è guidato da GSAP/Lenis e non compare in questa tabella.

## Effetti (una scheda per effetto)

### D-1 Uscita dal gate (DISCOVER → home)
- **Prova**: `video/d-01-clic-discover.mp4`, `mov/d-01-discover/tratto-1.jpg` e `misure.json`; foto `foto/d-01-arrivo.png`, `foto/d-02-home-dopo-discover.png`. Prima visita della sessione, computer.
- **Funzione** [I]: separa l'ingresso dal contenuto, dà una cerimonia di avvio; il testo dice «TURN UP THE VOLUME».
- **Trigger**: clic sul link «enter». Prima visita della sessione (ricariche successive senza gate, vedi `scheda.md` §4).
- **Bersagli e fasi** [V]: l'anello (sfumato rosa-viola-pesca con linee concentriche) si rimpicciolisce e sfuma (0,82 s e 2,77 s dall'inizio del video), il nero lascia il posto alla home con cielo rosa; il titolo «FUTURE MODE OF DICH» entra già in scorrimento orizzontale e continua (frames a 4,57 / 6,13 / 7,98 s mostrano la parola in posizioni diverse). La cornice HUD appare con la home.
- **Tempo [M]**: lo schermo cambia dal fotogramma a 0,82 s fino alla fine del video (9150 ms visibili nel tratto, perché il titolo non si ferma mai); fino all'86% dello schermo; metà del cambiamento entro 3532 ms, nove decimi entro 7916 ms; il 76% dei punti «salta di colpo», il 17% sfuma, il 7% è coperto.
- **Curva e fisica**: non misurate (GSAP).
- **Interruzione e uscita**: non provate (il gate non si può richiudere).
- **Variante**: al telefono il gate non è comparso alla seconda visita della sessione (`foto/t-01-gate.png` mostra la home); la sua uscita al telefono **non osservata**.
- **Ridotto**: non provata con gate (l'ho potuta provare soltanto sulla 404).

### D-2 Titolo gigante che scorre in orizzontale
- Home (e 404 con «NOT FOUND PAGE»). Prova: `foto/d-02`, `foto/d-16`, `video/d-04-404-ridotto.mp4`, `d-05-404-normale.mp4`.
- Funzione [I]: dà vita permanente alla pagina e fa passare il titolo come un'insegna; non si legge intero.
- Misura 404, zona striscia (`--zona 20,760,1400,100`): **normale** 3049 ms registrati, mai fermo, cambio fino al 41% della zona, ogni punto passa in ~2871 ms [M]; **movimento ridotto emulato**: 3881 ms registrati, mai fermo, cambio fino al 41%, ogni punto in ~3691 ms [M] (`mov/d-04-404-ridotto`, `mov/d-05-404-normale`). **Quindi la striscia continua a scorrere con `prefers-reduced-motion: reduce`**: il sito non lo rispetta su questo elemento. Nel CSS letto non c'è nessuna regola `prefers-reduced-motion` (`@media` elencati: solo larghezze e orientamento) [M].

### D-3 Cambio di sezione (colore di fondo, etichetta, coordinate)
- Prova: scatti fermi `foto/d-03`…`d-09`; non registrato come video, **la durata visibile non è stata misurata**. Valore dichiarato: transizione `background` 1000 ms, curva `ease` [R].
- Funzione [I]: orienta e ritma; ogni sezione ha il suo colore.
- Trigger: scorrimento (Lenis, ScrollTrigger [S]). Le etichette nella tacca cambiano con la sezione [V].

### D-4 Apertura e chiusura del menu a tela intera
- Prova: `video/d-02-menu-apri-chiudi.mp4`; strisce `mov/d-02-menu/tratto-2.jpg` (apertura) e `tratto-31.jpg` (chiusura); testo `mov/d-02-menu/uscita.txt`. Posizione: piede della pagina; computer.
- Funzione: pannello di navigazione che sostituisce la pagina; porta il lavoro (due voci) e i crediti.
- **Apertura [M]**: 883 ms visibili (16 fotogrammi), interessa fino al 50% dello schermo, metà del cambiamento entro 367 ms, nove decimi entro 650 ms; il 70% dei punti passa di colpo, il 23% è coperto da altro, il 7% sfuma. [V] la pagina scende di luminosità, le linee del piede si spengono, compaiono i due figurini e le voci; la scritta MENU diventa CLOSE.
- **Chiusura [M]**: 982 ms visibili (26 fotogrammi), fino al 56% dello schermo, metà del cambiamento entro 100 ms, nove decimi entro 316 ms; il 94% dei punti passa di colpo. [V] il menu si spegne quasi subito (nel secondo fotogramma è già scuro), poi la pagina del piede si riaccende progressivamente fino a posarsi.
- **Confronto dei due versi**: l'apertura è graduale (metà a 367 ms) e la chiusura è rapida all'inizio (metà a 100 ms) con una coda; durata visibile simile (883 contro 982 ms): la chiusura **non** è più breve dell'apertura.
- Trigger: clic sul link «menu». **Tasto Esc e tastiera**: non provati. Interruzione a metà: non provata.
- Variante telefono: aperto a 2,5 s dopo il clic: nero con le tre voci e un lembo curvo in basso con la pagina sotto (`foto/t-03-menu-aperto.jpeg`) [V]; non registrato, durata non misurata.

### D-5 Voci del menu con figurino che cambia
- Prova: `foto/d-10-menu-aperto.png`, `foto/d-11-menu-hover-anturax.png`. Passaggio del mouse su «02. ANTURAX»: il figurino a sinistra cambia (dal bianco con puntini arancio al nero con linee rosse luminose), la voce «02.» passa dal lato sinistro al destro del nome, le coordinate in basso cambiano da X.0940/Y.0433 a X.0719/Y.0335 [V].
- Durata e curva del cambio: **non misurate** (il passaggio è stato fotografato, non registrato).

### D-6 Pulsante DISCOVER al passaggio
- Prova: `video/d-03-hover-discover.mp4`, `mov/d-03-hover/tratto-1.jpg`, `foto/d-12-pulsante-discover-hover.png` (foto dopo il passaggio, non mostra lo stato).
- **Misura [M]** (zona 620,775,200x76): 183 ms visibili (6 fotogrammi), cambia fino al 5% della zona nel rettangolo del testo (62x15 px), ritorna uguale; metà del cambiamento entro 67 ms. Nel runtime il contenitore del testo si sposta di -13 px (`matrix(1,0,0,1,0,-13)`) [M]: il testo scorre in verticale in una finestra a overflow nascosto (riga che esce, riga uguale che entra).
- Curva: non letta. Uscita dal passaggio (mouse via): non registrata.

### D-7 Testo che si ricompone da lettere casuali (scrambling)
- Visibile nell'albero di accessibilità e nei titoli come lettere sparse a metà effetto (`fonte/a11y-footer.txt`, `fonte/a11y-menu.txt`); durata, curva e trigger **non misurati**. Il «100 %» e le lettere sparse al gate sono lo stesso effetto. Funzione [I]: «decifrazione» coerente con il linguaggio da console.

### D-8 Campo di linee del piede (canvas 2D)
- Prova: `foto/d-09-footer.png`, strisce `mov/d-02-menu/tratto-31.jpg` (le linee riappaiono durante la chiusura del menu).
- Vista [V]: linee orizzontali parallele deformate a disegnare DICH; sotto il mouse reagiscono (hover effect, classe `footer_hover-effect`) [S]. Il comportamento al mouse **non è stato registrato**.

### D-9 Scrolling fluido (Lenis) e animazioni legate allo scorrimento
- Scrollo con `window.scrollTo` istantaneo: la pagina saltava alla posizione e le sezioni si posavano entro 2,5 s. Non ho registrato il gesto con rotella reale: **la fluidità e la durata dello smorzamento di Lenis non sono misurate**.
- Mission (y 1800-4950): tre tappe con numerazione .001/.002/.003 e un indicatore a puntini che cambia disposizione (anello, due anelli, raggi): visto in tre scatti fermi (`d-04`, `d-05`, `d-06`). Funzione [I]: spiegare un processo in tre passi a scorrimento; è il motivo più vicino a T3/T4, ma qui senza contenuto vero.

### D-10 Indicatore del suono
- Forma d'onda animata (Lottie «Sound wave») accanto a «ON/OFF» in alto a sinistra; il clic cambia il testo da ON a OFF e viceversa (verificato dal DOM); la animazione dell'onda si ferma o riparte: **non misurato**.

## Telefono e movimento ridotto
- Telefono 390x844x2 con tocco emulato (arriva come mouse): home, collezioni, menu fotografati; nessun movimento registrato; scorrimento al telefono gestito da Lenis nella stessa pagina (classe `lenis`). Gesti a dito veri (trascinare la fila di figure): non provabili con questo strumento.
- Movimento ridotto: emulato sulla 404; la striscia scorre uguale (D-2). Nessuna regola nel CSS.

## Interruzioni, ripetizioni, uscite
Il gate non si ripete nella stessa sessione. Menu: aperto e chiuso una volta sola, con il mouse. Interruzione a metà e input ripetuti: non provati.

## Per il trasferimento
Candidati: etichetta di sezione in testata (informa U3); pulsante con testo che scorre al passaggio (183 ms visibili, 5% dello schermo) come riferimento per un gesto piccolo; menu a tela intera 883/982 ms come riferimento per un pannello che sostituisce la pagina. **Da non prendere**: movimento non fermabile (404) senza rispetto del movimento ridotto.

---

# Seconda visita con WebGL (13/12/2026)

Posto `lumo-webgl`. **⚠ LENTO**: 1,9 fps a 1440x813, 3,3 fps a 1024x576, 3,8 fps a 390x844 [M]. I gesti sono sintetici (clic e mouse da `evaluate_script`); lo scorrimento è `window.scrollTo`. **M** misurato, **V** visto, **L** letto.

| ID | Effetto | Trigger | Bersagli e proprietà | Misura | Prova |
|---|---|---|---|---|---|
| DF-20 | gate: anello a linee concentriche con gradiente conico | arrivo | canvas con decine di linee sottili che ruotano il colore | solo foto [V] | `foto/w01`, `w02` |
| DF-21 | testo cifrato che si ricompone («100 %» e lettere sparse) | arrivo | lettere casuali che diventano testo | [L, DOM]; durata non misurata | snapshot, `foto/w01` |
| DF-22 | **passaggio gate → hero 3D** | clic su DISCOVER | l'anello si rimpicciolisce, appare il cielo con la figura | `video/w01-gate-discover-1024x576.mp4` registrato; la misura del passaggio non è stata estratta in questa visita (il video include 14 s di attesa) [V] | `foto/w02`, `w03` |
| DF-23 | **figura di Spline che segue il mouse** | movimento del mouse (40 passi da 10 px ogni 100 ms, sintetico) | rotazione del busto, posizione delle mani e dell'anello; coordinate X/Y aggiornate | prima/dopo: `foto/w03` → `w09`; coordinate «X.0124 Y.1367» → «X.0230 Y.0300» [V] | `foto/w03`, `w09` |
| DF-24 | titolo «FUTURE MODE OF DICH» che scorre in orizzontale dietro la figura | continuo | `transform` | **40 000 ms `linear`**, infinito [L, runtime] | `valori/w-1024x576-hero-webgl.json` |
| DF-25 | soffitto di nuvole 3D che entra con lo scorrimento | scorrimento verso le collezioni | nuvole in alto alla sezione pesca | `foto/w05` (stato), non il movimento [V] | `foto/w05` |
| DF-26 | **masso con anelli che si trasforma con lo scorrimento** | scorrimento nella sezione Mission | dimensione, posizione, rotazione del masso e degli anelli fra .001 e .003 | tre stati fotografati (`w06`, `w07`, `w08`); curva e scrub non misurati [V] | `foto/w06`, `w07`, `w08` |
| DF-27 | etichetta della tacca alta e colore del fondo che cambiano per sezione | scorrimento | testo («DICH // MISSION» → «DICH // PAST_DROP») e fondo (lilla → orchidea) | cambio netto nei fotogrammi [V]; transizione `background` 1000 ms `ease` [L] | `foto/w07`, `w08` |
| DF-28 | **tendina del menu dall'alto** | clic su MENU | pannello nero a tutta larghezza con voci e figurini | foglio a 1 fps: la tendina è completa entro un secondo; tratti da 451-499 ms (metà entro 0-251 ms) e 3,3 s nel video, **non attribuiti con certezza** [M, ⚠ LENTO] | `video/w02-menu-apre-chiude-1024x576.mp4`, `video/mw02-menu/foglio.png` |
| DF-29 | chiusura della tendina | secondo clic | torna la home | tratto finale di 451 ms con metà entro 0 ms [M, non attribuito] | `video/mw02-menu/tratto-6.jpg` |
| DF-30 | colore del testo e ombra al passaggio | hover | `color`, `text-shadow` 1000 ms `cubic-bezier(0.2, 1, 0.3, 1)` | [L, runtime] | `valori/w-1024x576-hero-webgl.json` |

Interruzioni e inversioni: apertura e chiusura del menu una dopo l'altra; l'interruzione a metà non provata. Movimento ridotto: la prima visita ha registrato la striscia della 404 con movimento ridotto emulato (`foto/d-15`); la scena 3D con movimento ridotto non provata. Costo: sempre quattro canvas; nessun comando per fermarli (il suono ha un interruttore, silenzioso nella prova).
Trasferimento (proposta): titolo che scorre in un giro lento (40 s) dietro l'oggetto; coordinate che dichiarano il tracciamento del mouse; tendina dall'alto per il menu.
