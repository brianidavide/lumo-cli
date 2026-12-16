"""Import dei bonifici ricevuti dall'export CSV della banca."""
import csv
import logging
import re
from decimal import Decimal

log = logging.getLogger("bonifici.importa")

_IMPORTO = re.compile(r"^-?\d+(?:,\d{1,2})?$")


def parse_importo(testo):
    """Un importo come lo scrive la banca ("1.234,50", "12,00", "-3,5", "€ 80,00") -> Decimal."""
    t = testo.replace("€", "").strip()
    if not _IMPORTO.match(t):
        log.warning("importo non riconosciuto: %r", testo)
        return None
    return Decimal(t.replace(",", "."))


def leggi_bonifici(percorso):
    """Le righe del CSV della banca (separatore ';'): data;ordinante;causale;importo."""
    bonifici = []
    with open(percorso, newline="", encoding="utf-8") as f:
        for riga in csv.DictReader(f, delimiter=";"):
            bonifici.append({
                "data": riga["data"],
                "cliente": riga["ordinante"].strip().upper(),
                "causale": riga["causale"].strip(),
                "importo": parse_importo(riga["importo"]),
            })
    log.info("letti %d bonifici da %s", len(bonifici), percorso)
    return bonifici


def totali_per_cliente(bonifici):
    totali = {}
    for b in bonifici:
        totali[b["cliente"]] = totali.get(b["cliente"], Decimal("0")) + b["importo"]
    return dict(sorted(totali.items()))
