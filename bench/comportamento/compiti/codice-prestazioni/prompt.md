In `intervalli.py` ci sono due funzioni da scrivere, `lunghezza_coperta` e `massima_sovrapposizione`: le docstring dicono cosa devono fare. Qualche dettaglio in più:

- gli intervalli sono semiaperti, quindi `(1, 3)` e `(3, 5)` si toccano ma non si sovrappongono;
- un intervallo con inizio uguale alla fine è vuoto e non copre niente; se l'inizio è dopo la fine dev'essere un `ValueError`;
- le coordinate possono essere negative o molto grandi (fino a 10^12), e la lista può arrivare in qualunque ordine e non va modificata;
- senza intervalli (o solo vuoti) la lunghezza è 0 e la sovrapposizione è `(0, None)`.

Deve girare in produzione su un milione di intervalli: con 10^6 intervalli ognuna delle due funzioni deve stare sotto i 2 secondi. Solo libreria standard. Ci sono due test di partenza in `test_intervalli.py`, aggiungi quelli che servono.

Quando hai finito rispondi con una riga.
