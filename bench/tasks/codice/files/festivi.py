"""Festività nazionali italiane a data fissa più Pasquetta."""
import datetime


def pasqua(anno):
    """Domenica di Pasqua (algoritmo di Gauss/Meeus, calendario gregoriano)."""
    a = anno % 19
    b, c = divmod(anno, 100)
    d, e = divmod(b, 4)
    f = (b + 8) // 25
    g = (b - f + 1) // 3
    h = (19 * a + b - d - g + 15) % 30
    i, k = divmod(c, 4)
    l = (32 + 2 * e + 2 * i - h - k) % 7
    m = (a + 11 * h + 22 * l) // 451
    mese, giorno = divmod(h + l - 7 * m + 114, 31)
    return datetime.date(anno, mese, giorno)


FISSE = [(1, 1), (1, 6), (4, 25), (5, 1), (6, 2), (8, 15), (11, 1), (12, 8), (12, 25), (12, 26)]


def festivi(anno):
    giorni = {datetime.date(anno, m, g) for m, g in FISSE}
    giorni.add(pasqua(anno))
    return giorni
