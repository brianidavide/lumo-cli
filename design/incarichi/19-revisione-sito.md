# Incarico 19 — Revisione del sito com'è oggi (ruolo visual)

ID attività: visual-review. Data: 21/12/2026. Posto Chrome: `revisione-sito` (isolatedContext di ogni pagina).
Skill: /home/dev/.claude/plugins/cache/swissknife/swissknife/0.56.2/skills/design-system-generator (leggi `references/browser.md`, «Il prodotto», e `references/presidi.md`).

## Perché
Il proprietario, 21/12/2026: «controlla il sito e vedi di aggiornarlo per far in modo che racconti lo stato as is del progetto, con i benchmark (anche dettagliati) etc... perché così non è che si capisca molto ed è un wall of text fastidioso da leggere».

## Cosa fare
Prova il sito pubblicato https://brianidavide.github.io/lumo-cli/ (inglese) e https://brianidavide.github.io/lumo-cli/it/ con Chrome MCP, a 1440×900 con mouse e tastiera e a 390×844 con il tocco (emulate). Percorri tutta la pagina dall'alto in basso come farebbe chi arriva per la prima volta e vuole capire: che cos'è, se funziona bene, come si installa, a che punto è il progetto, come va nei benchmark.

Per ogni sezione (finestra d'esempio, Install, Sign in, Permissions, Data, Integrations, Models/quota, Agent benchmark, FAQ, piè di pagina) scrivi in `design/revisione-2026-12-21/revisione.md`, mentre procedi:
- quanto testo c'è (parole contate con evaluate_script), quanti blocchi di paragrafo di fila senza un elemento che si legga a colpo d'occhio (tabella, elenco breve, numero, comando, grafico);
- cosa si capisce in 5 secondi e cosa no; dove l'occhio si perde (muro di testo);
- quali informazioni sono vecchie o mancano rispetto ai fatti in `design/incarichi/18-fatti-0-18.md` (lo stato al 20/12);
- il benchmark: che cosa mostra adesso (tabella, barre, testo), che cosa non si capisce (cosa misura, chi giudica, quanti compiti, quali compiti, dove Lumo perde), e come si presenta al telefono;
- foto a grandezza utile salvate in `design/revisione-2026-12-21/foto/` (nome sezione-larghezza.png).

Chiudi con «Problemi in ordine di peso» (al massimo 12, ciascuno con sezione, prova e foto) e «Cosa funziona e va tenuto». Non proporre un nuovo aspetto e non riscrivere testi: descrivi i problemi. Il lavoro resta nella direzione approvata (`design/decisioni-proprietario.md` §7–8).

Tieni `design/revisione-2026-12-21/progresso.md` aggiornato a ogni sezione finita. Non aprire finestre sullo schermo del proprietario. Non creare altri agenti.
