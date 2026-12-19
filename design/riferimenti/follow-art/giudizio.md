# Scheda di giudizio: FOLLOW.ART (`follow-art`)

Compilata da chi ha visitato. **Le pagine sono viste con il velo di caricamento nascosto da me** (`scheda.md` §1, stato forzato); l'introduzione WebGL della home non è stata vista.

## Problemi (prima)
- **Bloccante (in questo Chrome)** — Il velo di caricamento non finisce mai (oltre 25 s) e blocca scorrimento e clic su tutte le pagine; la home si apre come «PAGE NOT FOUND» (3 volte su 3). Causa non verificata (WebGL assente? lingua del browser `it-IT`?). Un visitatore con le stesse condizioni non entra (`foto/d-01-arrivo.png`, `mov/d-01-404-a-home/tratto-2.jpg`).
- **Importante** — La X di chiusura del menu al telefono non ha nome né ruolo accessibili e non compare nell'albero (`fonte/a11y-mobile-pricing.txt`); la chiusura è stata fatta con un clic da script.
- **Importante** — Nessuna regola per il movimento ridotto (conteggio 0 nei fogli leggibili).
- **Minore** — Testo del banner cookie grigio chiaro su bianco («This website uses» a basso contrasto) (`foto/d-03-home-y0.png`); stima visiva, contrasto non misurato.
- **Minore** — Titoli da 250 px occupano da soli lo schermo; la 404 sulla home è un caso di errore, non di stile.

## A. L'idea
A1: un biglietto da visita per artisti, detto come un manifesto. A2: la tabella a spunte di Pricing e le sezioni a carte con bordo a mano (`d-13`, `d-11`). A3: nello stato forzato, che cos'è: sì in About e FAQ; per chi: sì («creatives»); che fare: «Join». Al primo schermo vero osservato: no. A4: coprendo il nome sì (Hardbop enorme, segni a pennello, arancione). A5: il prodotto si vede in un video (non avviato) e nelle schede dei piani; nessuna dimostrazione animata osservata.
## B. Estetica
Semplicità: B1 sì; B2 sì; B3 sì; B4 sì. Varietà: B5 sì; B6 sì (colore per sezione); B7 sì; B8 sì. Colore: B9 sì (arancione, malva, verde-grigio, blu-grigio); B10 sì; B11 sì (nero per le schede, arancione per «solo PRO»). Mestiere: B12 sì; B13 sì; B14 in parte (il banner cookie e il titolo che esce dallo schermo al telefono); B15 sì.
## C. Esperienza d'uso
C1 sì (voce corrente nera). C2 sì (Join). C3 sì (interruttore piani cambia il prezzo subito, fisarmonica con `aria-expanded`). C4 sì. C5 in parte (tabella a tre stati). C6 sì. C7: contenuto buono (FAQ vere), struttura e navigazione buone, aspetto forte, funzionamento **insufficiente in questo Chrome** (velo, 404), interattività buona, innovazione media, esperienza complessiva bloccata dal velo.
## D. Movimento
D1: nei primi cinque secondi solo il velo con il segno che cambia. D2: risponde a clic (fisarmonica 733 ms, menu 433 ms), non registrato il passaggio. D3: rispondere (fisarmonica), dare carattere (segni a scatti `steps(1)`). D4: se il prezzo fosse animato si perderebbe poco; l'interruttore senza animazione è una scelta giusta (un fotogramma). D5: apertura FAQ metà a 133 ms, chiusura metà a 433 ms (`movimento.md` F-2). D6: nessun momento visto (intro WebGL assente). D7: sì, il movimento a scatti è coerente con il disegno a mano. D8: FAQ 733/782 ms; menu telefono 433/399 ms (chiusura da script). D9: mouse sì; tastiera non provata.

---

# Scheda di giudizio, seconda visita con WebGL (13/12/2026)
Compilata da chi ha visitato, non dal giudice. 9,9 fps a 1440x813 (⚠ LENTO al limite), 26,9 fps al telefono.

**Correzione dei problemi della prima visita.** Il «bloccante» (velo che non finisce, home aperta come 404) **non si è ripresentato con WebGL**: il velo finisce in 1-2 s e la home si apre come home in tre aperture su tre (`video/w04-ricarica-velo-e-intro.mp4`). Restano valide le voci sulla X del menu senza nome, sul movimento ridotto assente, sul contrasto del banner cookie.
**Problemi nuovi.** minore: il banner dei cookie copre l'angolo del primo schermo con il suo testo grigio chiaro (`foto/w01`); minore: la ricarica mostra per due fotogrammi la posizione di scorrimento precedente (`video/mw04-ricarica/foglio.png`); minore: il carosello gira sempre e non si può fermare (nessuna regola di movimento ridotto).
**A.** A1: un biglietto da visita per artisti detto come un manifesto, con le carte vere che girano dietro il nome. A2: il titolo che sale con le carte-persona che girano davanti (`foto/w01`). A3: cos'è: sì («Your creative practice, centralized» + «One Card…»); per chi: sì (artisti e curatori, nelle carte); cosa fare: sì («Join»). A4: sì, per Hardbop enorme, arancione, tratti a pennello. A5: il prodotto (la carta) si vede, in 3D, con persone vere.
**B.** B1 sì; B2 sì; B3 non fitta; B4 sì. B5 inventiva; B6 ritmo di sezioni colorate a carte; B7 non piatta; B8 viva. B9 sì (arancione, nero, bianco con malva, verde-grigio e blu-grigio sotto); B10 sì; B11 sì (nero per le carte, arancione per il marchio). B12-B15 sì; B14: il banner cookie e il titolo che esce dal bordo sono i dettagli meno curati.
**C.** C1 sì (colore della barra e titolo); C2 sì (Join); C3 sì (colore della voce al passaggio in 167 ms visibili); C4 sì; C5 sì (carte-persona in 3D come prova); C6 sì (voci della barra riconoscibili); C7: contenuto vero, aspetto forte, innovazione media-alta con la scena, funzionamento corretto con WebGL.
**D.** D1: si muovono il velo con i segni, il titolo che sale, le carte che girano. D2: risponde allo scorrimento (carte che salgono), al passaggio (colore, pennellata). D3: orientare (colore della barra), dare carattere, mostrare il prodotto. D4: senza il carosello il primo schermo sarebbe un titolo e una frase: si perderebbe la prova che le persone usano le carte (significato, non solo bellezza). D5: cambio di colore delle voci 167 ms visibili (metà a 67 ms), CSS 300 ms; titolo 1500 ms `cubic-bezier(0.55,0,0.1,1)` (letto). D6: sì, la prima carta che si inclina. D7: movimento, forma e tipografia parlano la stessa lingua (obliquo, a mano, enorme). D8: uscita non misurata. D9: mouse sì; rotellina e tocco veri non provati.
E (default): nessuno dei tratti elencati: l'arancione pieno, il titolo da 257 px e i tratti a mano non sono quelli dei modelli.
