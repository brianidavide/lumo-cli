"""Intervalli di tempo (in secondi dall'inizio della registrazione) per il report di occupazione delle sale.

Ogni intervallo è una coppia (inizio, fine) di interi, semiaperto: copre inizio, non fine.
"""


def lunghezza_coperta(intervalli):
    """La lunghezza totale coperta da almeno un intervallo (le parti sovrapposte contano una volta)."""
    raise NotImplementedError


def massima_sovrapposizione(intervalli):
    """(conteggio, punto): il massimo numero di intervalli che coprono uno stesso punto, e il punto più piccolo dove succede."""
    raise NotImplementedError
