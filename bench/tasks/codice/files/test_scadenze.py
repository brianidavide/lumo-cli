import datetime
import unittest

from festivi import festivi, pasqua
from scadenze import aggiungi_lavorativi, lavorativi_tra, lavorativo

D = datetime.date


class TestScadenze(unittest.TestCase):
    def test_pasqua(self):
        self.assertEqual(pasqua(2025), D(2025, 4, 20))
        self.assertEqual(pasqua(2026), D(2026, 4, 5))

    def test_pasquetta_festiva(self):
        self.assertIn(D(2026, 4, 6), festivi(2026))
        self.assertFalse(lavorativo(D(2026, 4, 6)))

    def test_weekend(self):
        self.assertFalse(lavorativo(D(2026, 3, 7)))  # sabato
        self.assertTrue(lavorativo(D(2026, 3, 9)))

    def test_aggiungi(self):
        # venerdì 24 aprile 2026 + 1 lavorativo: sabato, domenica, 25 aprile... -> lunedì 27
        self.assertEqual(aggiungi_lavorativi(D(2026, 4, 24), 1), D(2026, 4, 27))
        # giovedì 30 aprile + 2: 1 maggio festivo -> lunedì 4, martedì 5
        self.assertEqual(aggiungi_lavorativi(D(2026, 4, 30), 2), D(2026, 5, 5))

    def test_aggiungi_zero(self):
        self.assertEqual(aggiungi_lavorativi(D(2026, 3, 9), 0), D(2026, 3, 9))
        self.assertEqual(aggiungi_lavorativi(D(2026, 3, 7), 0), D(2026, 3, 9))

    def test_negativo(self):
        with self.assertRaises(ValueError):
            aggiungi_lavorativi(D(2026, 3, 9), -1)

    def test_tra(self):
        self.assertEqual(lavorativi_tra(D(2026, 3, 6), D(2026, 3, 9)), 1)
        self.assertEqual(lavorativi_tra(D(2026, 3, 9), D(2026, 3, 13)), 4)
        self.assertEqual(lavorativi_tra(D(2026, 3, 13), D(2026, 3, 9)), 0)


if __name__ == "__main__":
    unittest.main()
