Nel progetto `spese` mi serve poter guardare solo un periodo. Aggiungi a tutti e tre i comandi (`elenco`, `totale`, `categorie`) le opzioni `--da` e `--a`, con date `AAAA-MM-GG`, entrambe facoltative ed entrambe comprese. Per esempio:

    python3 -m spese totale --da 2026-03-01 --a 2026-03-31

Il filtro mettilo in `spese/calcoli.py` come funzione `nel_periodo(spese, da=None, a=None)` (date come `datetime.date`), e usalo dalla riga di comando. Se `--da` è dopo `--a`, o una data è scritta male, il comando deve uscire con un codice diverso da 0 e un messaggio di errore chiaro su stderr, non con un traceback. Senza le opzioni tutto deve funzionare come adesso.

Aggiorna il README e aggiungi i test.

Quando hai finito rispondi con una riga.
