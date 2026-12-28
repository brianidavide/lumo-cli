"""Sposta le foto in ARCHIVIO/AAAA-MM/ e le rinomina AAAA-MM-GG_HH-MM-SS.jpg.

Uso: python3 ordina_foto.py CARTELLA_TELEFONO ARCHIVIO

Il telefono chiama le foto IMG_AAAAMMGG_HHMMSS.jpg, con un numero in fondo per gli scatti
nello stesso secondo (IMG_20270412_153000_1.jpg). Quello che non ha un nome cosi resta dov'e.
"""
import os
import re
import sys
from pathlib import Path

NOME = re.compile(r"IMG_(\d{4})(\d{2})(\d{2})_(\d{2})(\d{2})(\d{2})(?:_\d+)?\.jpe?g$", re.IGNORECASE)


def nuovo_nome(nome):
    m = NOME.match(nome)
    if not m:
        return None
    a, me, g, h, mi, s = m.groups()
    return f"{a}-{me}/{a}-{me}-{g}_{h}-{mi}-{s}.jpg"


def ordina(telefono, archivio):
    spostate = 0
    for foto in sorted(Path(telefono).iterdir()):
        nome = nuovo_nome(foto.name)
        if nome is None:
            continue
        destinazione = Path(archivio) / nome
        destinazione.parent.mkdir(parents=True, exist_ok=True)
        os.replace(foto, destinazione)
        spostate += 1
    return spostate


if __name__ == "__main__":
    if len(sys.argv) != 3:
        sys.exit(__doc__)
    print(f"{ordina(sys.argv[1], sys.argv[2])} foto spostate")
