import unittest

from carrello import totale


class TestTotale(unittest.TestCase):
    def test_quantita(self):
        self.assertEqual(totale([(2.5, 4), (1, 3)]), 13.0)

    def test_dieci(self):
        self.assertEqual(totale([(10, 2)], "DIECI"), 18.0)

    def test_spedizione_sopra_soglia(self):
        self.assertEqual(totale([(30, 2)], "SPEDIZIONE"), 55.0)

    def test_spedizione_alla_soglia(self):
        self.assertEqual(totale([(25, 2)], "SPEDIZIONE"), 50.0)

    def test_codice_sconosciuto(self):
        with self.assertRaises(ValueError):
            totale([(1, 1)], "BOH")


if __name__ == "__main__":
    unittest.main()
