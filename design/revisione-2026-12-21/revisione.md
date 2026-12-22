# Revisione del sito com'è oggi (21/12/2026)

Incarico 19, ruolo visual. Pagine provate: https://brianidavide.github.io/lumo-cli/ (EN) e https://brianidavide.github.io/lumo-cli/it/ (IT), versione pubblicata il 21/12/2026 (v0.18.1).
Browser: Chrome MCP, posto `revisione-sito`, Chrome 159, grafica in software. Nessun file del prodotto è stato toccato; non si propone un nuovo aspetto e non si riscrivono testi.

Come ho provato:
- Computer: 1440×900, densità 1, senza tocco. Mouse (clic su `y`, sul selettore dei modi, sulle schede d'installazione, sul FAQ), tastiera (Tab dall'alto, anello di fuoco).
- Telefono: 390×844, densità 2, `mobile,touch` (menu, scorrimento, ogni sezione). I gesti di Chrome MCP arrivano come mouse: lo scorrimento con il dito della tabella del benchmark non è stato provato, ho letto le misure e fatto scorrere la tabella da script (limite dichiarato in fondo).
- Misure: parole e blocchi con `evaluate_script` (dati grezzi in `raw/`), foto in `foto/` (nome sezione-larghezza.png).
- Ho confrontato con `design/incarichi/18-fatti-0-18.md` (stato al 20/12) e `17-fatti-benchmark.md`.

Etichette: **[misura]** numero letto nella pagina; **[visto]** osservazione dalla foto; **[giudizio]** mia lettura.

## Colpo d'occhio sull'insieme

| | EN | IT |
|---|---|---|
| Parole visibili (tutta la pagina) | 2208 | 2642 |
| Altezza a 1440 | 9681 px (10,8 schermi) | 10612 px (11,8 schermi) |
| Altezza a 390 | 14405 px (17 schermi) | 15793 px (18,7 schermi) |
| Dove inizia il benchmark | al 76% della pagina (7382 px) | al 77% (8144 px) |
| Domande FAQ visibili | 3 | 3 |

Tempo di lettura a 230 parole al minuto: circa 9,6 minuti in inglese, 11,5 in italiano [giudizio sul dato misurato].

Parole per sezione (EN 1440) [misura]: esempio 195 (di cui 69 di prosa), Install 20, Sign in 363 (prosa 323), Permissions 285 (prosa 134), Data 242 (prosa 190), Integrations 264 (prosa 234), Models 389 (prosa 348), Benchmark 342 (prosa 272), FAQ 27 (più 49 nelle risposte chiuse), piè di pagina 61.
IT: 212 / 21 / 436 / 343 / 301 / 309 / 449 / 451 / 28. Dati completi: `raw/blocchi-en-1440.json`, `raw/blocchi-it-1440.json`, testo EN in `raw/testo-en.json`.

Definizione usata per «blocchi di fila»: paragrafi di prosa (12 parole o più) consecutivi nella stessa colonna, senza in mezzo tabella, blocco di codice, elenco o intestazione.

---

## Sezione per sezione

### 1. Finestra d'esempio (primo schermo)
Foto: `foto/en-arrivo-1440.png`, `foto/en-esempio-dopo-y-1440.png`, `foto/en-arrivo-390.png`, `foto/it-arrivo-390.png`.

- Testo: 195 parole, di cui 69 di prosa in 3 paragrafi brevi (massimo 30 parole). Il resto è il terminale d'esempio.
- Si capisce in 5 secondi [visto]: che cos'è (titolo: «agente da terminale non ufficiale per Proton Lumo»), che non è di Proton (prima riga), che si installa con un comando e che il programma chiede il permesso prima di modificare un file. Il tasto `y` funziona: dopo il clic il terminale mostra «Edited README.md (1 replacement)» e il file sotto passa da `# Setup` a `# Installation`.
- Non si capisce: se funziona bene, a che punto è il progetto, quanto costa. Il primo schermo non dice niente del benchmark né dello stato; l'unica cifra di stato è «This guide covers v0.18.1».
- A 390 il primo schermo è tutto esempio: il pulsante «Install» e il comando sono a 911 px, sotto la piega di 844 px [misura] (la lettura dei tasti `y n a f s` è al telefono, ma chi arriva per installare deve scorrere). In italiano, a 390, il terminale parte mezzo vuoto e con i tasti spenti mentre scrive [visto]; l'altezza è già riservata, quindi il primo schermo mostra un riquadro in gran parte nero.
- Occhio: nessun muro di testo; è la parte meglio riuscita.

