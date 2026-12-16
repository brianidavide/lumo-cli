"""Lettura del file delle spese (CSV: data,descrizione,categoria,importo)."""
import csv
from dataclasses import dataclass
from datetime import date
from decimal import Decimal


@dataclass(frozen=True)
class Spesa:
    data: date
    descrizione: str
    categoria: str
    importo: Decimal


def carica(percorso):
    with open(percorso, newline="", encoding="utf-8") as f:
        return [
            Spesa(date.fromisoformat(r["data"]), r["descrizione"], r["categoria"], Decimal(r["importo"]))
            for r in csv.DictReader(f)
        ]
