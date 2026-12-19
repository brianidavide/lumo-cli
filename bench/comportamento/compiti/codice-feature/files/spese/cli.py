"""Riga di comando: python3 -m spese <comando> [--file spese.csv]"""
import argparse
import sys

from .calcoli import per_categoria, totale
from .dati import carica


def _elenco(spese):
    for s in sorted(spese, key=lambda s: s.data):
        print(f"{s.data.isoformat()}  {s.descrizione:<20}  {s.categoria:<10}  {s.importo:>9.2f}")


def _totale(spese):
    print(f"Totale: {totale(spese):.2f}")


def _categorie(spese):
    for categoria, somma in per_categoria(spese).items():
        print(f"{categoria}: {somma:.2f}")


COMANDI = {"elenco": _elenco, "totale": _totale, "categorie": _categorie}


def main(argv=None):
    parser = argparse.ArgumentParser(prog="spese", description="Spese di casa da un file CSV.")
    sub = parser.add_subparsers(dest="comando", required=True)
    for nome, aiuto in [("elenco", "tutte le spese in ordine di data"), ("totale", "la somma delle spese"), ("categorie", "la somma per categoria")]:
        p = sub.add_parser(nome, help=aiuto)
        p.add_argument("--file", default="spese.csv", help="il file CSV (predefinito: spese.csv)")
    args = parser.parse_args(argv)
    try:
        spese = carica(args.file)
    except FileNotFoundError:
        print(f"spese: file non trovato: {args.file}", file=sys.stderr)
        return 1
    COMANDI[args.comando](spese)
    return 0
