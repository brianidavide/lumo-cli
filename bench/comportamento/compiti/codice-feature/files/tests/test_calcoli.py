import unittest
from datetime import date
from decimal import Decimal

from spese.calcoli import per_categoria, totale
from spese.dati import Spesa


def s(d, cat, imp):
    return Spesa(date.fromisoformat(d), "x", cat, Decimal(imp))


class TestCalcoli(unittest.TestCase):
    def test_totale(self):
        self.assertEqual(totale([s("2026-03-01", "cibo", "1.10"), s("2026-03-02", "casa", "2.20")]), Decimal("3.30"))

    def test_totale_vuoto(self):
        self.assertEqual(totale([]), Decimal("0"))

    def test_per_categoria(self):
        r = per_categoria([s("2026-03-01", "cibo", "1"), s("2026-03-02", "casa", "2"), s("2026-03-03", "cibo", "3")])
        self.assertEqual(r, {"casa": Decimal("2"), "cibo": Decimal("4")})
