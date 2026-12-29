"""Ore lavorate per persona. Uso: python3 ore.py turni.csv riepilogo.csv"""
import csv
import sys


def minuti(ora):
    h, m = ora.split(":")
    return int(h) * 60 + int(m)


def durata(inizio, fine, pausa):
    """Minuti lavorati in un turno, tolta la pausa."""
    return minuti(fine) - minuti(inizio) - int(pausa or 0)


def riepilogo(righe):
    totali = {}
    for r in righe:
        totali[r["nome"]] = totali.get(r["nome"], 0) + durata(r["inizio"], r["fine"], r["pausa"])
    return totali


def ore(minuti_totali):
    return f"{minuti_totali // 60}:{minuti_totali % 60:02d}"


if __name__ == "__main__":
    with open(sys.argv[1], newline="") as f:
        totali = riepilogo(csv.DictReader(f))
    with open(sys.argv[2], "w", newline="") as f:
        w = csv.writer(f, delimiter=";")
        w.writerow(["nome", "ore"])
        for nome in sorted(totali):
            w.writerow([nome, ore(totali[nome])])
