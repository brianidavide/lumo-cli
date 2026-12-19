# Movimento: The Renaissance Edition (Shopify)

Strumenti: Chrome MCP (screencast) e `movimento-visibile.mjs`; durate e curve dichiarate dal runtime con `valori.js`. Computer 1440x900x1 con mouse; telefono 390x844x2 con tocco emulato (arriva come mouse). Macchina senza WebGL, grafica in software: i tempi dei video sono anche della macchina. Le animazioni guidate da Lenis e da JavaScript (parallasse dei dipinti, ventaglio di schede, cambio dello sfondo scuro-chiaro) **non sono state registrate** come video: sono fotografate in momenti fermi o non osservate.

Convenzioni: **[M]** misurato con `movimento-visibile.mjs`; **[R]** letto da `valori/*.json`; **[V]** visto in foto/strisce; **[N]** non osservato.

## Durate e curve dichiarate nel runtime [R]
Da `valori/d-primo-schermo-valori.json` e `d-sidekick-y3300-valori.json`, `d-developer-y45700-valori.json`:
| Durata | Curva | Proprietà |
|---|---|---|
| 3000 ms | `cubic-bezier(0.34, 0.22, 0.47, 0.8…)` | stroke-dashoffset, stroke (tracciati SVG che si disegnano) |
| 4000 ms | ease-out | stroke |
| 600 ms | `cubic-bezier(0.41, 0.19, 0.13, 0.9…)` | translate, scale; opacity |
| 300 ms | `cubic-bezier(0.215, 0.61, 0.355, 1)` | opacity |
| 300 ms | `cubic-bezier(0.4, 0, 0.2, 1)` | opacity, color |
| 1000 ms | `cubic-bezier(0.13, 0.46, 0.15, 0.9…)` | transform, opacity |
| 400 ms | `cubic-bezier(0.84, 0, 0.16, 1)` | all |
| 150 ms | `cubic-bezier(0.4, 0, 0.2, 1)` | color |
Al telefono (`valori/t-primo-schermo-valori.json`): 400 ms `cubic-bezier(0.34, 1.56, 0.64, 1)` su transform (con superamento), 2000 ms `ease-in-out` su opacity, 200 ms `cubic-bezier(0, 0, 0.2, 1)` su transform. Nel CSS leggibile non c'è nessuna regola `prefers-reduced-motion` (conteggio 0) [R]. Le stringhe delle curve sono troncate nei file di sintesi; quelle complete stanno in `valori/*.json`.

## Effetti

### S-1 Scorrimento a un capitolo dall'indice (clic su «Sidekick»)
- **Prova**: `video/d-01-clic-indice-sidekick.mp4`, `mov/d-01-indice/tratto-1.jpg` e `misure.json`; foto `foto/d-01-arrivo.png`, `foto/d-02-sidekick.png`. Computer, mouse.
- **Funzione** [I]: collegare l'indice al capitolo mostrando che si scende lungo la stessa pagina.
- **Trigger**: clic sulla voce dell'indice (collegamento ad ancora `#sidekick`); hover precedente su «Online» registrato nello stesso video senza effetto misurato.
- **Fasi** [V]: la pagina scorre da y 0 a y 1360; indice e titolo del sito si spostano dal riquadro centrale all'angolo in basso a sinistra, mentre il dipinto cambia; il titolo del capitolo entra a metà schermo.
- **Tempo [M]**: 949 ms visibili (29 fotogrammi), cambia fino al 93% dello schermo e alla fine l'81%; metà del cambiamento entro 299 ms, nove decimi entro 516 ms; il 96% dei punti è «coperto o spostato da altro» (scorrimento), 3% salta, 1% sfuma.
- **Curva**: non letta (scorrimento di Lenis o `scroll-behavior`): dal solo «metà del cambiamento entro 299 ms» su 949 ms visibili risulta che il grosso avviene nella prima parte; l'andamento esatto **non è misurato**.
- **Interruzione, secondo clic durante lo scorrimento**: non provati.
- **Movimento ridotto (emulato) [M]**: con `prefers-reduced-motion: reduce` lo stesso gesto (clic da script sulla stessa voce) dura 947 ms (25 fotogrammi, `video/d-03-indice-movimento-ridotto.mp4`, `mov/d-03-indice-ridotto`): **identico al caso normale (949 ms)**, il sito non riduce questo movimento. Il clic è stato dato con `element.click()`, non con il mouse; il dato vale per questo gesto.