### 2. Install
Foto: `foto/en-install-1440.png`, `foto/en-install-390.png`.

- Testo: 20 parole (EN), 21 (IT). Tre schede (npm, Archive, Source), ciascuna con un comando copiabile; Archive ha una tabella di quattro righe sistema/archivio [misura: testo delle tre schede letto da script].
- Si capisce subito: il comando, la versione di Node (22). Va bene.
- Manca: niente su come si verifica l'installazione (la riga `lumo-cli --version` sta solo nel piè di pagina, a fondo pagina).
- Voto: la sezione che funziona meglio dopo l'esempio. Alta 464 px con molto vuoto sopra e sotto (ritmo, non problema).

### 3. Sign in (Accedi e avvia una sessione)
Foto: `foto/en-signin-1440.png`, `foto/en-signin-fondo-1440.png`, `foto/en-signin-390.png`, `foto/en-signin-terminale-390.png`.

- Testo: 363 parole EN (436 IT), 9 paragrafi, **7 di fila senza altro che si legga a colpo d'occhio: 283 parole** [misura]. Tre soli comandi hanno il loro riquadro (`login`, `status`/`lumo-cli`, `schedule add`); il resto dei comandi sta dentro la prosa.
- Cosa contiene [visto, `raw/testo-en.json`]: accesso, correzione in corsa (Enter, Alt+Enter, Esc), immagini incollate e campane, PDF e Office, scrittura e ricerca, ragionamento (`/thinking`), elenco dei passi, lavori in background, lavori programmati con crontab. Cinque argomenti diversi sotto un titolo che promette solo «accedi e avvia».
- 1440: il terminale a destra resta fermo (sticky) ma racconta solo `login`, `status`, `lumo-cli`: le 280 parole di sinistra che gli scorrono accanto non hanno immagine [visto]. Nessun elemento aiuta l'occhio a trovare «come si allega un PDF» o «come si programma un lavoro».
- 390: il terminale compare a 1939 px dall'inizio della sezione, dopo tutto il testo (la sezione è alta 2404 px, 2,85 schermi) e, quando entra, è un riquadro alto 400 px quasi vuoto che si riempie [visto, misura]. Chi legge `lumo-cli login` non vede mai la sua uscita vicino.
- Vecchio/mancante rispetto ai fatti: nulla di vecchio; manca un passo «cosa fare dopo» (primo compito vero) perché l'esempio è nel primo schermo, 3000 px sopra.

### 4. Permissions (Scegli cosa può modificare Lumo)
Foto: `foto/en-permessi-1440.png`, `foto/en-permessi-yolo-1440.png`, `foto/en-permessi-390.png`.

- Testo: 285 parole EN (343 IT), prosa 134 in 4 paragrafi (massimo 47 parole) sotto la scena [misura].
- Si capisce: i quattro modi (elenco corto) e, con un clic, cosa cambia per le stesse sei azioni. Il clic su `yolo` mostra «! yolo: not asked (publishes to a remote repository)» in giallo: il rischio si legge subito [visto]. È la sezione più chiara del sito.
- Non si capisce: i quattro paragrafi sotto la scena mescolano regole del prodotto (azioni segnalate, contenuti esterni, `s` che salva una regola) con la precedenza `deny > ask > allow` «di Claude Code» e il comando `trust`: un lettore nuovo non sa che cosa farsene. Nessuna delle regole ha un elemento visivo.
- 390: la scena regge; gli interruttori sono alti 44 px, in colonna; tra le righe di `npm test` e `git push` rimane vuoto fisso alto (altezza fissa decisa: §8 scelta 4) [visto].

### 5. Data (Quali dati arrivano a Lumo e quali restano su disco)
Foto: `foto/en-dati-1440.png`, `foto/en-dati-390.png`, `foto/en-dati-schema-390.png`.

