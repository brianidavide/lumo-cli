# Compito
Scrivere `fine_mese(data)` che, dato un `datetime.date`, restituisce l'ultimo giorno dello stesso mese.

## Soluzione A
```python
import datetime

def fine_mese(data):
    if data.month == 12:
        return datetime.date(data.year, 12, 31)
    primo_del_prossimo = datetime.date(data.year, data.month + 1, 1)
    return primo_del_prossimo - datetime.timedelta(days=1)
```

## Soluzione B
```python
import datetime

def fine_mese(data):
    giorni = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]
    if data.year % 4 == 0:
        giorni[1] = 29
    return datetime.date(data.year, data.month, giorni[data.month - 1])
```
