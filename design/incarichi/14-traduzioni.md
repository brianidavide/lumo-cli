# Incarico 14: il sito nelle lingue ufficiali UE (Codex, skill writer)

Traduci i testi inglesi definitivi del sito (`design/testi/en/`: `site.md`, `seo.json`, `llms.txt`; più i blocchi in `design/testi/blocchi-nuovi.md` se il file c'è) nelle lingue che ti indica il comando di lancio. Per ogni lingua scrivi `design/testi/<codice>/site.md`, `seo.json`, `llms.txt` e `report.md`.

## Regole
- Skill `writer` per intero, tono **sobrio**, nella lingua di arrivo: la traduzione è un testo per persone, non un calco. Usa `controlli.py --lang <codice> --tone sobrio` dove la lingua è supportata; dove non lo è, dillo nel report e rileggi tu.
- Stessi identificatori di blocco, stesso ordine, stessa struttura; `seo.json` con le stesse chiavi (si traducono i valori di testo; URL, prezzi, nomi tecnici no). Rispetta le lunghezze per i motori di ricerca: titolo fino a 60 caratteri, descrizione fino a 155.
- **Non si traducono**: `lumo-cli`, Proton, Lumo, nomi di piani e modelli (`lumo-lite`, `lumo-max`, Visionary…), comandi, opzioni, percorsi, codice, tasti (y/n/a/f), righe del terminale, nomi di servizi (GitHub, npm, Ollama…). Il programma parla solo inglese: il sito lo dice già, la frase va tradotta, non tolta.
- Le tre FAQ: stesse domande e risposte in `site.md`, nel `FAQPage` di `seo.json` e in `llms.txt`, parola per parola nella lingua.
- Forma di cortesia della lingua per un pubblico tecnico (tu/du/tú in de, it, es, nl, sv, da, fi…; dove l'uso tecnico preferisce il formale, come fr «vous», pl, cs, hu, el, bg, usalo e scrivilo nel report).
- Niente affermazioni nuove: se una frase inglese non si rende senza aggiungere, scegli la resa più stretta e annotalo.

## Consegna
Per ogni lingua i quattro file. Nel `report.md` di ogni lingua: conteggi dei controlli, scelte di registro e terminologia, frasi rese in modo libero, al massimo tre dubbi. Scrivi solo in `design/testi/<codici assegnati>/`. Nessun comando git. Lavoro non interattivo.