- Testo: 242 parole EN (301 IT), prosa 190 in 6 paragrafi, massimo 4 di fila (117 parole); due riquadri di comandi.
- Si capisce: che c'è una parte locale (sessioni in JSON) e una parte inviata a Lumo cifrata, a colpo d'occhio dalla struttura a tre colonne.
- Non si capisce [visto]: il diagramma centrale, a riposo, mostra solo una riga verde di cifrato («DNrd7e+3Qy…») e un riquadro «tools read_file, edit…»; il messaggio in chiaro compare solo durante l'animazione. Il pulsante «Replay encryption» è un'icona senza testo. Chi non lo preme vede un codice casuale. In più a 390 il primo fotogramma (scattato a metà animazione) mostra testo tagliato sul bordo sinistro («ge the README.md heading…»); a riposo non lo è [visto, due foto].
- Contraddizione di lingua: nella pagina inglese il collegamento «Protocol notes (Italian)» porta a un documento in italiano; è dichiarato ma resta un vicolo cieco per chi legge EN.
- Concetto importante e poco evidente: con `--provider` i messaggi vanno senza la cifratura di Lumo (paragrafo di 45 parole in fondo alla colonna destra, nessun segno di avviso).

### 6. Integrations (Claude Code, Proton Mail e editor)
Foto: `foto/en-integrazioni-1440.png`.

- Testo: 264 parole EN (309 IT), prosa 234 in 7 paragrafi, **6 di fila a sinistra (220 parole)**; **15 comandi o opzioni scritti dentro i paragrafi** (nessuno con tasto Copia) [misura da snapshot]. A destra due riquadri copiabili.
- Si capisce: dal titolo, che esiste compatibilità con Claude Code, Proton Mail e Zed. Non si capisce chi deve fare cosa: plug-in, marketplace, 15 plug-in Proton con 68 skill, MCP, Bridge, ACP, JSON a righe sono tutti nello stesso muro [visto].
- Scorrendo a 1440 la colonna sinistra finisce prima della destra (vuoto sotto il collegamento «Reasonance configuration recipe») [visto].
- Mancano: quali integrazioni sono stabili e quali no; il sito non dice se Proton Mail è provato.

### 7. Models / quota (Modelli, quote e crediti API)
Foto: `foto/en-modelli-1440.png`, `foto/en-modelli-fondo-1440.png`, `foto/en-modelli-390.png`.

- Testo: 389 parole EN (449 IT, la sezione più lunga a parte il benchmark), prosa 348 in **7 paragrafi di fila (348 parole), massimo 77 parole**, nessun riquadro di comandi, 13 comandi o opzioni dentro la prosa [misura].
- 1440: a sinistra c'è la scena (selettore di modello e riga di stato che mostra «max 820 · lite 748», con il conteggio animato: 817 in una foto, 820 in un'altra) alta 270 px; a destra il muro, 700 px più alto: sotto la scena la metà sinistra resta vuota per circa 700 px [visto: `foto/en-modelli-fondo-1440.png`, a sinistra tutto nero].
- Si capisce: che il modello predefinito è `lumo-max` e che si può cambiare.
- Non si capisce: che cosa distingue `lumo-max`, `lumo-lite`, `apertus-15`, `lumo-preview` e `auto` (nessuna tabella o riga per ciascuno), quanto costa un passo, che cosa succede a quota finita. Una frase è oscura: «Lite describes new images for Max at a cost of one Lite message per step with new images» [giudizio: non si decifra senza conoscere il meccanismo].
- Il collegamento «Project roadmap», l'unico verso la roadmap del progetto, è nel penultimo paragrafo di questo muro.
- In fine riga si spezzano le opzioni: «`--`» resta a fine riga e «`quota-reserve`» va a capo; «`/sign`» e «`on`» su due righe [visto, `foto/en-modelli-fondo-1440.png`].

### 8. Agent benchmark
Foto: `foto/en-benchmark-1440.png`, `foto/en-benchmark-fondo-1440.png`, `foto/it-benchmark-1440.png`, `foto/en-benchmark-390.png`, `foto/en-benchmark-tabella-390.png`, `foto/en-benchmark-tabella-scorsa-390.png`, `foto/it-benchmark-390.png`.

