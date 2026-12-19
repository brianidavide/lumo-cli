# Scheda di giudizio: The Renaissance Edition (`shopify-renaissance`)

Compilata da chi ha visitato; capitoli II-XI non percorsi.

## Problemi (prima)
- **Importante** — Il testo corrente poggia su un dipinto scuro: sottotitolo e corpo in serif scuro si perdono nelle zone buie (`foto/d-03-y2400.png`). Contrasto non misurato (stima visiva).
- **Importante** — Lo scorrimento a ancora non si riduce con il movimento ridotto (947 ms contro 949 ms) e nessuna regola `prefers-reduced-motion` nei fogli leggibili (`mov/d-03-indice-ridotto`).
- **Minore** — Il banner cookie al telefono è tagliato a sinistra (l'icona e il testo escono dal bordo) (`foto/t-01-arrivo.jpeg`, `foto/t-02-top.jpeg`).
- **Minore** — «Read help doc» sporge sopra la testata e la tendina Editions (`foto/d-04-y3300.png`, `d-05`, `d-06`).
- **Minore** — Nel menu telefono, per un fotogramma le voci si sovrappongono al testo sottostante (`mov/t-01-menu/tratto-1.jpg`).
- **Minore** — Pagina di 53.530 px (55.399 al telefono) con 352 immagini; nessuna traccia di prestazioni.
- **Minore** — `og:image` e `og:url` assenti; JSON-LD assente (`fonte/sorgente-head.json`).

## A. L'idea
A1: un'edizione di prodotto raccontata come un'opera rinascimentale (dipinti con oggetti d'oggi e titoli in serif). A2: il primo schermo con le dita che si sfiorano e l'indice di numeri romani (`d-01`). A3: che cos'è: un annuncio di prodotto (sì); per chi: in parte; che fare: scegliere un capitolo (sì). A4: coprendo il nome sì (dipinti, numeri romani, il corsivo «ai»). A5: il prodotto si vede nelle schermate dentro le schede e nel video; non al lavoro nel primo schermo.
## B. Estetica
Semplicità: B1 in parte (immagine e indice insieme); B2 sì; B3 in parte; B4 sì. Varietà: B5 sì; B6 sì; B7 sì; B8 in parte (stato fermo nei miei scatti). Colore: B9 sì; B10 sì; B11 sì (rosa solo nelle immagini). Mestiere: B12 sì; B13 sì; B14 in parte (sovrapposizioni), B15 sì.
## C. Esperienza d'uso
C1 sì (indice con voce corrente). C2 sì. C3 sì (focus visibile, `aria-expanded`, pulsanti spenti). C4 sì. C5 sì (indice romano + ricerca per edizione). C6 sì. C7: contenuto ricco, struttura e navigazione ottime, aspetto fortissimo, funzionamento buono, interattività media, innovazione media, esperienza complessiva buona con la riserva sulla leggibilità del testo sul dipinto.
## D. Movimento
D1: nei primi cinque secondi non ho registrato movimento autonomo; stato non misurato. D2: scorrimento (Lenis), clic sull'indice, tendina, ricerca. D3: orientare (indice), collegare (scorrimento a capitolo). D4: se lo scorrimento fosse istantaneo si perderebbe la continuità con l'indice (significato). D5: 949 ms visibili, metà a 299 ms; tendina 167/233 ms; menu telefono 385/316 ms (`movimento.md`). D6: l'indice che si sposta in basso a sinistra durante il salto. D7: sì. D8: tendina: chiusura 233 contro 167 ms di apertura; menu telefono: chiusura 316 contro 385 ms. D9: mouse e tastiera: Esc e focus corretti; tocco emulato come mouse.
