# Incarico 12: testi del sito, ultime novità e v0.12.0 (Codex, skill writer)

Seguito dell'incarico 10 (`design/incarichi/10-testi-aggiornati.md`): stesse regole, stesso tono **sobrio**, stessa skill `writer` per intero (brief, domande al ruolo `swissknife_writer`, `assemble`, `controlli.py --tone sobrio`, revisione con `swissknife_editor` e `applica.py`). Lavora sui file che hai consegnato in `design/testi/en/`, senza rifarli: cambia solo ciò che le novità sotto rendono falso o incompleto e aggiungi ciò che manca.

## La risposta alla tua domanda
La release che riunisce tutto è **v0.12.0** (pubblicata il 13/12/2026, `gh release view v0.12.0 -R brianidavide/lumo-cli`). Il ramo `main` e il README di quel tag sono ora la fonte: `https://github.com/brianidavide/lumo-cli/blob/v0.12.0/README.md`. Una copia locale, sola lettura: `/tmp/claude-1000/s/293156063793/scratchpad/ref-next/` (stesso contenuto del tag). Metti `softwareVersion` nei dati strutturati e collega il riferimento dei comandi al tag.

## Novità arrivate dopo che hai letto `next`
Ciascuna con la fonte nel README di v0.12.0:
- pianificazioni: `lumo-cli schedule add` (crontab o timer systemd; nessuno approva, quindi comandi e rete rifiutati);
- Proton Mail tramite Bridge: `lumo-cli mcp add proton-mail` (posta decifrata sul computer, invio sempre confermato);
- i plugin di Proton delle app Lumo (15 plugin, 68 skill, spenti finché non li accendi: `lumo-cli proton-plugins`);
- altri servizi compatibili con OpenAI: `--provider`, `providers.json`, `lumo-cli models` (in chiaro, senza la cifratura di Lumo);
- `lumo-cli keys`: creare, elencare, cancellare le chiavi API di Lumo.
Scegli secondo i compiti T1-T12 di `design/progetto.md` e il registro di ciò che la pagina può affermare; non serve un blocco per ognuna. Se una novità chiede un posto nuovo nella pagina, aggiungi il blocco con un identificatore nuovo e scrivilo in `report.md` (il design lo collocherà).

## Consegna
`site.md`, `seo.json`, `llms.txt`, `brief.md`, `report.md` aggiornati in `design/testi/en/`; in `report.md` i conteggi, l'elenco senza fonte (vuoto), i blocchi nuovi, al massimo tre domande.

## Regole
Scrivi solo in `design/testi/en/`. Nessun comando git, nemmeno di sola lettura. Lavoro non interattivo.
