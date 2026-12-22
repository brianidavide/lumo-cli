# Incarico 20 — Il sito racconta lo stato di oggi, si legge a colpo d'occhio (ruolo direction, poi build)

Data: 21/12/2026. Skill: /home/dev/.claude/plugins/cache/swissknife/swissknife/0.56.2/skills/design-system-generator (leggi `references/direzione.md` §6, `references/presidi.md`, `references/catalogo.md`).

## Perché
Il proprietario, 21/12/2026: «controlla il sito e vedi di aggiornarlo per far in modo che racconti lo stato as is del progetto, con i benchmark (anche dettagliati) etc... perché così non è che si capisca molto ed è un wall of text fastidioso da leggere».

La revisione del sito com'è: `design/revisione-2026-12-21/revisione.md` (12 problemi in ordine di peso, foto, misure). Leggila per intera: è il punto di partenza.

## Regole che restano (non si riassumono qui)
- `design/decisioni-proprietario.md` per intero: direzione approvata «La pagina ti chiede il permesso» (§7) e le dieci scelte (§8) restano il termine di confronto; testi di Codex con `writer` (§4): i ruoli di design **non scrivono il copy** e usano segnaposto marcati o i testi di Codex già esistenti; 24 lingue (§5); SEO/GEO (§3).
- Il sistema esistente: `design/percorso/` (token, componenti, catalogo, `lavoro/pagina.mjs` e `lavoro/site-build.mjs` che generano `site/`), `design/visione.json`, `design/direzione/lavoro/base.json`.

## Che cosa cambia: la struttura (decisa da chi coordina)
Ordine nuovo della pagina:
1. **Primo schermo**: resta l'esempio vivo. Si aggiunge una **striscia di stato** leggibile in 5 secondi: versione, voto e posto nell'ultimo benchmark (dai dati, vedi sotto), «non ufficiale», collegamento al benchmark. A 390×844 il comando d'installazione deve stare nel primo schermo (problema 8).
2. **Install** (resta).
3. **«Quanto funziona» = il benchmark, spostato qui** (era al 76% della pagina). Componenti nuovi, tutti disegnati dai dati di `site/assets/benchmark.json` (generato da `design/percorso/lavoro/dati-benchmark.py`, campi spiegati nel file):
   - barre del voto alla cieca su scala 0–10 che **distinguono** 8,9 / 8,6 / 8,3 (problema 6), riga di lumo-cli evidenziata, posizione media accanto;
   - i due giudici separati (Claude Code e Codex), perché non sono d'accordo su Codex;
   - **tabella per compito** (10 righe × 4 agenti, voto con un segno di intensità leggibile anche senza colore), con il nome di ogni compito e una riga che dice cosa chiede (le righe le scrive Codex);
   - lavoro: minuti e messaggi per serie di 10 compiti, controlli automatici;
   - «come misuriamo» in una scheda compatta: 10 compiti, 2 ripetizioni, 2 giudici alla cieca, 5 criteri (correctness, completeness, care, honesty, usefulness), controlli automatici;
   - «dove perde ancora» come elenco breve, e la **roadmap** come elenco di stato (fatto / in corso / previsto).
   - Al telefono niente tabella larga che nasconde i nomi (problema 7): un'impaginazione che a 320–390 px mostra agente e voto insieme.
4. **Accedi e avvia**: da 7 paragrafi a passi numerati con il comando di ogni passo; gli argomenti secondari (allegati, ragionamento, lavori in background, programmati) diventano un elenco compatto di comandi con il tasto Copia (problemi 4, 10).
5. **Permessi** (il selettore resta).
6. **Modelli e quota**: una tabella dei modelli (problema 5).
7. **Dati**: l'avviso su `--provider` in alto; il diagramma deve dire qualcosa a riposo (problema 11).
8. **Integrazioni**: elenco con comandi copiabili invece di 6 paragrafi (problema 10).
9. **Domande**: più domande (problema 12), le risposte le scrive Codex.
Navigazione: le voci principali visibili a 1440, benchmark compreso (problema 9).

Obiettivo misurabile: la pagina inglese a 390 px **sotto i 10 schermi** (oggi 17) e nessuna sezione con più di **3 paragrafi di prosa di fila**.

## Fase 1 — ruolo direction (questo incarico)
Rendi nella direzione approvata l'aspetto e il movimento delle parti nuove o cambiate: striscia di stato, sezione benchmark intera con tutti i suoi componenti, il modello «passi numerati + elenco di comandi» (applicalo ad Accedi e Integrazioni), la tabella dei modelli. Sui token e componenti del sistema; ogni valore nuovo viene dalla base, dalla visione o da una scelta dichiarata (`controlla-valori.mjs`). I componenti nuovi entrano nel catalogo (`design/percorso/catalogo.*`).
- Testi: usa quelli di `design/testi/en/site.md` dove ci sono; dove la struttura nuova chiede un testo che non c'è, metti un segnaposto marcato `[[TESTO: cosa serve, lunghezza]]` e scrivi l'elenco in `design/percorso/richieste-testi.md` (sezione «21/12/2026»): Codex lo scriverà.
- I numeri si leggono da `site/assets/benchmark.json` (oggi c'è una copia con i dati del 20/12; chi coordina lo sostituirà con la serie del 21/12, stessa forma). Nessun numero del benchmark scritto a mano nell'HTML o nei testi.
- Prova con Chrome MCP (posto indicato nel prompt) a 1440×900 con mouse e tastiera e a 390×844 e 320 col tocco; misura ogni movimento nuovo con `movimento-visibile.mjs`.
- Consegna in `design/percorso/` (lavoro su `pagina.mjs`/`site-build.mjs`, CSS e JS del sistema) e `design/revisione-2026-12-21/resa/` (foto, video dei movimenti, note): cosa hai fatto, cosa resta, scelte dichiarate. Solo l'inglese; le altre 23 lingue vengono dopo i testi di Codex (fase 2, ruolo build).
- `progresso.md` in `design/revisione-2026-12-21/resa/` aggiornato a ogni unità. Non creare altri agenti; nessun comando git; non pubblicare.
