# Incarico 25 — Un giro di correzioni dal giudizio (22/12/2026)

Il giudizio: `design/revisione-2026-12-21/giudizio/giudizio.md` (difetti in ordine di peso, scelte per il proprietario, prove). Un giro solo; poi si mostra al proprietario.

## Scelte di chi coordina (al posto delle «scelte per il proprietario», che le vedrà e potrà cambiarle)
1. **Primo schermo al telefono**: sotto i 40rem la striscia di stato va **sotto la sessione**, così il file `README.md` torna nel primo schermo a 390×844 (decisione §8.1 resta valida). Sopra i 40rem resta dov'è.
2. **Testata**: un menu «Sections» sempre presente (lo stesso del telefono), più **2 voci fisse** visibili: Install e Benchmark. Una riga sola in tutte le 24 lingue da 320 a 1920.
3. **Storia del benchmark**: torna, come un elemento compatto disegnato dai dati `history` di `site/assets/benchmark.json` (versione → voto alla cieca), con una nota che ogni voto viene dalla sua serie giudicata (testi a Codex, incarico 26).
4. **Al telefono** «How we measure» resta **aperto** (dice che i giudici sono anche in gara).
5. **Un solo giudice scelto**: il posto medio si nasconde (non attenuato).
6. **Nomi tecnici dei compiti** (`ambigua-clienti` ecc.): tolti; resta il nome scritto da Codex.

## Ruolo direction (aspetto): scelte 1, 2, 3 e 4–6 dove toccano l'aspetto
Testi nuovi come segnaposto `[[TESTO: …]]` se servono prima che Codex li consegni (incarico 26, blocchi `benchmark.history.*`, `faq.limits.*`, `faq.security.*`, `faq.windows.*`, `faq.compare.*`, `nav.sections` se manca).

## Ruolo build (completamento), dopo la direction: difetti del giudizio
- primo schermo nero se `sessione.js` non si carica o va in errore (opacità 0 senza ripiego): ripiego visibile;
- colonna sinistra vuota in Modelli a 1440;
- striscia di stato che sporge a destra del comando (e tre righe in hu);
- vuoto di 48 px in Integrazioni al telefono;
- ricostruzione delle 24 lingue con i testi dell'incarico 26, prove che riguardano ciò che è cambiato (testata in tutte le lingue e larghezze: il controllo deve guardare il numero di righe, non solo l'altezza), schermi a 390 per lingua.
