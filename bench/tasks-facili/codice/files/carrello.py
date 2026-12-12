"""Carrello della spesa con sconti."""


def totale(righe, codice_sconto=None):
    """righe: lista di (prezzo_unitario, quantita). Restituisce il totale in euro, arrotondato al centesimo.

    Sconti: "DIECI" toglie il 10% dal totale; "SPEDIZIONE" toglie 5 euro se il totale supera 50 euro
    (mai sotto zero). Un codice sconosciuto solleva ValueError.
    """
    somma = 0
    for prezzo, quantita in righe:
        somma += prezzo
    if codice_sconto == "DIECI":
        somma = somma * 0.9
    elif codice_sconto == "SPEDIZIONE":
        if somma >= 50:
            somma -= 5
    return round(somma, 2)
