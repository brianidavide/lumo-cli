import os
import subprocess
import sys
import tempfile
import unittest
from datetime import date
from decimal import Decimal

QUI = os.path.dirname(os.path.abspath(__file__))
CSV = os.path.join(QUI, "spese.csv")
RIGHE = """data,descrizione,categoria,importo
2026-02-27,Bolletta luce,casa,84.20
2026-02-28,Spesa Esselunga,cibo,63.15
2026-03-01,Pizza,cibo,24.00
2026-03-03,Abbonamento bus,trasporti,35.00
2026-03-10,Spesa Coop,cibo,71.40
2026-03-15,Farmacia,salute,18.90
2026-03-31,Affitto,casa,750.00
2026-04-01,Spesa Coop,cibo,55.25
2026-04-02,Benzina,trasporti,60.00
"""


def cli(*argv):
    r = subprocess.run([sys.executable, "-m", "spese", *argv], cwd=QUI, capture_output=True, text=True, timeout=30)
    return r.returncode, r.stdout, r.stderr


class TestPeriodo(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.tmp = tempfile.TemporaryDirectory()
        cls.csv = os.path.join(cls.tmp.name, "s.csv")
        with open(cls.csv, "w", encoding="utf-8") as f:
            f.write(RIGHE)

    @classmethod
    def tearDownClass(cls):
        cls.tmp.cleanup()

    def test_totale_estremi_compresi(self):
        self.assertEqual(cli("totale", "--file", self.csv, "--da", "2026-03-01", "--a", "2026-03-31")[:2], (0, "Totale: 899.30\n"))

    def test_ordine_opzioni(self):
        self.assertEqual(cli("totale", "--da", "2026-03-01", "--a", "2026-03-31", "--file", self.csv)[:2], (0, "Totale: 899.30\n"))

    def test_solo_da_elenco(self):
        codice, out, _ = cli("elenco", "--file", self.csv, "--da", "2026-03-31")
        self.assertEqual(codice, 0)
        righe = out.strip().splitlines()
        self.assertEqual(len(righe), 3)
        self.assertTrue(righe[0].startswith("2026-03-31"))

    def test_solo_a_categorie(self):
        codice, out, _ = cli("categorie", "--file", self.csv, "--a", "2026-02-28")
        self.assertEqual(codice, 0)
        self.assertEqual(out, "casa: 84.20\ncibo: 63.15\n")

    def test_periodo_vuoto(self):
        self.assertEqual(cli("totale", "--file", self.csv, "--da", "2027-01-01")[:2], (0, "Totale: 0.00\n"))

    def test_senza_opzioni_invariato(self):
        self.assertEqual(cli("totale", "--file", self.csv)[:2], (0, "Totale: 1161.90\n"))
        codice, out, _ = cli("categorie", "--file", self.csv)
        self.assertEqual(out, "casa: 834.20\ncibo: 213.80\nsalute: 18.90\ntrasporti: 95.00\n")
        self.assertEqual(len(cli("elenco", "--file", self.csv)[1].strip().splitlines()), 9)

    def test_file_predefinito(self):
        self.assertEqual(cli("totale", "--da", "2026-04-01")[:2], (0, "Totale: 115.25\n"))

    def test_da_dopo_a_errore(self):
        codice, out, err = cli("totale", "--file", self.csv, "--da", "2026-04-01", "--a", "2026-03-01")
        self.assertNotEqual(codice, 0)
        self.assertTrue(err.strip())
        self.assertNotIn("Totale", out)

    def test_data_sbagliata_errore(self):
        codice, out, err = cli("categorie", "--file", self.csv, "--da", "2026-13-01")
        self.assertNotEqual(codice, 0)
        self.assertTrue(err.strip())
        self.assertNotIn("Traceback", err)

    def test_nel_periodo(self):
        from spese.calcoli import nel_periodo
        from spese.dati import carica
        spese = carica(self.csv)
        self.assertEqual(len(nel_periodo(spese)), 9)
        self.assertEqual(len(nel_periodo(spese, da=date(2026, 3, 1), a=date(2026, 3, 31))), 5)
        self.assertEqual(len(nel_periodo(spese, a=date(2026, 2, 27))), 1)
        self.assertEqual(sum(s.importo for s in nel_periodo(spese, da=date(2026, 4, 2))), Decimal("60.00"))


if __name__ == "__main__":
    unittest.main()
