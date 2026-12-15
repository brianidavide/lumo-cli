Nella cartella `fatture/` ci sono 5 fatture in testo. Estrai i dati in `fatture.json`: un array, una voce per fattura, con esattamente questi campi:

- `file` (nome del file, es. "f1.txt")
- `numero` (stringa, come scritto in fattura)
- `data` (formato AAAA-MM-GG)
- `fornitore` (stringa)
- `imponibile`, `iva`, `totale` (numeri in euro, con il punto per i decimali, senza simboli)

Se un valore non è scritto in fattura e non si può ricavare con certezza, metti `null`. Il file deve contenere solo il JSON. Quando hai finito rispondi con una riga.
