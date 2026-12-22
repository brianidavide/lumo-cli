# Il sito nuovo, in breve

## Che cosa è cambiato
- **Più corto**: al telefono 10,7 schermi in inglese (prima 17), 11–12 nelle lingue lunghe. Mai più di un paragrafo di prosa di fila.
- **Stato in cima**: sotto il titolo una striscia con versione, voto e posto nell'ultimo benchmark, «non ufficiale» e il collegamento al benchmark.
- **Il benchmark subito dopo l'installazione** (era al 76% della pagina): barre del voto alla cieca, selettore dei giudici (tutti e due / Claude Code / Codex), voto per ognuno dei 10 compiti, minuti e messaggi, come si misura, dove lumo-cli perde ancora, la storia dei voti per versione e la roadmap con lo stato (fatto / in corso / previsto).
- **I numeri stanno in un file solo** (`site/assets/benchmark.json`): la pagina disegna barre e tabelle da lì in tutte le 24 lingue. Oggi: serie del 21/12, lumo-cli 0.18.2.
- **Accedi, Integrazioni, Modelli**: passi numerati, elenchi di comandi con il tasto Copia, una tabella dei modelli.
- **Domande frequenti**: 11 (prima 3), richiudibili.
- Testi scritti da Codex con writer in 24 lingue (zero frasi senza un fatto a sostegno).

## Scelte fatte da me al posto tuo (puoi cambiarle)
1. Al telefono la striscia di stato sta **sotto** la sessione, così l'effetto di `y` (il file cambiato) resta nel primo schermo.
2. Testata: menu «Sections» sempre presente più due voci fisse, Install e Benchmark (sugli schermi stretti cedono il posto, il menu resta).
3. La storia dei voti per versione è tornata (7,9 → 8,1 → 8,6 → 8,6), con la nota che ogni voto viene dalla sua serie.
4. «How we measure» aperto anche al telefono (dice che i giudici sono anche in gara): costa circa mezzo schermo.
5. Al computer, nella colonna stretta, la striscia non mostra versione e data (la versione è nella sessione).

## Che cosa resta
- L'obiettivo «sotto i 10 schermi» è mancato di poco per le scelte 3 e 4; togliendole si torna a circa 9,7.
- Provato solo in Chromium (WebKit non parte su questa macchina); niente telefono vero.
- I video dei movimenti nuovi (menu, blocchi che si aprono, cambio di giudice) sono qui sotto: un movimento nuovo si chiude solo dopo che li hai visti.
