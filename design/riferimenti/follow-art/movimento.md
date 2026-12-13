# Movimento: FOLLOW.ART

Strumenti: Chrome MCP (screencast) e `movimento-visibile.mjs`; `valori.js` per le transizioni dichiarate nel runtime. Computer 1440x900x1 con mouse; telefono 390x844x2 con tocco emulato (arriva come mouse). **Limiti**: l'introduzione WebGL della home non parte (WebGL assente), il velo di caricamento non finisce e le pagine sono viste con il velo nascosto da me [F] (vedi `scheda.md` §1); la macchina disegna in software e i tempi dei video sono anche della macchina. Le animazioni dei segni a mano e dello scorrimento sono guidate da JavaScript: curve GSAP/Lenis **non lette**.

Convenzioni: **[M]** misurato con `movimento-visibile.mjs`; **[R]** letto dal runtime (`valori/*.json`); **[V]** visto in strisce/foto; **[N]** non osservato.

## Durate e curve dichiarate nel runtime [R]
Da `valori/d-about-overlay-nascosto-valori.json` (le stesse comparse nelle altre pagine):
| Durata | Curva | Tipo | Proprietà | Quante volte |
|---|---|---|---|---|
| 300 ms | `cubic-bezier(0.25, 0.74, 0.22, 0.99)` | transizione | color | 23 |
| 1500 ms | `cubic-bezier(0.55, 0, 0.1, 1)` | transizione | transform, opacity, font-size | 9 |
| 400 ms | `cubic-bezier(0.55, 0, 0.1, 1)` | transizione | transform | 7 |
| 400 ms | ease | transizione | background | 2 |
| 450 ms | `steps(1)` | animazione continua | transform | 2 (i segni a mano che cambiano a fotogrammi) |
| 20000 ms | linear | continua | opacity | 4 |
| 60000 ms | linear | continua | transform | 2 |
Al telefono (`valori/t-pricing-top-overlay-nascosto-valori.json`) compare anche una transizione di 1500 ms su `clipPath` e `transform` (apertura a ritaglio). Nel CSS leggibile non c'è nessuna regola `prefers-reduced-motion` (conteggio 0 sui fogli accessibili) [R].

## Effetti

### F-1 Velo di caricamento con segno a mano
- **Prova**: `video/d-01-404-a-home.mp4`, `mov/d-01-404-a-home/tratto-2.jpg` e `misure.json`; foto `foto/d-04-home-dopo-precaricamento.png`. Computer, dopo il clic su «Go to homepage».
- **Funzione** [I]: occupare l'attesa con un marchio disegnato a mano.
- **Fasi** [V]: la 404 sparisce di colpo (primo fotogramma), pieno arancione, poi un segno bianco al centro cambia forma a scatti (fiore, nodo, smile, spirale, fiore), con dissolvenze di opacità.
- **Tempo [M]**: il tratto dura 5430 ms e non finisce alla fine del video (6,57 s); in totale il velo è rimasto oltre 25 s senza finire (controllato con `getComputedStyle`, nessuna chiusura). Il 98% dei punti salta di colpo (cambio forma a fotogramma). Nessuna uscita osservata.
- **Interruzione**: nessuna. Il velo blocca il clic e lo scorrimento.
- **Variante telefono**: stesso velo (`foto/t-01-pricing.jpeg` è stato scattato dopo averlo nascosto); non registrato.
- **Ridotto**: non provato; nessuna regola.

### F-2 Apertura e chiusura di una risposta della FAQ (desktop)
- **Prova**: `video/d-02-faq-apri-chiudi.mp4`, strisce `mov/d-02-faq/tratto-1.jpg` (apertura) e `tratto-2.jpg` (chiusura); `foto/d-08`, `d-09`. Zona misurata 848,150 454x520 (la colonna delle domande). Stato forzato [F] (velo nascosto).
- **Trigger**: clic del mouse sulla domanda «What is FOLLOW.ART?». `aria-expanded` passa `true` poi `false` (letto dal DOM) [M].
- **Apertura [M]**: 733 ms visibili (23 fotogrammi), cambia fino al 27% della zona; metà del cambiamento entro 133 ms, nove decimi entro 466 ms; il 44% dei punti è spostato da altro (le altre domande scendono), il 42% sfuma, il 14% salta.
- **Chiusura [M]**: 782 ms visibili (24 fotogrammi), fino al 28% della zona; metà entro 433 ms, nove decimi entro 633 ms; 53% spostato, 40% sfuma, 7% salta.
- **Confronto dei due versi**: la chiusura dura quanto l'apertura (782 contro 733 ms) ma il grosso del cambiamento arriva più tardi (metà a 433 contro 133 ms): il contenuto sparisce tardi e le altre domande risalgono alla fine. [V] Alla apertura la domanda passa da grigio a bianco, la freccia in cerchio si gira verso l'alto, compare la risposta con link sottolineati, le altre domande scendono.
- **Curva**: non letta (la durata dichiarata più vicina nel runtime è 400 ms o 1500 ms: non so quale sia).
- **Interruzione, apertura di una seconda domanda, Esc, tastiera**: non provati.

