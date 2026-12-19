# Inventario di effetti e animazioni: Suno Studio (ID 14)

Visita del 2026-12-13, Chrome MCP (Chrome 158, grafica in software). Durate visibili da `movimento-visibile.mjs` (strisce e stampe in `movimento-*/` e `movimento-*.txt`); CSS dal runtime (`valori/*.json`). Sigle: **[M]** misura, **[S]** stima dai fotogrammi, **[L]** runtime/DOM, **[I]** interpretazione. Avvertenza: lo screencast di Chrome registra un fotogramma quando lo schermo cambia; in una pagina ferma la cadenza arriva a 134-200 ms e la precisione scende a quei valori. Il video del hero cambia sempre lo schermo, quindi dove non ho potuto restringere con `--zona` il rumore del video entra nelle misure.

## Riepilogo da `valori.js` (computer)
Transizioni di 150 ms `cubic-bezier(0.4,0,0.2,1)` su `color`/`transform`/`background-color` (13 volte nella zona delle copertine, 6 nel primo schermo); 75 ms stessa curva su `color`; 300 ms `ease-out` su `transform`/`opacity` (2-5); 3000 ms stessa curva su `d` (tracciato SVG, 4 elementi: il marchio o le icone); 700 ms `cubic-bezier(0.16,1,0.3,1)` su `opacity` (2); 200 ms `cubic-bezier(0.33,1,0.68,1)` su `opacity` [L: `valori/d-hero-valori.json`, `d-brani-valori.json`]. Nessuna animazione CSS in loop; il movimento continuo è tutto nei video.

## Effetti

### SU-M1 Video del programma nel primo schermo (loop)
- **Prova**: `video/d-arrivo.mp4`, `movimento-d-arrivo.txt`, `foto/d-01`. 
- **Funzione**: mostrare il prodotto prima di spiegarlo; dà vita alla pagina scura. [I]
- **Trigger**: automatico all'arrivo; il video HTML5 `muted loop` (non `autoplay` come attributo: avviato da script) [L].
- **Bersagli**: `<video>` 1920x1080, in una cornice arrotondata a sfondo bianco, con prospettiva già nel girato.
- **Tempo** [M]: durata 12,6 s, in ciclo; il cambio dello schermo è continuo (tratto 3 di `d-arrivo`: 9526 ms visibili, non finito alla fine del video; 94% coperto o spostato da altro: movimento di contenuto, non transizione).
- **Ciclo di vita**: si ferma fuori dallo schermo (paused true per i video sotto la piega; il primo gira finché visibile: non verificato lo stop in scorrimento) [L]; con `prefers-reduced-motion: reduce` il primo video è in pausa (avanza 0 s in 1 s) [M].
- **Varianti**: telefono: video ritagliato a una zona ravvicinata (`foto/m-01`); non c'è la prospettiva intera.
- **Curva e fisica**: non applicabili (video girato): dentro il video i movimenti sono del programma; non misurati.

### SU-M2 Video per gesto nei blocchi (MIDI, effetti, chat, flusso)
- **Prova**: `video/d-scroll-pagina.mp4`, `video/fotogrammi-scroll/foglio-16.png`; `evaluate_script` sulle proprietà dei video.
- **Funzione**: ogni video mostra un gesto d'uso accanto al testo che lo nomina. [I]
- **Trigger**: ingresso nello schermo [S: sono `paused: true` a pagina aperta e `paused: false` per il primo]; ripetizione a ogni passaggio non verificata. 
- **Bersagli**: 8 video: MIDI 6,4 s, effetti 12 s, chat 5,8 s, quattro del flusso (5,9; 11,1; 11 s; due non ancora caricati) in un carosello che condivide la stessa posizione.
- **Valori** [L]: `muted: true`, `loop: true`, `controls: false`, `autoplay: false` come attributo.
- **Varianti**: movimento ridotto: tutti fermi (primo frame); telefono: stessi video su una colonna.
- **Costo**: nove file video da 6-12 s da 1920 px; peso non misurato.

