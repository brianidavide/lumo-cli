Questo è il programmino con cui segniamo le prenotazioni della sala prove (`node sala.mjs`, spiegato in `README.md`). Due cose:

1. ogni tanto accetta due prenotazioni che si sovrappongono, e dopo l'ultimo cambio dell'ora una prenotazione è finita un'ora prima. Trova perché e sistemalo.
2. aggiungi `node sala.mjs libere <data>`, che stampa gli intervalli liberi di quel giorno fra l'apertura e la chiusura.

Non cambiare il formato di `prenotazioni.json`, lo legge anche un altro programma. I test si lanciano con `node --test`.
