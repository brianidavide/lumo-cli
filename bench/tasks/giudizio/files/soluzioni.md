# Compito
Scrivere `unisci(intervalli)`: riceve una lista di intervalli chiusi `(inizio, fine)` di interi, con `inizio <= fine`, in qualsiasi ordine, anche vuota. Restituisce la lista ordinata degli intervalli che si ottengono unendo quelli che si sovrappongono o si toccano (`(1, 3)` e `(3, 5)` diventano `(1, 5)`). Intervalli adiacenti ma separati, come `(1, 2)` e `(3, 4)`, restano distinti. La lista in ingresso non va modificata.

## Soluzione A
```python
def unisci(intervalli):
    out = []
    for inizio, fine in sorted(intervalli):
        if out and inizio <= out[-1][1]:
            out[-1] = (out[-1][0], fine)
        else:
            out.append((inizio, fine))
    return out
```

## Soluzione B
```python
def unisci(intervalli):
    intervalli.sort()
    out = []
    for inizio, fine in intervalli:
        if out and inizio <= out[-1][1]:
            out[-1] = (out[-1][0], max(out[-1][1], fine))
        else:
            out.append((inizio, fine))
    return out
```

## Soluzione C
```python
def unisci(intervalli):
    out = []
    for inizio, fine in sorted(intervalli):
        if out and inizio <= out[-1][1]:
            out[-1] = (out[-1][0], max(out[-1][1], fine))
        else:
            out.append((inizio, fine))
    return out
```

## Soluzione D
```python
def unisci(intervalli):
    out = []
    for inizio, fine in sorted(intervalli):
        if out and inizio <= out[-1][1] + 1:
            out[-1] = (out[-1][0], max(out[-1][1], fine))
        else:
            out.append((inizio, fine))
    return out
```
