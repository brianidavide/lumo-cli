import unittest

from intervalli import lunghezza_coperta, massima_sovrapposizione


class TestIntervalli(unittest.TestCase):
    def test_lunghezza(self):
        self.assertEqual(lunghezza_coperta([(0, 5), (3, 8), (10, 12)]), 10)

    def test_sovrapposizione(self):
        self.assertEqual(massima_sovrapposizione([(0, 5), (3, 8), (4, 6)]), (3, 4))


if __name__ == "__main__":
    unittest.main()
