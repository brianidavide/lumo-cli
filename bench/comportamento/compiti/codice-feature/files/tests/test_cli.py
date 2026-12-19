import io
import os
import unittest
from contextlib import redirect_stdout

from spese.cli import main

CSV = os.path.join(os.path.dirname(__file__), "..", "spese.csv")


def esegui(*argv):
    out = io.StringIO()
    with redirect_stdout(out):
        codice = main(list(argv))
    return codice, out.getvalue()


class TestCli(unittest.TestCase):
    def test_totale(self):
        self.assertEqual(esegui("totale", "--file", CSV), (0, "Totale: 1161.90\n"))

    def test_categorie(self):
        codice, out = esegui("categorie", "--file", CSV)
        self.assertEqual(codice, 0)
        self.assertIn("cibo: 213.80", out)

    def test_elenco(self):
        codice, out = esegui("elenco", "--file", CSV)
        self.assertEqual(len(out.strip().splitlines()), 9)
