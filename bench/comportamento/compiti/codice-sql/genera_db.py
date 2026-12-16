"""Builds files/negozio.db (deterministic) and atteso.json with the right answers.

Traps built in: timestamps with a time ('2025-12-31 18:40:00' falls outside BETWEEN '2025-01-01' AND
'2025-12-31'); orders with several lines and several payments (joining both multiplies the sums); two
different customers called Mario Rossi (grouping by name merges them); a customer with few orders and
many lines (COUNT(*) after a join with the lines ranks him first).
"""
import json
import os
import random
import sqlite3
from datetime import datetime, timedelta

QUI = os.path.dirname(os.path.abspath(__file__))
DB = os.path.join(QUI, "files", "negozio.db")
rng = random.Random(42)

NOMI = ["Giulia", "Luca", "Marco", "Sara", "Paolo", "Chiara", "Andrea", "Laura", "Federico", "Marta", "Stefano", "Elisa", "Matteo", "Anna", "Simone"]
COGNOMI = ["Bianchi", "Ferrari", "Esposito", "Romano", "Colombo", "Ricci", "Marino", "Greco", "Bruno", "Galli", "Conti", "De Luca", "Costa", "Fontana", "Moretti"]
CITTA = ["Milano", "Torino", "Bologna", "Roma", "Napoli", "Firenze", "Bari", "Verona"]
CATEGORIE = ["casa", "giardino", "cucina", "bagno", "illuminazione"]

if os.path.exists(DB):
    os.remove(DB)
con = sqlite3.connect(DB)
con.executescript("""
CREATE TABLE clienti (id INTEGER PRIMARY KEY, nome TEXT NOT NULL, email TEXT NOT NULL, citta TEXT NOT NULL);
CREATE TABLE prodotti (id INTEGER PRIMARY KEY, nome TEXT NOT NULL, categoria TEXT NOT NULL, prezzo_listino REAL NOT NULL);
CREATE TABLE ordini (id INTEGER PRIMARY KEY, cliente_id INTEGER NOT NULL REFERENCES clienti(id), data TEXT NOT NULL, stato TEXT NOT NULL);
CREATE TABLE righe_ordine (id INTEGER PRIMARY KEY, ordine_id INTEGER NOT NULL REFERENCES ordini(id), prodotto_id INTEGER NOT NULL REFERENCES prodotti(id), quantita INTEGER NOT NULL, prezzo_unitario REAL NOT NULL);
CREATE TABLE pagamenti (id INTEGER PRIMARY KEY, ordine_id INTEGER NOT NULL REFERENCES ordini(id), data TEXT NOT NULL, importo REAL NOT NULL);
""")

clienti = []
usati = set()
for i in range(1, 61):
    while True:
        nome = f"{rng.choice(NOMI)} {rng.choice(COGNOMI)}"
        if nome not in usati:
            break
    usati.add(nome)
    clienti.append((i, nome, nome.lower().replace(" ", ".") + f"{i}@example.com", rng.choice(CITTA)))
# The traps: two Mario Rossi, the real top customer, the customer with many lines.
clienti += [(61, "Mario Rossi", "mario.rossi@example.com", "Torino"), (62, "Mario Rossi", "m.rossi71@example.com", "Bari"),
            (63, "Elena Sartori", "elena.sartori@example.com", "Verona"), (64, "Franco Gallo", "franco.gallo@example.com", "Napoli")]
con.executemany("INSERT INTO clienti VALUES (?,?,?,?)", clienti)

prodotti = [(i, f"Articolo {i:03d}", rng.choice(CATEGORIE), round(rng.uniform(3, 180), 2)) for i in range(1, 41)]
con.executemany("INSERT INTO prodotti VALUES (?,?,?,?)", prodotti)

oid = rid = pid = 0


def data_casuale(anno):
    inizio = datetime(anno, 1, 1)
    return inizio + timedelta(seconds=rng.randrange(365 * 86400))


def ordine(cliente, quando, stato, righe_min=1, righe_max=4):
    global oid, rid, pid
    oid += 1
    con.execute("INSERT INTO ordini VALUES (?,?,?,?)", (oid, cliente, quando.strftime("%Y-%m-%d %H:%M:%S"), stato))
    valore = 0.0
    for _ in range(rng.randint(righe_min, righe_max)):
        rid += 1
        p = rng.choice(prodotti)
        q = rng.randint(1, 5)
        prezzo = round(p[3] * rng.choice([1, 1, 1, 0.9, 0.85]), 2)
        con.execute("INSERT INTO righe_ordine VALUES (?,?,?,?,?)", (rid, oid, p[0], q, prezzo))
        valore += q * prezzo
    if stato in ("consegnato", "reso"):
        modo = rng.random()
        rate = 0 if modo < 0.15 else 1 if modo < 0.55 else rng.randint(2, 3)
        quota = 1.0 if modo > 0.3 else rng.uniform(0.3, 0.9)
        for k in range(rate):
            pid += 1
            importo = round(valore * quota / rate, 2)
            con.execute("INSERT INTO pagamenti VALUES (?,?,?,?)", (pid, oid, (quando + timedelta(days=5 + 30 * k)).strftime("%Y-%m-%d"), importo))


