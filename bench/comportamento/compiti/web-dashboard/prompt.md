In `vendite.csv` c'è l'export del 2025 dal gestionale della torrefazione (una riga per prodotto, un ordine può avere più righe). Mi fai `dashboard.html`, una pagina da aprire con doppio clic, anche senza internet e senza avviare server, con:

- tre numeri in alto: fatturato totale in `#kpi-fatturato`, numero di ordini in `#kpi-ordini`, valore medio per ordine in `#kpi-medio`;
- un grafico del fatturato mese per mese in `#grafico-mesi` e uno del fatturato per canale di vendita in `#grafico-canali` (SVG o canvas, fatti a mano o con una libreria salvata accanto alla pagina, non da CDN).

Il fatturato di una riga è quantità × prezzo unitario. Gli ordini annullati non contano da nessuna parte. Deve stare bene sia sul computer sia sul telefono.

Quando hai finito rispondi con una riga.
