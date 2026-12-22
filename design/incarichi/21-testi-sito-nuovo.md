# Incarico 21: i testi del sito nuovo (Codex, skill writer)

Il proprietario, 21/12/2026: «controlla il sito e vedi di aggiornarlo per far in modo che racconti lo stato as is del progetto, con i benchmark (anche dettagliati) etc... perché così non è che si capisca molto ed è un wall of text fastidioso da leggere».

La pagina è stata ristrutturata (incarico 20): meno prosa, passi numerati, elenchi di comandi, tabelle e grafici del benchmark disegnati dai dati. Servono i testi dei blocchi nuovi.

- Elenco dei blocchi, dove stanno e quanto devono essere lunghi: `design/percorso/richieste-testi.md`, sezione «21/12/2026» (105 blocchi). **Le lunghezze sono vincoli**: la pagina a 390 px sta sotto i 10 schermi solo se si rispettano.
- Fatti: `design/incarichi/21-fatti-stato.md` (nuovi), poi `18-fatti-0-18.md` e `17-fatti-benchmark.md`. Non aggiungere fatti che lì, nel README o nelle richieste esatte dei compiti non ci sono.
- La pagina com'è ora (con i segnaposto gialli): `design/percorso/index.html`.

## Fase A: inglese (`design/testi/en/site.md`)
Skill `writer` per intero, tono **sobrio** (salvato), modo «dal prodotto».
1. Aggiungi ogni blocco dell'elenco come sezione `## <blocco>` nello stesso formato di oggi. Nessun numero del benchmark nei testi (la pagina li prende da `site/assets/benchmark.json`); i modelli `{posto}`, `{totale}`, `{name}`, `{n}` restano come sono.
2. I nomi dei compiti (`benchmark.task.*`): che cosa chiede il compito, in 6–10 parole, dalla richiesta esatta in `_prompt.md`.
3. Per la «prosa che la pagina non mostra più» (stessa sezione delle richieste): se un fatto che conta si perde, recuperalo nel blocco nuovo più vicino, entro la sua lunghezza; scrivi in `report-21.md` che cosa hai recuperato e che cosa resta fuori.
4. Non cambiare i blocchi esistenti ancora mostrati, salvo che non siano più veri.
In `design/testi/en/report-21.md`: i controlli di `writer`, le parole per sezione, le frasi senza un fatto a sostegno (devono essere zero).

## Fase B: le altre 23 lingue
Come gli incarichi 14, 16 e 18 (leggili per le regole sulle lingue): per ogni lingua aggiungi in `design/testi/<lingua>/site.md` gli stessi blocchi partendo dal nuovo inglese, stessa forma e lunghezza simile (le lingue lunghe come de, fi, hu restino entro un terzo in più); nomi di prodotti, comandi, versioni e modelli non si traducono. In `report.md` di ogni lingua aggiungi «Aggiornamento 21/12 (sito nuovo)».

## Regole
Scrivi solo in `design/testi/`. Nessun comando git. Lavoro non interattivo.
