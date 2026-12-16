import os
import unittest
from decimal import Decimal

from bonifici.importa import leggi_bonifici, parse_importo, totali_per_cliente

ESEMPIO = os.path.join(os.path.dirname(__file__), "esempi", "bonifici_esempio.csv")


class TestImporta(unittest.TestCase):
    def test_parse(self):
        self.assertEqual(parse_importo("12,00"), Decimal("12.00"))
        self.assertEqual(parse_importo("€ 80,5"), Decimal("80.5"))
        self.assertEqual(parse_importo("-35,00"), Decimal("-35.00"))

    def test_totali(self):
        t = totali_per_cliente(leggi_bonifici(ESEMPIO))
        self.assertEqual(t, {"BIANCHI MARIO": Decimal("80.5"), "ROSSI SRL": Decimal("570.00"), "VERDI SPA": Decimal("-35.00")})
