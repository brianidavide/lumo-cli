import unittest
from datetime import date

from ordini_giornalieri import ordini_per_giorno, ultimi_giorni


class TestOrdini(unittest.TestCase):
    def test_giorno_semplice(self):
        r = ordini_per_giorno(["2026-01-15T10:00:00Z", "2026-01-15T12:30:00Z"])
        self.assertEqual(r, {date(2026, 1, 15): 2})

    def test_ordine_notturno(self):
        # alle 23:30 UTC del 15 gennaio in Italia è già il 16
        r = ordini_per_giorno(["2026-01-15T22:00:00Z", "2026-01-15T23:30:00Z"])
        self.assertEqual(r, {date(2026, 1, 15): 1, date(2026, 1, 16): 1})

    def test_ultimi_giorni(self):
        c = {date(2026, 1, d): 1 for d in range(1, 11)}
        self.assertEqual(ultimi_giorni(c, date(2026, 1, 10), 3), 3)


if __name__ == "__main__":
    unittest.main()
