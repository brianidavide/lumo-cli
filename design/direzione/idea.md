# La direzione: «La pagina ti chiede il permesso»

**L'idea in una frase.** Il primo schermo è una sessione di lumo-cli che si ferma a chiedere «Allow edit README.md ?»: chi visita risponde con `y` o `n`, vede il file su disco cambiare o restare com'era, e girando la modalità nella riga di stato scopre che cosa l'agente fa senza chiedere.

## Criterio di ambizione (direzione.md §1)

- **Che cosa**: il visitatore risponde a una vera domanda di permesso del prodotto e vede la conseguenza sul file; la modalità (ask, auto-edit, yolo, plan) cambia ciò che accade, con le righe che lumo-cli stampa davvero (main.ts `printChange` e `approvalQuestion`, agent.ts `decide`, files.ts). Nessuno dei 16 riferimenti mostra una sessione di terminale (confronto, T3) né un controllo paragonabile alle modalità di permesso (T5).
- **Per chi**: A1 (teme di rompere qualcosa), B1 (vuole sapere chi decide), E (non sa che cos'è un agente da terminale: lo vede).
- **Dove**: primo schermo, computer e telefono; arrivo e primo gesto.
- **Come si riconosce**: «il sito mi ha chiesto il permesso e io ho premuto n»; il file che resta `# Setup`.

## Tratti comuni adottati (SG1, prodotti software: Tailscale, AWS, Suno, Pixis)

- Dice nel primo schermo che cos'è (A1) e mette un'azione in vista (A2): titolo e attacco di Codex, il comando «Install for Linux, macOS or Windows» e il comando npm.
- Testo corrente in sans (E2): Inter, misurato in Tailscale.
- Il prodotto mostrato nel primo schermo (A8), qui al lavoro e interattivo.
- Si apre al telefono in verticale (B12), con la sessione sotto il testo.
- Nessun indicatore di avanzamento nella home (B7, assenza verificata in tutto SG1): non c'è.

## Peculiarità provate e decisione

| Peculiarità (riferimento) | Provata | Decisione |
|---|---|---|
| Comando unico con tasto di copia che diventa spunta e torna entro 2,5 s (Tailscale, C1) | sì, nel primo schermo | resta: è T4 |
| Codice e titoli in monospazio (AWS, E1) | abbozzo 1: titolo in mono | il mono resta solo per ciò che è del prodotto (terminale, comando, marchio). Titolo in mono più riconoscibile ma tre righe larghe e illeggibili per E in tedesco; indebolisce la lettura (foto `abbozzi/abbozzo-1.png`) |
| Testo che si scrive da solo (Pentagram, Pixis, The Spark) | sì: il prompt si scrive a 26 ms per carattere | resta, più veloce di Pentagram (300-500 ms) perché il prompt ha 62 caratteri |
| Riquadro del prodotto arrotondato e grande (Suno) | sì: finestra con raggio 14 px | resta |
| Fondo scuro (7 riferimenti su 16, Suno in SG1) | abbozzi 1 e 3 contro 2 | scuro: vedi «abbozzi» |
| Pulsante a pillola (8 su 13) | no | angoli di 6 px come Tailscale: la pillola è nello stile di default e non serve all'idea |
| Esc che chiude un pannello (5 contro 5) | sì, elenco delle lingue | resta, con il fuoco che torna al pulsante (Shopify, Suno, Tailscale) |
| Selettore di lingua nel piè di pagina (Lonely Planet, Suno) | no | in testata: 24 lingue sono una decisione del proprietario e T12 vuole la lingua trovabile subito |
| Uscita più breve dell'entrata (D2, 6 su 11) | sì: lingue 333 ms aperte, 233 chiuse | resta |

Le altre peculiarità del confronto (3D, scorrimento legato alla scena, cursori personalizzati, introduzioni a schermo intero) non sono state provate in questo giro: non servono al primo schermo di questa idea; restano candidate per la pagina intera (§6).

## Visione del proprietario e ricerca

- **Seguita**: il viola del terminale (#8b5cf6, #c084fc) è l'accento, usato come nel prodotto (◆, ›, gattino, barra del contesto) e sul comando principale; il gattino del banner è il marchio, in testata e nella sessione. Niente logo di Proton o di Lumo.
- **Conflitto da portare al proprietario**: «viola o indaco» è nell'elenco dello stile di default (giudizio.md, E). Qui viene dalla sua visione e dal prodotto, non da un vincitore; nessun gradiente viola. Lo strumento lo aggancia anche a tinte di DICH e AWS, ma la fonte vera è la visione.
- **Dove la ricerca ha deciso**: Inter (anch'esso nell'elenco dello stile di default) viene da Tailscale, vincitore dello stesso genere; il fondo nero caldo #181716 da Suno; i raggi da Tailscale.
- **Ciò che la visione non dice e la ricerca non ha**: nessun riferimento mostra un terminale o le modalità; i colori delle righe (ciano, verde, rosso, giallo) vengono dalla schermata reale di una sessione, campionata, e sono dichiarati come scelta.
- **Supposizione non confermata**: che il proprietario guardi il sito al computer con il mouse (progetto.md §7, lacuna 1). Provato anche al telefono con il tocco emulato.

## I tre abbozzi interni (non vanno al proprietario)

Fermi, 1440×900, stessi testi e stessa sessione (`abbozzi/abbozzo-1.png`, `-2`, `-3`, affiancati a Tailscale in `abbozzi/*-tailscale-ab.jpg`).

1. **Il terminale come pagina**: tutto scuro, titolo in JetBrains Mono, la sessione a tutta larghezza sotto il testo. Il più riconoscibile; il titolo in mono è largo e pesante, la sessione si confonde con la pagina e su 640 px la domanda esce dal primo schermo.
2. **Pagina chiara e finestra**: fondo #f5f5f0 (Pixis), titolo Inter a sinistra, finestra scura a destra. Il più chiaro, ma è l'impianto più comune del genere (Tailscale, Pixis) e il viola perde forza sul chiaro.
3. **Scuro, la sessione protagonista**: fondo nero caldo, titolo Inter stretto, la sessione grande sotto. Il più forte da vedere, ma la domanda finisce sotto la piega a 640 px.

**Scelta**: il mondo del 3 (scuro caldo, viola del prodotto che si accende, titolo Inter stretto) con la composizione a due colonne del 2, perché la domanda di permesso, cioè l'idea, deve stare nel primo schermo anche a 1366×768. Del 1 resta il mono per tutto ciò che è prodotto.

## Movimento (deciso con l'impaginazione)

Arrivo: testata, titolo, attacco, azioni e finestra entrano sfalsati di 110 ms (400 ms, curva di uscita misurata); poi il banner, la riga di stato, il prompt che si scrive, lo spinner reale (`⠋ thinking · 0s · Ctrl+C to stop`, 100 ms a fotogramma come screen.ts), le righe a scatti; la domanda arriva a ~5 s e il cursore lampeggia. Gesto: y o n (tasto o tocco), il file cambia con un'uscita verso l'alto e un'entrata dal basso segnata in verde per 1,2 s; ↻ e la modalità riportano indietro. Movimento ridotto: la scena completa subito, i cambi istantanei. Senza JavaScript: la scena ferma della domanda è nell'HTML.