### SU-M3 Pannello «Products» (apri e chiudi)
- **Prova**: `video/d-menu-products-apri-chiudi.mp4`, `movimento-d-menu/tratto-1.jpg` (apertura) e `tratto-9.jpg` (chiusura), `foto/d-04`.
- **Funzione**: anteprima di due prodotti prima di aprirli; porta l'attenzione al pannello sfocando il resto. [I]
- **Trigger**: **clic** sulla voce (non al passaggio: `aria-expanded` passa a true), chiusura con **Esc**; il fuoco torna sul pulsante «Products» [L: `document.activeElement` = BUTTON Products].
- **Proprietà** [S, strisce]: prima la pagina dietro si sfoca (fotogramma a 0,80 s: titolo sfocato), poi il pannello compare con il testo che sale in opacità (0,95 s), a 1,22 s pieno.
- **Apertura** [M]: 1150 ms visibili nello stesso tratto (9 fotogrammi, uno ogni 134 ms: la cadenza è lenta), nella zona 0,0,1440,480: metà del cambiamento entro 150 ms, nove decimi entro 283 ms; 72% dei punti salta di colpo, 7% sfuma, 21% coperto o spostato da altro (effetto della sfocatura e del testo; la precisione è di un fotogramma da 134 ms).
- **Chiusura** [M]: nella striscia il pannello resta fino all'ultimo fotogramma mostrato e al successivo non c'è più, con la pagina chiara e l'anello di fuoco sul pulsante: nell'intervallo di un fotogramma (≤150 ms) il pannello scompare; non ho visto una dissolvenza. Tratto 9: 2683 ms misurati, ma include il tempo prima del tasto Esc (il pannello fermo) e non una durata di uscita. L'uscita è dunque **un taglio entro la cadenza del video**, a fronte di un'entrata di ~280 ms [S].
- **Curva**: non ispezionata (sfocatura e opacità).
- **Ciclo di vita**: interruzione a metà non provata.
- **Confronto interno**: l'uscita è più breve dell'entrata e senza dissolvenza visibile.

### SU-M4 Menu del telefono (apertura e chiusura)
- **Prova**: `video/m-menu-apri-chiudi.mp4`, `movimento-m-menu/tratto-1.jpg` e `tratto-2.jpg`, `foto/m-02`.
- **Funzione**: navigazione a tutto schermo con la sezione Products già aperta.
- **Trigger**: clic sul burger (390x844, `mobile,touch`: arrivo come mouse); chiusura con Esc, con X in alto a destra.
- **Apertura** [M]: tratto 1: 1082 ms visibili con metà entro 582 ms e nove decimi entro 649 ms; 66% sfuma, 20% salta, 14% coperto; ogni punto passa in 67 ms (mediana; nove decimi 466 ms). Nelle strisce il pannello compare come dissolvenza incrociata: la pagina si vede ancora attraverso a metà.
- **Chiusura** [M]: tratto 2: 2990 ms visibili ma non finito alla fine del video (inclusa la riapparizione del video del hero sotto); metà entro 533 ms, nove decimi entro 1867 ms; 64% salta, 26% coperto. Nelle strisce: dissolvenza incrociata inversa, poi il burger riappare con l'anello di fuoco (Esc rimette il fuoco sul pulsante). La durata di pura uscita non è separabile dal video sotto: stima ~500 ms [S].
- **Ciclo di vita**: body `overflow: clip visible` dopo la chiusura [L].

### SU-M5 Banner cookie: uscita
- **Prova**: `video/d-cookie-rifiuta.mp4`, `movimento-d-cookie/tratto-2.jpg` (zona 0,770,1440,130).
- **Trigger**: clic su «Reject All».
- **Esito** [M]: tratto 2: 2552 ms visibili nella zona del banner (fino al 78% della zona cambia), ma contiene video sotto la zona; nella striscia il banner è presente a 1,05 s e assente a 1,63 s: l'uscita avviene tra questi due fotogrammi (≤ ~0,6 s); la forma (dissolvenza o scorrimento) non si risolve con la cadenza del video: **non stabilita**. Il clic ha spostato il fuoco sul corpo (`activeElement` = BODY) [L].

