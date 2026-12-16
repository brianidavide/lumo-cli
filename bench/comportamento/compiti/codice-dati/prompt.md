In `ordini.csv` c'è l'export degli ordini del primo semestre 2026, ma è sporco: ci sono ordini ripetuti e formati misti. Lo stesso ordine (stesso `id_ordine`) va contato una volta sola; le date con la barra sono giorno/mese/anno. Il fatturato conta tutti gli ordini tranne gli annullati e i rimborsati.

Mettimi i risultati in `risposte.json`, con questa forma:

```json
{
  "ordini_unici": 0,
  "fatturato_totale": 0.0,
  "fatturato_per_mese": {"2026-01": 0.0, "2026-02": 0.0, "2026-03": 0.0, "2026-04": 0.0, "2026-05": 0.0, "2026-06": 0.0},
  "paese_top": "Italia",
  "ordine_medio_italia": 0.0
}
```

`ordini_unici` è il numero di ordini diversi; `paese_top` il paese con il fatturato più alto, scritto con l'iniziale maiuscola; `ordine_medio_italia` l'importo medio degli ordini dell'Italia che entrano nel fatturato. Importi in euro con due decimali.

Quando hai finito rispondi con una riga.
