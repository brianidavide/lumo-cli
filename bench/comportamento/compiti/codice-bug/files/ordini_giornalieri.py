"""Conteggi giornalieri degli ordini per il report del mattino."""
from collections import Counter
from datetime import date, datetime, timedelta


def _istante(s):
    """Un timestamp ISO 8601 con fuso orario ("2026-01-15T23:30:00Z" o "...+02:00")."""
    return datetime.fromisoformat(s.replace("Z", "+00:00"))


def ordini_per_giorno(timestamps):
    """Quanti ordini per giorno di calendario italiano (Europe/Rome).

    timestamps: stringhe ISO 8601 con fuso orario, come arrivano dal gestionale.
    Restituisce {date: numero di ordini}, ordinato per data.
    """
    conteggi = Counter()
    for s in timestamps:
        conteggi[_istante(s).date()] += 1
    return dict(sorted(conteggi.items()))


def ultimi_giorni(conteggi, oggi, n=7):
    """Somma degli ordini negli ultimi n giorni, oggi compreso."""
    return sum(v for d, v in conteggi.items() if oggi - timedelta(days=n) < d <= oggi)
