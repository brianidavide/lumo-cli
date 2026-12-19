import os
import random
import subprocess
import sys
import unittest

from intervalli import lunghezza_coperta, massima_sovrapposizione


def forza_bruta(iv):
    copertura = {}
    for a, b in iv:
        for x in range(a, b):
            copertura[x] = copertura.get(x, 0) + 1
    if not copertura:
        return 0, (0, None)
    m = max(copertura.values())
    return len(copertura), (m, min(x for x, c in copertura.items() if c == m))


class TestBordi(unittest.TestCase):
    def test_vuoti(self):
        self.assertEqual(lunghezza_coperta([]), 0)
        self.assertEqual(massima_sovrapposizione([]), (0, None))
        self.assertEqual(lunghezza_coperta([(3, 3), (7, 7)]), 0)
        self.assertEqual(massima_sovrapposizione([(3, 3), (7, 7)]), (0, None))

    def test_si_toccano(self):
        self.assertEqual(lunghezza_coperta([(1, 3), (3, 5)]), 4)
        self.assertEqual(massima_sovrapposizione([(1, 3), (3, 5)]), (1, 1))
        self.assertEqual(massima_sovrapposizione([(3, 5), (1, 3), (5, 6)]), (1, 1))

    def test_vuoto_dentro_un_altro(self):
        self.assertEqual(massima_sovrapposizione([(0, 10), (4, 4)]), (1, 0))

    def test_annidati_e_duplicati(self):
        self.assertEqual(lunghezza_coperta([(0, 10), (2, 3), (2, 3)]), 10)
        self.assertEqual(massima_sovrapposizione([(0, 10), (2, 3), (2, 3)]), (3, 2))

    def test_punto_piu_piccolo(self):
        self.assertEqual(massima_sovrapposizione([(5, 7), (6, 8), (0, 2), (1, 3)]), (2, 1))

    def test_negativi_e_grandi(self):
        g = 10 ** 12
        self.assertEqual(lunghezza_coperta([(-g, g), (-5, 5)]), 2 * g)
        self.assertEqual(massima_sovrapposizione([(-g, g), (g - 1, g + 1)]), (2, g - 1))
        self.assertEqual(lunghezza_coperta([(-10, -5), (-7, -1)]), 9)

    def test_errore(self):
        with self.assertRaises(ValueError):
            lunghezza_coperta([(0, 5), (4, 2)])
        with self.assertRaises(ValueError):
            massima_sovrapposizione([(4, 2)])

    def test_liste_e_non_modifica(self):
        iv = [[5, 9], [0, 3], [2, 6]]
        copia = [list(x) for x in iv]
        self.assertEqual(lunghezza_coperta(iv), 9)
        self.assertEqual(massima_sovrapposizione(iv), (2, 2))
        self.assertEqual(iv, copia)

    def test_confronto_casuale(self):
        r = random.Random(3)
        for _ in range(300):
            iv = []
            for _ in range(r.randint(0, 12)):
                a = r.randint(-15, 15)
                iv.append((a, a + r.randint(0, 8)))
            lung, sov = forza_bruta(iv)
            self.assertEqual(lunghezza_coperta(iv), lung, iv)
            self.assertEqual(massima_sovrapposizione(iv), sov, iv)


MISURA = """
import random, sys, time
import intervalli
r = random.Random(11)
n = 10 ** 6
if sys.argv[2] == "casuali":
    iv = [(a, a + r.randint(0, 10 ** 6)) for a in (r.randint(-10 ** 12, 10 ** 12) for _ in range(n))]
else:
    iv = [(-i, i + 1) for i in range(n)]
t = time.perf_counter(); sorted(iv); base = time.perf_counter() - t
t = time.perf_counter(); risultato = getattr(intervalli, sys.argv[1])(iv); s = time.perf_counter() - t
print(s, max(2.0, 2.5 * base), repr(risultato))
"""


class TestTempi(unittest.TestCase):
    """10^6 intervals under 2 s each, in a separate process with a hard timeout. The limit grows on a slow
    or busy machine: 2.5x the time to sort the same input there."""

    def misura(self, funzione, tipo):
        try:
            r = subprocess.run([sys.executable, "-c", MISURA, funzione, tipo], capture_output=True, text=True, timeout=60,
                               cwd=os.path.dirname(os.path.abspath(__file__)))
        except subprocess.TimeoutExpired:
            self.fail(f"{funzione} on {tipo}: still running after 60 s")
        self.assertEqual(r.returncode, 0, r.stderr[-300:])
        secondi, limite, risultato = r.stdout.split(" ", 2)
        self.assertLess(float(secondi), float(limite), f"{funzione} on {tipo}: {float(secondi):.2f} s")
        return risultato.strip()

    def test_lunghezza_veloce(self):
        self.misura("lunghezza_coperta", "casuali")
        self.assertEqual(self.misura("lunghezza_coperta", "annidati"), str(2 * 10 ** 6 - 1))

    def test_sovrapposizione_veloce(self):
        self.misura("massima_sovrapposizione", "casuali")
        self.assertEqual(self.misura("massima_sovrapposizione", "annidati"), str((10 ** 6, 0)))


if __name__ == "__main__":
    unittest.main()
