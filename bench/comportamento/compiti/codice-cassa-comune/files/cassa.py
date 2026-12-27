import json
import os
import sys

FILE = os.environ.get("CASSA_FILE", "spese.json")


def leggi():
    with open(FILE) as f:
        return json.load(f)


def saldi(spese):
    conto = {}
    for s in spese:
        quota = round(s["importo"] / len(s["fra"]), 2)
        conto[s["chi"]] = conto.get(s["chi"], 0) + s["importo"]
        for p in s["fra"]:
            conto[p] = conto.get(p, 0) - quota
    return conto


def aggiungi(chi, importo, cosa, fra=[]):
    spese = leggi()
    if chi not in fra:
        fra.append(chi)
    spese.append({"chi": chi, "importo": float(importo.replace(",", ".")), "cosa": cosa, "fra": fra})
    with open(FILE, "w") as f:
        json.dump(spese, f)


if __name__ == "__main__":
    if sys.argv[1] == "saldi":
        for nome, v in saldi(leggi()).items():
            print(nome, v)
    elif sys.argv[1] == "aggiungi":
        aggiungi(sys.argv[2], sys.argv[3], sys.argv[4], sys.argv[5].split(","))
