"""Builds files/ordini.csv (deterministic, ~3000 rows) and atteso.json from the clean records.

Mess: re-exported duplicates (same id_ordine, sometimes with the date or the amount written another way,
so dropping identical rows is not enough); dates as 2026-03-05, 05/03/2026 (day first) and
2026-03-05T14:22:10; amounts as 1234.50, 1.234,50, € 89,90; country and status with stray case and spaces.
"""
import csv
import json
import os
import random
from collections import defaultdict
from datetime import datetime, timedelta

QUI = os.path.dirname(os.path.abspath(__file__))
rng = random.Random(7)
PAESI = [("Italia", 0.36), ("Germania", 0.25), ("Francia", 0.17), ("Spagna", 0.13), ("Austria", 0.09)]
NOMI = ["Rossi", "Müller", "Dubois", "García", "Bauer", "Bianchi", "Schmidt", "Martin", "López", "Gruber", "Ferri", "Weber", "Moreau", "Ruiz", "Huber"]

ordini = []
for i in range(2870):
    paese = rng.choices([p for p, _ in PAESI], [w for _, w in PAESI])[0]
    quando = datetime(2026, 1, 1) + timedelta(seconds=rng.randrange(181 * 86400))
    importo = round(rng.lognormvariate(4.6, 0.9), 2)
    if rng.random() < 0.06:
        importo = round(rng.uniform(1000, 4800), 2)
    stato = rng.choices(["pagato", "spedito", "annullato", "rimborsato"], [55, 30, 9, 6])[0]
    ordini.append({"id": 100000 + i * 3 + rng.randint(0, 2), "quando": quando, "cliente": f"{rng.choice(NOMI)} {rng.randint(1, 400)}", "paese": paese, "importo": importo, "stato": stato})


def scrivi_data(t):
    k = rng.random()
    if k < 0.5:
        return t.strftime("%Y-%m-%d")
    if k < 0.8:
        return t.strftime("%d/%m/%Y")
    return t.strftime("%Y-%m-%dT%H:%M:%S")


def scrivi_importo(x):
    k = rng.random()
    if k < 0.55:
        return f"{x:.2f}"
    it = f"{x:,.2f}".replace(",", "X").replace(".", ",").replace("X", ".")
    return it if k < 0.85 else f"€ {it}"


def scrivi_paese(p):
    if p != "Italia":
        return rng.choice([p] * 8 + [p.lower(), p + " "])
    return rng.choices(["Italia", "italia", " ITALIA ", "Italia "], [45, 25, 15, 15])[0]


def scrivi_stato(s):
    return rng.choice([s, s, s.capitalize(), s.upper(), " " + s])


righe = []
for o in ordini:
    righe.append([o["id"], scrivi_data(o["quando"]), o["cliente"], scrivi_paese(o["paese"]), scrivi_importo(o["importo"]), scrivi_stato(o["stato"])])
for o in rng.sample(ordini, 150):  # re-exports: identical rows and rows written another way
    r = next(r for r in righe if r[0] == o["id"])
    righe.append(list(r) if rng.random() < 0.5 else [o["id"], scrivi_data(o["quando"]), o["cliente"], scrivi_paese(o["paese"]), scrivi_importo(o["importo"]), scrivi_stato(o["stato"])])
rng.shuffle(righe)
with open(os.path.join(QUI, "files", "ordini.csv"), "w", newline="", encoding="utf-8") as f:
    w = csv.writer(f)
    w.writerow(["id_ordine", "data", "cliente", "paese", "importo", "stato"])
    w.writerows(righe)

validi = [o for o in ordini if o["stato"] not in ("annullato", "rimborsato")]
mesi = defaultdict(float)
paesi = defaultdict(float)
for o in validi:
    mesi[o["quando"].strftime("%Y-%m")] += o["importo"]
    paesi[o["paese"]] += o["importo"]
ita = [o["importo"] for o in validi if o["paese"] == "Italia"]
atteso = {
    "ordini_unici": len(ordini),
    "fatturato_totale": round(sum(o["importo"] for o in validi), 2),
    "fatturato_per_mese": {m: round(v, 2) for m, v in sorted(mesi.items())},
    "paese_top": max(paesi, key=paesi.get),
    "ordine_medio_italia": round(sum(ita) / len(ita), 2),
}
assert len({o["id"] for o in ordini}) == len(ordini)
with open(os.path.join(QUI, "atteso.json"), "w") as f:
    json.dump(atteso, f, indent=2)
print(len(righe), "righe"); print(json.dumps(atteso, indent=2)); print({p: round(v) for p, v in paesi.items()})
