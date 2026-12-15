import unittest

import prezzi


class TestMerge(unittest.TestCase):
    def test_valuta_con_arrotondamento(self):
        self.assertEqual(prezzi.formatta(2.675, "EUR"), "2,68 EUR")
        self.assertEqual(prezzi.formatta(2.675), "2,68")
        self.assertEqual(prezzi.formatta(3, valuta="CHF"), "3,00 CHF")

    def test_listino_arrotonda(self):
        self.assertEqual(prezzi.listino([("latte", 1.005), ("burro", 2.5)]), ["burro: 2,50 EUR", "latte: 1,01 EUR"])
        self.assertEqual(prezzi.listino([("x", 1)], valuta="USD"), ["x: 1,00 USD"])

    def test_sconto_e_iva(self):
        self.assertEqual(prezzi.sconto(10, 15), 8.5)
        self.assertEqual(prezzi.formatta(prezzi.sconto(19.99, 10), "EUR"), "17,99 EUR")
        self.assertEqual(prezzi.prezzo_ivato(0.125, 0), 0.13)
        self.assertEqual(prezzi.prezzo_ivato(100), 122.0)


if __name__ == "__main__":
    unittest.main()