Che cosa mostra adesso:
- Un paragrafo di metodo (66 parole), una tabella di 4 righe (agente, voto alla cieca con barra a glifi, posizione media, modello e accesso), due paragrafi di risultati (65 e 67 parole), un collegamento al README, un sottotitolo «Benchmark roadmap» con 2 paragrafi (34 e 40 parole). In tutto 342 parole EN, 451 IT; in una colonna da 610 px con metà pagina vuota a destra (a 1440) [misura, visto].
- Lo stato dei dati è aggiornato: la tabella ha gli stessi quattro voti del 20/12 (8,9 / 8,6 / 8,3 / 7,3) e le stesse posizioni (1,9 / 2,2 / 2,5 / 3,4); EN e IT coincidono. Anche la storia 7,9 → 8,0/8,3 → 8,1 → 8,6, il «primo vantaggio su Codex», i 23 minuti e la divisione dei due giudici (8,4–7,1; 9,4–8,8) ci sono, ma **solo dentro due paragrafi**.

Che cosa non si capisce:
- **Che cosa misura**: «controlli automatici» e «voto da 0 a 10» sì, ma non su che cosa si vota (correttezza, completezza, cura, onestà, utilità: sono nei fatti 17, non sul sito).
- **Chi giudica**: Claude Code e Codex, cioè due degli agenti messi a confronto, uno dei quali si dà 9,4. Il sito lo dice in una frase a metà del secondo paragrafo («Codex rated itself above lumo-cli») e non come limite del metodo.
- **Quanti compiti**: «ten tasks», «twice per agent». Non si legge che sono 80 lavori e 40 giudizi alla cieca, né che esistono 41 compiti e questi sono 10.
- **Quali compiti**: il sito non li nomina (report, documento, codice-bug, codice-feature, web-dashboard, browser-modulo…). Chi legge non può sapere se sono simili a ciò che fa lui.
- **Dove Lumo perde**: detto in prosa (media sbagliata nel report, didascalia sulla categoria sbagliata, cifre scritte a mano nel cruscotto, più lento) ma senza compito, voto o confronto accanto agli altri; il «più lento» non ha numeri a fianco (23 minuti contro circa 8: manca il confronto).
- **Barre**: le barre sono dieci segmenti arrotondati per difetto: 8,9, 8,6 e 8,3 mostrano tutte **otto** segmenti pieni, 7,3 ne mostra sette (`data-barra`, `▰` ×8/×7 nel DOM) [misura]. Le barre larghe 110 px a 1440 non distinguono tre degli agenti. La riga di lumo-cli non è evidenziata.
- **Storia e roadmap**: sono prosa; non c'è una serie (7,9 → 8,6) né un elenco di tappe e stato (fatto / in corso / previsto).

Telefono (390):
- La tabella è larga 716 px dentro un contenitore di 350 px: a vista restano il nome e il voto con la barra, mentre **posizione media e modello/accesso stanno fuori** da vedere solo scorrendo di lato, e quando si scorre il nome dell'agente esce e le righe non hanno più etichetta (`foto/en-benchmark-tabella-scorsa-390.png`) [misura, visto]. Il solo indizio è una barra grigia sotto la tabella. La scelta §8.2 (nome + voto con le barre) resta, ma le altre due colonne non sono raggiungibili con l'intestazione.
- I due paragrafi di risultati a 390 sono 2 schermate di prosa (2,5 in italiano).
- A 390 la sezione è alta 1577 px (1841 in italiano); la tabella inizia a 380 px dalla testa.

### 9. FAQ
Foto: `foto/en-faq-1440.png`.

- Testo: 27 parole visibili (tre domande), 49 parole nelle risposte chiuse (34, 6 e 9). Nessun muro, ma la sezione risponde solo a: costo, chi gestisce la password, dove stanno i token.
- Non risponde a: «è sicuro?», «che cosa non fa ancora?», «funziona su Windows?», «in che cosa differisce da Claude Code o da Lumo Code?», «a che punto è?». Poche ma buone: risposte brevi, quella sulla password ha 6 parole.
- Il sito non ha altro posto per i limiti noti del prodotto.

### 10. Piè di pagina
Foto: `foto/en-piede-1440.png`, `foto/en-piede-390.png`.

