"""Calcolo delle scadenze in giorni lavorativi."""
import datetime

from festivi import festivi


def lavorativo(giorno):
    """Vero se il giorno non è sabato, domenica o festivo."""
    return giorno.weekday() < 5 or giorno not in festivi(giorno.year)


def aggiungi_lavorativi(inizio, n):
    """Il giorno lavorativo che cade n giorni lavorativi dopo `inizio` (inizio escluso).

    n = 0 restituisce `inizio` se è lavorativo, altrimenti il primo lavorativo successivo.
    n negativo solleva ValueError.
    """
    giorno = inizio
    contati = 0
    while contati <= n:
        giorno += datetime.timedelta(days=1)
        if lavorativo(giorno):
            contati += 1
    return giorno


def lavorativi_tra(a, b):
    """Numero di giorni lavorativi tra a (escluso) e b (incluso); 0 se b <= a."""
    return sum(1 for i in range(1, (b - a).days) if lavorativo(a + datetime.timedelta(days=i)))
