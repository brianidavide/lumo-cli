# Incarico 26: testi per il giro di correzioni (Codex, skill writer)

Contesto: `design/incarichi/25-correzioni-dal-giudizio.md` e il giudizio `design/revisione-2026-12-21/giudizio/giudizio.md` (problema 12 e difetto 6: le domande non toccano limiti, sicurezza, Windows e il confronto con gli altri agenti). Fatti: `design/incarichi/21-fatti-stato.md`, `18-fatti-0-18.md`, `17-fatti-benchmark.md`, il README e `lumo-cli --help` (`node dist/cli/main.js --help`). Non aggiungere fatti che lì non ci sono.

Blocchi da aggiungere in `design/testi/en/site.md`, poi nelle altre 23 lingue (regole degli incarichi 14, 16, 18, 21):
- `benchmark.history.title` (3–4 parole: lumo-cli's grade by version) e `benchmark.history.note` (1 frase: ogni voto viene dalla sua serie giudicata alla cieca; fra serie diverse lo stesso lavoro si muove di circa due decimi). Nessun numero: la pagina li prende da `site/assets/benchmark.json` → `history`.
- Quattro domande nuove, stesso formato e lunghezza delle domande esistenti (domanda al massimo 6 parole, risposta 2 frasi): `faq.limits.question/answer` (che cosa non fa o dove si ferma: quota del piano, il servizio web che può cambiare, …), `faq.security.question/answer` (che cosa può toccare sul computer e come lo si limita: modi dei permessi, non è una sandbox), `faq.windows.question/answer` (gira su Windows? dall'elenco degli archivi e dal README), `faq.compare.question/answer` (com'è rispetto a Claude Code, Codex e Lumo Code: rimanda al benchmark, senza numeri).
- `nav.sections` se manca (etichetta del menu delle sezioni, 1 parola).

Scrivi solo in `design/testi/`. Nessun comando git. Annota in `design/testi/en/report-21.md` («Aggiornamento: incarico 26»).