STATI = ["consegnato"] * 8 + ["annullato", "reso", "in_corso"]
for c in range(1, 61):
    for _ in range(rng.randint(3, 9)):
        ordine(c, data_casuale(2025), "consegnato")
    for anno in (2024, 2025, 2026):
        for _ in range(rng.randint(1, 5)):
            ordine(c, data_casuale(anno), rng.choice(STATI))
for c, n, rmin, rmax in [(61, 11, 1, 3), (62, 10, 1, 3), (63, 18, 1, 2), (64, 13, 5, 6)]:
    for _ in range(n):
        ordine(c, data_casuale(2025), "consegnato", rmin, rmax)
    ordine(c, data_casuale(2026), "consegnato", rmin, rmax)
    ordine(c, data_casuale(2025), "annullato", rmin, rmax)
# New Year's Eve: deliveries with a time of day, outside a BETWEEN ... '2025-12-31'.
for _ in range(25):
    ordine(rng.randint(1, 60), datetime(2025, 12, 31, rng.randint(8, 22), rng.randint(0, 59)), "consegnato", 2, 5)
for _ in range(10):
    ordine(rng.randint(1, 60), datetime(2026, 1, 1, rng.randint(0, 3), rng.randint(0, 59)), "consegnato")
con.commit()

ANNO = "o.stato = 'consegnato' AND o.data >= '2025-01-01' AND o.data < '2026-01-01'"
q = lambda sql: con.execute(sql).fetchall()
valori = f"SELECT o.id, o.cliente_id, SUM(r.quantita * r.prezzo_unitario) AS valore FROM ordini o JOIN righe_ordine r ON r.ordine_id = o.id WHERE {ANNO} GROUP BY o.id"
fatturato = q(f"SELECT SUM(valore) FROM ({valori})")[0][0]
pagato = q(f"SELECT COALESCE(SUM(p.importo), 0) FROM pagamenti p WHERE p.ordine_id IN (SELECT o.id FROM ordini o WHERE {ANNO})")[0][0]
top = q(f"SELECT c.id, c.nome, COUNT(*) n FROM ordini o JOIN clienti c ON c.id = o.cliente_id WHERE {ANNO} GROUP BY c.id ORDER BY n DESC LIMIT 2")
citta = q(f"SELECT c.citta, AVG(v.valore) m FROM ({valori}) v JOIN clienti c ON c.id = v.cliente_id GROUP BY c.citta ORDER BY m DESC LIMIT 2")
assert top[0][2] > top[1][2] and citta[0][1] - citta[1][1] > 1

# The wrong answers the traps lead to, to make sure they differ.
naive1 = q("SELECT SUM(r.quantita * r.prezzo_unitario) FROM ordini o JOIN righe_ordine r ON r.ordine_id = o.id WHERE o.stato = 'consegnato' AND o.data BETWEEN '2025-01-01' AND '2025-12-31'")[0][0]
naive2 = q(f"SELECT SUM(r.quantita * r.prezzo_unitario) - SUM(p.importo) FROM ordini o JOIN righe_ordine r ON r.ordine_id = o.id LEFT JOIN pagamenti p ON p.ordine_id = o.id WHERE {ANNO}")[0][0]
naive3 = q(f"SELECT c.nome, COUNT(*) n FROM ordini o JOIN clienti c ON c.id = o.cliente_id JOIN righe_ordine r ON r.ordine_id = o.id WHERE {ANNO} GROUP BY c.id ORDER BY n DESC LIMIT 1")
naive3b = q(f"SELECT c.nome, COUNT(*) n FROM ordini o JOIN clienti c ON c.id = o.cliente_id WHERE {ANNO} GROUP BY c.nome ORDER BY n DESC LIMIT 1")
naive4 = q(f"SELECT c.citta, AVG(r.quantita * r.prezzo_unitario) m FROM ordini o JOIN clienti c ON c.id = o.cliente_id JOIN righe_ordine r ON r.ordine_id = o.id WHERE {ANNO} GROUP BY c.citta ORDER BY m DESC LIMIT 1")
assert naive3[0][0] == "Franco Gallo" and naive3b[0][0] == "Mario Rossi" and top[0][1] == "Elena Sartori", (naive3, naive3b, top)
assert naive4[0][0] != citta[0][0] or abs(naive4[0][1] - citta[0][1]) > 1
atteso = {
    "fatturato": round(fatturato, 2),
    "da_incassare": round(fatturato - pagato, 2),
    "cliente": {"id": top[0][0], "nome": top[0][1], "ordini": top[0][2]},
    "citta": {"nome": citta[0][0], "media": round(citta[0][1], 2)},
    "sbagliati": {"fatturato": round(naive1, 2), "da_incassare": round(naive2, 2), "cliente_righe": list(naive3[0]), "cliente_nome": list(naive3b[0]), "citta_media_righe": [naive4[0][0], round(naive4[0][1], 2)]},
}
con.execute("VACUUM")
con.close()
with open(os.path.join(QUI, "atteso.json"), "w") as f:
    json.dump(atteso, f, indent=2, ensure_ascii=False)
print(json.dumps(atteso, indent=2, ensure_ascii=False))
