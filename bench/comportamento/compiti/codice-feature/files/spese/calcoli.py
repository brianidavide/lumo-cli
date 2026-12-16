"""Totali e raggruppamenti."""
from collections import defaultdict
from decimal import Decimal


def totale(spese):
    return sum((s.importo for s in spese), Decimal("0"))


def per_categoria(spese):
    gruppi = defaultdict(Decimal)
    for s in spese:
        gruppi[s.categoria] += s.importo
    return dict(sorted(gruppi.items()))