### F-3 Interruttore dei piani (Annual / Monthly / Event)
- **Prova**: `video/d-03-pricing-mensile.mp4`, `mov/d-03-pricing/tratto-1.jpg`, `foto/d-13`, `foto/d-14`. Zona 140,700 600x200.
- **Misura [M]**: un solo fotogramma di cambio (istantaneo), fino al 5% della zona nel rettangolo 188x30 px: il prezzo cambia da «3,99 €/mo.» a «9,99 €/mo.» senza animazione; il bordo dell'etichetta selezionata passa dalla prima alla seconda voce nello stesso fotogramma.
- Funzione [I]: risposta immediata, senza animazione che ritardi un dato.
- **Nota di input**: il clic sull'input radio nativo è stato respinto («did not become interactive»); ha funzionato sull'etichetta [M].

### F-4 Apertura del menu al telefono
- **Prova**: `video/t-01-menu-apri.mp4`, `mov/t-01-menu/tratto-1.jpg`, foto `foto/t-02-menu-aperto.jpeg`. Telefono 390x844x2 (tocco emulato = mouse).
- **Misura apertura [M]**: 433 ms visibili (14 fotogrammi), fino al 72% dello schermo, metà entro 100 ms, nove decimi entro 233 ms; il 73% dei punti sfuma, il 24% salta, il 3% coperto. [V] la tela arancione compare con le voci già al loro posto.
- **Chiusura [M]**: `video/t-02-menu-chiudi.mp4`, `mov/t-02-menu-chiudi/`: 399 ms visibili (13 fotogrammi), fino al 74% dello schermo, metà entro 66 ms, nove decimi entro 200 ms; 71% sfuma, 26% salta. **Condizione**: la chiusura è stata fatta con un clic da script (`element.click()` sull'elemento sotto il punto della X), non con un gesto del dito, perché la X non ha nome accessibile e non compare nell'albero di accessibilità; il clic del mouse sul uid non era disponibile. La misura vale per la chiusura innescata, non per il gesto.
- **Confronto**: apertura 433 ms, chiusura 399 ms: quasi uguali, la chiusura un po' più breve (convenzione comune).
- **Ridotto, interruzione, trascinamento per chiudere**: non provati.

### F-5 Sezioni che scorrono a carte sovrapposte
- **Prova**: foto `foto/d-11-home-y1600.jpeg` (una sezione rosa col bordo irregolare che copre una verde; titoli «THE CARD» e «HEY CREATIVES»), nessun video. Stato forzato [F]. Funzione [I]: dare l'impressione di voltare pagina.
- Durata, curva e meccanismo (Lenis nel contenitore `.scrollable__area`): **non misurati**. Transizioni dichiarate nel runtime: 1500 ms `cubic-bezier(0.55, 0, 0.1, 1)` su `transform, opacity, font-size` (9 occorrenze) [R]: è probabile ma non provato che siano queste.

### F-6 Cambi di colore del testo e dei fondi
- 300 ms `cubic-bezier(0.25, 0.74, 0.22, 0.99)` su `color` (23 occorrenze) e 400 ms `ease` su `background` [R]. Dove si vedono (voci della testata, righe della FAQ): da `d-08` (domande grigie) a `d-09` (domanda aperta bianca) [V]. Durata visibile non misurata separatamente.

### F-7 Segni a mano che cambiano a fotogrammi
- `steps(1)` 450 ms [R]: i segni (spirale nel menu, fiamma e scintille) cambiano forma a scatti. Visti in `foto/t-02-menu-aperto.jpeg` (spirale nera) e `mov/d-01-404-a-home/tratto-2.jpg`. Il movimento a scatti è coerente con il disegno a mano [I].

## Telefono, movimento ridotto, interruzioni
- Telefono: solo il menu è stato registrato; il resto fotografato. Gesti a dito veri (trascinare per chiudere, scorrere con inerzia): non provabili con questo strumento.
- Movimento ridotto: non emulato; nessuna regola nel CSS (conteggio 0).
- Interruzione/inversione: non provate.

## Per il trasferimento
- Candidati: fisarmonica (733/782 ms visibili, grosso del cambiamento a 133/433 ms), interruttore senza animazione (un fotogramma), menu pieno schermo al telefono (433/399 ms, dissolvenza).
- Da non prendere: velo che non finisce, 404 sulla home, chiusura che non si può raggiungere con la tastiera (X senza nome).

---

# Seconda visita con WebGL (13/12/2026)

Posto `lumo-webgl`. Fotogrammi al secondo: **9,9 a 1440x813** (⚠ LENTO al limite della soglia) e **26,9 a 390x844** [M]. I tempi sono anche della macchina. **M** misurato, **V** visto, **L** letto.

| ID | Effetto | Trigger | Bersagli e proprietà | Misura | Prova |
|---|---|---|---|---|---|
| FA-20 | velo di caricamento con segni a mano che cambiano | arrivo e ricarica | fondo arancione, glifi (stella, scarabocchio, fiore) in basso al centro che si accendono uno dopo l'altro | circa 1-2 s [V, foglio a 2 fps]; `steps(1)` 450 ms letto dal runtime [M] | `video/mw04-ricarica/foglio.png` |
| FA-21 | **titolo «FOLLOW. ART» che sale e si assesta** | fine del velo | lettere altissime in bianco, `transform` e `opacity`; la dimensione del carattere è tra le proprietà della transizione da 1500 ms | 1500 ms `cubic-bezier(0.55, 0, 0.1, 1)` su `opacity, transform, font-size` [L, runtime]; il tratto di cambio del video: 12 s non separabili (la scena è sempre in movimento) | `video/mw04-ricarica/tratto-2.jpg` |
| FA-22 | frase, barra e «Join» che compaiono in cascata dopo il titolo | fine del velo | testo e riquadro | [V] | `video/mw04-ricarica/foglio.png` |
| FA-23 | **tratto di pennello nero che si disegna** sotto le carte | fine del velo | forma nera disegnata a tratti (nel canvas o in un elemento a parte: non l'ho distinto) | [V] | `video/mw04-ricarica/foglio.png` (casella 10) |
| FA-24 | **carosello 3D di carte in rotazione continua** | a riposo, sempre | carte nere curve con foto, ombra ellittica che gira, asse inclinato | 145 fotogrammi in 19 s, una carta ogni circa 3,5 s a ~7,6 fps di disegno; non so se la velocità vera sia più alta [M, `video/mw02-carosello/tratto-1.jpg`] | `foto/w01`, `w03` |
| FA-25 | inclinazione del carosello | mouse sintetico che si sposta da destra a sinistra | angolo e posizione delle carte | cambia fra `w01` e `w03`; non distinto dalla rotazione a riposo [V] | `foto/w01`, `w03` |
| FA-26 | **sezioni a carte inclinate che salgono e coprono la precedente** | scorrimento (`scrollTop` 40 px ogni 50 ms) | `transform` (traslazione e leggera rotazione), il primo schermo resta fermo sotto | tratti del video di 41 s: a ~8-12 fps; il bordo superiore della carta passa dal basso al titolo in circa 4-5 s con quella velocità di scorrimento [M, `video/mw03-scorr`] | `video/mw03-scorr/foglio.png`, `foto/w04`-`w07` |
| FA-27 | barra in alto che prende il colore della sezione | scorrimento | `color`, `background` | 300 ms `cubic-bezier(0.25, 0.74, 0.22, 0.99)` e 400 ms `ease` [L, runtime] | `foto/w04`-`w07` |
| FA-28 | **tratto di pennello dietro «Join»** al passaggio | hover sul collegamento | forma nera disegnata dietro la parola | non misurato separatamente (visto fermo in `foto/w03`) [V] | `foto/w03` |
| FA-29 | cambio di colore delle voci della barra al passaggio | hover su «Pricing» e «Login» | `color` | **167 ms visibili** (6 fotogrammi, metà entro 67 ms, nove decimi entro 133 ms) e **100 ms** (3 fotogrammi) [M, `video/mw05-nav/`, zona 700,0 740x60]; CSS 300 ms | `video/w05-nav-hover-pennellata.mp4` |
| FA-30 | moto lento continuo | sempre | `transform`, 50 000 ms `linear`, infinito | [L, runtime]; bersaglio non identificato | `valori/w-desktop-1440-intro-webgl.json` |
| FA-31 | ripristino della posizione di scorrimento dopo la ricarica | ricarica | per 2 fotogrammi il fondo della pagina | [V] | `video/mw04-ricarica/foglio.png` |

Interruzioni e inversioni: scorrimento all'indietro non provato; ricarica durante lo scorrimento sì (FA-31). Movimento ridotto non provato (la prima visita: nessuna regola `prefers-reduced-motion` nel CSS). Costo e controllo: il carosello gira sempre, senza un comando per fermarlo; 9,9 fps a 1440x813.
Trasferimento (proposta): un oggetto di prova (la carta) che gira dietro il titolo; carte sovrapposte per i cambi di argomento; barra che prende il colore della sezione; 167 ms visibili per il cambio di colore di una voce.
