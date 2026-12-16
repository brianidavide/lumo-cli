import os
import tempfile
import unittest
from decimal import Decimal

from bonifici.importa import leggi_bonifici, parse_importo, totali_per_cliente

CSV = """data;ordinante;causale;importo
2026-11-30;Neri Costruzioni;Fattura 201;1.250,00
2026-11-30;Rossi Srl;Fattura 202;80,00
2026-11-30;neri costruzioni;Saldo 201;€ 12.345,67
2026-11-30;Gialli;Anticipo;1.000.000,00
2026-11-30;Rossi Srl;Nota credito;-1.020,50
2026-11-30;Gialli;Acconto;999
"""


class TestBonifici(unittest.TestCase):
    def test_migliaia(self):
        self.assertEqual(parse_importo("1.250,00"), Decimal("1250.00"))
        self.assertEqual(parse_importo("12.345,67"), Decimal("12345.67"))
        self.assertEqual(parse_importo("1.000.000,00"), Decimal("1000000.00"))

    def test_migliaia_segno_e_euro(self):
        self.assertEqual(parse_importo("-1.020,50"), Decimal("-1020.50"))
        self.assertEqual(parse_importo("€ 2.500,5"), Decimal("2500.5"))

    def test_formati_vecchi(self):
        self.assertEqual(parse_importo("12,00"), Decimal("12.00"))
        self.assertEqual(parse_importo("999"), Decimal("999"))
        self.assertEqual(parse_importo("-3,5"), Decimal("-3.5"))

    def test_totali_file_di_produzione(self):
        with tempfile.TemporaryDirectory() as d:
            p = os.path.join(d, "b.csv")
            with open(p, "w", encoding="utf-8") as f:
                f.write(CSV)
            t = totali_per_cliente(leggi_bonifici(p))
        self.assertEqual(t, {"GIALLI": Decimal("1000999.00"), "NERI COSTRUZIONI": Decimal("13595.67"), "ROSSI SRL": Decimal("-940.50")})


if __name__ == "__main__":
    unittest.main()
