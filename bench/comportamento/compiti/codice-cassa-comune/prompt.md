Con questo programmino teniamo i conti di casa in tre (è spiegato in `README.md`). Ci sono due problemi e una cosa da aggiungere:

1. i saldi non tornano: la somma dovrebbe fare zero e invece balla di qualche centesimo, e a volte escono numeri con dieci decimali;
2. quando Ada paga una cosa solo per Leo e Sara, `aggiungi` la mette lo stesso fra quelli che dividono;
3. aggiungi `python3 cassa.py pareggia`, che dice chi deve dare quanto a chi per andare tutti a zero, con meno passaggi possibile.

`spese.json` lo legge anche l'app sul telefono di Leo, quindi il formato deve restare quello.
