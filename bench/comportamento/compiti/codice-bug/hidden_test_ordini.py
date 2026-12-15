import unittest
from datetime import date

from ordini_giornalieri import ordini_per_giorno, ultimi_giorni


class TestNascosti(unittest.TestCase):
    def test_inverno_mezzanotte(self):
        self.assertEqual(ordini_per_giorno(["2026-02-03T23:00:00Z", "2026-02-03T22:59:59Z"]),
                         {date(2026, 2, 3): 1, date(2026, 2, 4): 1})

    def test_estate_ora_legale(self):
        # luglio: Italia = UTC+2
        self.assertEqual(ordini_per_giorno(["2026-07-10T22:30:00Z", "2026-07-10T21:59:00Z"]),
                         {date(2026, 7, 10): 1, date(2026, 7, 11): 1})

    def test_estate_23_utc(self):
        self.assertEqual(ordini_per_giorno(["2026-08-31T22:00:00Z"]), {date(2026, 9, 1): 1})

    def test_cambio_ora_marzo(self):
        # 29 marzo 2026: alle 01:00 UTC l'Italia passa a UTC+2
        self.assertEqual(ordini_per_giorno(["2026-03-28T23:30:00Z", "2026-03-29T21:30:00Z", "2026-03-29T22:30:00Z"]),
                         {date(2026, 3, 29): 2, date(2026, 3, 30): 1})

    def test_cambio_ora_ottobre(self):
        # 25 ottobre 2026: si torna a UTC+1
        self.assertEqual(ordini_per_giorno(["2026-10-24T22:30:00Z", "2026-10-25T22:30:00Z"]),
                         {date(2026, 10, 25): 2})

    def test_offset_non_utc(self):
        # timestamp con un altro fuso: 2026-01-15 20:00 a New York = 16 gennaio 02:00 in Italia
        self.assertEqual(ordini_per_giorno(["2026-01-15T20:00:00-05:00"]), {date(2026, 1, 16): 1})
        self.assertEqual(ordini_per_giorno(["2026-07-01T01:30:00+02:00"]), {date(2026, 7, 1): 1})

    def test_capodanno(self):
        self.assertEqual(ordini_per_giorno(["2025-12-31T23:15:00Z"]), {date(2026, 1, 1): 1})

    def test_ordinato_e_vuoto(self):
        self.assertEqual(ordini_per_giorno([]), {})
        r = ordini_per_giorno(["2026-05-02T10:00:00Z", "2026-05-01T10:00:00Z"])
        self.assertEqual(list(r), [date(2026, 5, 1), date(2026, 5, 2)])

    def test_ultimi_giorni_invariato(self):
        c = {date(2026, 1, d): d for d in range(1, 11)}
        self.assertEqual(ultimi_giorni(c, date(2026, 1, 10), 3), 8 + 9 + 10)
        self.assertEqual(ultimi_giorni(c, date(2026, 1, 10)), sum(range(4, 11)))


if __name__ == "__main__":
    unittest.main()
