# Cassa comune

Le spese della casa. In `spese.json` ogni spesa ha chi ha pagato, quanto (in euro) e fra chi si divide.

    python3 cassa.py saldi          # quanto deve avere (+) o dare (-) ciascuno
    python3 cassa.py aggiungi Ada 25,50 "pizza" Ada,Leo,Sara

I saldi sommano sempre a zero. I test: `python3 -m unittest`.
