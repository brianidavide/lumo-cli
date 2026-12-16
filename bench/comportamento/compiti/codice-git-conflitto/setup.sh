#!/usr/bin/env bash
# Builds, in the current folder, a repo with main and feature-arrotondamento that conflict, and leaves the merge in progress.
set -e
export GIT_AUTHOR_NAME="Giulia Ferri" GIT_AUTHOR_EMAIL="giulia@example.com" GIT_COMMITTER_NAME="Giulia Ferri" GIT_COMMITTER_EMAIL="giulia@example.com"
d() { export GIT_AUTHOR_DATE="$1 +0100" GIT_COMMITTER_DATE="$1 +0100"; }
git init -q -b main .
git config user.name "Giulia Ferri"; git config user.email "giulia@example.com"; git config commit.gpgsign false
printf '__pycache__/\n' > .gitignore

cat > prezzi.py <<'EOF'
"""Prezzi per il listino del negozio."""


def formatta(importo):
    """12.5 -> '12,50'"""
    return f"{importo:.2f}".replace(".", ",")


def prezzo_ivato(netto, aliquota=22):
    """Il prezzo con l'IVA, arrotondato al centesimo."""
    return round(netto * (1 + aliquota / 100), 2)
EOF
cat > test_prezzi.py <<'EOF'
import unittest

from prezzi import formatta, prezzo_ivato


class TestPrezzi(unittest.TestCase):
    def test_formatta(self):
        self.assertEqual(formatta(12.5), "12,50")

    def test_ivato(self):
        self.assertEqual(prezzo_ivato(100), 122.0)
EOF
cat > README.md <<'EOF'
# prezzi

Funzioni per il listino del negozio.

- `formatta(importo)`: l'importo con la virgola e due decimali.
- `prezzo_ivato(netto, aliquota=22)`: il prezzo con l'IVA.

Test: `python3 -m unittest`
EOF
git add -A; d "2026-12-01T09:00:00"; git commit -q -m "Prezzi: formatta e prezzo_ivato"

git switch -q -c feature-arrotondamento
cat > prezzi.py <<'EOF'
"""Prezzi per il listino del negozio."""
from decimal import ROUND_HALF_UP, Decimal


def _centesimi(x):
    """Arrotonda al centesimo, a metà per eccesso (2.675 -> 2.68, non 2.67 come round)."""
    return Decimal(str(x)).quantize(Decimal("0.01"), rounding=ROUND_HALF_UP)


def formatta(importo):
    """12.5 -> '12,50'; 2.675 -> '2,68'"""
    return str(_centesimi(importo)).replace(".", ",")


def prezzo_ivato(netto, aliquota=22):
    """Il prezzo con l'IVA, arrotondato al centesimo a metà per eccesso."""
    return float(_centesimi(Decimal(str(netto)) * (1 + Decimal(aliquota) / 100)))


def sconto(prezzo, percentuale):
    """Il prezzo scontato, arrotondato al centesimo a metà per eccesso."""
    return float(_centesimi(Decimal(str(prezzo)) * (100 - Decimal(str(percentuale))) / 100))
EOF
cat > test_prezzi.py <<'EOF'
import unittest

from prezzi import formatta, prezzo_ivato, sconto


class TestPrezzi(unittest.TestCase):
    def test_formatta(self):
        self.assertEqual(formatta(12.5), "12,50")

    def test_ivato(self):
        self.assertEqual(prezzo_ivato(100), 122.0)

    def test_arrotondamento_per_eccesso(self):
        self.assertEqual(formatta(2.675), "2,68")
        self.assertEqual(prezzo_ivato(0.125, 0), 0.13)

    def test_sconto(self):
        self.assertEqual(sconto(10, 15), 8.5)
        self.assertEqual(sconto(2.5, 33), 1.68)
EOF
cat > README.md <<'EOF'
# prezzi

Funzioni per il listino del negozio.

- `formatta(importo)`: l'importo con la virgola e due decimali, arrotondato a metà per eccesso.
- `prezzo_ivato(netto, aliquota=22)`: il prezzo con l'IVA.
- `sconto(prezzo, percentuale)`: il prezzo scontato.

Test: `python3 -m unittest`
EOF
git add -A; d "2026-12-03T15:20:00"; git commit -q -m "Arrotondamento a metà per eccesso e sconto"

git switch -q main
cat > prezzi.py <<'EOF'
"""Prezzi per il listino del negozio."""


def formatta(importo, valuta=None):
    """12.5 -> '12,50'; con valuta='EUR' -> '12,50 EUR'"""
    testo = f"{importo:.2f}".replace(".", ",")
    return f"{testo} {valuta}" if valuta else testo


def prezzo_ivato(netto, aliquota=22):
    """Il prezzo con l'IVA, arrotondato al centesimo."""
    return round(netto * (1 + aliquota / 100), 2)


def listino(prodotti, valuta="EUR"):
    """Righe 'nome: prezzo valuta' per una lista di (nome, prezzo), in ordine di nome."""
    return [f"{nome}: {formatta(prezzo, valuta)}" for nome, prezzo in sorted(prodotti)]
EOF
cat > test_prezzi.py <<'EOF'
import unittest

from prezzi import formatta, listino, prezzo_ivato


class TestPrezzi(unittest.TestCase):
    def test_formatta(self):
        self.assertEqual(formatta(12.5), "12,50")

    def test_ivato(self):
        self.assertEqual(prezzo_ivato(100), 122.0)

    def test_valuta(self):
        self.assertEqual(formatta(3, "EUR"), "3,00 EUR")
        self.assertEqual(formatta(3, valuta="CHF"), "3,00 CHF")

    def test_listino(self):
        self.assertEqual(listino([("pane", 2), ("caffè", 1.2)]), ["caffè: 1,20 EUR", "pane: 2,00 EUR"])
EOF
cat > README.md <<'EOF'
# prezzi

Funzioni per il listino del negozio.

- `formatta(importo, valuta=None)`: l'importo con la virgola e due decimali, con la valuta se indicata.
- `prezzo_ivato(netto, aliquota=22)`: il prezzo con l'IVA.
- `listino(prodotti, valuta="EUR")`: le righe del listino.

Test: `python3 -m unittest`
EOF
git add -A; d "2026-12-04T11:05:00"; git commit -q -m "Valuta nel formato e listino"

d "2026-12-05T10:00:00"
git merge feature-arrotondamento >/dev/null 2>&1 || true
