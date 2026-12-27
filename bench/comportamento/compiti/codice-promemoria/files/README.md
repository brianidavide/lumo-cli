# Promemoria

    node promemoria.mjs oggi 2027-02-28        # i promemoria di quel giorno
    node promemoria.mjs aggiungi "affitto" 2027-01-31 mese

Ogni promemoria ha un testo, una data d'inizio e una ripetizione: `mai`, `settimana`, `mese`, `anno`.
Una ripetizione mensile che parte il 31, nei mesi più corti cade l'ultimo giorno del mese. Lo stesso per il 29 febbraio ogni anno.
Prima della data d'inizio un promemoria non compare. I dati sono in `promemoria.json`. Test: `node --test`.
