# Incarico 18: i risultati della 0.18 nel benchmark del sito (Codex, skill writer)

Il proprietario, 19/12/2026: «Domani con quota azzerata facciamo tutte le prove.» Le prove sono state fatte il 20/12/2026: la sezione del benchmark nel sito va aggiornata con i nuovi risultati.

Fatti: `design/incarichi/18-fatti-0-18.md` (nuovi) e `design/incarichi/17-fatti-benchmark.md` (metodo, ancora valido). Non aggiungere fatti che lì non ci sono.

## Fase A: inglese (`design/testi/en/site.md`)
Skill `writer` per intero, tono **sobrio** (salvato), modo «dal prodotto». Cambia solo questi blocchi, il più poco possibile:

1. `benchmark.caption`: resta, salvo che non sia più vera.
2. `benchmark.results`:
   - il paragrafo prima della tabella resta (aggiungi solo che ogni agente ha fatto due ripetizioni, se serve);
   - la tabella, **con queste righe in quest'ordine** (stesse colonne di oggi):

     | Claude Code 2.1.353 | 8.9 | 1.9 | Opus |
     | lumo-cli 0.18.1 | 8.6 | 2.2 | `lumo-max`, Lumo plan |
     | Codex CLI 0.179.0 | 8.3 | 2.5 | gpt-6.2-astra, effort high |
     | Lumo Code 0.6.10 (Proton) | 7.3 | 3.4 | `lumo-max`, Lumo API key |

   - i paragrafi dopo la tabella: data e campione (20/12/2026, 10 compiti, 2 ripetizioni per agente); lumo-cli è secondo, dietro Claude Code e davanti a Codex e Lumo Code, la prima volta davanti a Codex; la storia dei voti (7.9 → 8.0 / 8.3 / 8.1 → 8.6); cosa trovano ancora i giudici; che resta il più lento; i limiti (due ripetizioni, giudici in disaccordo su Codex: per il giudice Codex, Codex resta davanti; esecuzioni di Claude Code e Codex riusate dal 18/12). Non presentarlo come una vittoria: dì i numeri. L'ultimo paragrafo resta il collegamento al README.
3. `benchmark.roadmap`: la 0.18 ora è misurata (togli «dopo l'azzeramento della quota»); cosa viene dopo, **marcato come previsto**: dalla sezione «Roadmap» dei fatti 18, con la regola.

Sotto le 350 parole in inglese per tutta la sezione, come oggi. `llms.txt` e `seo.json`: nulla, salvo che citino i vecchi numeri.

## Fase B: le altre 23 lingue
Come l'incarico 17 (leggi il 14 e il 16 per intero): per ogni lingua assegnata riscrivi **solo** `benchmark.caption` (se cambiato), `benchmark.results` e `benchmark.roadmap`, partendo dal nuovo inglese; stessa forma dell'inglese (stessi paragrafi, stessa tabella); numeri identici (virgola decimale ammessa); nomi di prodotti, versioni e modelli non si traducono. In `report.md` aggiungi «Aggiornamento 20/12 (benchmark 0.18)».

## Regole
Scrivi solo nei file indicati dal comando di lancio. Nessun comando git. Lavoro non interattivo.
