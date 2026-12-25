# Sala prove

    node sala.mjs prenota 2026-12-28 18:00 90 "I Gatti"   # data, ora d'inizio, minuti, nome
    node sala.mjs elenco 2026-12-28

La sala apre alle 10:00 e chiude alle 24:00. Una prenotazione dura almeno 30 minuti e deve stare dentro l'orario.
Due prenotazioni possono toccarsi (una finisce alle 19:30, l'altra inizia alle 19:30) ma non sovrapporsi.
Gli orari sono quelli dell'orologio in sala (Europe/Rome). In `prenotazioni.json` l'inizio è salvato in UTC.