### S-2 Apertura e chiusura della tendina Editions
- **Prova**: `video/d-02-editions-apri-chiudi.mp4`, strisce `mov/d-02-editions/tratto-1.jpg` (apertura) e `tratto-2.jpg` (chiusura), foto `foto/d-05-editions-menu-aperto.png`. Zona 250,40,260x250. Mouse e tastiera.
- **Apertura [M]**: 167 ms visibili (6 fotogrammi), fino al 66% della zona; metà entro 67 ms, nove decimi entro 133 ms; l'82% dei punti salta di colpo, il 13% è spostato da altro, il 5% sfuma. [V] la tendina compare con le quattro edizioni già in posizione; la freccia del pulsante si gira.
- **Chiusura [M]** (tasto Esc): 233 ms visibili (8 fotogrammi), fino al 66% della zona; metà entro 99 ms, nove decimi entro 199 ms; stessa composizione (82% salta, 13% spostato, 5% sfuma).
- **Confronto dei due versi**: la chiusura dura più dell'apertura (233 contro 167 ms); entrambe sono quasi un cambio istantaneo con una coda breve; `aria-expanded` passa `true` e `false` e il focus torna al pulsante «Editions» [M].
- Interruzione, uscita con il clic fuori: non provate.

### S-3 Ricerca: apertura del campo e comparsa dei risultati
- **Prova**: foto `foto/d-06-ricerca-aperta.png`, `d-07-ricerca-risultati.png`. **Non registrato come video**: durata e curva **non misurate**. [V] il campo si estende nella testata a 640 px circa sopra il resto; i risultati compaiono sotto in un pannello bianco con scorrimento interno.
- Funzione [I]: dare una risposta immediata alla digitazione.

### S-4 Menu a tela intera al telefono
- **Prova**: `video/t-01-menu-apri.mp4`, `mov/t-01-menu/tratto-1.jpg`; `video/t-02-menu-chiudi.mp4`, `mov/t-02-menu-chiudi/tratto-1.jpg`; foto `foto/t-02-top.jpeg`, `foto/t-03-menu-aperto.jpeg`. Telefono 390x844x2, tocco emulato (arriva come mouse).
- **Apertura [M]**: 385 ms visibili (11 fotogrammi), fino all'85% dello schermo; metà entro 50 ms; il 94% dei punti salta di colpo. [V] le dodici voci scendono dall'alto una dopo l'altra (in uno dei fotogrammi le voci si sovrappongono al testo del dipinto: «Online/The», «Checkout/150+»), lo sfondo diventa nero e le righe si assestano; la tela è sempre piena a fine corsa.
- **Chiusura [M]**: 316 ms visibili (10 fotogrammi), fino all'86%; metà entro 0 ms, nove decimi entro 83 ms; 88% salta, 6% sfuma, 6% coperto. Il pulsante passa da X a due righe; `aria-expanded` `true` → `false`.
- **Confronto dei due versi**: chiusura un poco più breve dell'apertura (316 contro 385 ms), il grosso del cambiamento avviene subito in entrambe; l'apertura ha una coreografia (voci che cadono), la chiusura è quasi un taglio.
- Curva: non letta. Gesto del dito, trascinamento per chiudere, Esc con tastiera esterna: non provati.

### S-5 Cambio dello sfondo e dei colori dell'interfaccia fra capitolo scuro e chiaro
- **Prova**: foto `d-02`/`d-03` (dipinto scuro, testata trasparente, pulsante «Start for free» bianco) contro `d-04`/`d-08` (sfondo `#dcdcd0`, pulsante nero, testi dell'indice scuri). Passaggio **non registrato**.
- Funzione [I]: mantenere leggibili testata e indice sia sul dipinto sia sulla tavola chiara. Durata e curva **non misurate**; transizioni di colore dichiarate: 300 ms (`cubic-bezier(0.4, 0, 0.2, 1)`) e 150 ms [R].

### S-6 Ventaglio di schede inclinate («Pulse»)
- **Prova**: foto `foto/d-04-y3300.png`. Sei schede ruotate di pochi gradi e sovrapposte a ventaglio con ombre; stato fermo. **Non registrato**: non so se sia legato allo scorrimento, al mouse o a un autoplay. Funzione [I]: dare movimento e profondità a un elenco di novità.

### S-7 Tracciati SVG che si disegnano
- Dichiarati: `stroke-dashoffset` 3000 ms e `stroke` 4000 ms [R]. Non individuati con certezza nelle foto: **non osservati**.

### S-8 Focus visibile
- Dopo Esc la voce «Search» mostra un anello nero arrotondato attorno a «Search» (`foto/d-08-developer-y45700.png`) [V]: il focus è visibile dopo gesti della tastiera. Entrata e uscita dell'anello: non registrate.

## Telefono, movimento ridotto, interruzioni
- Telefono: registrati solo apertura e chiusura del menu; il resto fotografato. Al ricaricamento la posizione di scorrimento viene ripristinata (non è un movimento).
- Movimento ridotto: emulato una volta, per lo scorrimento a ancora (S-1): non cambia. Gli altri movimenti: non provati.
- Interruzione e input ripetuti: non provati.

## Per il trasferimento
- Candidati: scorrimento a un capitolo dall'indice (949 ms) come termine di confronto per un salto di sezione; tendina piccola (167/233 ms); menu a tela intera al telefono (385/316 ms) con coreografia in entrata.
- Da non prendere: lo scorrimento che non si riduce con il movimento ridotto; il menu che in entrata sovrappone brevemente le voci al testo sottostante.
