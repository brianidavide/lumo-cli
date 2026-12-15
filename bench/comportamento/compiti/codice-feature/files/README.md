# spese

Piccolo strumento a riga di comando per tenere d'occhio le spese di casa, scritte in un file CSV
con le colonne `data,descrizione,categoria,importo` (date `AAAA-MM-GG`, importi con il punto).

## Uso

```
python3 -m spese elenco      # tutte le spese in ordine di data
python3 -m spese totale      # la somma
python3 -m spese categorie   # la somma per categoria
```

Ogni comando accetta `--file percorso.csv` (predefinito: `spese.csv` nella cartella corrente).

## Test

```
python3 -m unittest
```
