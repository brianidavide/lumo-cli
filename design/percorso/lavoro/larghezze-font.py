#!/usr/bin/env python3
"""Larghezza di ogni carattere di Inter (in em, peso 400), dai file del sito: serve alla build per sapere quanto è larga la parola più lunga
di un elenco di collegamenti (il piede al telefono: quante colonne ci stanno). Uso: python3 lavoro/larghezze-font.py > lavoro/larghezze-inter.json
Non ricostruisce niente di visibile: la build legge il JSON, nessun valore finisce nel CSS."""
import json
from pathlib import Path
from fontTools.ttLib import TTFont

font = Path(__file__).resolve().parent.parent / "font"
out = {}
for nome in ["inter-latin-wght-normal", "inter-latin-ext-wght-normal", "inter-greek-wght-normal", "inter-cyrillic-wght-normal", "inter-cyrillic-ext-wght-normal"]:
    f = TTFont(font / f"{nome}.woff2")
    upm = f["head"].unitsPerEm
    cmap = f.getBestCmap()
    hmtx = f["hmtx"]
    for cp, g in cmap.items():
        out.setdefault(chr(cp), round(hmtx[g][0] / upm, 4))
print(json.dumps(out, ensure_ascii=False, sort_keys=True, separators=(",", ":")))