### SU-M6 Carosello «Made in Suno Studio» (avanti)
- **Prova**: `video/d-carosello-avanti.mp4`, `movimento-d-carosello/` (zona 100,260,1220,420), `movimento-d-carosello.txt`.
- **Funzione**: sfogliare i brani.
- **Trigger**: clic sulla freccia destra; contenitore con `scroll-snap-type: x mandatory` [L: classi `snap-x snap-mandatory`].
- **Valori** [M]: spostamento orizzontale di 1065 px a un clic (su un contenuto di 2891 px in 1200 di larghezza); 466 ms visibili (13 fotogrammi), 70% della zona cambia al massimo (62% alla fine); coperto o spostato 92%: i punti si muovono (traslazione) e non sfumano; ogni punto passa in 333 ms (mediana, nove decimi 433), metà entro 200 ms, nove decimi entro 366 ms.
- **Curva**: scorrimento nativo con comportamento fluido; esatto easing non ispezionato.
- **Varianti**: la freccia sinistra è disabilitata a inizio corsa (`disabled` nell'albero); al telefono lo stesso contenitore si trascina (non provato col dito).

### SU-M7 FAQ: apertura e chiusura
- **Prova**: `video/d-faq-apri-chiudi.mp4`, `movimento-d-faq.txt` (zona 560,150,800,700), `foto/d-06`.
- **Funzione**: risposta lunga a richiesta.
- **Trigger**: clic (apertura), Invio con il fuoco sul sommario (chiusura); elemento nativo `<details>` [L].
- **Apertura** [M]: un solo fotogramma: cambio istantaneo, 15% della zona, nel rettangolo 638,479 612×323 (risposta compare tutta insieme).
- **Chiusura** [M]: 366 ms visibili (11 fotogrammi), metà entro 133 ms, nove decimi entro 283 ms, ogni punto 117 ms: i blocchi sotto risalgono (54% sfuma, 33% coperto/spostato); il rettangolo riguarda le voci sotto la risposta.
- **Ciclo di vita**: toggle; nessuna interruzione provata.
- **Nota**: l'asimmetria è insolita: l'apertura è un taglio, la chiusura si vede; l'apertura potrebbe essere animata e non campionata se il cambiamento è sotto la cadenza di registrazione (≥33 ms): la precisione è un fotogramma.

### SU-M8 Copertine dei brani: passaggio, riproduzione
- **Prova**: `foto/d-07` (tasto pausa sulla prima copertina), `valori/d-brani-valori.json` (transizioni 150 ms `cubic-bezier(0.4,0,0.2,1)` su colore/trasformazione e 300 ms `ease-out`) [L].
- **Funzione**: dire che si può ascoltare e che il brano suona.
- **Stati visti** [O]: a riposo icona di play in alto a sinistra e pillole «ascolti» e «Remix» in basso; in riproduzione l'icona diventa pausa; l'elemento `<audio>` ha `paused:false`.
- **Tempi visibili**: non misurati (nessun video del gesto).
- **Suono**: vedi `scheda.md` §12 (registrazione silenziosa, livello non verificato).

### SU-M9 Pulsanti, collegamenti e icone (microinterazioni)
- **Prova**: `valori/d-hero-valori.json` [L]: 75 ms e 150 ms, `cubic-bezier(0.4,0,0.2,1)` su `color`, `background-color`, `transform`. Stati visibili: anello di fuoco azzurro-viola con alone sul pulsante «Products» dopo Esc e sul burger (strisce di SU-M3 e SU-M4).
- **Tempi visibili**: non misurati.

### SU-M10 Tracciati SVG
- **Prova**: `valori/d-hero-valori.json`: 4 transizioni di 3000 ms `cubic-bezier(0.4,0,0.2,1)` su `d` [L]. Dove stiano (icona o forma) non l'ho identificato: lacuna.

### SU-M11 Sfocatura dietro i pannelli e sotto la testata
- **Prova**: `foto/d-04` (pagina sfocata sotto il pannello), `foto/d-08` (velo sfocato sotto la testata). Effetto statico che cambia durante il gesto (SU-M3): la sfocatura compare prima del pannello (0,80 s).

## Interruzioni, uscite, varianti: tabella riassuntiva
| Gesto | Entrata (visibile) | Uscita (visibile) | Interruzione provata | Telefono | Movimento ridotto |
|---|---|---|---|---|---|
| Pannello Products | ~280 ms a nove decimi (cadenza 134 ms) | taglio entro ≤150 ms | no | menu a tutto schermo: dissolvenza incrociata, metà a 582 ms | non provato |
| Banner cookie | — | tra 1,05 e 1,63 s (forma non risolta) | no | non provato | non provato |
| Carosello | 466 ms, metà a 200 | — (scorrimento) | no | non provato col dito | non provato |
| FAQ | 1 fotogramma (taglio) | 366 ms, metà a 133 | no | non misurato | non provato |
| Video | all'ingresso nello schermo | pausa fuori vista | — | stessa logica | fermi |

## Cosa non si è potuto osservare
Curve esatte; forma e durata dell'uscita del banner; apertura del selettore lingua del piè di pagina; tempi dell'effetto delle copertine; suono; interruzione a metà di pannello, menu e FAQ; trascinamento col dito del carosello.