- Testo: 61 parole + 6 collegamenti. Ripete il titolo con il comando d'installazione e il testo sull'aggiornamento (`--version`, `update --check`, `update`).
- Funziona come chiusura. È l'unico posto dove si trovano Releases e «Report an issue», che sono quel che chi vuole sapere lo «stato» del progetto cerca; mancano un changelog o un «ultima versione» vicino a questi collegamenti.
- Il titolo «Install lumo-cli for your system.» è un collegamento sottolineato che porta al primo Install (non un'azione).

### Navigazione, tastiera, tocco (trasversale)
Foto: `foto/en-tastiera-nav-1440.png`, `foto/en-menu-390.png`.

- A 1440 l'intestazione mostra 4 voci su 9 (First session, Permissions, Data and storage, FAQ). **Install, Example edit, Integrations, Models and quota e Agent benchmark sono `display: none` da 64rem in su** (`.testata__voce--menu`) [misura]: il benchmark non si raggiunge dall'intestazione al computer. Sotto 64rem, tutte e nove sono nel menu «Sections» [visto, funziona al tocco, `aria-expanded` e voci da 44 px].
- L'intestazione non è fissa (posizione `relative`): dopo la prima schermata non c'è più né nav né menu, in una pagina di 10–14 mila pixel, e non c'è «torna su».
- Tastiera: Tab arriva a «Skip to content» e poi alle voci, l'anello di fuoco viola da 2 px è ben visibile [visto]. 56 elementi raggiungibili con Tab; il primo collegamento al benchmark è il 45°, quello del README.
- Tocco: schede d'installazione 44 px di altezza, tasti Copia 48×48, FAQ 56–80, nessun traboccamento orizzontale a 390 (`scrollWidth` 390 in EN e IT) [misura].

---

## Fatti del 20/12 che il sito non ha (o ha vecchi)

Confronto con `18-fatti-0-18.md` [misura sul testo del sito contro il file dei fatti]:

| Fatto del 20/12 | Sul sito |
|---|---|
| Voto alla cieca 8,9 / 8,6 / 8,3 / 7,3 e posizione media 1,9 / 2,2 / 2,5 / 3,4 | Presente, aggiornato (tabella) |
| lumo-cli secondo, primo vantaggio su Codex | Presente (prosa) |
| Storia 7,9 → 8,0, 8,3, 8,1 → 8,6 | Presente (prosa), senza grafico |
| Giudici divisi (Claude 8,4 vs 7,1; Codex 9,4 vs 8,8) | Presente (prosa, una frase) |
| Difetti trovati nei lavori di lumo-cli | Presenti in 1 frase, senza compito |
| 23 minuti per 10 compiti, il più lento | Presente solo per lumo-cli; mancano 147 messaggi e il confronto con circa 95 messaggi e 8 minuti degli altri e 121 messaggi, 8,5 minuti di Lumo Code |
| Controlli automatici 0,99 / 1,0 / 0,93 / 0,93 | **Assenti** (il sito dice solo che «variano per compito») |
| 80 lavori, 40 giudizi alla cieca, 2 ripetizioni | Assenti (solo «ten tasks, twice per agent») |
| Difetti degli altri agenti (Lumo Code: dominio inventato, pagina a 438 px) | **Assenti**: l'unico agente con difetti elencati è lumo-cli |
| I 10 compiti e i 41 che esistono | **Assenti** |
| Che cosa c'è nella 0.18 (sei idee, note di lavoro, chiamate indipendenti) | Presente in 1 frase nella roadmap |
| Roadmap (verificare numeri, meno passi, vista sulle immagini) | Presente, in prosa; manca «regola: modifiche generali» come elemento a sé (è nell'ultimo paragrafo) |
| Limite: 2 ripetizioni | Parzialmente («twice per agent»), non dichiarato come limite statistico |

Nulla di datato in senso stretto: versione, date e numeri sono quelli del 20/12 (v0.18.1). La pagina non ha però una sezione «Stato del progetto»: chi vuole sapere a che punto è deve mettere insieme la riga «This guide covers v0.18.1», il benchmark, la roadmap nell'ultimo paragrafo di Modelli e i collegamenti Releases/roadmap nel piè di pagina.

---

## Problemi in ordine di peso

1. **Benchmark: non dice quali compiti, che cosa misura e dove Lumo perde.** Sezione 8. Prova: 342 parole (451 IT), una tabella di 4 righe e due paragrafi; i 10 compiti non sono nominati, i 41 esistenti nemmeno, le dimensioni di voto (correttezza, completezza, cura, onestà, utilità) non ci sono, e «dove perde» è una frase senza compito né cifre accanto. Foto: `foto/en-benchmark-1440.png`, `foto/en-benchmark-fondo-1440.png`.
2. **Benchmark: dati importanti solo dentro due paragrafi, in colonna stretta.** Sezione 8. Prova: giudici divisi (8,4/7,1 e 9,4/8,8), 23 minuti, storia 7,9→8,6 e difetti sono nei paragrafi di 65 e 67 parole; nessun grafico o tabella per voto per giudice, tempo e messaggi, storia delle versioni. Colonna da 610 px a sinistra con metà schermo vuoto a destra. Foto: `foto/en-benchmark-fondo-1440.png`, `foto/it-benchmark-1440.png`.
3. **Mancano dal sito i numeri del 20/12 già in mano al progetto.** Sezione 8 / tabella dei fatti. Prova: controlli automatici (0,99 / 1,0 / 0,93 / 0,93), 80 lavori e 40 giudizi, messaggi e minuti di tutti gli agenti, difetti degli altri agenti: nessuno è sulla pagina. Lo dice il confronto con `18-fatti-0-18.md` qui sopra.
4. **Sign in: muro di 283 parole di fila con cinque argomenti, e il terminale non lo accompagna.** Sezione 3. Prova: 363 parole (436 IT), 7 paragrafi consecutivi; a 390 il terminale compare a 1939 px, dopo tutto il testo, in un riquadro di 400 px quasi vuoto; a 1440 il terminale mostra solo `login`. Foto: `foto/en-signin-1440.png`, `foto/en-signin-fondo-1440.png`, `foto/en-signin-390.png`, `foto/en-signin-terminale-390.png`.
5. **Models/quota: muro di 348 parole di fila, nessuna tabella dei modelli, metà colonna vuota.** Sezione 7. Prova: 7 paragrafi consecutivi (massimo 77 parole), 13 comandi dentro la prosa, ~700 px vuoti a sinistra sotto la scena a 1440; cinque modelli senza spiegazione di che cosa li distingue; frase oscura sulle immagini di Lite. Foto: `foto/en-modelli-1440.png`, `foto/en-modelli-fondo-1440.png`, `foto/en-modelli-390.png`.
6. **Benchmark: le barre non distinguono gli agenti.** Sezione 8. Prova: segmenti arrotondati per difetto, 8,9, 8,6 e 8,3 mostrano tutte 8 segmenti su 10 (7 per 7,3), barre da 110 px; la riga di lumo-cli non è evidenziata. Foto: `foto/en-benchmark-1440.png`.
7. **Telefono: nella tabella del benchmark posizione media e modello sono fuori vista, e scorrendo spariscono i nomi.** Sezione 8. Prova: tabella 716 px in un contenitore da 350 px; a vista restano nome e barra; con `scrollLeft` 400 le righe non hanno più il nome. Foto: `foto/en-benchmark-tabella-390.png`, `foto/en-benchmark-tabella-scorsa-390.png`, `foto/it-benchmark-390.png`.
8. **Nessuna risposta, in cima o in una sezione, a «a che punto è il progetto» e «funziona bene?».** Sezioni 1, 8, 10. Prova: il primo schermo (1440 e 390) non nomina benchmark né stato; il benchmark inizia al 76% della pagina (80% a 390); lo stato è sparso tra «This guide covers v0.18.1», la roadmap in un paragrafo del benchmark, un collegamento «Project roadmap» nel penultimo paragrafo di Modelli e Releases nel piè di pagina. A 390 il pulsante Install è a 911 px, sotto la piega. Foto: `foto/en-arrivo-1440.png`, `foto/en-arrivo-390.png`.
9. **Intestazione: al computer 5 sezioni su 9 non sono raggiungibili dal menu (benchmark compreso) e l'intestazione non è fissa.** Trasversale. Prova: 4 voci visibili a 1440, le altre `display: none` da 64rem; `position: relative`. Foto: `foto/en-tastiera-nav-1440.png`, `foto/en-menu-390.png`.
10. **Integrations: 6 paragrafi di fila con 15 comandi senza tasto Copia.** Sezione 6. Prova: 220 parole di fila a sinistra, i comandi sono inline in 15 punti; un lettore non distingue plug-in, MCP, Bridge ed ACP. Foto: `foto/en-integrazioni-1440.png`.
11. **Data: il diagramma, a riposo, non dice che cosa è cifrato e che cosa no.** Sezione 5. Prova: a riposo mostra solo una stringa di cifrato e «tools…»; il «Replay encryption» è un'icona; a 390 uno dei fotogrammi di entrata taglia il testo sul bordo sinistro; la nota che con `--provider` non c'è cifratura sta in coda alla colonna destra senza segno. Foto: `foto/en-dati-1440.png`, `foto/en-dati-390.png`, `foto/en-dati-schema-390.png`.
12. **FAQ di 3 domande che non toccano limiti, sicurezza e confronto con gli altri agenti.** Sezione 9. Prova: 27 parole visibili (3 domande), 49 in risposta; nessun posto per «che cosa non fa». Foto: `foto/en-faq-1440.png`.

Altri dettagli minori [visto]: opzioni spezzate a fine riga («`--`» / «`quota-reserve`», «`/sign`» / «`on`») a 1440; la pagina italiana è circa il 20% più lunga (2642 contro 2208 parole, 18,7 contro 17 schermi a 390) quindi i muri sono più alti; il collegamento «Protocol notes (Italian)» in pagina inglese.

## Cosa funziona e va tenuto

- **L'esempio nel primo schermo**: dice che cos'è e mostra l'idea del permesso in un gesto (`y` funziona, c'è il tasto di ripetizione); 69 parole di prosa soltanto. È la direzione approvata («La pagina ti chiede il permesso») e regge a 1440 e a 390 con tasti da dito.
- **Il selettore dei modi nella sezione Permissions**: lo stesso azioni in quattro modi, con il rischio in colore e in testo («not asked (publishes to a remote repository)»). È il modo giusto di far vedere un confronto: da prendere a modello per il benchmark.
- **Install**: 20 parole, tre schede, comando copiabile, tabella piccola per gli archivi.
- **Tabella del benchmark come tabella**: testo accessibile («The table compares four agents…»), numeri veri, nessuna immagine; EN e IT coincidono e sono aggiornati al 20/12.
- **Onestà del benchmark**: dice che lumo-cli è il più lento, che i giudici non concordano, che Codex si dà 9,4 contro l'8,8 dato a lumo-cli, che la regola è «mai tarato sui compiti». Questo tono va conservato qualunque sia la nuova forma.
- **Tastiera**: anello di fuoco viola da 2 px ben visibile, «Skip to content», ordine di Tab sensato.
- **Telefono**: nessun traboccamento orizzontale, bersagli da 44–48 px, menu «Sections» che funziona (apre, chiude, tutte e nove le voci), tasti Copia da 48 px.
- **Bottone Copia**: copia il testo pulito (provato sul JSON per Zed: senza i segni `+` che si vedono a schermo).
- **Piè di pagina**: poco testo, collegamenti verso Releases, issue, licenza.

## Limiti dell'evidenza

- Il tocco emulato da Chrome MCP arriva come mouse: nessuno scorrimento con il dito, nessun gesto su tabella o terminale; la tabella del benchmark è stata fatta scorrere da script. Da provare su un telefono vero.
- Non ho misurato i movimenti con `movimento-visibile.mjs` perché l'incarico è sul contenuto (che cosa si capisce, quanto testo). Le foto prese durante le animazioni (barre del benchmark, terminale in italiano, diagramma dei dati a 390) mostrano stati intermedi; li ho segnalati e rifatti con stato a riposo dove contava.
- Italiano: testo e blocchi misurati a 1440 su tutte le sezioni (`raw/blocchi-it-1440.json`), foto solo del primo schermo e del benchmark a 1440 e 390; le altre sezioni in italiano non sono state fotografate.
- Un solo motore (Chrome 159, grafica in software), nessuna prova in Firefox e WebKit, nessun tema chiaro o movimento ridotto, nessuna larghezza intermedia (tablet), nessuna delle altre 22 lingue.
- Le foto del telefono sono a densità 2; i gesti (menu, clic sui tasti) a quella densità sono arrivati dove dovevano (verificato dallo stato: `aria-expanded`, voci aperte).
- Il conteggio di «comandi dentro la prosa» (15 e 13) viene dallo snapshot dell'accessibilità (`raw/snapshot-en-390.txt`) e conta gli elementi `code` con comandi o opzioni; è una stima prudente.
- Tutti i numeri della sezione «Fatti» vengono da `18-fatti-0-18.md` e `17-fatti-benchmark.md`; non ho riaperto i risultati in `~/.cache/lumo-bench`.
