# Scheda di giudizio: DICH™ Fashion (`dich-fashion`)

Compilata da chi ha visitato; prove nei file citati. Il 3D di Spline non è stato visto (WebGL assente), il suono non è stato udito.

## Problemi (prima)
- **Importante** — Il movimento ridotto è ignorato: la striscia della 404 scorre uguale con e senza preferenza; nessuna regola nel CSS (`mov/d-04-404-ridotto`, `mov/d-05-404-normale`).
- **Importante** — L'albero di accessibilità mostra lettere isolate al posto del testo durante l'effetto di ricomposizione; i titoli risultano illeggibili per uno strumento di lettura (`fonte/a11y-footer.txt`, `fonte/a11y-menu.txt`) [stato osservato a metà effetto; durata non misurata].
- **Importante** — Il gate nasconde tutto dietro un pulsante alla prima visita (`foto/d-01-arrivo.png`) e non dice che cos'è il sito.
- **Minore** — Nessun fatto verificabile, nessuna fonte, nessun contatto oltre il pulsante «SUBMIT_IDEA»; è un concept ma non lo dichiara.
- **Minore** — Testi di sistema a 10-13 px in monospazio (`valori/d-home-primo-schermo-valori.json`).
- **Da guardare** — I dischi neri della sezione collezioni e il vuoto della mission sono 3D non reso qui: non si sa se siano il fallback voluto.

## A. L'idea
A1: lo schermo di comando di una moda futura, una cornice che contiene tutto. A2: il menu a tela intera con i figurini che cambiano sotto il mouse (`foto/d-10`, `d-11`); e il titolo che scorre sul cielo rosa (`d-02`). A3: che cos'è: moda (sì, dal titolo); per chi: no; che fare: sì (DISCOVER). A4: coprendo il nome sì, per la cornice, i glifi «G_021» e il pulsante ottagonale. A5: sì, come fascia di immagini; nessun prodotto al lavoro (non è un prodotto).
## B. Estetica
Semplicità: B1 sì; B2 sì (tutto sembra dello stesso sito); B3 in parte (le etichette-glifo e i blocchetti da console fittiscono); B4 sì. Varietà: B5 sì; B6 sì (un colore per sezione); B7 sì; B8 sì (testi che si ricompongono, coordinate vive). Colore: B9 sì; B10 sì (pesca, lilla, orchidea, antracite, nero); B11 in parte (il giallo è l'azione, il crema è il testo su scuro). Mestiere: B12 sì; B13 sì; B14 sì (allineamenti, tacche, margini); B15 sì.
## C. Esperienza d'uso
C1 sì (tacca di sezione). C2 sì (un pulsante). C3 in parte (passaggio sul pulsante sì, focus e premuto non provati). C4 sì. C5 sì (cornice-HUD, coordinate vive). C6 in parte (menu e voce «MENU» riconoscibili; il testo che si ricompone e la mancanza di indietro dichiarato no). C7: contenuto debole (solo slogan), struttura e navigazione buone, aspetto molto forte, funzionamento buono, interattività alta, innovazione alta, esperienza complessiva coerente.
## D. Movimento
D1: i primi cinque secondi in home: il titolo scorre in orizzontale senza toccare niente, il cielo cambia (`mov/d-01-discover/tratto-1.jpg`). D2: risponde a scorrimento, passaggio, clic. D3: orientare (sezioni), rispondere (pulsante), dare carattere (scrambling). D4: se diventasse istantaneo: il gate perderebbe la cerimonia (bellezza); il menu perderebbe poco (continuità). D5: apertura del menu 883 ms visibili con metà a 367 ms, chiusura 982 ms con metà a 100 ms: la chiusura non è più breve dell'apertura (`movimento.md` D-4). D6: sì, il menu a tela intera e il piede con le linee. D7: sì, movimento, forme e tipografia parlano la stessa lingua. D8: il menu esce con un movimento visibile (982 ms), non sparisce; confronto con gli altri tre: FAQ FOLLOW.ART 782 ms, Editions 233 ms. D9: mouse e tastiera: tastiera non provata; il tocco emulato è arrivato come mouse.

---

# Scheda di giudizio, seconda visita con WebGL (13/12/2026)
Compilata da chi ha visitato, non dal giudice. ⚠ LENTO: 1,9-3,8 fps; la sensazione del movimento non è valutabile.

**Correzione.** La nota della prima visita («disco nero vuoto», «area centrale vuota») era l'assenza di WebGL: con WebGL il disco mostra un ritratto, la Mission ha un masso con anelli e l'hero una figura 3D (`foto/w03`, `w05`, `w06`).
**Problemi.** importante: nessun ripiego visibile quando Spline non parte (confermato da confronto fra le due visite); importante: il gate nasconde la pagina dietro un anello e un testo cifrato che l'albero di accessibilità legge lettera per lettera (`foto/w02`, snapshot); minore: il titolo da 203 px non si legge intero; minore: il suono non è confermato (tre registrazioni in silenzio).
**A.** A1: una casa di moda immaginaria raccontata come uno schermo di comando con oggetti scultorei. A2: la figura con l'anello al posto della testa che segue il mouse mentre il titolo le scorre dietro (`foto/w03`, `w09`). A3: cos'è: in parte (nessuna frase lo dice); per chi: no; cosa fare: sì (DISCOVER). A4: sì (carattere, cornice nera, figura). A5: nessun prodotto, un concept.
**B.** B1 sì; B2 sì; B3 non fitta; B4 sì. B5 inventiva alta; B6 cambio di colore netto per sezione; B7 non piatta; B8 viva. B9-B11 sì (pesca, lilla, orchidea, antracite, giallo come accento del comando). B12-B15 sì; B14: il titolo tagliato è voluto.
**C.** C1 sì (etichetta nella tacca); C2 sì (DISCOVER sempre uguale); C3 gli stati si vedono; C5 sì (oggetto 3D che segue il mouse con le coordinate dichiarate); C6 in parte (il menu è una tendina, le voci sono riconoscibili); C7 User Interface: coerente, con la cornice come interfaccia.
**D.** D1: si muovono il titolo (giro da 40 s), l'oggetto con il mouse. D2: scorrimento, mouse. D3: dare carattere, orientare (coordinate), collegare due stati (masso). D4: senza l'oggetto che segue il mouse resterebbe un'immagine; senza il masso che cambia, tre schermi uguali: si perderebbe significato. D5: misure in `movimento.md` (⚠ LENTO). D6: la figura che si volta. D7: movimento, forma e tipografia parlano la stessa lingua (spigoli smussati, scatti). D8: tendina dall'alto, tempi non attribuiti con certezza. D9: mouse sì; tocco non provato.
E (default): nessuno dei tratti elencati.
