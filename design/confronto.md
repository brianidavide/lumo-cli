# Confronto dei riferimenti e base estetica

Incarico 05, 13/12/2026. Fonti: le 16 cartelle di `design/riferimenti/` (osservazioni, schede, movimento, valori, foto). Dati completi: `confronto.json` (uscita di `confronta-riferimenti.mjs` più le sezioni del confronto) e `base.json` (uscita di `base-estetica.mjs` più correzioni e tempi visibili). Il confronto è un'osservazione: `visione.json` non è stato letto e la base è composta senza visione.

## Riassunto

**Intersezione.** È vuota. Su 16 riferimenti l'unica riga identica in tutti è il `<title>` nel sorgente (F2), che ha qualsiasi pagina. Nessuna caratteristica di aspetto, di interazione, di movimento, di tipografia, di navigazione o di lingua è identica nei 16. Non propongo un denominatore comune.

Quattro righe hanno tutti i 16 siti osservati: tre con varianti e il `<title>`. Le tre con varianti sono che cosa si capisce dal primo schermo (A1: 8 sì, 3 in parte, 1 solo nell'introduzione, 4 no), il tono del fondo (A4: 8 chiaro, 7 scuro, 1 medio) e la classe del carattere del testo (E2: sans in 14, serif in 1, monospazio in 1). Le altre righe hanno lacune. Dove tutti gli osservati concordano (uso al telefono in verticale, B12: 14 su 16; Twitter Card, F4: 15 su 16; robots.txt, F7: 14 su 16) il campione completo non concorda, e ogni riga scrive le eccezioni.

### Che cosa hanno in comune i riferimenti più vicini ai compiti

Ogni sottogruppo è scelto per compito, con un criterio scritto in `confronto.json` (`sottogruppi`), e vale solo per quel sottogruppo. Con quattro siti un tratto comune dice poco sulla frequenza nel genere. Lo riporto perché serve a chi rende la direzione.

**SG1, prodotti software e strumenti per sviluppatori (Tailscale, AWS Builder Center, Suno Studio, Pixis), compiti T1, T3, T4, T5, T6.** Tutti e quattro dicono nel primo schermo che cosa sono (A1) e mettono un'azione in vista: nel corpo (AWS), in testata (Pixis), in testata e nel corpo (Suno, Tailscale) (A2). Il testo corrente è in sans (E2). Al telefono in verticale si aprono tutti, ciascuno con un menu diverso (B3: laterale in AWS, pannello quasi a tutto schermo in Pixis, tela intera in Suno, pannello sotto la testata con velo in Tailscale). Pubblicano title, description, og:image, Twitter Card, canonical e robots.txt. Nella home nessuno ha un indicatore di avanzamento (B7).

Non hanno in comune il tono del fondo (tre chiari, Suno scuro), la forma dei pulsanti (pillola in Pixis e Suno, angoli vivi in AWS, angoli arrotondati in Tailscale) né la classe dei titoli (monospazio in AWS, sans in Pixis e Tailscale, serif in Suno). Mostrano il prodotto (A8) in quattro modi: blocchi di codice e ricerca in AWS, un'introduzione che scrive e corregge in Pixis, video muti e brani che suonano in Suno, un comando copiabile e immagini di schermate in Tailscale. Solo Tailscale e AWS hanno il tasto di copia (C1) e il carattere monospazio per il codice (C2).

**SG2, lettura lunga (Lonely Planet, Chronically Online, AWS Builder Center, Tailscale), compiti T2, T9.** Hanno in comune il testo corrente in sans (E2) e nessuna schermata prima del contenuto (A3). Corpo, interlinea e colonna cambiano da sito a sito: 16 px su 584 (AWS), 13,5 su 360 (Chronically Online), 18 su 818 (Lonely Planet), 16 senza colonna misurata (Tailscale) (E3). Nessuno dei quattro ha hreflang.

**SG3, orientarsi e tornare (AWS Builder Center, Jesko Jets, Pentagram Archive, Shopify Renaissance, Suno Studio), compito T7.** Solo qui è registrato il comportamento alla ricarica (B6): resta=nulla (si torna in cima) (AWS Builder Center); resta=posizione di scorrimento (Jesko Jets, Shopify Renaissance, Suno Studio); resta=ricerca (Pentagram Archive). Hanno in comune il testo in sans, il robots.txt e l'apertura al telefono. Il menu del telefono è a tela intera in Pentagram, Shopify e Suno, laterale in AWS, a voci sopra la scena in Jesko (B3).

**SG4, più lingue o selettore (Suno Studio, Shopify Renaissance, Jesko Jets, Lonely Planet), compiti T11, T12.** Hanno in comune la forma dei pulsanti (pillola), il testo sans, la Twitter Card e il robots.txt. Espongono le lingue in modi diversi (G1, G3): hreflang con 29 voci e x-default in Suno, 12 voci regionali senza x-default in Shopify, 2 con x-default in Jesko, nessuno in Lonely Planet, che ha un selettore di cinque lingue nel piè di pagina.

### Che cosa dice il campione sui compiti T1-T12

- **T1, che cos'è e che non è ufficiale.** Il primo schermo dice che cos'è il sito in 8 siti su 16, in parte in 3, solo in un'introduzione in 1, e non lo dice in 4 (Aether 1, Bruno Simon, Chronically Online, FOLLOW.ART: animazione, 3D, rivista, un sito con velo o 404 al posto della home). In nessuno dei 16 le schede e le osservazioni registrano una dichiarazione di non essere ufficiale o non affiliato (cercate: unofficial, non ufficiale, not affiliated, independent). La più vicina è la riga di Lonely Planet prima del testo: dichiara commissione di affiliazione e raccomandazioni indipendenti, e la scheda la indica come modello possibile per una nota di non ufficialità. Seguono il marchio WireGuard di un terzo nel piè di pagina di Tailscale e il paragrafo di origine di Chronically Online (menu e piè di pagina).
- **T2, fiducia.** Vedi le lacune. Dichiarazione di chi c'è dietro (A5): 10 presenti, 5 assenti, 1 non osservato; nel primo schermo la hanno Lonely Planet, Ottografie, Pentagram Archive. Limiti o interessi dichiarati (A6): 4 presenti, 7 assenti, 5 non osservati. Fonte verificabile (A7): 6 presenti, 9 assenti, 1 non osservato. Tailscale è l'unico con codice sorgente, data di validazione e documentazione, e l'unico che spiega un rischio (`curl | sh`) e dà l'alternativa.
- **T3, vedere il prodotto al lavoro (A8).** Otto siti presentano un prodotto o uno strumento, ciascuno con mezzi diversi. Nessuno mostra una sessione di terminale. I più vicini per genere sono il testo che si scrive da solo (Pentagram: una lettera ogni 0,3-0,5 s; Pixis; The Spark compone il testo di ingresso in 3,2 s visibili) e i blocchi di codice con copia (AWS, Tailscale).
- **T4, T6, copia e comandi (C1, C2).** Due siti su 16 hanno il tasto di copia: AWS (tooltip «Codice copiato» con spunta) e Tailscale (l'icona diventa spunta ed entro 2,5 s torna com'era). Tailscale mostra un solo comando, riconosce il sistema e collega il sorgente dello script.
- **T5, modalità e conferme.** Nessuna riga: nessun riferimento ha un controllo comparabile alle modalità di permesso dell'agente. È una lacuna di campione, non un'assenza verificata.
- **T7, orientarsi e tornare (B1-B15, A11).** Il menu o pannello al computer (B1) è presente in 10 siti, assente in 2, non osservato in 4. Si apre con il clic in 7 siti e con l'hover in 3 (Lonely Planet, Pixis, Wildlife). Esc chiude il pannello in 5 siti (Aether 1, Lonely Planet, Shopify Renaissance, Suno Studio, Tailscale) e non lo chiude in 5 (Chronically Online, Jesko Jets, Ottografie, Pixis, Wildlife Society) (B2). Un indirizzo diretto a una parte (B5) esiste in 9 siti su 10 osservati; Bruno Simon ha un solo indirizzo. Un indicatore di posizione nella home (B7) c'è in 3 siti e manca in 9: nel campione osservato l'assenza è la regola. Al telefono in verticale (B12) 14 siti si aprono e 2 (Ottografie, The Spark) mostrano un messaggio al posto del contenuto. Un contorno di fuoco da tastiera c'è in 4 siti su 6 osservati (B11), ma in Chronically Online è quasi invisibile; il collegamento «salta al contenuto» è osservato in 3 siti (B10).
- **T9, T10, testo lungo e numeri (E3, A9).** Le quattro misure di testo lungo sono tutte diverse (E3). I numeri e i dati (A9) hanno quattro forme in quattro siti: tabella con spunte, scheda dati, contatori, elenco di specifiche. Nessuna è una tabella di confronto di configurazioni.
- **T8, versioni e novità (A10).** Tre siti (Tailscale, Shopify, Suno) mostrano una data di validazione, un selettore di edizione o le note di rilascio. Il piè di pagina e le pagine di novità non sono state osservate in modo sistematico.
- **Movimento e tempi.** Il movimento ridotto è rispettato in 4 siti su 9 osservati e non rispettato in 5 (D8). Il suono all'arrivo manca in 7 siti, non c'è in nessuno e non è osservato in 9 (D10). La chiusura di un pannello è più breve dell'apertura in 6 siti su 11, più lunga in 3, uguale in 2 (D2). Le durate misurate stanno tutte in `base.json`.

### Lacune

**T2, fiducia.** `categorie.md` §6 prevedeva questa lacuna e il campione la conferma. Nelle schede non risulta, in nessun riferimento, una pagina che dica che cosa viaggia, che cosa resta, come ci si accede, che cosa lo ferma e che licenza ha: il compito T2 di `progetto.md`. Quel che esiste è sparso. Suno ha i limiti nelle FAQ, Tailscale spiega il rischio dell'installazione nella documentazione, Bruno Simon ha licenza e codice aperto letti dal DOM (la sezione «Behind the scene» non è stata vista), Lonely Planet dichiara l'interesse commerciale e l'uso di IA in testa a un articolo. Cinque siti non hanno la riga A6 osservata (Aether 1, AWS, Bruno Simon, Chronically Online, FOLLOW.ART). Propongo di chiedere al proprietario un riferimento fuori dal campione, con note di protocollo e limiti dichiarati, come prevede `riferimenti.md` §2.

**T11, anteprime.** Tutti i dati vengono dalla lettura del sorgente (F1-F10, non è una visita). Nessuno ha guardato un'anteprima resa (chat, social, risultato di ricerca, risposta di un assistente). Fra le immagini di anteprima la cartella dei riferimenti conserva solo quella di Bruno Simon (foto/fonte-indiretta/share-image.png); delle altre restano l'indirizzo e, dove noto, le dimensioni. Per AWS, Pixis, Suno e Tailscale il sorgente è riportato dalla scheda, senza il file grezzo dell'output di curl. Per Wildlife Society l'elenco delle meta salvato ha dodici voci e non permette di dire se og:image manca. Nessun riferimento è stato controllato per l'immagine di anteprima di ciascuna lingua, che la decisione del proprietario richiede, né per la coerenza fra anteprima e testo. Dati osservati: og:image in 13 su 16, Twitter Card in 15, description in 15, canonical in 10, JSON-LD in 6, sitemap in 9, llms.txt in 4 (FOLLOW.ART, Shopify, Suno, Tailscale), istruzioni per i crawler IA nel robots.txt in 2 (FOLLOW.ART, Pixis).

**T12, lingue.** Tre siti hanno hreflang (Suno 29, Shopify 12, Jesko 2) e due un selettore visibile (Lonely Planet, Suno). Nessun sito è provato con testi più lunghi (de, fi, hu), con alfabeto greco o cirillico, o cambiando lingua per vedere se la posizione resta (G4 e G5: 16 non osservati su 16). Suno e Shopify, i più vicini, non sono stati aperti in un'altra lingua. Suno dichiara 29 lingue e non ho verificato quante coincidano con le 24 lingue UE. Sull'attributo `lang` (G2) 12 siti su 14 osservati lo hanno; Aether 1 e The Spark lo hanno vuoto.

**Altre.** Aether 1, Bruno Simon, DICH e The Spark girano a 0,7-3,8 fps con WebGL in software e FOLLOW.ART a 9,9: i loro tempi sono anche della macchina. Il tocco è emulato come mouse; la rotellina e la pressione sono sintetiche dove la scheda lo dichiara. Il suono non è confermato in nessun sito (9 su 16 non osservati, 7 senza). Chrome MCP non spegne JavaScript, quindi «senza JavaScript» è una lettura del sorgente (F1: 8 presenti, 3 assenti, 5 non osservati). Fuoco da tastiera e testo grande sono osservati in pochi siti (B10, B11). Il piè di pagina è stato percorso per intero solo in alcuni siti.

### Che cosa cambia per chi rende la direzione

Questa parte è la mia lettura, non un'osservazione. (1) Nessun tratto va adottato perché è comune: l'intersezione è vuota. (2) Dove il campione si divide la scelta è di progetto e va dichiarata come tale: Esc che chiude o no (5 contro 5), tono chiaro o scuro (8 contro 7), pulsante a pillola o a spigolo (8 pillole su 13 osservati). (3) Le assenze verificate pesano quanto le presenze: indicatore di avanzamento nella home assente in 9 siti su 12 osservati, schermata prima del contenuto assente in 5 su 14. (4) I requisiti di ripiego (movimento ridotto, tastiera, testo grande, senza JavaScript) hanno pochi precedenti nel campione: 5 siti su 9 non rispettano il movimento ridotto, e il confronto non offre un modello da seguire.

## Come leggere il confronto

- **Unità.** Una riga è una caratteristica in un ambito esplicito (dispositivo, input, stato). Le 16 schede avevano 233 coppie caratteristica/ambito, quasi tutte di un solo sito: confrontate così avrebbero dato un'intersezione vuota per costruzione. Le 308 osservazioni originali sono state ricondotte a 62 unità di confronto («righe normalizzate», codici A1-G5 e F11) con una regola scritta per ciascuna (appendice); 259 osservazioni sono entrate in una riga normalizzata, 49 sono rimaste con il loro nome come «riga propria» (47 righe). Ogni osservazione originale conserva il suo posto in `mappa_osservazioni_originali` e, nella riga normalizzata, in `originali_ricondotti`.
- **Stati.** `presente` ha un valore e una prova; `assente` ha una prova che il tratto non c'è nel contesto osservato; `non_osservato` ha il motivo. Una riga non registrata è non osservata, mai assente. Dove una scheda aveva «presente» per una misura che dice che manca qualcosa (per esempio «lingue: 1») la riga normalizzata la porta come assenza; le 22 inversioni sono elencabili con `originali_ricondotti`.
- **Valori.** Solo categorie o parametri misurati. Le durate in ms non entrano nel confronto dei meccanismi (cambiano con la cadenza del filmato, 33-150 ms): stanno in `misure` e, tutte, in `base.json`. Le classi di carattere, di tono e di forma seguono la regola della riga e dicono quando sono giudizio dell'osservatore.
- **Nessuna media.** Ogni riga elenca tutte le varianti con i siti e le prove. «Comune» vuol dire presente e uguale in tutti e 16.
- **Ripetibilità.** `node scripts/confronta-riferimenti.mjs design/confronto.json altro.json` rifà `confronti`, `comuni_identiche` e `peculiarita` da `riferimenti`; con `--controlla` dà «Formato pulito». Controllati entrambi.

## Meccanismi con copertura completa e varianti

- **A1** che cosa si capisce dal primo schermo (computer 1440x900, primo schermo): dice_cosa_e=no: Aether 1, Bruno Simon, Chronically Online, FOLLOW.ART · dice_cosa_e=sì: AWS Builder Center, Lonely Planet, Ottografie, Pentagram Archive, Pixis, Suno Studio, Tailscale, Wildlife Society · dice_cosa_e=in parte: DICH, Shopify Renaissance, The Spark · dice_cosa_e=solo nell'introduzione: Jesko Jets
- **A4** tono del fondo del primo schermo (computer 1440x900): tono=scuro: Aether 1, Bruno Simon, Chronically Online, Jesko Jets, Pentagram Archive, Shopify Renaissance, Suno Studio · tono=chiaro: AWS Builder Center, DICH, Lonely Planet, Ottografie, Pixis, Tailscale, The Spark, Wildlife Society · tono=medio: FOLLOW.ART
- **E2** classe del carattere del testo corrente (computer 1440x900): classe=sans: Aether 1, AWS Builder Center, Bruno Simon, Chronically Online, DICH, FOLLOW.ART, Jesko Jets, Lonely Planet, Pentagram Archive, Pixis, Shopify Renaissance, Suno Studio, Tailscale, Wildlife Society · classe=serif: Ottografie · classe=monospazio: The Spark
- **F2** <title> della pagina (sorgente della home): title=true: Aether 1, AWS Builder Center, Bruno Simon, Chronically Online, DICH, FOLLOW.ART, Jesko Jets, Lonely Planet, Ottografie, Pentagram Archive, Pixis, Shopify Renaissance, Suno Studio, Tailscale, The Spark, Wildlife Society

## Le righe normalizzate

Colonne: presenti / assenti / non osservati su 16; poi le varianti con i siti. Durate e valori numerici sono in `confronto.json`.

| Riga | Caratteristica (ambito) | P/A/N | Varianti |
|---|---|---|---|
| A1 | che cosa si capisce dal primo schermo (computer 1440x900, primo schermo) | 16/0/0 | dice_cosa_e=no: Aether 1, Bruno Simon, Chronically Online, FOLLOW.ART · dice_cosa_e=sì: AWS Builder Center, Lonely Planet, Ottografie, Pentagram Archive, Pixis, Suno Studio, Tailscale, Wildlife Society · dice_cosa_e=in parte: DICH, Shopify Renaissance, The Spark · dice_cosa_e=solo nell'introduzione: Jesko Jets |
| A2 | azione principale nel primo schermo (computer 1440x900, primo schermo) | 13/2/1 | posizioni=fissa in basso: Aether 1, Jesko Jets, Ottografie · posizioni=nel corpo: AWS Builder Center, Bruno Simon, DICH, The Spark · posizioni=in testata: FOLLOW.ART, Pixis · posizioni=in un dialogo: Pentagram Archive · posizioni=in testata, nel corpo: Shopify Renaissance, Suno Studio, Tailscale |
| A3 | schermata a sé prima del contenuto (computer, arrivo) | 9/5/2 | tipo=velo o caricatore: Aether 1, FOLLOW.ART · tipo=porta con gesto: Bruno Simon, DICH, The Spark · tipo=introduzione animata: Jesko Jets, Ottografie, Pixis · tipo=dialogo di benvenuto: Pentagram Archive |
| A4 | tono del fondo del primo schermo (computer 1440x900) | 16/0/0 | tono=scuro: Aether 1, Bruno Simon, Chronically Online, Jesko Jets, Pentagram Archive, Shopify Renaissance, Suno Studio · tono=chiaro: AWS Builder Center, DICH, Lonely Planet, Ottografie, Pixis, Tailscale, The Spark, Wildlife Society · tono=medio: FOLLOW.ART |
| A5 | dichiarazione in parole di chi c'è dietro (pagine viste, computer) | 10/5/1 | dove=menu: Bruno Simon · dove=menu, piè di pagina: Chronically Online · dove=piè di pagina, sezione del corpo: DICH, Jesko Jets, Wildlife Society · dove=pagina dedicata: FOLLOW.ART · dove=piè di pagina, primo schermo: Lonely Planet · dove=pagina dedicata, primo schermo: Ottografie · dove=primo schermo: Pentagram Archive · dove=ingresso: The Spark |
| A6 | limiti o interessi dichiarati nel testo della pagina (pagine viste, computer) | 4/7/5 | temi=interesse commerciale, uso di IA: Lonely Planet · temi=condizioni d'uso: Suno Studio · temi=rischio del comando di installazione: Tailscale · temi=requisiti del dispositivo: The Spark |
| A7 | collegamento a una fonte che permette di verificare (pagine viste, computer) | 6/9/1 | tipi=codice aperto, licenza: Bruno Simon · tipi=collegamento alla fonte originale, politica sull'IA: Lonely Planet · tipi=collegamento alla fonte originale: Pentagram Archive · tipi=documentazione: Shopify Renaissance · tipi=documentazione, note di rilascio: Suno Studio · tipi=codice sorgente, data di validazione, documentazione: Tailscale |
| A8 | come mostra il prodotto o il lavoro (pagina d'ingresso, computer) | 8/0/8 | mezzi=scena 3D del prodotto: Aether 1 · mezzi=blocchi di codice reali, ricerca che risponde mentre si digita: AWS Builder Center · mezzi=carosello 3D di carte, tabella di confronto: FOLLOW.ART · mezzi=strumento usabile nella pagina, testo d'esempio che si scrive da solo: Pentagram Archive · mezzi=introduzione che scrive e corregge, video dei casi in finestra: Pixis · mezzi=illustrazione per capitolo, ricerca per edizione: Shopify Renaissance · mezzi=brani che suonano al clic, video muti in loop: Suno Studio · mezzi=comando di installazione copiabile, immagini di schermate: Tailscale |
| A9 | presentazione di numeri e dati (pagine viste, computer) | 4/0/12 | forma=elenco di specifiche: Aether 1 · forma=tabella con spunte: FOLLOW.ART · forma=scheda dati in maiuscolo: Jesko Jets · forma=contatori che salgono: Wildlife Society |
| A10 | data o versione del contenuto in vista (pagine di documentazione o di novità, computer) | 3/0/13 | forma=selettore di edizione: Shopify Renaissance · forma=note di rilascio nel piè di pagina: Suno Studio · forma=data di validazione: Tailscale |
| A11 | la schermata iniziale ricompare alla ricarica (computer, ricarica o nuovo arrivo nella stessa sessione) | 1/2/13 | ricompare=true: Ottografie |
| B1 | apertura del menu o del pannello di navigazione (computer) | 10/2/4 | innesco=clic; forma=pannello laterale: Aether 1 · innesco=clic; forma=pannello sovrapposto alla scena: Bruno Simon · innesco=clic; forma=pannello che cresce dalla testata: Chronically Online · innesco=clic; forma=tela intera: DICH · innesco=hover; forma=pannello sotto la testata: Lonely Planet, Pixis, Wildlife Society · innesco=clic; forma=pannello sotto la testata: Shopify Renaissance, Suno Studio, Tailscale |
| B2 | chiusura con Esc di un pannello aperto sopra la pagina (computer) | 5/5/6 | effetto=chiude: Aether 1, Lonely Planet · effetto=chiude; fuoco_dopo=pulsante che l'ha aperto: Shopify Renaissance, Suno Studio, Tailscale |
| B3 | apertura del menu (telefono 390x844) | 12/0/4 | forma=pannello laterale: AWS Builder Center · forma=pannello quasi a tutto schermo: Chronically Online, Pixis · forma=tela intera: DICH, FOLLOW.ART, Lonely Planet, Pentagram Archive, Shopify Renaissance, Suno Studio, Wildlife Society · forma=voci sovrapposte alla scena: Jesko Jets · forma=pannello sotto la testata con velo: Tailscale |
| B4 | chiusura con Esc del menu (telefono 390x844) | 3/1/12 | effetto=chiude; fuoco_dopo=pulsante che l'ha aperto: AWS Builder Center · effetto=chiude: Lonely Planet, Suno Studio |
| B5 | indirizzo diretto a una sezione, a una scena o a uno stato (computer) | 9/1/6 | forme=percorso /: AWS Builder Center, Chronically Online, FOLLOW.ART, Ottografie, Tailscale · forme=àncora #: DICH, Jesko Jets, Shopify Renaissance · forme=parametro ?, percorso /: Pentagram Archive |
| B6 | che cosa resta dopo la ricarica (computer, ricarica di una pagina già scorsa) | 5/0/11 | resta=nulla (si torna in cima): AWS Builder Center · resta=posizione di scorrimento: Jesko Jets, Shopify Renaissance, Suno Studio · resta=ricerca: Pentagram Archive |
| B7 | indicatore di posizione o di avanzamento (home o pagine di navigazione, computer) | 3/9/4 | forma=etichetta di sezione: DICH · forma=indice con voce corrente: Shopify Renaissance · forma=numero di capitolo e righello: The Spark |
| B8 | indicatore di posizione o di avanzamento (pagina di articolo o di lettura lunga, computer) | 1/2/13 | forma=linea ondulata nella testata: Chronically Online |
| B9 | testata che resta in vista scorrendo (computer) | 4/1/11 | forma=cornice fissa con tacche: DICH · forma=testata trasparente fissa: Pixis · forma=testata fissa con sfondo sfocato: Suno Studio · forma=barra che cambia fondo con la sezione: Wildlife Society |
| B10 | collegamento per saltare al contenuto (computer, tastiera) | 3/0/13 | esiste=true; primo_nel_tab=true: Lonely Planet · esiste=true: Shopify Renaissance · esiste=true; primo_nel_tab=false: Wildlife Society |
| B11 | contorno di fuoco visibile da tastiera (computer) | 4/2/10 | visibilita=quasi invisibile: Chronically Online · visibilita=visibile: Pixis, Shopify Renaissance, Suno Studio |
| B12 | uso al telefono in verticale (telefono 390x844) | 14/2/0 | esito=si apre: Aether 1, AWS Builder Center, Bruno Simon, Chronically Online, DICH, FOLLOW.ART, Jesko Jets, Lonely Planet, Pentagram Archive, Pixis, Shopify Renaissance, Suno Studio, Tailscale, Wildlife Society |
| B13 | ricerca interna: quando risponde (computer) | 2/0/14 | risponde=mentre si digita: AWS Builder Center · risponde=all'invio: Pentagram Archive |
| C1 | conferma della copia di un comando o di un codice (computer) | 2/0/14 | conferma=tooltip con spunta: AWS Builder Center · conferma=icona che diventa spunta: Tailscale |
| C2 | carattere del codice (computer) | 2/0/14 | classe=monospazio: AWS Builder Center, Tailscale |
| C3 | elenco apribile nel contenuto (computer) | 3/0/13 | apertura=animata; chiusura=animata: FOLLOW.ART · apertura=animata: Jesko Jets · apertura=taglio; chiusura=animata: Suno Studio |
| C4 | carosello: comandi (computer e telefono, clic sulla freccia) | 4/0/12 | comandi=frecce, pausa, punti: AWS Builder Center · comandi=frecce: Lonely Planet, Pixis, Suno Studio |
| C5 | consenso ai cookie: rifiuto e peso dei pulsanti (computer, primo schermo) | 6/0/10 | rifiuto_al_primo_livello=true; peso_pari=false: AWS Builder Center, Wildlife Society · rifiuto_al_primo_livello=true; peso_pari=true: Pentagram Archive, Shopify Renaissance, Suno Studio · rifiuto_al_primo_livello=true: Tailscale |
| C6 | forma dei comandi principali (computer 1440x900) | 13/0/3 | forma=pillola: Aether 1, Jesko Jets, Lonely Planet, Ottografie, Pentagram Archive, Pixis, Shopify Renaissance, Suno Studio · forma=angoli vivi: AWS Builder Center, Wildlife Society · forma=angoli arrotondati: Chronically Online, Tailscale · forma=poligono: DICH |
| B14 | scorrimento della pagina con i tasti (computer, freccia giù o PageDown) | 2/1/13 | esito=scorre: Aether 1, Ottografie |
| B15 | chiusura rispetto all'apertura (durata visibile) (menu del telefono 390x844) | 7/0/9 | chiusura=più breve: AWS Builder Center, Chronically Online, Lonely Planet, Pentagram Archive, Shopify Renaissance · chiusura=uguale: FOLLOW.ART · chiusura=più lunga: Tailscale |
| D1 | comportamento visibile all'apertura del pannello di navigazione (computer) | 8/0/8 | comportamento=crescita: Chronically Online · comportamento=salto: DICH, Shopify Renaissance, Suno Studio, Tailscale, Wildlife Society · comportamento=taglio: Lonely Planet · comportamento=dissolvenza: Pixis |
| D2 | chiusura rispetto all'apertura (durata visibile) (pannello aperto sopra la pagina, computer) | 11/0/5 | chiusura=più breve: Aether 1, Chronically Online, Lonely Planet, Pixis, Suno Studio, Tailscale · chiusura=più lunga: DICH, Ottografie, Shopify Renaissance · chiusura=uguale: Jesko Jets, Wildlife Society |
| D3 | risposta al passaggio del mouse (computer) | 9/0/7 | cambia=pannello attorno alla card, scala dell'immagine: Chronically Online · cambia=scorrimento verticale del testo: DICH · cambia=colore del testo, pennellata dietro la voce: FOLLOW.ART · cambia=scambio del testo su due strati: Jesko Jets · cambia=azione che compare, cursore personalizzato: Ottografie · cambia=didascalia sovrapposta, scala dell'immagine: Pentagram Archive · cambia=cursore personalizzato: Pixis · cambia=colore dei pulsanti, etichetta sulla copertina, scala dei pulsanti: Suno Studio · cambia=colore del testo, sottolineatura: Wildlife Society |
| D4 | movimento continuo a riposo (computer, senza toccare nulla) | 6/1/9 | forme=grana, pulsazione: Aether 1 · forme=galleggiamento: Chronically Online · forme=scorrimento orizzontale: DICH, Tailscale · forme=rotazione 3D: FOLLOW.ART · forme=grana, righello con indicatore: The Spark |
| D5 | movimento guidato dallo scorrimento (computer) | 11/1/4 | meccanismi=posizione legata allo scorrimento: Aether 1, Jesko Jets · meccanismi=scorrimento in un contenitore interno: Chronically Online · meccanismi=cambio di sfondo per sezione, posizione legata allo scorrimento: DICH · meccanismi=cambio di sfondo per sezione, scorrimento in un contenitore interno, sezioni che si sovrappongono: FOLLOW.ART · meccanismi=scorrimento virtuale: Ottografie · meccanismi=fissaggio con scorrimento, posizione legata allo scorrimento: Pixis · meccanismi=cambio di sfondo per sezione: Shopify Renaissance · meccanismi=innesco a soglia: Suno Studio, Wildlife Society · meccanismi=posizione legata allo scorrimento, scorrimento in un contenitore interno: The Spark |
| D6 | scorrimento della pagina smorzato da una libreria o da CSS (computer) | 6/2/8 | meccanismo=Lenis: Aether 1, DICH, FOLLOW.ART, Jesko Jets, Shopify Renaissance · meccanismo=scroll-behavior: smooth: Tailscale |
| D7 | scorrimento animato a un collegamento d'àncora (computer, mouse) | 3/0/13 | animato=true: Jesko Jets, Shopify Renaissance, Tailscale |
| D8 | prefers-reduced-motion: effetto sulla pagina (computer, emulazione) | 4/5/7 | cambia=animazioni in corso a zero: AWS Builder Center · cambia=bolle ferme: Chronically Online · cambia=animazioni in corso a zero, video fermi: Suno Studio · cambia=contatori al valore finale: Wildlife Society |
| D9 | regole prefers-reduced-motion nei fogli di stile leggibili (CSS leggibile) | 1/6/9 | regole=97: AWS Builder Center |
| D10 | suono all'arrivo (computer) | 0/7/9 | - |
| E1 | classe del carattere dei titoli (computer 1440x900, primo schermo) | 15/1/0 | classe=sans: Aether 1, Jesko Jets, Lonely Planet, Pixis, Shopify Renaissance, Tailscale · classe=monospazio: AWS Builder Center, Chronically Online, The Spark · classe=display: Bruno Simon, DICH, FOLLOW.ART · classe=serif: Ottografie, Suno Studio, Wildlife Society |
| E2 | classe del carattere del testo corrente (computer 1440x900) | 16/0/0 | classe=sans: Aether 1, AWS Builder Center, Bruno Simon, Chronically Online, DICH, FOLLOW.ART, Jesko Jets, Lonely Planet, Pentagram Archive, Pixis, Shopify Renaissance, Suno Studio, Tailscale, Wildlife Society · classe=serif: Ottografie · classe=monospazio: The Spark |
| E3 | corpo e colonna del testo di lettura lunga (articolo o documentazione, computer) | 4/0/12 | corpo_px=16; colonna_px=584: AWS Builder Center · corpo_px=13.5; interlinea_px=22.5; colonna_px=360: Chronically Online · corpo_px=18; interlinea_px=27; colonna_px=818: Lonely Planet · corpo_px=16: Tailscale |
| F1 | contenuto principale nell'HTML ricevuto dal server (sorgente, senza eseguire JavaScript) | 8/3/5 | leggibile=true: Aether 1, Chronically Online, Lonely Planet, Ottografie, Pixis, Suno Studio, Tailscale, Wildlife Society |
| F2 | <title> della pagina (sorgente della home) | 16/0/0 | title=true: Aether 1, AWS Builder Center, Bruno Simon, Chronically Online, DICH, FOLLOW.ART, Jesko Jets, Lonely Planet, Ottografie, Pentagram Archive, Pixis, Shopify Renaissance, Suno Studio, Tailscale, The Spark, Wildlife Society |
| F2b | meta description (sorgente della home) | 15/1/0 | meta_description=true: Aether 1, AWS Builder Center, Bruno Simon, Chronically Online, DICH, FOLLOW.ART, Jesko Jets, Lonely Planet, Ottografie, Pentagram Archive, Pixis, Shopify Renaissance, Suno Studio, Tailscale, The Spark |
| F3 | immagine di anteprima Open Graph (og:image) (sorgente della home) | 13/2/1 | og_image=true: Aether 1, AWS Builder Center, Bruno Simon, Chronically Online, DICH, FOLLOW.ART, Jesko Jets, Lonely Planet, Ottografie, Pixis, Suno Studio, Tailscale, The Spark |
| F4 | Twitter Card (sorgente della home) | 15/1/0 | card=summary_large_image: Aether 1, AWS Builder Center, Bruno Simon, Chronically Online, DICH, FOLLOW.ART, Jesko Jets, Lonely Planet, Ottografie, Pixis, Shopify Renaissance, Suno Studio, Tailscale, The Spark, Wildlife Society |
| F5 | indirizzo canonico (sorgente della home) | 10/6/0 | canonical=true: AWS Builder Center, Chronically Online, FOLLOW.ART, Lonely Planet, Ottografie, Pixis, Shopify Renaissance, Suno Studio, Tailscale, Wildlife Society |
| F6 | dati strutturati JSON-LD (sorgente della home) | 6/10/0 | blocchi=1: AWS Builder Center · tipi=Organization: Jesko Jets, Wildlife Society · tipi=Article, ImageObject, Organization, Person, WebPage: Lonely Planet · blocchi=4: Pixis · blocchi=2: Suno Studio |
| F7 | robots.txt (origine del sito) | 14/1/1 | stato_http=200: Aether 1, AWS Builder Center, Chronically Online, DICH, FOLLOW.ART, Jesko Jets, Lonely Planet, Pentagram Archive, Pixis, Shopify Renaissance, Suno Studio, Tailscale, The Spark, Wildlife Society |
| F8 | istruzioni per assistenti e crawler IA nel robots.txt (origine del sito) | 2/3/11 | forma=Content-Signal: FOLLOW.ART · forma=regole per crawler specifici: Pixis |
| F9 | sitemap.xml (origine del sito) | 9/6/1 | stato_http=200: Aether 1, Chronically Online, FOLLOW.ART, Pentagram Archive, Pixis, Shopify Renaissance, Suno Studio, Tailscale, Wildlife Society |
| F10 | llms.txt (origine del sito) | 4/10/2 | stato_http=200: FOLLOW.ART, Shopify Renaissance, Suno Studio, Tailscale |
| G1 | hreflang: voci per lingua (sorgente della home) | 3/13/0 | voci_hreflang=2; x_default=true: Jesko Jets · voci_hreflang=12; x_default=false: Shopify Renaissance · voci_hreflang=29; x_default=true: Suno Studio |
| G2 | attributo lang dell'html (sorgente della home) | 12/2/2 | lang=en: AWS Builder Center, Bruno Simon, Chronically Online, DICH, FOLLOW.ART, Jesko Jets, Ottografie, Pentagram Archive, Pixis, Shopify Renaissance, Tailscale · lang=en-US: Wildlife Society |
| G3 | selettore di lingua visibile (interfaccia, computer o telefono) | 2/12/2 | dove=piè di pagina: Lonely Planet · dove=banner dei cookie, piè di pagina: Suno Studio |
| G4 | tenuta dell'impaginazione con testi più lunghi e altri alfabeti (interfaccia in una lingua diversa dall'inglese) | 0/0/16 | - |
| G5 | cambio di lingua: che cosa resta della posizione (interfaccia in una lingua diversa dall'inglese) | 0/0/16 | - |
| F11 | ripiego con contenuto leggibile quando manca WebGL (computer, senza WebGL (prima visita)) | 1/5/10 | esito=funziona senza la scena: Shopify Renaissance |

## Assenze verificate

Righe in cui almeno un sito ha l'assenza verificata, con la prova nel JSON.

- **A2** azione principale nel primo schermo (computer 1440x900, primo schermo): Chronically Online, Wildlife Society
- **A3** schermata a sé prima del contenuto (computer, arrivo): AWS Builder Center, Chronically Online, Lonely Planet, Tailscale, Wildlife Society
- **A5** dichiarazione in parole di chi c'è dietro (pagine viste, computer): Aether 1, Pixis, Shopify Renaissance, Suno Studio, Tailscale
- **A6** limiti o interessi dichiarati nel testo della pagina (pagine viste, computer): DICH, Jesko Jets, Ottografie, Pentagram Archive, Pixis, Shopify Renaissance, Wildlife Society
- **A7** collegamento a una fonte che permette di verificare (pagine viste, computer): Aether 1, AWS Builder Center, DICH, FOLLOW.ART, Jesko Jets, Ottografie, Pixis, The Spark, Wildlife Society
- **A11** la schermata iniziale ricompare alla ricarica (computer, ricarica o nuovo arrivo nella stessa sessione): DICH, Pixis
- **B1** apertura del menu o del pannello di navigazione (computer): Jesko Jets, The Spark
- **B2** chiusura con Esc di un pannello aperto sopra la pagina (computer): Chronically Online, Jesko Jets, Ottografie, Pixis, Wildlife Society
- **B4** chiusura con Esc del menu (telefono 390x844): Tailscale
- **B5** indirizzo diretto a una sezione, a una scena o a uno stato (computer): Bruno Simon
- **B7** indicatore di posizione o di avanzamento (home o pagine di navigazione, computer): AWS Builder Center, Chronically Online, Jesko Jets, Ottografie, Pentagram Archive, Pixis, Suno Studio, Tailscale, Wildlife Society
- **B8** indicatore di posizione o di avanzamento (pagina di articolo o di lettura lunga, computer): AWS Builder Center, Lonely Planet
- **B9** testata che resta in vista scorrendo (computer): Lonely Planet
- **B11** contorno di fuoco visibile da tastiera (computer): Jesko Jets, Wildlife Society
- **B12** uso al telefono in verticale (telefono 390x844): Ottografie, The Spark
- **B14** scorrimento della pagina con i tasti (computer, freccia giù o PageDown): The Spark
- **D4** movimento continuo a riposo (computer, senza toccare nulla): Lonely Planet
- **D5** movimento guidato dallo scorrimento (computer): Lonely Planet
- **D6** scorrimento della pagina smorzato da una libreria o da CSS (computer): AWS Builder Center, Pixis
- **D8** prefers-reduced-motion: effetto sulla pagina (computer, emulazione): DICH, Ottografie, Pixis, Shopify Renaissance, Tailscale
- **D9** regole prefers-reduced-motion nei fogli di stile leggibili (CSS leggibile): DICH, FOLLOW.ART, Pixis, Shopify Renaissance, Suno Studio, Tailscale
- **D10** suono all'arrivo (computer): AWS Builder Center, Jesko Jets, Ottografie, Pentagram Archive, Suno Studio, Tailscale, Wildlife Society
- **E1** classe del carattere dei titoli (computer 1440x900, primo schermo): Pentagram Archive
- **F1** contenuto principale nell'HTML ricevuto dal server (sorgente, senza eseguire JavaScript): AWS Builder Center, Pentagram Archive, The Spark
- **F2b** meta description (sorgente della home): Wildlife Society
- **F3** immagine di anteprima Open Graph (og:image) (sorgente della home): Pentagram Archive, Shopify Renaissance
- **F4** Twitter Card (sorgente della home): Pentagram Archive
- **F5** indirizzo canonico (sorgente della home): Aether 1, Bruno Simon, DICH, Jesko Jets, Pentagram Archive, The Spark
- **F6** dati strutturati JSON-LD (sorgente della home): Aether 1, Bruno Simon, Chronically Online, DICH, FOLLOW.ART, Ottografie, Pentagram Archive, Shopify Renaissance, Tailscale, The Spark
- **F7** robots.txt (origine del sito): Ottografie
- **F8** istruzioni per assistenti e crawler IA nel robots.txt (origine del sito): Jesko Jets, Pentagram Archive, Wildlife Society
- **F9** sitemap.xml (origine del sito): AWS Builder Center, DICH, Jesko Jets, Lonely Planet, Ottografie, The Spark
- **F10** llms.txt (origine del sito): Aether 1, AWS Builder Center, Chronically Online, DICH, Jesko Jets, Lonely Planet, Ottografie, Pentagram Archive, The Spark, Wildlife Society
- **G1** hreflang: voci per lingua (sorgente della home): Aether 1, AWS Builder Center, Bruno Simon, Chronically Online, DICH, FOLLOW.ART, Lonely Planet, Ottografie, Pentagram Archive, Pixis, Tailscale, The Spark, Wildlife Society
- **G2** attributo lang dell'html (sorgente della home): Aether 1, The Spark
- **G3** selettore di lingua visibile (interfaccia, computer o telefono): Aether 1, Bruno Simon, Chronically Online, DICH, FOLLOW.ART, Jesko Jets, Ottografie, Pentagram Archive, Pixis, Tailscale, The Spark, Wildlife Society
- **F11** ripiego con contenuto leggibile quando manca WebGL (computer, senza WebGL (prima visita)): Aether 1, Bruno Simon, DICH, FOLLOW.ART, The Spark
- animazione di arrivo (computer, caricamento): Aether 1
- voce di menu verso una sezione (computer 800x450, clic su Power): Aether 1
- stato vuoto o errore della ricerca (computer 1440x900): Pentagram Archive
- focus portato dentro il pannello all'apertura (computer 1440x900): Wildlife Society

## Peculiarità e lacune per sito

Per ogni sito: le peculiarità (valori singolari fra le osservazioni disponibili: non è unicità dimostrata, perché molte righe hanno fonti non osservate), con prova e contesto; le assenze verificate; i codici delle righe normalizzate non osservate.

### Aether 1

7. Best Use of Animation or Motion Graphics, Webby Winner, https://www.aether1.ai/

**Peculiarità (7)**

- **A8** come mostra il prodotto o il lavoro (pagina d'ingresso, computer): mezzi=scena 3D del prodotto — scena 3D con gli auricolari; con SwiftShader il corpo non si riconosce nei fotogrammi (2,2 fps) · prova: `riferimenti/aether-1/foto/w05-desktop-scroll-1-pagedown.png` · origine: osservazioni.json
- **A9** presentazione di numeri e dati (pagine viste, computer): forma=elenco di specifiche — /specs: titolo, tre righe di testo, prezzo £399 e Preorder; elenco di pesi, misure e batteria nel DOM · prova: `riferimenti/aether-1/foto/w19-specs-desktop.png` · origine: osservazioni.json
- **B1** apertura del menu o del pannello di navigazione (computer): innesco=clic; forma=pannello laterale — la pillola MENU diventa un pannello traslucido sfocato a destra con sei voci e Preorder; le voci entrano sfocate e sfalsate [contesto: larghezza_px=800; input=clic Chrome MCP (5 fps con WebGL in software)] · prova: `riferimenti/aether-1/foto/w12-800-menu-aperto.png` · origine: osservazioni.json
- **D4** movimento continuo a riposo (computer, senza toccare nulla): forme=grana, pulsazione — cerchi che pulsano (2500 ms), respiro (2000 ms), tre frecce (2000 ms, lineare), grana (300 ms, steps(5)); sotto la soglia di movimento-visibile · prova: `riferimenti/aether-1/valori/desktop-schermata-di-caricamento.json` · origine: osservazioni.json
- schermata di riserva senza WebGL (telefono 390x844): cerchi=4; diametro_px=340; punti_blu=3; fine=false; testo_errore=false — stessa schermata con quattro cerchi (prima visita; con WebGL è il caricatore, che finisce) · prova: `riferimenti/aether-1/foto/008-telefono-arrivo.png` · origine: osservazioni.json, riportata com'era
- etichetta del cursore dopo il clic (computer, clic su Ask Aether): durata_visibile_ms=966; meta_ms=532; nove_decimi_ms=884 — compare l'etichetta click to enable sound; la finestra modale non si apre · prova: `riferimenti/aether-1/foto/004-desktop-ask-aether.png` · origine: osservazioni.json, riportata com'era
- transizione di colore del testo (computer, schermata di riserva): durata_ms=800; curva=cubic-bezier(0.24,0.34,0,1) — letta dal runtime · prova: `riferimenti/aether-1/valori/desktop-schermata-di-caricamento.json` · origine: osservazioni.json, riportata com'era

**Assenze verificate (11)**

- **A5** dichiarazione in parole di chi c'è dietro (pagine viste, computer): U2: «built by OFF+BRAND» solo in console; nessuna dichiarazione visibile nelle pagine viste (visita parziale: sezione Power non raggiunta, piè di pagina non visto) · prova: `riferimenti/aether-1/valori/sorgente-u12.txt`
- **A7** collegamento a una fonte che permette di verificare (pagine viste, computer): U10: nessuna fonte, solo specifiche · prova: `riferimenti/aether-1/valori/testo-specs-dom.txt`
- **F5** indirizzo canonico (sorgente della home): nessun canonical · prova: `riferimenti/aether-1/valori/sorgente-u12.txt`
- **F6** dati strutturati JSON-LD (sorgente della home): nessun JSON-LD · prova: `riferimenti/aether-1/valori/sorgente-u12.txt`
- **F10** llms.txt (origine del sito): 404 · prova: `riferimenti/aether-1/valori/sorgente-u12.txt`
- **G1** hreflang: voci per lingua (sorgente della home): nessun hreflang · prova: `riferimenti/aether-1/valori/sorgente-u12.txt`
- **G2** attributo lang dell'html (sorgente della home): lang vuoto · prova: `riferimenti/aether-1/valori/sorgente-u12.txt`
- **G3** selettore di lingua visibile (interfaccia, computer o telefono): nessun selettore nel DOM; la parte visibile non è stata vista per intero · prova: `riferimenti/aether-1/valori/testo-specs-dom.txt`
- **F11** ripiego con contenuto leggibile quando manca WebGL (computer, senza WebGL (prima visita)): la schermata di riserva (cerchi concentrici e pillola) resta indefinitamente e non dice che manca il WebGL; il testo c'è nel DOM ma è coperto · prova: `riferimenti/aether-1/foto/001-desktop-arrivo-dopo-5s.png`
- animazione di arrivo (computer, caricamento): nessun cambiamento sopra la soglia in 9,8 s nello stato di riserva · prova: `riferimenti/aether-1/video/m01-arrivo/misure.json`
- voce di menu verso una sezione (computer 800x450, clic su Power): il clic chiude il menu ma lo scorrimento non raggiunge la sezione (collegamenti #) entro 12 s · prova: `riferimenti/aether-1/foto/w13-800-dopo-clic-power.png`

**Non osservate (29 righe normalizzate su 62):** A6, A10, A11, B3, B4, B5, B6, B7, B8, B9, B10, B11, B13, C1, C2, C3, C4, C5, B15, D1, D3, D7, D8, D9, D10, E3, F8, G4, G5

### AWS Builder Center

16. Developer Tools & APIs, Webby Winner, https://builder.aws.com/

**Peculiarità (14)**

- **A8** come mostra il prodotto o il lavoro (pagina d'ingresso, computer): mezzi=blocchi di codice reali, ricerca che risponde mentre si digita — sette blocchi di codice con numeri di riga e tasto copia nell'articolo; ricerca per tipo con schede mentre si scrive · prova: `riferimenti/aws-builder/foto/d-03-codice.png` · origine: osservazioni.json
- **B3** apertura del menu (telefono 390x844): forma=pannello laterale — menu laterale che entra con uno scatto (metà del cambiamento a 33 ms) · prova: `riferimenti/aws-builder/foto/m-02-nav-laterale-aperta.png` · origine: osservazioni.json
- **B4** chiusura con Esc del menu (telefono 390x844): effetto=chiude; fuoco_dopo=pulsante che l'ha aperto — Esc chiude il menu laterale in 374 ms visibili e rimette il fuoco sul pulsante; aria-expanded false · prova: `riferimenti/aws-builder/movimento-m-nav.txt` · origine: osservazioni.json
- **B6** che cosa resta dopo la ricarica (computer, ricarica di una pagina già scorsa): resta=nulla (si torna in cima) — la ricarica riporta in cima · prova: `riferimenti/aws-builder/scheda.md` · origine: scheda.md, U3
- **B13** ricerca interna: quando risponde (computer): risponde=mentre si digita — schede per tipo (Articoli, Builder, Eventi, Spazi, Workshops) con caricatore a mosaico; invio non richiesto · prova: `riferimenti/aws-builder/foto/d-05-ricerca-suggerimenti.png` · origine: osservazioni.json
- **C1** conferma della copia di un comando o di un codice (computer): conferma=tooltip con spunta — un tasto per blocco di codice; tooltip «Codice copiato» con spunta verde; durata del tooltip non misurata · prova: `riferimenti/aws-builder/foto/d-04-codice-copia-clic.png` · origine: osservazioni.json
- **C4** carosello: comandi (computer e telefono, clic sulla freccia): comandi=frecce, pausa, punti — carosello Spotlight con pausa, frecce e punti; non si è mosso da solo in 14 s (contenitore forse non corretto) [contesto: dispositivo=computer] · prova: `riferimenti/aws-builder/foto/d-01-primo-schermo.png` · origine: scheda.md, U6
- **D8** prefers-reduced-motion: effetto sulla pagina (computer, emulazione): cambia=animazioni in corso a zero — 0 animazioni in corso e 97 regole prefers-reduced-motion nei fogli, letto con getAnimations dopo il reload con la preferenza · prova: `riferimenti/aws-builder/valori/d-hero-valori.json` · origine: osservazioni.json
- **D9** regole prefers-reduced-motion nei fogli di stile leggibili (CSS leggibile): regole=97 — 97 regole @media (prefers-reduced-motion) nei fogli · prova: `riferimenti/aws-builder/valori/d-hero-valori.json` · origine: osservazioni.json «movimento ridotto»
- **E3** corpo e colonna del testo di lettura lunga (articolo o documentazione, computer): corpo_px=16; colonna_px=584 — articolo tecnico con sette blocchi di codice; corpo 16 px (il più usato nei valori; la scheda cita 16/18) · prova: `riferimenti/aws-builder/valori/d-articolo-codice-valori.json` · origine: scheda.md, U5; valori
- **F6** dati strutturati JSON-LD (sorgente della home): blocchi=1 — un blocco; tipi non registrati · prova: `riferimenti/aws-builder/scheda.md` · origine: scheda.md, U12
- uscita del banner di consenso (computer clic): comportamento=taglio; fotogrammi=1 · prova: `riferimenti/aws-builder/movimento-d-cookie.txt` · origine: osservazioni.json, riportata com'era
- scheletri di caricamento (computer arrivo): ciclo_ms=1300; visibile_per_ciclo_ms=870; cicli_osservati=5 · prova: `riferimenti/aws-builder/movimento-d-arrivo.txt` · origine: osservazioni.json, riportata com'era
- traduzione per voce (computer): pulsante=Traduci; per_voce=true; interfaccia_nella_lingua_del_browser=true · prova: `riferimenti/aws-builder/foto/d-06-ricerca-risultati.png` · origine: osservazioni.json, riportata com'era

**Assenze verificate (10)**

- **A3** schermata a sé prima del contenuto (computer, arrivo): nessuna schermata a sé: nei primi secondi la colonna destra mostra scheletri pulsanti dentro la pagina · prova: `riferimenti/aws-builder/movimento-d-arrivo/tratto-2.jpg`
- **A7** collegamento a una fonte che permette di verificare (pagine viste, computer): U10: configurazioni reali nei blocchi di codice e un avviso nel testo; nessuna versione o fonte formale · prova: `riferimenti/aws-builder/foto/d-03-codice.png`
- **B7** indicatore di posizione o di avanzamento (home o pagine di navigazione, computer): nessuna barra né indice in pagina nella home e negli articoli · prova: `riferimenti/aws-builder/video/d-scroll-pagina.mp4`
- **B8** indicatore di posizione o di avanzamento (pagina di articolo o di lettura lunga, computer): nessuna barra né indice in pagina negli articoli · prova: `riferimenti/aws-builder/video/d-scroll-pagina.mp4`
- **D6** scorrimento della pagina smorzato da una libreria o da CSS (computer): nessuna libreria rilevata; scroll-behavior: auto · prova: `riferimenti/aws-builder/movimento.md`
- **D10** suono all'arrivo (computer): nessun elemento audio o video nelle pagine viste · prova: `riferimenti/aws-builder/video/d-scroll-pagina.mp4`
- **F1** contenuto principale nell'HTML ricevuto dal server (sorgente, senza eseguire JavaScript): il server dà circa 1540 caratteri di testo, solo struttura di navigazione: la pagina dipende da JavaScript · prova: `riferimenti/aws-builder/scheda.md`
- **F9** sitemap.xml (origine del sito): risponde 200 ma restituisce l'applicazione (HTML): il file non esiste in quel percorso; robots.txt indica sitemaps/sitemap.xml · prova: `riferimenti/aws-builder/scheda.md`
- **F10** llms.txt (origine del sito): risponde 200 ma restituisce l'applicazione (HTML): il file non esiste in quel percorso · prova: `riferimenti/aws-builder/scheda.md`
- **G1** hreflang: voci per lingua (sorgente della home): nessun hreflang; interfaccia localizzata lato client · prova: `riferimenti/aws-builder/scheda.md`

**Non osservate (23 righe normalizzate su 62):** A5, A6, A9, A10, A11, B1, B2, B9, B10, B11, C3, B14, D1, D2, D3, D4, D5, D7, F8, G3, G4, G5, F11

### Bruno's Portfolio

9. Technical Achievement, Webby Winner e People's Voice, https://bruno-simon.com/

**Peculiarità (7)**

- **A5** dichiarazione in parole di chi c'è dietro (pagine viste, computer): dove=menu — pannello Home: «Welcome! My name is Bruno Simon, and I'm a creative developer (mostly for the web). This is my portfolio…» · prova: `riferimenti/bruno-simon/foto/w07-800-menu-aperto.png` · origine: foto del menu aperto; scheda.md, U2
- **A7** collegamento a una fonte che permette di verificare (pagine viste, computer): tipi=codice aperto, licenza — U10: licenza MIT, codice aperto, crediti; letti dal DOM, la sezione «Behind the scene» non è stata vista · prova: `riferimenti/bruno-simon/scheda.md` · origine: scheda.md, U10
- **B1** apertura del menu o del pannello di navigazione (computer): innesco=clic; forma=pannello sovrapposto alla scena — sette icone in alto, illustrazione 3D diversa a ogni pagina a sinistra, testo a destra; la notifica «Server connected» copre le prime icone [contesto: larghezza_px=800; input=click() da script (il clic di Chrome MCP scade a 1 fps)] · prova: `riferimenti/bruno-simon/foto/w07-800-menu-aperto.png` · origine: osservazioni.json
- curve con superamento nelle transizioni dell'interfaccia (CSS interfaccia HTML): curve=cubic-bezier(0.4, 1.6, 0.65, 1), cubic-bezier(0.42, 0, 0.47, -0.55), cubic-bezier(0.49, 2.2, 0.53, 0.75), cubic-bezier(0.65, -1, 0.45, 1); durate_s=0.6, 0.45, 0.3 — lettura del CSS: 0,6 s con la prima curva, 0,45 s con la seconda, 0,3 s con la quarta; per la terza curva nessuna durata abbinata nel testo letto · prova: `riferimenti/bruno-simon/fonte/index.css` · origine: osservazioni.json, riportata com'era
- scena 3D guidabile (computer 800x450, tasti sintetici): fps=1.1; tasti_di_guida=WASD o frecce; tasti_totali=10 — mondo di blocchi con lettere 3D «BRUNO SIMON», lanterne, erba, ciclo di luce; l'auto avanza di un passo al secondo. ⚠ LENTO Tasti: WASD, frecce, Maiusc, Ctrl o B, Spazio, Invio, M, L, T, R. · prova: `riferimenti/bruno-simon/foto/w06-800-guida-avanti.png` · origine: osservazioni.json, riportata com'era
- mappa illustrata (computer 800x450, clic): punti_di_interesse_visibili=circa 14 — mappa dall'alto con circuito, mare turchese e rombi bianchi · prova: `riferimenti/bruno-simon/foto/w13-800-mappa.png` · origine: osservazioni.json, riportata com'era
- notifica del server (computer 800x450): testo=Server connected; sovrapposta_alle_icone_menu=true — targa nera con testo verde lime in alto al centro; resta per tutta la prova e copre le prime icone del menu a questa altezza · prova: `riferimenti/bruno-simon/foto/w06-800-guida-avanti.png` · origine: osservazioni.json, riportata com'era

**Assenze verificate (6)**

- **B5** indirizzo diretto a una sezione, a una scena o a uno stato (computer): un solo indirizzo, «/»: nessun link diretto a una sezione o a uno stato · prova: `riferimenti/bruno-simon/scheda.md`
- **F5** indirizzo canonico (sorgente della home): nessun link canonical nel DOM serializzato (non da curl) · prova: `riferimenti/bruno-simon/fonte/dom-senza-webgl.html.json`
- **F6** dati strutturati JSON-LD (sorgente della home): nessun blocco ld+json nel DOM serializzato · prova: `riferimenti/bruno-simon/fonte/dom-senza-webgl.html.json`
- **G1** hreflang: voci per lingua (sorgente della home): nessun hreflang nel DOM serializzato · prova: `riferimenti/bruno-simon/fonte/dom-senza-webgl.html.json`
- **G3** selettore di lingua visibile (interfaccia, computer o telefono): nessun selettore di lingua nel DOM letto · prova: `riferimenti/bruno-simon/fonte/a11y-senza-webgl.txt`
- **F11** ripiego con contenuto leggibile quando manca WebGL (computer, senza WebGL (prima visita)): senza WebGL né WebGPU resta un fondo sfumato scuro vuoto, senza messaggio e con il testo nascosto nel DOM · prova: `riferimenti/bruno-simon/foto/d-02-dopo6s.png`

**Non osservate (41 righe normalizzate su 62):** A6, A8, A9, A10, A11, B2, B3, B4, B6, B7, B8, B9, B10, B11, B13, C1, C2, C3, C4, C5, C6, B14, B15, D1, D2, D3, D4, D5, D6, D7, D8, D9, D10, E3, F1, F7, F8, F9, F10, G4, G5

### Chronically Online Magazine (Manychat)

5. Best Writing (Editorial), Webby Winner, https://com.manychat.com/

**Peculiarità (13)**

- **A5** dichiarazione in parole di chi c'è dietro (pagine viste, computer): dove=menu, piè di pagina — un paragrafo: progetto nato fra i creator di Manychat, con link all'azienda e copyright; assente nel primo schermo · prova: `riferimenti/chronically-online/foto/005-desktop-menu-aperto.png` · origine: osservazioni.json
- **B1** apertura del menu o del pannello di navigazione (computer): innesco=clic; forma=pannello che cresce dalla testata — la pillola della testata (360x45) cresce fino a un pannello bianco (360x842) con descrizione del sito, ultimo numero e iscrizione · prova: `riferimenti/chronically-online/foto/005-desktop-menu-aperto.png` · origine: osservazioni.json
- **B8** indicatore di posizione o di avanzamento (pagina di articolo o di lettura lunga, computer): forma=linea ondulata nella testata — una linea ondulata (339x9 px) sotto la pillola cresce con la lettura · prova: `riferimenti/chronically-online/foto/011-desktop-articolo-testo.png` · origine: osservazioni.json
- **B11** contorno di fuoco visibile da tastiera (computer): visibilita=quasi invisibile — contorno auto 1 px #101010 con offset 1 px su fondo nero; Tab arriva prima a collegamenti nascosti PREV e NEXT · prova: `riferimenti/chronically-online/valori/desktop-primo-schermo.json` · origine: osservazioni.json
- **D1** comportamento visibile all'apertura del pannello di navigazione (computer): comportamento=crescita — altezza da 45 a 842 px, larghezza 360 px · prova: `riferimenti/chronically-online/video/m-02-menu-desktop/misure.json` · origine: osservazioni.json
- **D3** risposta al passaggio del mouse (computer): cambia=pannello attorno alla card, scala dell'immagine — pannello grigio scuro attorno alla card, copertina che cresce (scala 1,04) e perde parte dell'arrotondamento; l'uscita non è stata registrata · prova: `riferimenti/chronically-online/foto/007-desktop-hover-card.png` · origine: osservazioni.json
- **D4** movimento continuo a riposo (computer, senza toccare nulla): forme=galleggiamento — tredici ritratti tondi che galleggiano nel piè di pagina (7800-10400 ms, ease-in-out); fermi con il movimento ridotto · prova: `riferimenti/chronically-online/foto/009-desktop-footer.png` · origine: osservazioni.json
- **D5** movimento guidato dallo scorrimento (computer): meccanismi=scorrimento in un contenitore interno — nella pagina di articolo il documento non scorre (900 px), scorre un contenitore (18297 px) · prova: `riferimenti/chronically-online/foto/011-desktop-articolo-testo.png` · origine: osservazioni.json
- **D8** prefers-reduced-motion: effetto sulla pagina (computer, emulazione): cambia=bolle ferme — le bolle del piè di pagina si fermano; il titolo del primo schermo si compone come prima (816 contro 866 ms visibili) · prova: `riferimenti/chronically-online/video/08-arrivo-movimento-ridotto.mp4` · origine: osservazioni.json
- **E3** corpo e colonna del testo di lettura lunga (articolo o documentazione, computer): corpo_px=13.5; interlinea_px=22.5; colonna_px=360 — Rooftop, 3327 parole; titoli di sezione centrati in monospazio · prova: `riferimenti/chronically-online/foto/011-desktop-articolo-testo.png` · origine: osservazioni.json
- testo di lettura lunga (articolo, telefono): corpo_px=15; famiglia=Rooftop — colonna a tutta larghezza con margine di 16 px · prova: `riferimenti/chronically-online/foto/016-telefono-articolo-testo.png` · origine: osservazioni.json, riportata com'era
- colore di sezione che tinge la testata (pagina articolo): colore=#7b34ce; quota_fondo=0.016; quota_bordi=0.306 — ogni articolo ha un colore proprio che tinge pillola, titolo, bordi e griglia · prova: `riferimenti/chronically-online/foto/010-desktop-articolo-apertura.png` · origine: osservazioni.json, riportata com'era
- colore dell'azione (iscrizione, computer): colore=#ff4b00; quota_fondo_menu=0.019 — arancione solo su iscrizione a Substack (pulsante, campo, icona) · prova: `riferimenti/chronically-online/foto/005-desktop-menu-aperto.png` · origine: osservazioni.json, riportata com'era

**Assenze verificate (8)**

- **A2** azione principale nel primo schermo (computer 1440x900, primo schermo): U1: nessuna azione evidente nel primo schermo · prova: `riferimenti/chronically-online/foto/001-desktop-arrivo.png`
- **A3** schermata a sé prima del contenuto (computer, arrivo): nessuna schermata a sé: il primo schermo è il titolo che si compone in 816 ms visibili · prova: `riferimenti/chronically-online/video/m01-arrivo/misure.json`
- **B2** chiusura con Esc di un pannello aperto sopra la pagina (computer): Esc non chiude il menu: dopo Esc l'altezza del pannello resta 842 px; si chiude solo con il clic sull'icona · prova: `riferimenti/chronically-online/foto/006-desktop-stato-dopo-click-chiudi-fallito.png`
- **B7** indicatore di posizione o di avanzamento (home o pagine di navigazione, computer): nessun indicatore nella home in tre posizioni di scorrimento · prova: `riferimenti/chronically-online/foto/003-desktop-scroll-900.png`
- **F6** dati strutturati JSON-LD (sorgente della home): nessun JSON-LD · prova: `riferimenti/chronically-online/valori/sorgente-u12.txt`
- **F10** llms.txt (origine del sito): 404 con la pagina «Not Found» · prova: `riferimenti/chronically-online/valori/sorgente-u12.txt`
- **G1** hreflang: voci per lingua (sorgente della home): nessun hreflang · prova: `riferimenti/chronically-online/valori/sorgente-u12.txt`
- **G3** selettore di lingua visibile (interfaccia, computer o telefono): nessun selettore nel menu né nel piè di pagina · prova: `riferimenti/chronically-online/foto/005-desktop-menu-aperto.png`

**Non osservate (25 righe normalizzate su 62):** A6, A7, A8, A9, A10, A11, B4, B6, B9, B10, B13, C1, C2, C3, C4, C5, B14, D6, D7, D9, D10, F8, G4, G5, F11

### DICH Fashion

10. Best User Interface, Webby Winner, https://dich-fashion.webflow.io/

**Peculiarità (10)**

- **B1** apertura del menu o del pannello di navigazione (computer): innesco=clic; forma=tela intera — la pagina si spegne e compaiono voci e figurini; al passaggio su una voce il figurino cambia; con WebGL a 1024x576 il pannello nero copre la home con indice, collezioni e due figurini · prova: `riferimenti/dich-fashion/foto/d-10-menu-aperto.png` · origine: osservazioni.json
- **B7** indicatore di posizione o di avanzamento (home o pagine di navigazione, computer): forma=etichetta di sezione — tacca fissa in alto al centro con DICH, DICH // COLLECTIONS, // MISSION, // PAST_DROP, // GALLERY, // BOTTOM; nessuna barra né numero di avanzamento · prova: `riferimenti/dich-fashion/foto/d-03-collections-y900.png` · origine: osservazioni.json
- **B9** testata che resta in vista scorrendo (computer): forma=cornice fissa con tacche — scatola nera fissa con tacca di sezione e coordinate del mouse, al posto di una testata · prova: `riferimenti/dich-fashion/foto/d-03-collections-y900.png` · origine: scheda.md, §15 punto 1
- **C6** forma dei comandi principali (computer 1440x900): forma=poligono — pulsante ottagonale, stessa forma ovunque, con testo che scorre al passaggio · prova: `riferimenti/dich-fashion/foto/d-12-pulsante-discover-hover.png` · origine: scheda.md, §15 punto 3
- **D3** risposta al passaggio del mouse (computer): cambia=scorrimento verticale del testo — il testo del pulsante scorre in verticale in una finestra a overflow nascosto, poi torna uguale; uscita non registrata · prova: `riferimenti/dich-fashion/video/d-03-hover-discover.mp4` · origine: osservazioni.json
- **D5** movimento guidato dallo scorrimento (computer): meccanismi=cambio di sfondo per sezione, posizione legata allo scorrimento — fondo a colore pieno per sezione con passaggio di 1000 ms (ease); con WebGL il masso 3D cambia dimensione, posizione e rotazione fra tre stati; Lenis 1.3.1 · prova: `riferimenti/dich-fashion/foto/d-03-collections-y900.png` · origine: osservazioni.json
- pagina di errore (404): pulsanti=1; testo=GO TO DICH; striscia_che_scorre=true · prova: `riferimenti/dich-fashion/foto/d-15-404-movimento-ridotto.png` · origine: osservazioni.json, riportata com'era
- oggetti 3D della pagina (computer 1024x576, WebGL SwiftShader): canvas=4; fps_1440=1.9; fps_1024=3.3; fps_telefono=3.8; quota_canvas_percento=86; oggetti_visti=3 — figura umanoide con anello al posto della testa (hero), masso con anelli (mission), disco tondo e nuvole (collezioni). ⚠ LENTO · prova: `riferimenti/dich-fashion/foto/w03-1024-home-dopo-discover.png` · origine: osservazioni.json, riportata com'era
- oggetto 3D che segue il mouse (computer, mouse sintetico): coordinate_prima=X.0124 Y.1367; coordinate_dopo=X.0230 Y.0300 — la posa della figura cambia con il puntatore e le coordinate in basso si aggiornano · prova: `riferimenti/dich-fashion/foto/w03-1024-home-dopo-discover.png` · origine: osservazioni.json, riportata com'era
- disco tondo della sezione collezioni (computer 1024x576): diametro_px=360; contenuto=ritratto — non vuoto con WebGL: finestra tonda su un ritratto con occhiali e fiori arancio · prova: `riferimenti/dich-fashion/foto/w05-1024-disco-3d-y420.png` · origine: osservazioni.json, riportata com'era

**Assenze verificate (12)**

- **A6** limiti o interessi dichiarati nel testo della pagina (pagine viste, computer): U2: non dichiara che è un concept · prova: `riferimenti/dich-fashion/scheda.md`
- **A7** collegamento a una fonte che permette di verificare (pagine viste, computer): U10: nessuna dimostrazione, solo crediti · prova: `riferimenti/dich-fashion/scheda.md`
- **A11** la schermata iniziale ricompare alla ricarica (computer, ricarica o nuovo arrivo nella stessa sessione): il gate non è ricomparso alle ricariche successive nella stessa sessione (computer e telefono); è ricomparso in un contesto nuovo (seconda visita). Causa non verificata · prova: `riferimenti/dich-fashion/foto/d-16-ricarica-home.jpeg`
- **D8** prefers-reduced-motion: effetto sulla pagina (computer, emulazione): la striscia della pagina 404 scorre identica con e senza la preferenza (41% dell'area, mai ferma) · prova: `riferimenti/dich-fashion/mov/d-04-404-ridotto/misure.json`
- **D9** regole prefers-reduced-motion nei fogli di stile leggibili (CSS leggibile): regole prefers-reduced-motion nel CSS: 0 · prova: `riferimenti/dich-fashion/mov/d-04-404-ridotto/misure.json`
- **F5** indirizzo canonico (sorgente della home): nessun canonical, nessun og:url · prova: `riferimenti/dich-fashion/fonte/sorgente-head.json`
- **F6** dati strutturati JSON-LD (sorgente della home): nessun JSON-LD · prova: `riferimenti/dich-fashion/fonte/sorgente-head.json`
- **F9** sitemap.xml (origine del sito): 404 con la pagina di errore Webflow · prova: `riferimenti/dich-fashion/fonte/sorgente-head.json`
- **F10** llms.txt (origine del sito): 404 con la pagina di errore Webflow · prova: `riferimenti/dich-fashion/fonte/sorgente-head.json`
- **G1** hreflang: voci per lingua (sorgente della home): nessun hreflang (hreflang: 0) · prova: `riferimenti/dich-fashion/fonte/sorgente-head.json`
- **G3** selettore di lingua visibile (interfaccia, computer o telefono): nessun selettore nello snapshot del menu e del piè di pagina · prova: `riferimenti/dich-fashion/fonte/a11y-menu.txt`
- **F11** ripiego con contenuto leggibile quando manca WebGL (computer, senza WebGL (prima visita)): al posto dell'oggetto 3D resta un disco nero vuoto; la home senza WebGL è utilizzabile solo in parte · prova: `riferimenti/dich-fashion/foto/d-03-collections-y900.png`

**Non osservate (24 righe normalizzate su 62):** A8, A9, A10, B2, B4, B6, B8, B10, B11, B13, C1, C2, C3, C4, C5, B14, B15, D7, D10, E3, F1, F8, G4, G5

### FOLLOW.ART

11. Best Visual Design - Function, Webby Winner, https://follow.art/

**Peculiarità (12)**

- **A4** tono del fondo del primo schermo (computer 1440x900): tono=medio — arancione pieno #f4793a (quota 0,938) · prova: `riferimenti/follow-art/valori/w-desktop-1440-intro-webgl.json` · origine: letto dalle evidenze citate (valori, foto, sorgente o filmati), senza una osservazione corrispondente in osservazioni.json
- **A5** dichiarazione in parole di chi c'è dietro (pagine viste, computer): dove=pagina dedicata — About: «An audience connection tool for creative professionals.», team con nome ed email · prova: `riferimenti/follow-art/foto/d-05-about-arrivo.png` · origine: scheda.md, U2 e U10
- **A8** come mostra il prodotto o il lavoro (pagina d'ingresso, computer): mezzi=carosello 3D di carte, tabella di confronto — carosello di carte-persona in rotazione continua (introduzione WebGL) e tabella di Pricing con spunte · prova: `riferimenti/follow-art/foto/w01-desktop-arrivo.png` · origine: osservazioni.json
- **A9** presentazione di numeri e dati (pagine viste, computer): forma=tabella con spunte — due colonne, cinque gruppi, 11 funzioni; per riga: incluso in entrambi, solo nel livello alto, non incluso · prova: `riferimenti/follow-art/foto/d-13-pricing-y1000.png` · origine: osservazioni.json (riga ricondotta)
- **C3** elenco apribile nel contenuto (computer): apertura=animata; chiusura=animata — domande frequenti: apertura 733 ms visibili, chiusura 782 ms; la seconda domanda aperta insieme alla prima non è stata provata [contesto: stato=velo di caricamento nascosto da script nella prima visita] · prova: `riferimenti/follow-art/video/d-02-faq-apri-chiudi.mp4` · origine: osservazioni.json
- **B15** chiusura rispetto all'apertura (durata visibile) (menu del telefono 390x844): chiusura=uguale — chiusura 399 ms contro 433 ms; la X non ha nome accessibile e la chiusura è innescata da element.click() · prova: `riferimenti/follow-art/video/t-02-menu-chiudi.mp4` · origine: osservazioni.json
- **D3** risposta al passaggio del mouse (computer): cambia=colore del testo, pennellata dietro la voce — su «Join» un tratto di pennello nero compare dietro la parola; sulle altre voci il testo cambia colore in 167 ms visibili (CSS 300 ms) · prova: `riferimenti/follow-art/video/w05-nav-hover-pennellata.mp4` · origine: osservazioni.json
- **D4** movimento continuo a riposo (computer, senza toccare nulla): forme=rotazione 3D — carosello 3D di carte-persona in rotazione continua nell'introduzione WebGL (9,9 fps in software) · prova: `riferimenti/follow-art/video/w02-carosello-riposo-e-mouse.mp4` · origine: osservazioni.json «introduzione WebGL della home»
- **D5** movimento guidato dallo scorrimento (computer): meccanismi=cambio di sfondo per sezione, scorrimento in un contenitore interno, sezioni che si sovrappongono — una carta con bordo obliquo sale e copre la precedente; la barra cambia colore con la sezione; scorre .scrollable__area (7909 px) con Lenis; fondo a transizione di 400 ms · prova: `riferimenti/follow-art/foto/w04-07-foglio-home.png` · origine: osservazioni.json
- **F8** istruzioni per assistenti e crawler IA nel robots.txt (origine del sito): forma=Content-Signal — Content-Signal: ai-train=no, search=yes, ai-input=no · prova: `riferimenti/follow-art/fonte/sorgente-head.json` · origine: osservazioni.json
- interruttore dei piani (computer 1440x900, mouse, stato forzato): durata_visibile_ms=0; fotogrammi_di_cambio=1; zona_cambiata_max_pct=5; effetto=il prezzo cambia sul posto — nessuna animazione · prova: `riferimenti/follow-art/video/d-03-pricing-mensile.mp4` · origine: osservazioni.json, riportata com'era
- introduzione WebGL della home (computer 1440x813, WebGL SwiftShader): fps=9.9; carattere=Hardbop; dimensione_px=257; fondo=#f4793a; quota_canvas_percento=75; carte_nel_carosello_viste=circa 12 — titolo FOLLOW. ART a tutta larghezza con un carosello 3D di carte-persona in rotazione continua e un tratto di pennello nero. ⚠ LENTO al limite · prova: `riferimenti/follow-art/foto/w01-desktop-arrivo.png` · origine: osservazioni.json, riportata com'era

**Assenze verificate (6)**

- **A7** collegamento a una fonte che permette di verificare (pagine viste, computer): U10: team con nome ed email, indirizzo di aiuto, prezzo scritto; nessuna fonte tecnica · prova: `riferimenti/follow-art/scheda.md`
- **D9** regole prefers-reduced-motion nei fogli di stile leggibili (CSS leggibile): nessuna regola prefers-reduced-motion nei fogli accessibili (conteggio 0) · prova: `riferimenti/follow-art/fonte/sorgente-head.json`
- **F6** dati strutturati JSON-LD (sorgente della home): nessun JSON-LD (letto su /our-product) · prova: `riferimenti/follow-art/fonte/sorgente-head.json`
- **G1** hreflang: voci per lingua (sorgente della home): nessun hreflang (hreflang: 0) · prova: `riferimenti/follow-art/fonte/sorgente-head.json`
- **G3** selettore di lingua visibile (interfaccia, computer o telefono): nessun selettore negli snapshot salvati (404, FAQ, Pricing, menu del telefono); la home stabile non è stata percorsa fino al piede · prova: `riferimenti/follow-art/fonte/a11y-pricing.txt`
- **F11** ripiego con contenuto leggibile quando manca WebGL (computer, senza WebGL (prima visita)): senza WebGL il velo di caricamento non finiva (almeno 25 s) e la home si apriva come pagina 404 · prova: `riferimenti/follow-art/mov/d-01-404-a-home/tratto-2.jpg`

**Non osservate (28 righe normalizzate su 62):** A6, A10, A11, B1, B2, B4, B6, B7, B8, B9, B10, B11, B13, C1, C2, C4, C5, C6, B14, D1, D2, D7, D8, D10, E3, F1, G4, G5

### Jesko Jets

1. Best Home Page, People's Voice, https://jeskojets.com/

**Peculiarità (7)**

- **A1** che cosa si capisce dal primo schermo (computer 1440x900, primo schermo): dice_cosa_e=solo nell'introduzione — U1: «Private jet charter worldwide» sta solo nella tendina iniziale; il primo schermo a riposo ha «We are movement / We are distinction» e «Book the Flight» · prova: `riferimenti/jesko-jets/foto/002-desktop-hero-dopo-intro.png` · origine: scheda.md, U1
- **A9** presentazione di numeri e dati (pagine viste, computer): forma=scheda dati in maiuscolo — scheda del Gulfstream 650ER (autonomia, velocità, posti, resistenza, bagagli, quota, cabina) su pianta tecnica; cifre grandi «5,000 missions», «174 countries» · prova: `riferimenti/jesko-jets/foto/004-desktop-global.png` · origine: scheda.md, U5 e U10
- **B3** apertura del menu (telefono 390x844): forma=voci sovrapposte alla scena — sei pillole bianche con freccia (About, Our Fleet, Advantages, Global, email, telefono) sopra l'oblò, senza pannello; l'hamburger è un riquadro con tre righe, senza nome accessibile · prova: `riferimenti/jesko-jets/foto/012-mobile-menu-aperto.png` · origine: osservazioni.json
- **C3** elenco apribile nel contenuto (computer): apertura=animata — una voce aperta alla volta; altezza da 48 a 280 px; 885 ms visibili · prova: `riferimenti/jesko-jets/video/03-accordion-desktop.mp4` · origine: osservazioni.json
- **D3** risposta al passaggio del mouse (computer): cambia=scambio del testo su due strati — il testo della voce si scambia con un secondo strato identico · prova: `riferimenti/jesko-jets/video/m-06-hover-solo-nav/misure.json` · origine: osservazioni.json
- **G1** hreflang: voci per lingua (sorgente della home): voci_hreflang=2; x_default=true — en e ru (/ru risponde 200 con lang ru); nessun selettore visibile nella home · prova: `riferimenti/jesko-jets/valori/u12-sorgente.json` · origine: osservazioni.json
- errore di invio (computer 1440x900): tipo=bolla nativa del browser · prova: `riferimenti/jesko-jets/foto/009-desktop-invio-vuoto.png` · origine: osservazioni.json, riportata com'era

**Assenze verificate (12)**

- **A6** limiti o interessi dichiarati nel testo della pagina (pagine viste, computer): U2: nessuna dichiarazione di limiti · prova: `riferimenti/jesko-jets/scheda.md`
- **A7** collegamento a una fonte che permette di verificare (pagine viste, computer): U10: cifre, scheda tecnica e ora locale viva; nessuna fonte, nessun nome di cliente, nessun codice · prova: `riferimenti/jesko-jets/scheda.md`
- **B1** apertura del menu o del pannello di navigazione (computer): la testata ha quattro àncore dirette (About, Our Fleet, Advantages, Global) e telefono e posta; il menu a pulsante compare solo al telefono · prova: `riferimenti/jesko-jets/foto/002-desktop-hero-dopo-intro.png`
- **B2** chiusura con Esc di un pannello aperto sopra la pagina (computer): Esc con il pannello Contact aperto: dopo 1,8 s il pannello è ancora aperto; il fuoco non entra nel pannello (activeElement resta BODY) · prova: `riferimenti/jesko-jets/foto/007-desktop-dopo-esc.png`
- **B7** indicatore di posizione o di avanzamento (home o pagine di navigazione, computer): nessuna barra, nessun capitolo, voce della navigazione senza stato corrente; verificato a 7350 e 9400 px · prova: `riferimenti/jesko-jets/foto/003-desktop-benefits.png`
- **B11** contorno di fuoco visibile da tastiera (computer): focus invisibile sui link; hamburger e X senza nome accessibile · prova: `riferimenti/jesko-jets/foto/010-desktop-tab-focus.png`
- **D10** suono all'arrivo (computer): nessun elemento audio o video nel DOM · prova: `riferimenti/jesko-jets/valori/gsap-scrolltrigger.json`
- **F5** indirizzo canonico (sorgente della home): nessun canonical; il sorgente ha solo i link hreflang · prova: `riferimenti/jesko-jets/valori/u12-sorgente.json`
- **F8** istruzioni per assistenti e crawler IA nel robots.txt (origine del sito): il robots.txt è «User-agent: * Allow: /» · prova: `riferimenti/jesko-jets/valori/u12-sorgente.json`
- **F9** sitemap.xml (origine del sito): 404 con la pagina del sito · prova: `riferimenti/jesko-jets/valori/u12-sorgente.json`
- **F10** llms.txt (origine del sito): 404 · prova: `riferimenti/jesko-jets/valori/u12-sorgente.json`
- **G3** selettore di lingua visibile (interfaccia, computer o telefono): nessun selettore visibile nella home · prova: `riferimenti/jesko-jets/valori/snapshot-001.txt`

**Non osservate (23 righe normalizzate su 62):** A8, A10, A11, B4, B8, B9, B10, B13, C1, C2, C4, C5, B14, B15, D1, D4, D8, D9, E3, F1, G4, G5, F11

### Lonely Planet, articolo su Venezia

6. Best Writing (Editorial), People's Voice, https://www.lonelyplanet.com/articles/venice-overtourism

**Peculiarità (12)**

- **A5** dichiarazione in parole di chi c'è dietro (pagine viste, computer): dove=piè di pagina, primo schermo — autrice nominata sopra il testo; «a Red Ventures company» nel copyright in fondo · prova: `riferimenti/lonely-planet-venezia/foto/001-desktop-arrivo.png` · origine: scheda.md, U2
- **A6** limiti o interessi dichiarati nel testo della pagina (pagine viste, computer): temi=interesse commerciale, uso di IA — riga in corsivo sulla commissione da link di affiliazione; riquadro Highlights con «Summarized by AI» e link alla politica · prova: `riferimenti/lonely-planet-venezia/foto/001-desktop-arrivo.png` · origine: osservazioni.json
- **A7** collegamento a una fonte che permette di verificare (pagine viste, computer): tipi=collegamento alla fonte originale, politica sull'IA — autrice e persone nominate con link, cifre con link («current count»), disclosure commerciale e di IA · prova: `riferimenti/lonely-planet-venezia/foto/001-desktop-arrivo.png` · origine: scheda.md, U10
- **B10** collegamento per saltare al contenuto (computer, tastiera): esiste=true; primo_nel_tab=true — appare solo al fuoco, 251x48 px in alto a sinistra · prova: `riferimenti/lonely-planet-venezia/foto/012-desktop-fuoco-tastiera.png` · origine: osservazioni.json
- **D1** comportamento visibile all'apertura del pannello di navigazione (computer): comportamento=taglio — compare di colpo, 134 ms visibili, con velo sulla pagina · prova: `riferimenti/lonely-planet-venezia/video/m-02-menu-destinazioni-desktop/misure.json` · origine: osservazioni.json
- **E3** corpo e colonna del testo di lettura lunga (articolo o documentazione, computer): corpo_px=18; interlinea_px=27; colonna_px=818 — ABC Monument Grotesk; colore del testo #1f2528, link #0046ba; titoli di sezione numerati da 36 px; circa 14 parole per riga (stima) · prova: `riferimenti/lonely-planet-venezia/foto/002-desktop-scroll-1000.png` · origine: osservazioni.json
- **F6** dati strutturati JSON-LD (sorgente della home): tipi=Article, ImageObject, Organization, Person, WebPage — Article, Person, Organization×2, WebPage, ImageObject×3 · prova: `riferimenti/lonely-planet-venezia/valori/sorgente-u12.txt` · origine: osservazioni.json
- **G3** selettore di lingua visibile (interfaccia, computer o telefono): dove=piè di pagina — elenco di pulsanti con cinque lingue (Deutsch, Français, Español, Italiano, Česky); al telefono «LANGUAGE: ENGLISH»; l'effetto della scelta non è stato seguito · prova: `riferimenti/lonely-planet-venezia/foto/007-desktop-selettore-lingua.png` · origine: osservazioni.json
- testo di lettura lunga (articolo, telefono): corpo_px=18; titolo_sezione_px=32; famiglia=ABC Monument Grotesk — colonna a tutta larghezza con margine di 16 px · prova: `riferimenti/lonely-planet-venezia/foto/010-telefono-consiglio-3.png` · origine: osservazioni.json, riportata com'era
- transizione di colore del testo e dei comandi (computer, hover e fuoco): durata_ms=150; curva_colore=cubic-bezier(0,0,0.2,1); curva_all=cubic-bezier(0.4,0,0.2,1) — lette dal runtime · prova: `riferimenti/lonely-planet-venezia/valori/desktop-primo-schermo.json` · origine: osservazioni.json, riportata com'era
- riepilogo dell'articolo prima del testo (articolo, computer e telefono): punti=6; dichiara_ia=true; filo_laterale_colore=#87d2ff — riquadro Highlights con la dicitura Summarized by AI e un link alla politica · prova: `riferimenti/lonely-planet-venezia/foto/001-desktop-arrivo.png` · origine: osservazioni.json, riportata com'era
- colori dei ruoli (articolo, computer): autore=#fece1e; riassunto_filo=#87d2ff; box_autore=#fdebd5; promozione=#ccdab8; testata=#f2f2f2; footer=#1f2528 — accenti legati al ruolo del riquadro; colori risolti con canvas perché valori.js legge male oklch · prova: `riferimenti/lonely-planet-venezia/valori/colori-risolti-fondi.json` · origine: osservazioni.json, riportata com'era

**Assenze verificate (8)**

- **A3** schermata a sé prima del contenuto (computer, arrivo): getAnimations() restituisce zero; il video mostra solo il ripaint del ricaricamento · prova: `riferimenti/lonely-planet-venezia/video/m01-arrivo/misure.json`
- **B8** indicatore di posizione o di avanzamento (pagina di articolo o di lettura lunga, computer): nessun elemento progress, nessun indice dei sette consigli; la testata non resta in vista · prova: `riferimenti/lonely-planet-venezia/foto/002-desktop-scroll-1000.png`
- **B9** testata che resta in vista scorrendo (computer): a 1000 px di scorrimento la testata non si vede · prova: `riferimenti/lonely-planet-venezia/foto/002-desktop-scroll-1000.png`
- **D4** movimento continuo a riposo (computer, senza toccare nulla): nessuna animazione, video o canvas nel primo schermo e nel testo · prova: `riferimenti/lonely-planet-venezia/video/01-arrivo-desktop.mp4`
- **D5** movimento guidato dallo scorrimento (computer): nessuna animazione a riposo né legata allo scorrimento; la pagina scorre normalmente · prova: `riferimenti/lonely-planet-venezia/video/01-arrivo-desktop.mp4`
- **F9** sitemap.xml (origine del sito): /sitemap.xml 404; il robots.txt indica un indice di sitemap · prova: `riferimenti/lonely-planet-venezia/valori/sorgente-u12.txt`
- **F10** llms.txt (origine del sito): 404 · prova: `riferimenti/lonely-planet-venezia/valori/sorgente-u12.txt`
- **G1** hreflang: voci per lingua (sorgente della home): nessun hreflang nel sorgente, pur con un selettore di cinque lingue nel piè di pagina · prova: `riferimenti/lonely-planet-venezia/valori/sorgente-u12.txt`

**Non osservate (26 righe normalizzate su 62):** A2, A8, A9, A10, A11, B5, B6, B7, B11, B13, C1, C2, C3, C5, B14, D3, D6, D7, D8, D9, D10, F8, G2, G4, G5, F11

### Ottografie

2. Best Navigation/Structure, Webby Winner, https://www.ottografie.nl/

**Peculiarità (7)**

- **A5** dichiarazione in parole di chi c'è dietro (pagine viste, computer): dove=pagina dedicata, primo schermo — riga di presentazione nel primo schermo; clienti e storia in About · prova: `riferimenti/ottografie/foto/002-desktop-home.png` · origine: scheda.md, U2
- **A11** la schermata iniziale ricompare alla ricarica (computer, ricarica o nuovo arrivo nella stessa sessione): ricompare=true — l'introduzione (circa 6 s) si ripete a ogni arrivo diretto su qualsiasi indirizzo; la ricarica a metà scena non è stata provata · prova: `riferimenti/ottografie/video/01-arrivo-desktop.mp4` · origine: scheda.md, U3
- **D3** risposta al passaggio del mouse (computer): cambia=azione che compare, cursore personalizzato — sulla foto compare «View Project»; il cursore diventa un cerchio con «+» che si aggancia alla foto · prova: `riferimenti/ottografie/foto/003-desktop-hover-progetto.png` · origine: scheda.md, §15 punto 3; osservazioni.json «primo schermo: azione principale»
- **D5** movimento guidato dallo scorrimento (computer): meccanismi=scorrimento virtuale — scorrimento virtuale in un contenitore fisso: la pagina è alta quanto lo schermo e la freccia giù sposta di 500 px in 2269 ms visibili; la rotella e il dito non sono stati provati · prova: `riferimenti/ottografie/video/05-freccia-giu-singola.mp4` · origine: osservazioni.json «scorrimento con la tastiera»
- **E2** classe del carattere del testo corrente (computer 1440x900): classe=serif — il testo di presentazione in About è in un carattere con le grazie a corpo grande; le etichette sono in Suisse Int'l 14 px (sans, maiuscolo) · prova: `riferimenti/ottografie/foto/014-desktop-about-dopo-skip.png` · origine: scheda.md, §10 e osservazioni.json «carattere delle etichette»
- cambio di categoria (computer 1440x900): durata_visibile_ms=832; meta_cambiamento_ms=399; nove_decimi_ms=599; indirizzo_cambia=true · prova: `riferimenti/ottografie/video/07-cambio-categoria-desktop.mp4` · origine: osservazioni.json, riportata com'era
- telefono orizzontale (telefono 844x390): si_apre=true; introduzione_registrata=false — home identica in proporzione a quella del computer · prova: `riferimenti/ottografie/foto/016-mobile-orizzontale-home.png` · origine: osservazioni.json, riportata com'era

**Assenze verificate (13)**

- **A6** limiti o interessi dichiarati nel testo della pagina (pagine viste, computer): U2: limiti nessuno · prova: `riferimenti/ottografie/scheda.md`
- **A7** collegamento a una fonte che permette di verificare (pagine viste, computer): U10: clienti elencati e progetti con crediti; nessuna fonte esterna · prova: `riferimenti/ottografie/scheda.md`
- **B2** chiusura con Esc di un pannello aperto sopra la pagina (computer): Esc dentro un progetto aperto: l'indirizzo resta invariato dopo 2,5 s; si esce con la × o con Indietro del browser · prova: `riferimenti/ottografie/video/09-progetto-scorri-e-chiudi.mp4`
- **B7** indicatore di posizione o di avanzamento (home o pagine di navigazione, computer): nessuna barra; solo il totale tra parentesi accanto al titolo di categoria · prova: `riferimenti/ottografie/foto/002-desktop-home.png`
- **B12** uso al telefono in verticale (telefono 390x844): in verticale il sito mostra solo «Please rotate your device», anche a 768x1024; in orizzontale (844x390) si apre come al computer · prova: `riferimenti/ottografie/foto/015-mobile-home.png`
- **D8** prefers-reduced-motion: effetto sulla pagina (computer, emulazione): con la preferenza l'introduzione parte uguale (contatore a 1650 ms, foto a 5190 ms) · prova: `riferimenti/ottografie/video/12-arrivo-movimento-ridotto.mp4`
- **D10** suono all'arrivo (computer): nessun elemento audio o video nel DOM · prova: `riferimenti/ottografie/valori/u12-sorgente.json`
- **F6** dati strutturati JSON-LD (sorgente della home): nessun JSON-LD · prova: `riferimenti/ottografie/valori/u12-sorgente.json`
- **F7** robots.txt (origine del sito): 404 con la pagina del sito · prova: `riferimenti/ottografie/valori/u12-sorgente.json`
- **F9** sitemap.xml (origine del sito): 404 con la pagina del sito · prova: `riferimenti/ottografie/valori/u12-sorgente.json`
- **F10** llms.txt (origine del sito): 404 con la pagina del sito · prova: `riferimenti/ottografie/valori/u12-sorgente.json`
- **G1** hreflang: voci per lingua (sorgente della home): nessun hreflang; una sola lingua · prova: `riferimenti/ottografie/valori/u12-sorgente.json`
- **G3** selettore di lingua visibile (interfaccia, computer o telefono): nessun selettore · prova: `riferimenti/ottografie/valori/snapshot-002.txt`

**Non osservate (28 righe normalizzate su 62):** A8, A9, A10, B1, B3, B4, B6, B8, B9, B10, B11, B13, C1, C2, C3, C4, C5, B15, D1, D4, D6, D7, D9, E3, F8, G4, G5, F11

### Pentagram Archive

3. Best User Experience, Webby Winner, https://www.pentagram.com/archive

**Peculiarità (13)**

- **A2** azione principale nel primo schermo (computer 1440x900, primo schermo): posizioni=in un dialogo — «Explore the Archive» al centro del dialogo di benvenuto (44 px, pillola, grigio su grigio); poi la barra di ricerca · prova: `riferimenti/pentagram-archive/foto/002-desktop-dialogo-iniziale.png` · origine: osservazioni.json
- **A3** schermata a sé prima del contenuto (computer, arrivo): tipo=dialogo di benvenuto — nessuna attesa: il dialogo compare in 350 ms e si chiude in 533 ms visibili dopo il clic su «Explore the Archive» · prova: `riferimenti/pentagram-archive/video/m-01/misure.json` · origine: osservazioni.json
- **A5** dichiarazione in parole di chi c'è dietro (pagine viste, computer): dove=primo schermo — dialogo «Welcome to our Archive…» con «pentagram.com» in testata e «AI-powered» dichiarato · prova: `riferimenti/pentagram-archive/foto/002-desktop-dialogo-iniziale.png` · origine: scheda.md, U2
- **A7** collegamento a una fonte che permette di verificare (pagine viste, computer): tipi=collegamento alla fonte originale — collegamento alla pagina del progetto originale; nessuna fonte per l'indicizzazione con IA · prova: `riferimenti/pentagram-archive/foto/006-desktop-elemento.png` · origine: scheda.md, U10
- **A8** come mostra il prodotto o il lavoro (pagina d'ingresso, computer): mezzi=strumento usabile nella pagina, testo d'esempio che si scrive da solo — la barra di ricerca è lo strumento; il testo «Show me geometric logos» si scrive da solo, una lettera ogni 0,3-0,5 s · prova: `riferimenti/pentagram-archive/foto/003-desktop-archivio-aperto.png` · origine: scheda.md, §15 punti 1 e 3
- **B5** indirizzo diretto a una sezione, a una scena o a uno stato (computer): forme=parametro ?, percorso / — /archive/results?q=…, /archive/results?color=…, /archive/item/<id>; ogni ricerca e ogni elemento ha un indirizzo con il campo già compilato · prova: `riferimenti/pentagram-archive/foto/004-desktop-risultati-red-posters.png` · origine: osservazioni.json
- **B6** che cosa resta dopo la ricarica (computer, ricarica di una pagina già scorsa): resta=ricerca — la ricarica di /archive/results?q= conserva la ricerca (provato con indirizzo diretto) · prova: `riferimenti/pentagram-archive/foto/004-desktop-risultati-red-posters.png` · origine: scheda.md, U3
- **B13** ricerca interna: quando risponde (computer): risponde=all'invio — percorso: scrivere, Invio, risultati, elemento; stato vuoto assente: ogni frase restituisce 25 immagini · prova: `riferimenti/pentagram-archive/foto/004-desktop-risultati-red-posters.png` · origine: scheda.md, U4; osservazioni.json «stato vuoto o errore della ricerca»
- **D3** risposta al passaggio del mouse (computer): cambia=didascalia sovrapposta, scala dell'immagine — l'immagine cresce da 234 a 246 px e in basso compare la didascalia, sovrapposta alle immagini sottostanti · prova: `riferimenti/pentagram-archive/foto/005-desktop-hover-risultato.png` · origine: scheda.md, §percorso punto 4
- corto subito, lungo a richiesta (computer 1440x900): corto=dialogo di benvenuto alla prima visita; lungo=testo lungo dietro About — il testo lungo è stato visto al telefono · prova: `riferimenti/pentagram-archive/foto/002-desktop-dialogo-iniziale.png` · origine: osservazioni.json, riportata com'era
- ingresso dei risultati (computer 1440x900): durata_visibile_ms=1534; meta_cambiamento_ms=450; nove_decimi_ms=951 · prova: `riferimenti/pentagram-archive/video/03-ricerca-logo.mp4` · origine: osservazioni.json, riportata com'era
- apertura di un elemento dai risultati (computer 1440x900): durata_visibile_ms=666; meta_cambiamento_ms=200 — il primo di tre tratti · prova: `riferimenti/pentagram-archive/video/04-apri-elemento.mp4` · origine: osservazioni.json, riportata com'era
- ricerca per colore (computer 1440x900): colori_per_elemento=5; nella_barra=pallino colorato · prova: `riferimenti/pentagram-archive/foto/008-desktop-palette-aperta.png` · origine: osservazioni.json, riportata com'era

**Assenze verificate (14)**

- **A6** limiti o interessi dichiarati nel testo della pagina (pagine viste, computer): U2: nessun limite dichiarato (solo «AI-powered») · prova: `riferimenti/pentagram-archive/scheda.md`
- **B7** indicatore di posizione o di avanzamento (home o pagine di navigazione, computer): nessun conteggio dei risultati né barra; solo «Loading» a fondo pagina · prova: `riferimenti/pentagram-archive/foto/010-desktop-fine-risultati.png`
- **D10** suono all'arrivo (computer): nessun elemento audio o video nel DOM · prova: `riferimenti/pentagram-archive/valori/u12-sorgente.json`
- **E1** classe del carattere dei titoli (computer 1440x900, primo schermo): non esistono titoli: il titolo «Archive» è di 16 px nello stesso carattere del testo · prova: `riferimenti/pentagram-archive/scheda.md`
- **F1** contenuto principale nell'HTML ricevuto dal server (sorgente, senza eseguire JavaScript): HTML quasi vuoto: 21 caratteri di testo; la pagina è inutilizzabile senza JavaScript · prova: `riferimenti/pentagram-archive/valori/u12-sorgente.json`
- **F3** immagine di anteprima Open Graph (og:image) (sorgente della home): nessun og:* nel sorgente: solo la description · prova: `riferimenti/pentagram-archive/valori/u12-sorgente.json`
- **F4** Twitter Card (sorgente della home): nessuna meta twitter nel sorgente · prova: `riferimenti/pentagram-archive/valori/u12-sorgente.json`
- **F5** indirizzo canonico (sorgente della home): nessun link nel sorgente (links: []) · prova: `riferimenti/pentagram-archive/valori/u12-sorgente.json`
- **F6** dati strutturati JSON-LD (sorgente della home): nessun JSON-LD · prova: `riferimenti/pentagram-archive/valori/u12-sorgente.json`
- **F8** istruzioni per assistenti e crawler IA nel robots.txt (origine del sito): il robots.txt è «User-agent: * Disallow:» (vuoto) · prova: `riferimenti/pentagram-archive/valori/u12-sorgente.json`
- **F10** llms.txt (origine del sito): 404 · prova: `riferimenti/pentagram-archive/valori/u12-sorgente.json`
- **G1** hreflang: voci per lingua (sorgente della home): nessun hreflang; una sola lingua · prova: `riferimenti/pentagram-archive/valori/u12-sorgente.json`
- **G3** selettore di lingua visibile (interfaccia, computer o telefono): nessun selettore negli snapshot salvati · prova: `riferimenti/pentagram-archive/valori/snapshot-001.txt`
- stato vuoto o errore della ricerca (computer 1440x900): una frase senza senso restituisce comunque 25 immagini · prova: `riferimenti/pentagram-archive/foto/011-desktop-ricerca-senza-senso.png`

**Non osservate (27 righe normalizzate su 62):** A9, A10, A11, B1, B2, B4, B8, B9, B10, B11, C1, C2, C3, C4, B14, D1, D2, D4, D5, D6, D7, D8, D9, E3, G4, G5, F11

### Pixis

13. Best Responsive/Adaptive Design for Mobile, Webby Winner, https://pixis.ai/

**Peculiarità (8)**

- **A8** come mostra il prodotto o il lavoro (pagina d'ingresso, computer): mezzi=introduzione che scrive e corregge, video dei casi in finestra — finta casella di testo che sostituisce due parole con il nome del prodotto; video dei casi in una finestra sovrapposta (YouTube nocookie) · prova: `riferimenti/pixis/video/d-intro-primo-accesso.mp4` · origine: osservazioni.json
- **B9** testata che resta in vista scorrendo (computer): forma=testata trasparente fissa — altezza 91 px, position fixed, sfondo trasparente, cinque voci · prova: `riferimenti/pixis/foto/d-02-hero-dopo-intro.png` · origine: osservazioni.json
- **D1** comportamento visibile all'apertura del pannello di navigazione (computer): comportamento=dissolvenza — sfuma; il cambio avviene attorno ai 200 ms · prova: `riferimenti/pixis/movimento-d-menu.txt` · origine: osservazioni.json (comportamento «sfuma»)
- **D3** risposta al passaggio del mouse (computer): cambia=cursore personalizzato — cursore cerchio scuro con «Explore» sulle schede prodotto; elementi di interfaccia animati compaiono nella scheda · prova: `riferimenti/pixis/foto/d-05-card-adroom-hover.png` · origine: osservazioni.json
- **D5** movimento guidato dallo scorrimento (computer): meccanismi=fissaggio con scorrimento, posizione legata allo scorrimento — una frase di 2892 px attraversa lo schermo mentre si scorrono circa 1500 px; è bidirezionale (a 1650 px il titolo sta a −2352 px scendendo e −2380 salendo); nessun GSAP, Lenis o ScrollTrigger · prova: `riferimenti/pixis/video/d-scroll-pagina.mp4` · origine: osservazioni.json
- **F6** dati strutturati JSON-LD (sorgente della home): blocchi=4 — quattro blocchi; tipi non registrati · prova: `riferimenti/pixis/scheda.md` · origine: scheda.md, U12
- **F8** istruzioni per assistenti e crawler IA nel robots.txt (origine del sito): forma=regole per crawler specifici — commento «Maximum AI visibility (GEO)» e blocchi per crawler specifici · prova: `riferimenti/pixis/scheda.md` · origine: scheda.md, U12
- caratteri (telefono primo schermo): titoli=PP-Agrandir; testo=GT-America; titolo_px=40; spaziatura_titolo=0.4px · prova: `riferimenti/pixis/valori/m-hero-valori.json` · origine: osservazioni.json, riportata com'era

**Assenze verificate (11)**

- **A5** dichiarazione in parole di chi c'è dietro (pagine viste, computer): U2: logo e nome in testata; autore non dichiarato come agenzia; partner Meta e Google nel piè di pagina · prova: `riferimenti/pixis/scheda.md`
- **A6** limiti o interessi dichiarati nel testo della pagina (pagine viste, computer): U2: nessuno dichiarato in home · prova: `riferimenti/pixis/scheda.md`
- **A7** collegamento a una fonte che permette di verificare (pagine viste, computer): U10: marchi dei clienti, percentuali nei titoli dei casi, video; nessuna fonte dei numeri in home · prova: `riferimenti/pixis/scheda.md`
- **A11** la schermata iniziale ricompare alla ricarica (computer, ricarica o nuovo arrivo nella stessa sessione): l'introduzione non ritorna: il salto è memorizzato nel cookie introSeen · prova: `riferimenti/pixis/video/d-intro-primo-accesso.mp4`
- **B2** chiusura con Esc di un pannello aperto sopra la pagina (computer): la finestra con il video dei casi non si è chiusa con Esc nel tentativo unico (il fuoco non è verificato); si chiude con il pulsante tondo · prova: `riferimenti/pixis/foto/d-10-video-play.png`
- **B7** indicatore di posizione o di avanzamento (home o pagine di navigazione, computer): nessuna barra o capitoli osservati scorrendo l'intera pagina · prova: `riferimenti/pixis/video/d-scroll-pagina.mp4`
- **D6** scorrimento della pagina smorzato da una libreria o da CSS (computer): gsap, lenis e ScrollTrigger assenti nel runtime · prova: `riferimenti/pixis/movimento.md`
- **D8** prefers-reduced-motion: effetto sulla pagina (computer, emulazione): con la preferenza 15 animazioni restano in esecuzione e la scena non cambia · prova: `riferimenti/pixis/foto/d-08-movimento-ridotto-1900.png`
- **D9** regole prefers-reduced-motion nei fogli di stile leggibili (CSS leggibile): nessuna regola @media nei fogli leggibili · prova: `riferimenti/pixis/foto/d-08-movimento-ridotto-1900.png`
- **G1** hreflang: voci per lingua (sorgente della home): nessun hreflang · prova: `riferimenti/pixis/scheda.md`
- **G3** selettore di lingua visibile (interfaccia, computer o telefono): nessun selettore visto nella testata né nello snapshot completo del telefono · prova: `riferimenti/pixis/valori/m-snapshot-home.txt`

**Non osservate (22 righe normalizzate su 62):** A9, A10, B4, B5, B6, B8, B10, B13, C1, C2, C3, C5, B14, B15, D4, D7, D10, E3, F10, G4, G5, F11

### The Renaissance Edition (Shopify)

12. Best Visual Design - Aesthetic, People's Voice, https://www.shopify.com/editions/winter2026

**Peculiarità (9)**

- **A7** collegamento a una fonte che permette di verificare (pagine viste, computer): tipi=documentazione — U10: collegamenti ai documenti («Read help doc»); nessun numero verificabile · prova: `riferimenti/shopify-renaissance/foto/d-02-sidekick.png` · origine: scheda.md, U10
- **A8** come mostra il prodotto o il lavoro (pagina d'ingresso, computer): mezzi=illustrazione per capitolo, ricerca per edizione — un dipinto per capitolo con oggetti contemporanei; ricerca con risultati raggruppati per edizione; 12 video nel sorgente non visti · prova: `riferimenti/shopify-renaissance/foto/d-02-sidekick.png` · origine: osservazioni.json
- **A10** data o versione del contenuto in vista (pagine di documentazione o di novità, computer): forma=selettore di edizione — tendina delle edizioni e ricerca raggruppata per edizione · prova: `riferimenti/shopify-renaissance/foto/d-05-editions-menu-aperto.png` · origine: osservazioni.json
- **B7** indicatore di posizione o di avanzamento (home o pagine di navigazione, computer): forma=indice con voce corrente — dodici voci con numeri romani in basso a sinistra; voce corrente nera con riga a puntini, le altre grigie · prova: `riferimenti/shopify-renaissance/foto/d-02-sidekick.png` · origine: osservazioni.json
- **B10** collegamento per saltare al contenuto (computer, tastiera): esiste=true — «Skip to main content» in cima [S: stima da snapshot]; la posizione nell'ordine del Tab non è registrata · prova: `riferimenti/shopify-renaissance/fonte/a11y-arrivo.txt` · origine: scheda.md, §accessibilità
- **D5** movimento guidato dallo scorrimento (computer): meccanismi=cambio di sfondo per sezione — lo sfondo passa da dipinto scuro a tavola chiara scorrendo e i colori del testo dell'interfaccia si invertono; Lenis; pagina di 53530 px · prova: `riferimenti/shopify-renaissance/foto/d-02-sidekick.png` · origine: scheda.md, §15 punto 4; fonte/sorgente-head.json
- **G1** hreflang: voci per lingua (sorgente della home): voci_hreflang=12; x_default=false — en, en-AU, en-CA, en-IE, en-NZ, en-GB, de, es, fr-CA, fr, it, ja-JP, ciascuna con un percorso (/de/, /fr/, /jp/…) · prova: `riferimenti/shopify-renaissance/fonte/sorgente-head.json` · origine: osservazioni.json
- **F11** ripiego con contenuto leggibile quando manca WebGL (computer, senza WebGL (prima visita)): esito=funziona senza la scena — la pagina funziona anche senza WebGL: l'unico canvas (300x150) è decorativo e a opacità 0 · prova: `riferimenti/shopify-renaissance/scheda.md` · origine: scheda.md, §accesso e U8
- fondo dei capitoli chiari (computer): colori=#dcdcd0, #f7f7ee; testo=#292919; testo_secondario=#909083 · prova: `riferimenti/shopify-renaissance/valori/d-developer-y45700-valori.json` · origine: osservazioni.json, riportata com'era

**Assenze verificate (6)**

- **A5** dichiarazione in parole di chi c'è dietro (pagine viste, computer): U2: marchio «Shopify Editions» in testata e «© Shopify Inc» in basso a sinistra, senza una frase di dichiarazione · prova: `riferimenti/shopify-renaissance/foto/d-01-arrivo.png`
- **A6** limiti o interessi dichiarati nel testo della pagina (pagine viste, computer): U2: non dichiara limiti · prova: `riferimenti/shopify-renaissance/scheda.md`
- **D8** prefers-reduced-motion: effetto sulla pagina (computer, emulazione): lo scorrimento a un'àncora dura 947 ms contro 949: il sito non riduce lo scorrimento · prova: `riferimenti/shopify-renaissance/mov/d-03-indice-ridotto/misure.json`
- **D9** regole prefers-reduced-motion nei fogli di stile leggibili (CSS leggibile): nessuna regola prefers-reduced-motion nei fogli accessibili (conteggio 0) · prova: `riferimenti/shopify-renaissance/fonte/sorgente-head.json`
- **F3** immagine di anteprima Open Graph (og:image) (sorgente della home): og:image e og:url assenti; presente twitter:image (share.png) · prova: `riferimenti/shopify-renaissance/fonte/sorgente-head.json`
- **F6** dati strutturati JSON-LD (sorgente della home): nessun JSON-LD · prova: `riferimenti/shopify-renaissance/fonte/sorgente-head.json`

**Non osservate (21 righe normalizzate su 62):** A3, A9, A11, B4, B8, B9, B13, C1, C2, C3, C4, B14, D3, D4, D10, E3, F1, F8, G3, G4, G5

### Suno Studio

14. Best Use of AI, Webby Winner, https://suno.com/studio

**Peculiarità (12)**

- **A6** limiti o interessi dichiarati nel testo della pagina (pagine viste, computer): temi=condizioni d'uso — U2: limiti nelle FAQ (download, abbonamento) · prova: `riferimenti/suno-studio/foto/d-06-faq-aperta.png` · origine: scheda.md, U2
- **A7** collegamento a una fonte che permette di verificare (pagine viste, computer): tipi=documentazione, note di rilascio — U10: collegamento alla guida di assistenza e note di rilascio nel piè di pagina; copertine vere con ascolti · prova: `riferimenti/suno-studio/scheda.md` · origine: scheda.md, U10
- **A8** come mostra il prodotto o il lavoro (pagina d'ingresso, computer): mezzi=brani che suonano al clic, video muti in loop — nove video muti in loop che partono se visibili; copertine di brani di utenti che suonano al clic sulla stessa pagina · prova: `riferimenti/suno-studio/video/d-scroll-pagina.mp4` · origine: osservazioni.json
- **A10** data o versione del contenuto in vista (pagine di documentazione o di novità, computer): forma=note di rilascio nel piè di pagina — U10: note di rilascio fra le diciassette voci del piè di pagina · prova: `riferimenti/suno-studio/scheda.md` · origine: scheda.md, U9 e U10
- **B9** testata che resta in vista scorrendo (computer): forma=testata fissa con sfondo sfocato — testata fissa con sfocatura dello sfondo sotto, due tendine, due collegamenti, due pulsanti · prova: `riferimenti/suno-studio/foto/d-01-primo-schermo.png` · origine: scheda.md, §6 e U3
- **C3** elenco apribile nel contenuto (computer): apertura=taglio; chiusura=animata — elemento details: apertura a taglio, chiusura (con Invio) di 366 ms visibili · prova: `riferimenti/suno-studio/movimento-d-faq.txt` · origine: osservazioni.json
- **D3** risposta al passaggio del mouse (computer): cambia=colore dei pulsanti, etichetta sulla copertina, scala dei pulsanti — pulsanti a pillola con cambio di colore e di scala in 150 ms; sulle copertine compaiono «Remix» e il conteggio degli ascolti · prova: `riferimenti/suno-studio/foto/d-07-brani-riproduzione.png` · origine: scheda.md, §5 e §10
- **D8** prefers-reduced-motion: effetto sulla pagina (computer, emulazione): cambia=animazioni in corso a zero, video fermi — video fermi e 0 animazioni in corso, pur senza regole CSS: il comportamento è gestito da script · prova: `riferimenti/suno-studio/foto/d-08-movimento-ridotto.png` · origine: osservazioni.json
- **F6** dati strutturati JSON-LD (sorgente della home): blocchi=2 — due blocchi; tipi non registrati · prova: `riferimenti/suno-studio/scheda.md` · origine: scheda.md, U12
- **G1** hreflang: voci per lingua (sorgente della home): voci_hreflang=29; x_default=true — 29 lingue più x-default; un indirizzo per lingua (/es/studio-welcome, /fr/…); og:locale en_US · prova: `riferimenti/suno-studio/scheda.md` · origine: osservazioni.json
- **G3** selettore di lingua visibile (interfaccia, computer o telefono): dove=banner dei cookie, piè di pagina — il banner elenca sei lingue; il piè di pagina ha un selettore «English» (non aperto) · prova: `riferimenti/suno-studio/foto/d-02-lingue-selettore-cookie.png` · origine: osservazioni.json «lingue»; scheda.md U11
- caratteri (telefono primo schermo): titoli=Editorial New; testo=Neue Montreal; titolo_px=48, 40 · prova: `riferimenti/suno-studio/valori/m-hero-valori.json` · origine: osservazioni.json, riportata com'era

**Assenze verificate (4)**

- **A5** dichiarazione in parole di chi c'è dietro (pagine viste, computer): U2: la testata ha solo il logo; nella pagina solo «© 2026 Suno, Inc.» in fondo · prova: `riferimenti/suno-studio/foto/d-01-primo-schermo.png`
- **B7** indicatore di posizione o di avanzamento (home o pagine di navigazione, computer): nessuna barra né capitoli scorrendo l'intera pagina · prova: `riferimenti/suno-studio/video/d-scroll-pagina.mp4`
- **D9** regole prefers-reduced-motion nei fogli di stile leggibili (CSS leggibile): nessuna regola CSS (conteggio 0): il comportamento con la preferenza è gestito da script · prova: `riferimenti/suno-studio/valori/d-hero-valori.json`
- **D10** suono all'arrivo (computer): nessun suono all'arrivo: i video sono muti e i brani partono al clic; registrazione di controllo silenziosa · prova: `riferimenti/suno-studio/video/d-suono-traccia.wav`

**Non osservate (20 righe normalizzate su 62):** A3, A9, A11, B5, B8, B10, B13, C1, C2, B14, B15, D4, D6, D7, E3, F8, G2, G4, G5, F11

### Tailscale

15. Developer Tools & APIs, People's Voice Winner, https://tailscale.com/

**Peculiarità (13)**

- **A6** limiti o interessi dichiarati nel testo della pagina (pagine viste, computer): temi=rischio del comando di installazione — la documentazione spiega il rischio di `curl | sh` e offre l'alternativa; in home i limiti non sono dichiarati · prova: `riferimenti/tailscale/foto/d-07-docs-install-linux.png` · origine: scheda.md, §15 punto 1 e U2
- **A7** collegamento a una fonte che permette di verificare (pagine viste, computer): tipi=codice sorgente, data di validazione, documentazione — codice dello script e «View script source», repository del client su GitHub nel piè di pagina, «Last validated: Jan 5, 2026» nelle docs · prova: `riferimenti/tailscale/foto/d-05-download.png` · origine: scheda.md, U10
- **A8** come mostra il prodotto o il lavoro (pagina d'ingresso, computer): mezzi=comando di installazione copiabile, immagini di schermate — le schermate di prodotto sono immagini; la pagina Download mostra un comando solo con tasto copia, riconoscimento del sistema e collegamento al sorgente · prova: `riferimenti/tailscale/foto/d-05-download.png` · origine: osservazioni.json
- **A10** data o versione del contenuto in vista (pagine di documentazione o di novità, computer): forma=data di validazione — «Last validated: Jan 5, 2026» nella pagina di installazione per Linux; nessuna versione del client in home · prova: `riferimenti/tailscale/foto/d-07-docs-install-linux.png` · origine: scheda.md, U10
- **B3** apertura del menu (telefono 390x844): forma=pannello sotto la testata con velo — il pannello compare sotto la testata, la fascia di annuncio scende, scrim sul resto; il pulsante diventa X · prova: `riferimenti/tailscale/foto/m-03-menu-aperto.png` · origine: osservazioni.json
- **C1** conferma della copia di un comando o di un codice (computer): conferma=icona che diventa spunta — dopo il clic l'icona copia diventa spunta nello stesso punto; entro 2,5 s torna a «copy»; tempo dello scambio non misurato · prova: `riferimenti/tailscale/foto/d-06-copia-dopo-clic.png` · origine: movimento.md TS-M7; osservazioni.json «installazione da riga di comando»
- **C5** consenso ai cookie: rifiuto e peso dei pulsanti (computer, primo schermo): rifiuto_al_primo_livello=true — tre pulsanti (Reject All, Customize Settings, Accept All), fuoco iniziale su «Reject All», modale che blocca lo scorrimento; peso visivo non registrato · prova: `riferimenti/tailscale/foto/d-01-primo-schermo.png` · origine: osservazioni.json
- **B15** chiusura rispetto all'apertura (durata visibile) (menu del telefono 390x844): chiusura=più lunga — chiusura con il pulsante 338 ms contro 233 ms · prova: `riferimenti/tailscale/movimento-m-menu-apri-chiudi.txt` · origine: osservazioni.json
- **D6** scorrimento della pagina smorzato da una libreria o da CSS (computer): meccanismo=scroll-behavior: smooth — html ha scroll-behavior: smooth: uno scrollTo da 4782 a 640 px è durato 600 ms · prova: `riferimenti/tailscale/movimento.md` · origine: movimento.md TS-M8
- **E3** corpo e colonna del testo di lettura lunga (articolo o documentazione, computer): corpo_px=16 — pagina «Install Tailscale on Linux»: Inter 16 px, indice a sinistra, «On this page» (12 voci) a destra; blocchi di codice in SF Mono · prova: `riferimenti/tailscale/valori/d-docs-valori.json` · origine: valori e scheda.md §U5
- colore del fondo (computer pagina download): fondo=#082429; quota_fondo=0.727; riquadri=#0d4b3b · prova: `riferimenti/tailscale/valori/d-download-valori.json` · origine: osservazioni.json, riportata com'era
- cambio della scheda prodotto (computer clic): durata_visibile_ms=150; meta_ms=83; nove_decimi_ms=116; colore_per_prodotto=true · prova: `riferimenti/tailscale/movimento-d-schede.txt` · origine: osservazioni.json, riportata com'era
- documentazione per modelli (computer docs): copia_markdown=true; vedi_markdown=true; chiedi_ai=true; llms_txt=true · prova: `riferimenti/tailscale/foto/d-07-docs-install-linux.png` · origine: osservazioni.json, riportata com'era

**Assenze verificate (10)**

- **A3** schermata a sé prima del contenuto (computer, arrivo): nessuna schermata a sé: nel primo schermo nulla si muove salvo il banner di consenso e lo scrim, circa 3 s dopo il caricamento · prova: `riferimenti/tailscale/movimento.md`
- **A5** dichiarazione in parole di chi c'è dietro (pagine viste, computer): U2: logo e nome; nel banner «Powered by Ketch»; nel piè di pagina il marchio WireGuard di terzi; nessuna frase su chi c'è dietro in home · prova: `riferimenti/tailscale/foto/d-01-primo-schermo.png`
- **B4** chiusura con Esc del menu (telefono 390x844): nel tentativo registrato Esc ha cambiato solo il pulsante (40x40 px, 100 ms) e non ha chiuso il pannello; si chiude con il pulsante · prova: `riferimenti/tailscale/movimento.md`
- **B7** indicatore di posizione o di avanzamento (home o pagine di navigazione, computer): nessuna barra né capitoli scorrendo la home · prova: `riferimenti/tailscale/video/d-scroll-pagina.mp4`
- **D8** prefers-reduced-motion: effetto sulla pagina (computer, emulazione): la striscia dei marchi (150 s) resta in corso: 1 animazione in esecuzione con la preferenza · prova: `riferimenti/tailscale/valori/d-hero-valori.json`
- **D9** regole prefers-reduced-motion nei fogli di stile leggibili (CSS leggibile): nessuna regola @media (prefers-reduced-motion) nei fogli leggibili · prova: `riferimenti/tailscale/valori/d-hero-valori.json`
- **D10** suono all'arrivo (computer): nessun elemento audio o video nella home e nelle pagine viste · prova: `riferimenti/tailscale/video/d-scroll-pagina.mp4`
- **F6** dati strutturati JSON-LD (sorgente della home): nessun JSON-LD nel sorgente della home · prova: `riferimenti/tailscale/scheda.md`
- **G1** hreflang: voci per lingua (sorgente della home): nessun hreflang · prova: `riferimenti/tailscale/scheda.md`
- **G3** selettore di lingua visibile (interfaccia, computer o telefono): nessun selettore visto negli snapshot della home · prova: `riferimenti/tailscale/valori/d-snapshot-home.txt`

**Non osservate (17 righe normalizzate su 62):** A9, A11, B6, B8, B9, B10, B11, B13, C3, C4, B14, D3, D5, F8, G4, G5, F11

### The Spark

8. Best Use of Animation or Motion Graphics, People's Voice, https://spark.thedigitalpanda.com/

**Peculiarità (11)**

- **A5** dichiarazione in parole di chi c'è dietro (pagine viste, computer): dove=ingresso — targa «PROPERTY OF: TDP CORPORTATION» con link all'agenzia · prova: `riferimenti/the-spark/foto/001-desktop-arrivo-dopo-5s.png` · origine: osservazioni.json
- **A6** limiti o interessi dichiarati nel testo della pagina (pagine viste, computer): temi=requisiti del dispositivo — avvertenza di ingresso su tre righe: dispositivo e cuffie; sotto le dimensioni del telefono il messaggio «Oh snap» esclude · prova: `riferimenti/the-spark/foto/001-desktop-arrivo-dopo-5s.png` · origine: osservazioni.json
- **B7** indicatore di posizione o di avanzamento (home o pagine di navigazione, computer): forma=numero di capitolo e righello — numero di capitolo in alto a sinistra e righello con indicatore (4500 ms, lineare, in continuo) · prova: `riferimenti/the-spark/foto/003-desktop-dopo-tasti.png` · origine: osservazioni.json
- **D4** movimento continuo a riposo (computer, senza toccare nulla): forme=grana, righello con indicatore — grana (200 ms, ease) e righello con indicatore (4500 ms, lineare) in movimento continuo · prova: `riferimenti/the-spark/valori/desktop-capitolo-01-hud.json` · origine: osservazioni.json
- **D5** movimento guidato dallo scorrimento (computer): meccanismi=posizione legata allo scorrimento, scorrimento in un contenitore interno — sei scene dipinte con camera 3D scorrendo div.scroll-container (la finestra ha overflow hidden); capitolo 1 a 2604 px, capitolo 6 a 5058 px; rotellina vera non provata [contesto: larghezza_px=1024] · prova: `riferimenti/the-spark/foto/w04-1024-scroll-1000.png` · origine: osservazioni.json
- **E2** classe del carattere del testo corrente (computer 1440x900): classe=monospazio — VT323 anche per il testo, 13 px nel cruscotto; dalla scena 5 il testo corrente passa a PP Mori (sans) a 9-20 px · prova: `riferimenti/the-spark/valori/desktop-capitolo-01-hud.json` · origine: scheda.md §tipografia
- gesto di avvio tieni premuto (computer, gesto sintetico di 4 s): pressione_ms=4000; durata_visibile_ms=4241; meta_ms=2334; nove_decimi_ms=3869; gesto_sintetico=true — dopo il rilascio compare il capitolo 01; una pressione vera non è provata (seconda visita: la pressione, sintetica, serve a ogni capitolo, con testo diverso) · prova: `riferimenti/the-spark/foto/002-desktop-dopo-tieni-premuto-sintetico.png` · origine: osservazioni.json, riportata com'era
- comando di avanzamento a pressione per ogni capitolo (computer, gesto sintetico di 9-10 s): comandi=START THE JOURNEY, CONTINUE, RUN AWAY, ESCAPE, FIGHT, SAY GOODBYE, RESTART THE EXPERIENCE; compare_a_fine_corsa=true — il testo del comando segue il racconto; compare solo a fine dello scorrimento di quel capitolo · prova: `riferimenti/the-spark/foto/w08-1024-fine-capitolo1-bottone.png` · origine: osservazioni.json, riportata com'era
- cambio del linguaggio dell'interfaccia a metà racconto (computer, passaggio capitolo 4 → 5): carattere_prima=VT323; carattere_dopo=PP Eiko; interruttore_dopo=pillola tonda; tema_prima=notte; tema_dopo=giorno — alla scena 5 il linguaggio da terminale (riquadri a spigoli vivi, croci) cede a un serif editoriale, a un reticolo circolare e a una luce diurna · prova: `riferimenti/the-spark/foto/w15-1024-capitolo-4-fine.png` · origine: osservazioni.json, riportata com'era
- didascalie a riquadri bianchi (computer, capitoli 01-04): carattere=VT323; righe_per_didascalia=3-4; testo=nero su bianco — la voce narrante sta in basso a sinistra, a righe spezzate, con un elenco di stato sopra · prova: `riferimenti/the-spark/foto/w04-1024-scroll-1000.png` · origine: osservazioni.json, riportata com'era
- carico della scena (computer, software): fps_1440=2.5; fps_1024=3.1; soglia_larghezza_per_caricare_scena_px=1024 — ⚠ LENTO: sotto i 10 fps; la scena si carica solo se la finestra è larga almeno 1024 px all'avvio (letto nel sorgente) · prova: `riferimenti/the-spark/foto/w01-desktop-ingresso.png` · origine: osservazioni.json, riportata com'era

**Assenze verificate (13)**

- **A7** collegamento a una fonte che permette di verificare (pagine viste, computer): U10: nessuna (non serve al genere) · prova: `riferimenti/the-spark/scheda.md`
- **B1** apertura del menu o del pannello di navigazione (computer): nessuna navigazione: l'interfaccia ha il gesto di avvio e l'interruttore del suono · prova: `riferimenti/the-spark/foto/001-desktop-arrivo-dopo-5s.png`
- **B12** uso al telefono in verticale (telefono 390x844): messaggio «Oh snap» con invito a un schermo più grande; nessun ripiego con il contenuto · prova: `riferimenti/the-spark/foto/005-telefono-arrivo.png`
- **B14** scorrimento della pagina con i tasti (computer, freccia giù o PageDown): PageDown e ArrowDown non cambiano lo schermo né scrollY (nemmeno con WebGL: scorre un div interno e il racconto non risponde ai tasti) · prova: `riferimenti/the-spark/video/03-scorrimento-tastiera-desktop.mp4`
- **F1** contenuto principale nell'HTML ricevuto dal server (sorgente, senza eseguire JavaScript): l'ingresso è nel DOM, il racconto no; senza WebGL parte ma non avanza · prova: `riferimenti/the-spark/valori/sorgente-u12.txt`
- **F5** indirizzo canonico (sorgente della home): nessun canonical · prova: `riferimenti/the-spark/valori/sorgente-u12.txt`
- **F6** dati strutturati JSON-LD (sorgente della home): nessun JSON-LD · prova: `riferimenti/the-spark/valori/sorgente-u12.txt`
- **F9** sitemap.xml (origine del sito): 404 · prova: `riferimenti/the-spark/valori/sorgente-u12.txt`
- **F10** llms.txt (origine del sito): 404 · prova: `riferimenti/the-spark/valori/sorgente-u12.txt`
- **G1** hreflang: voci per lingua (sorgente della home): nessun hreflang · prova: `riferimenti/the-spark/valori/sorgente-u12.txt`
- **G2** attributo lang dell'html (sorgente della home): lang vuoto · prova: `riferimenti/the-spark/valori/sorgente-u12.txt`
- **G3** selettore di lingua visibile (interfaccia, computer o telefono): nessun selettore visto · prova: `riferimenti/the-spark/valori/snapshot-arrivo.txt`
- **F11** ripiego con contenuto leggibile quando manca WebGL (computer, senza WebGL (prima visita)): senza WebGL l'ingresso parte ma il racconto non avanza · prova: `riferimenti/the-spark/scheda.md`

**Non osservate (33 righe normalizzate su 62):** A8, A9, A10, A11, B2, B3, B4, B5, B6, B8, B9, B10, B11, B13, C1, C2, C3, C4, C5, C6, B15, D1, D2, D3, D6, D7, D8, D9, D10, E3, F8, G4, G5

### The Wildlife Society

4. Best User Experience, People's Voice, https://wildlife.org/

**Peculiarità (7)**

- **A9** presentazione di numeri e dati (pagine viste, computer): forma=contatori che salgono — quattro cifre in ciano che salgono in 2100 ms con andamento lineare; con movimento ridotto compare il valore finale · prova: `riferimenti/wildlife-society/video/07-contatori-desktop.mp4` · origine: osservazioni.json
- **B9** testata che resta in vista scorrendo (computer): forma=barra che cambia fondo con la sezione — barra fissa a cinque voci; il fondo passa da bianco a verde con la sezione · prova: `riferimenti/wildlife-society/foto/001-desktop-arrivo.png` · origine: scheda.md, §5 e U3
- **B10** collegamento per saltare al contenuto (computer, tastiera): esiste=true; primo_nel_tab=false — «Skip to content» esiste, ma il primo Tab entra nel banner dei cookie · prova: `riferimenti/wildlife-society/valori/snapshot-001.txt` · origine: osservazioni.json
- **D3** risposta al passaggio del mouse (computer): cambia=colore del testo, sottolineatura — la voce di navigazione sotto il mouse diventa ciano e sottolineata · prova: `riferimenti/wildlife-society/foto/002-desktop-menu-hover.png` · origine: scheda.md, §10 (stati dei comandi)
- **D8** prefers-reduced-motion: effetto sulla pagina (computer, emulazione): cambia=contatori al valore finale — i contatori mostrano subito il valore finale; le scene a scorrimento e l'arrivo non sono stati verificati · prova: `riferimenti/wildlife-society/video/07-contatori-desktop.mp4` · origine: osservazioni.json
- **G2** attributo lang dell'html (sorgente della home): lang=en-US · prova: `riferimenti/wildlife-society/valori/u12-sorgente.json` · origine: letto dalle evidenze citate (valori, foto, sorgente o filmati), senza una osservazione corrispondente in osservazioni.json
- apertura del pannello d'azione (computer 1440x900): durata_visibile_ms=299; meta_cambiamento_ms=133; nove_decimi_ms=233; direzione=da destra · prova: `riferimenti/wildlife-society/video/05-donate-pannello.mp4` · origine: osservazioni.json, riportata com'era

**Assenze verificate (14)**

- **A2** azione principale nel primo schermo (computer 1440x900, primo schermo): nessun pulsante nell'eroe: l'azione è nella barra di navigazione e nella linguetta Donate · prova: `riferimenti/wildlife-society/foto/001-desktop-arrivo.png`
- **A3** schermata a sé prima del contenuto (computer, arrivo): nessuna schermata di attesa: i blocchi del titolo compaiono in 1499 ms · prova: `riferimenti/wildlife-society/video/m-01-arrivo/misure.json`
- **A6** limiti o interessi dichiarati nel testo della pagina (pagine viste, computer): U2: limiti nessuno · prova: `riferimenti/wildlife-society/scheda.md`
- **A7** collegamento a una fonte che permette di verificare (pagine viste, computer): U10: quattro cifre, «since 1936» e una citazione; nessuna fonte per le cifre · prova: `riferimenti/wildlife-society/scheda.md`
- **B2** chiusura con Esc di un pannello aperto sopra la pagina (computer): Esc non chiude il mega menu: nessun cambiamento in 8 s dopo Esc, il menu resta visibile a 650 px; si chiude con la × · prova: `riferimenti/wildlife-society/video/04-menu-chiusura-esc-desktop.mp4`
- **B7** indicatore di posizione o di avanzamento (home o pagine di navigazione, computer): nessuna barra né voce della navigazione che indichi la sezione · prova: `riferimenti/wildlife-society/video/foglio-02.jpg`
- **B11** contorno di fuoco visibile da tastiera (computer): outline none e nessun cambiamento visibile sul link News focalizzato · prova: `riferimenti/wildlife-society/foto/006-desktop-tab-focus-nav.png`
- **D10** suono all'arrivo (computer): due video muti in loop nel DOM; nessun audio · prova: `riferimenti/wildlife-society/valori/u12-sorgente.json`
- **F2b** meta description (sorgente della home): nessuna meta description; il title è «Home - The Wildlife Society» · prova: `riferimenti/wildlife-society/valori/u12-sorgente.json`
- **F8** istruzioni per assistenti e crawler IA nel robots.txt (origine del sito): solo Disallow /wp-admin/, Crawl-delay 10 e indirizzo della sitemap · prova: `riferimenti/wildlife-society/valori/u12-sorgente.json`
- **F10** llms.txt (origine del sito): 404 · prova: `riferimenti/wildlife-society/valori/u12-sorgente.json`
- **G1** hreflang: voci per lingua (sorgente della home): nessun hreflang; una sola lingua (en-US) · prova: `riferimenti/wildlife-society/valori/u12-sorgente.json`
- **G3** selettore di lingua visibile (interfaccia, computer o telefono): nessun selettore negli snapshot della home · prova: `riferimenti/wildlife-society/valori/snapshot-001.txt`
- focus portato dentro il pannello all'apertura (computer 1440x900): activeElement resta BODY · prova: `riferimenti/wildlife-society/video/05-donate-pannello.mp4`

**Non osservate (23 righe normalizzate su 62):** A8, A10, A11, B4, B5, B6, B8, B13, C1, C2, C3, C4, B14, B15, D4, D6, D7, D9, E3, F3, G4, G5, F11

## Sottogruppi (dettaglio)

Calcolati con lo stesso strumento sul solo sottogruppo, solo sulle righe normalizzate. «Comune» qui vuol dire uguale in tutti i siti del sottogruppo.

### SG1: prodotti software e strumenti per sviluppatori (Tailscale, AWS Builder Center, Suno Studio, Pixis)

Compiti T1, T3, T4, T5, T6. Criterio: indicati da design/campione.md e categorie.md §6 come i più vicini ai compiti di prodotto: installazione da riga di comando (Tailscale), documentazione e percorsi per sviluppatori (AWS Builder Center), prodotto AI con pagina di prodotto (Suno Studio), pagina di un prodotto software (Pixis).

- **Uguali in tutto il sottogruppo:** A1 che cosa si capisce dal primo schermo = dice_cosa_e=sì; B12 uso al telefono in verticale = esito=si apre; E2 classe del carattere del testo corrente = classe=sans; F2 <title> della pagina = title=true; F2b meta description = meta_description=true; F3 immagine di anteprima Open Graph (og:image) = og_image=true; F4 Twitter Card = card=summary_large_image; F5 indirizzo canonico = canonical=true; F7 robots.txt = stato_http=200
- **Presenti in tutti, con varianti:** A2 azione principale nel primo schermo: posizioni=nel corpo (AWS Builder Center), posizioni=in testata (Pixis), posizioni=in testata, nel corpo (Suno Studio, Tailscale); A4 tono del fondo del primo schermo: tono=chiaro (AWS Builder Center, Pixis, Tailscale), tono=scuro (Suno Studio); A8 come mostra il prodotto o il lavoro: mezzi=blocchi di codice reali, ricerca che risponde mentre si digita (AWS Builder Center), mezzi=introduzione che scrive e corregge, video dei casi in finestra (Pixis), mezzi=brani che suonano al clic, video muti in loop (Suno Studio), mezzi=comando di installazione copiabile, immagini di schermate (Tailscale); B3 apertura del menu: forma=pannello laterale (AWS Builder Center), forma=pannello quasi a tutto schermo (Pixis), forma=tela intera (Suno Studio), forma=pannello sotto la testata con velo (Tailscale); C6 forma dei comandi principali: forma=angoli vivi (AWS Builder Center), forma=pillola (Pixis, Suno Studio), forma=angoli arrotondati (Tailscale); E1 classe del carattere dei titoli: classe=monospazio (AWS Builder Center), classe=sans (Pixis, Tailscale), classe=serif (Suno Studio)
- **Assenza verificata in tutto il sottogruppo:** B7 indicatore di posizione o di avanzamento
- **Non osservate da nessun sito del sottogruppo:** A9 presentazione di numeri e dati; B10 collegamento per saltare al contenuto; B14 scorrimento della pagina con i tasti; G4 tenuta dell'impaginazione con testi più lunghi e altri alfabeti; G5 cambio di lingua: che cosa resta della posizione; F11 ripiego con contenuto leggibile quando manca WebGL

### SG2: pagine di lettura lunga misurate (Lonely Planet, Chronically Online, AWS Builder Center, Tailscale)

Compiti T2, T9. Criterio: sono i quattro siti con una pagina di testo lungo misurata (riga E3); due sono editoriali (categoria Best Writing), due tecnici (articolo con codice, documentazione).

- **Uguali in tutto il sottogruppo:** B12 uso al telefono in verticale = esito=si apre; E2 classe del carattere del testo corrente = classe=sans; F2 <title> della pagina = title=true; F2b meta description = meta_description=true; F3 immagine di anteprima Open Graph (og:image) = og_image=true; F4 Twitter Card = card=summary_large_image; F5 indirizzo canonico = canonical=true; F7 robots.txt = stato_http=200
- **Presenti in tutti, con varianti:** A1 che cosa si capisce dal primo schermo: dice_cosa_e=sì (AWS Builder Center, Lonely Planet, Tailscale), dice_cosa_e=no (Chronically Online); A4 tono del fondo del primo schermo: tono=chiaro (AWS Builder Center, Lonely Planet, Tailscale), tono=scuro (Chronically Online); B3 apertura del menu: forma=pannello laterale (AWS Builder Center), forma=pannello quasi a tutto schermo (Chronically Online), forma=tela intera (Lonely Planet), forma=pannello sotto la testata con velo (Tailscale); C6 forma dei comandi principali: forma=angoli vivi (AWS Builder Center), forma=angoli arrotondati (Chronically Online, Tailscale), forma=pillola (Lonely Planet); B15 chiusura rispetto all'apertura (durata visibile): chiusura=più breve (AWS Builder Center, Chronically Online, Lonely Planet), chiusura=più lunga (Tailscale); E1 classe del carattere dei titoli: classe=monospazio (AWS Builder Center, Chronically Online), classe=sans (Lonely Planet, Tailscale); E3 corpo e colonna del testo di lettura lunga: corpo_px=16; colonna_px=584 (AWS Builder Center), corpo_px=13.5; interlinea_px=22.5; colonna_px=360 (Chronically Online), corpo_px=18; interlinea_px=27; colonna_px=818 (Lonely Planet), corpo_px=16 (Tailscale)
- **Assenza verificata in tutto il sottogruppo:** A3 schermata a sé prima del contenuto; G1 hreflang: voci per lingua
- **Non osservate da nessun sito del sottogruppo:** A9 presentazione di numeri e dati; A11 la schermata iniziale ricompare alla ricarica; C3 elenco apribile nel contenuto; B14 scorrimento della pagina con i tasti; F8 istruzioni per assistenti e crawler IA nel robots.txt; G4 tenuta dell'impaginazione con testi più lunghi e altri alfabeti; G5 cambio di lingua: che cosa resta della posizione; F11 ripiego con contenuto leggibile quando manca WebGL

### SG3: orientarsi e tornare (AWS Builder Center, Jesko Jets, Pentagram Archive, Shopify Renaissance, Suno Studio)

Compiti T7. Criterio: sono i cinque con il comportamento della ricarica registrato (riga B6); Ottografie e Pixis, le categorie di navigazione e di design per il telefono, non hanno la ricarica provata.

- **Uguali in tutto il sottogruppo:** B12 uso al telefono in verticale = esito=si apre; E2 classe del carattere del testo corrente = classe=sans; F2 <title> della pagina = title=true; F2b meta description = meta_description=true; F7 robots.txt = stato_http=200
- **Presenti in tutti, con varianti:** A1 che cosa si capisce dal primo schermo: dice_cosa_e=sì (AWS Builder Center, Pentagram Archive, Suno Studio), dice_cosa_e=solo nell'introduzione (Jesko Jets), dice_cosa_e=in parte (Shopify Renaissance); A2 azione principale nel primo schermo: posizioni=nel corpo (AWS Builder Center), posizioni=fissa in basso (Jesko Jets), posizioni=in un dialogo (Pentagram Archive), posizioni=in testata, nel corpo (Shopify Renaissance, Suno Studio); A4 tono del fondo del primo schermo: tono=chiaro (AWS Builder Center), tono=scuro (Jesko Jets, Pentagram Archive, Shopify Renaissance, Suno Studio); B3 apertura del menu: forma=pannello laterale (AWS Builder Center), forma=voci sovrapposte alla scena (Jesko Jets), forma=tela intera (Pentagram Archive, Shopify Renaissance, Suno Studio); B6 che cosa resta dopo la ricarica: resta=nulla (si torna in cima) (AWS Builder Center), resta=posizione di scorrimento (Jesko Jets, Shopify Renaissance, Suno Studio), resta=ricerca (Pentagram Archive); C6 forma dei comandi principali: forma=angoli vivi (AWS Builder Center), forma=pillola (Jesko Jets, Pentagram Archive, Shopify Renaissance, Suno Studio)
- **Assenza verificata in tutto il sottogruppo:** nessuna
- **Non osservate da nessun sito del sottogruppo:** A11 la schermata iniziale ricompare alla ricarica; B14 scorrimento della pagina con i tasti; D4 movimento continuo a riposo; G4 tenuta dell'impaginazione con testi più lunghi e altri alfabeti; G5 cambio di lingua: che cosa resta della posizione

### SG4: più lingue o selettore di lingua (Suno Studio, Shopify Renaissance, Jesko Jets, Lonely Planet)

Compiti T11, T12. Criterio: sono i soli con hreflang (Suno 29, Shopify 12, Jesko 2) o con un selettore di lingua visibile (Lonely Planet, Suno).

- **Uguali in tutto il sottogruppo:** B12 uso al telefono in verticale = esito=si apre; C6 forma dei comandi principali = forma=pillola; E2 classe del carattere del testo corrente = classe=sans; F2 <title> della pagina = title=true; F2b meta description = meta_description=true; F4 Twitter Card = card=summary_large_image; F7 robots.txt = stato_http=200
- **Presenti in tutti, con varianti:** A1 che cosa si capisce dal primo schermo: dice_cosa_e=solo nell'introduzione (Jesko Jets), dice_cosa_e=sì (Lonely Planet, Suno Studio), dice_cosa_e=in parte (Shopify Renaissance); A4 tono del fondo del primo schermo: tono=scuro (Jesko Jets, Shopify Renaissance, Suno Studio), tono=chiaro (Lonely Planet); B3 apertura del menu: forma=voci sovrapposte alla scena (Jesko Jets), forma=tela intera (Lonely Planet, Shopify Renaissance, Suno Studio); D2 chiusura rispetto all'apertura (durata visibile): chiusura=uguale (Jesko Jets), chiusura=più breve (Lonely Planet, Suno Studio), chiusura=più lunga (Shopify Renaissance); E1 classe del carattere dei titoli: classe=sans (Jesko Jets, Lonely Planet, Shopify Renaissance), classe=serif (Suno Studio)
- **Assenza verificata in tutto il sottogruppo:** nessuna
- **Non osservate da nessun sito del sottogruppo:** A11 la schermata iniziale ricompare alla ricarica; B13 ricerca interna: quando risponde; C1 conferma della copia di un comando o di un codice; C2 carattere del codice; B14 scorrimento della pagina con i tasti; G4 tenuta dell'impaginazione con testi più lunghi e altri alfabeti; G5 cambio di lingua: che cosa resta della posizione

## Base estetica

Comando: `node base-estetica.mjs <specchio dei valori> --uscita base.json`, senza `--visione` (`visione: null`). 16 riferimenti, 85 misure, 63 colori, 48 caratteri, 114 durate e curve CSS, 75 tempi visibili. Ogni valore ha la fonte (`prove`) e i riferimenti in cui compare, con la quota più alta. Due colori a meno di 0,035 in OKLab contano come uno (soglia dello strumento). La base dice che cosa è stato misurato, non che cosa conviene.

**Correzioni e limiti, da conoscere prima di usare la base**

- `aether-1/valori/testo-specs-dom.json` non è JSON (è il testo del DOM): lo strumento si ferma su quel file e l'ho escluso dallo specchio. Chi ha visitato aether-1 deve rinominarlo in `.txt` (esiste già una copia) prima che si possa rifare la base direttamente da `design/riferimenti`. Non ho cancellato né rinominato nulla.
- Lonely Planet: `valori.js` legge male `oklch()`; i colori dei quattro file di misura (#0000e5, #010000, #01005b) non sono del sito e li ho tolti. Al loro posto i colori risolti con canvas (`colori-risolti-fondi.json`), con quota per conteggio di elementi, non per area (0,005 nominale per testo e collegamento).
- Bruno Simon: i colori della scena non sono nel DOM; resta #251f2b. Amatic SC e Nunito sono dichiarati nel CSS e non misurati (quota 0, `dichiarato_non_misurato`).
- DICH e FOLLOW.ART: tre fondi di DICH e uno di FOLLOW.ART sono campionati dai pixel delle foto (quota nominale 0,005).
- Il fondo misurato non coincide con il primo schermo in Jesko Jets (foto scura, misurato il fondo sotto le immagini), Wildlife Society (primo schermo chiaro, misurato il verde delle sezioni) e Shopify (dipinto scuro, nero misurato sotto): vedi `avvertenze` per sito e la riga A4.
- The Spark: `valori.js` non misura il canvas; fondo e testo sono quelli del DOM (didascalie e cruscotto).
- Tailscale: i nomi con hash (`__inter_982c6a`, `__mdio_da76f7`, …) sono la stessa famiglia caricata più volte e lo strumento li conta a parte.

**Colori presenti in almeno due riferimenti (23 su 63)**

| Valore | OKLCH | In | Riferimenti (quota più alta) | Ruoli |
|---|---|---|---|---|
| #ffffff | oklch(1.000 0.000 0) | 15 | aether-1 1, follow-art 1, pentagram-archive 1, shopify-renaissance 1, the-spark 1, jesko-jets 0.991, aws-builder 0.886, chronically-online 0.871, tailscale 0.828, ottografie 0.348, lonely-planet-venezia 0.148, pixis 0.022, suno-studio 0.021, wildlife-society 0.014, bruno-simon 0.01 | testo 1, bordo 1, fondo 1, pulsante 0.05 |
| #000000 | oklch(0.000 0.000 0) | 12 | chronically-online 1, ottografie 1, the-spark 1, shopify-renaissance 0.984, follow-art 0.965, pentagram-archive 0.854, jesko-jets 0.828, tailscale 0.813, dich-fashion 0.698, aws-builder 0.268, suno-studio 0.141, pixis 0.099 | fondo 1, bordo 1, testo 0.965, pulsante 0.05 |
| #181716 | oklch(0.205 0.003 68) | 4 | ottografie 0.999, suno-studio 0.886, dich-fashion 0.682, tailscale 0.075 | testo 0.999, fondo 0.886, pulsante 0.05 |
| #f5f0eb | oklch(0.958 0.009 68) | 4 | ottografie 0.99, jesko-jets 0.92, suno-studio 0.88, dich-fashion 0.198 | fondo 0.99, testo 0.88, bordo 0.522, pulsante 0.05 |
| #eeebea | oklch(0.942 0.004 39) | 3 | tailscale 1, aws-builder 0.976, lonely-planet-venezia 0.278 | bordo 1, fondo 0.278, testo 0.192 |
| #2e2d2d | oklch(0.298 0.001 17) | 3 | tailscale 0.532, pentagram-archive 0.405, dich-fashion 0.005 | testo 0.532, fondo 0.405, pulsante 0.05 |
| #251f2b | oklch(0.251 0.024 307) | 2 | bruno-simon 1, suno-studio 0.253 | bordo 1, fondo 0.99 |
| #ffdfc4 | oklch(0.923 0.050 62) | 2 | dich-fashion 1, lonely-planet-venezia 0.019 | testo 1, bordo 1, fondo 1 |
| #070707 | oklch(0.129 0.000 0) | 2 | dich-fashion 1, aws-builder 0.961 | fondo 1, testo 0.999, bordo 0.901 |
| #dcdcd0 | oklch(0.891 0.016 107) | 2 | shopify-renaissance 0.99, wildlife-society 0.153 | fondo 0.99, bordo 0.535, testo 0.087 |
| #f5f5f0 | oklch(0.969 0.007 107) | 2 | pixis 0.939, shopify-renaissance 0.653 | fondo 0.939, testo 0.653, pulsante 0.05 |
| #f4793a | oklch(0.709 0.169 45) | 2 | follow-art 0.938, pixis 0.061 | fondo 0.938 |
| #072929 | oklch(0.257 0.038 195) | 2 | pixis 0.909, tailscale 0.727 | testo 0.909, fondo 0.727 |
| #272e1d | oklch(0.289 0.031 126) | 2 | wildlife-society 0.898, shopify-renaissance 0.893 | fondo 0.898, testo 0.893, bordo 0.604, pulsante 0.05 |
| #312726 | oklch(0.284 0.015 25) | 2 | jesko-jets 0.785, tailscale 0.115 | testo 0.785, fondo 0.631, bordo 0.124 |
| #636363 | oklch(0.500 0.000 0) | 2 | lonely-planet-venezia 0.296, ottografie 0.001 | bordo 0.296, testo 0.001 |
| #151c27 | oklch(0.225 0.024 259) | 2 | aws-builder 0.244, aether-1 0.05 | fondo 0.244, pulsante 0.05 |
| #909083 | oklch(0.650 0.019 107) | 2 | shopify-renaissance 0.16, follow-art 0.005 | testo 0.16, fondo 0.005 |
| #706e6d | oklch(0.540 0.003 49) | 2 | tailscale 0.091, pentagram-archive 0.084 | testo 0.091, bordo 0.084 |
| #3b3b3b | oklch(0.352 0.000 0) | 2 | aws-builder 0.061, tailscale 0.026 | testo 0.061 |
| #232222 | oklch(0.253 0.002 17) | 2 | tailscale 0.058, aws-builder 0.05 | bordo 0.058, pulsante 0.05, fondo 0.008, testo 0.007 |
| #dcdbd8 | oklch(0.891 0.004 91) | 2 | lonely-planet-venezia 0.056, tailscale 0.047 | fondo 0.056, bordo 0.047 |
| #a3a3a3 | oklch(0.715 0.000 0) | 2 | suno-studio 0.045, follow-art 0.003 | testo 0.045 |

Nessun colore o carattere è in tutti i 16 riferimenti (lo strumento lo conferma: «in tutti i riferimenti: 0»). Gli altri 40 colori compaiono in un solo riferimento e sono in `base.json`.

**Caratteri**: 48 famiglie misurate; in più di un riferimento: Inter (shopify-renaissance, tailscale); Arial (aether-1, tailscale); ui-sans-serif (pentagram-archive, shopify-renaissance). Classi (riga E1, E2): titoli sans in 6 siti, monospazio in 3, display in 3, serif in 3, nessun titolo distinto in 1; testo corrente sans in 14, serif in 1, monospazio in 1.

**Forme**: pulsanti a pillola in 8 siti su 13 osservati, angoli vivi in 2 (AWS, Wildlife), angoli arrotondati in 2 (Chronically Online, Tailscale), poligono in 1 (DICH) (C6). Raggi e quote di pillole per sito: `base.json`, sezione `forme`.

**Tempi CSS (campo per riferimento, gesti ed entrate; ms)**: aether-1 300-800; aws-builder 135-1000; bruno-simon 150-600; chronically-online 100-780; dich-fashion 200-1000; follow-art 300-1500; jesko-jets 200-1000; lonely-planet-venezia 150-150; ottografie 500-5000; pentagram-archive 150-1000; pixis 200-1000; shopify-renaissance 150-6000; suno-studio 75-3000; tailscale 150-400; the-spark 300-1000; wildlife-society 300-750. Le curve e le durate singole sono in `movimento`.

**Tempi visibili (movimento-visibile.mjs, per tipo di gesto; ms)**: altro: 0-4241 su 6 misure in 6 siti; apertura: 0-1272 su 24 misure in 13 siti; chiusura: 0-1284 su 18 misure in 13 siti; passaggio del mouse: 167-450 su 4 misure in 4 siti; arrivo del titolo: 816-3217 su 3 misure in 2 siti; elenco apribile: 885-885 su 1 misure in 1 siti; carosello: 466-629 su 2 misure in 2 siti; scorrimento: 947-2269 su 3 misure in 2 siti. Sono i campi osservati, non medie; le 75 misure con la loro prova sono in `tempi_visibili.misure`.

## Appendice: regole di normalizzazione

Una regola per riga, come chiede `confronto.md` della skill: unità e definizioni si normalizzano prima del confronto, senza arrotondare né eliminare particolari.

- **A1** che cosa si capisce dal primo schermo (computer 1440x900, primo schermo) [T1, U1]: Categoria dal punto U1 della scheda del sito (e dalla foto del primo schermo): «sì» = il primo schermo a riposo dice con parole che cos'è il sito o il prodotto; «in parte» = nomina l'ambito ma non che cos'è o per chi; «solo nell'introduzione» = lo dice un'introduzione che poi scompare; «no» = la scheda dice che non si capisce. È un giudizio dell'osservatore sul sito, non una misura. Se manca: U1 non registrato per questo contesto.
- **A2** azione principale nel primo schermo (computer 1440x900, primo schermo) [T1, T4, U1]: Posizione dell'azione che la scheda indica come principale: «nel corpo» (dentro il primo schermo, fuori dalla testata), «in testata», «fissa in basso» (resta in vista scorrendo), «in un dialogo». Elenco in ordine alfabetico. «assente» = la scheda registra che il primo schermo non ha un comando primario. Se manca: azione principale del primo schermo non registrata (pagina senza azione dichiarata o non pertinente).
- **A3** schermata a sé prima del contenuto (computer, arrivo) [T1, T7, U1, U8]: Tipo di schermata o gesto che precede il contenuto: «introduzione animata» (si guarda o si salta), «velo o caricatore», «porta con gesto» (serve un gesto per entrare), «dialogo di benvenuto». Non contano gli scheletri dentro la pagina né l'animazione del solo titolo né il banner dei cookie. Se manca: arrivo non sequenziato o non descritto nelle schede.
- **A4** tono del fondo del primo schermo (computer 1440x900) [estetica, U1]: Fondo dominante del primo schermo come si vede nella foto, controllato con il valore misurato dove coincide: chiaro = luminosità OKLab L ≥ 0,80; medio = 0,45 ≤ L < 0,80; scuro = L < 0,45. Dove il fondo misurato non coincide con la foto (immagini, canvas, quota calcolata sul documento) vale la foto e la differenza è dichiarata nella descrizione. L dei colori citati: #ffffff 1,00; #f5f0eb 0,96; #ffdfc4 0,92; #f4793a 0,71; #272e1d 0,29; #101012 0,17; #050d15 0,16; #000000 0,00. Se manca: primo schermo non misurato né fotografato in questo stato.
- **A5** dichiarazione in parole di chi c'è dietro (pagine viste, computer) [T1, T2, U2]: Vale una frase, un paragrafo o una targa che dice chi è l'autore o il proprietario, in aggiunta al marchio e alla sola riga di copyright. Valore: dove compare, fra «primo schermo», «menu», «sezione del corpo», «pagina dedicata», «piè di pagina», «ingresso»; elenco in ordine alfabetico. Il giudizio viene dal punto U2 della scheda. Se manca: U2 non registrato oltre al marchio.
- **A6** limiti o interessi dichiarati nel testo della pagina (pagine viste, computer) [T1, T2, T5, U2]: Presente = la pagina dice in parole un limite, un requisito, un rischio o un interesse (commerciale, uso di IA) che il lettore deve conoscere; valore: i temi, in ordine alfabetico. Assente = la scheda registra che nelle pagine viste non c'è. Un avviso sul consenso ai cookie non conta. Se manca: limiti dichiarati non registrati nelle pagine viste.
- **A7** collegamento a una fonte che permette di verificare (pagine viste, computer) [T2, U10]: Presente = la pagina porta un collegamento a codice, licenza, documentazione, note di rilascio o al documento originale che permette di controllare ciò che afferma; valore: i tipi, in ordine alfabetico. Assente = la scheda registra, al punto U10, che non c'è. Marchi di clienti, profili degli autori e cifre senza fonte non contano. Se manca: U10 non registrato per le pagine viste.
- **A8** come mostra il prodotto o il lavoro (pagina d'ingresso, computer) [T3, U7]: Solo siti che presentano un prodotto o uno strumento. Valore: i mezzi con cui la pagina d'ingresso fa vedere il prodotto in funzione o il suo risultato, in ordine alfabetico. I siti di portfolio, di rivista o di racconto non mostrano un prodotto e restano «non osservato» con questo motivo. Se manca: non pertinente: il sito è un portfolio, una rivista o un racconto e non presenta un prodotto da mostrare al lavoro.
- **A9** presentazione di numeri e dati (pagine viste, computer) [T10, U5]: Forma con cui la pagina dà numeri o dati confrontabili (T10): «tabella con spunte», «scheda dati in maiuscolo», «contatori che salgono», «elenco di specifiche». Solo dove la scheda ne registra una. Se manca: la scheda non registra una presentazione di numeri o dati.
- **A10** data o versione del contenuto in vista (pagine di documentazione o di novità, computer) [T8, U10]: Presente = la pagina mostra una data di validazione, una versione o un selettore di edizione per il contenuto che si sta leggendo (T8). Il piè di pagina e le pagine di novità non sono stati osservati in modo sistematico in tutti i siti. Se manca: documentazione o pagina di novità non percorsa: data e versione non registrate.
- **A11** la schermata iniziale ricompare alla ricarica (computer, ricarica o nuovo arrivo nella stessa sessione) [T7, U3]: Presente = alla ricarica o a un arrivo diretto la porta, l'introduzione o il dialogo iniziale si ripresenta; assente = la scheda registra che non si ripresenta nella stessa sessione. Se manca: ricarica con schermata iniziale non provata o sito senza schermata iniziale.
- **B1** apertura del menu o del pannello di navigazione (computer) [T7, U3]: Valore: «innesco» (clic o hover) e «forma» del pannello: «pannello sotto la testata» (copre una fascia sotto la testata, la pagina resta visibile), «pannello che cresce dalla testata» (la testata stessa si espande), «pannello laterale», «pannello sovrapposto alla scena», «tela intera» (copre tutta la finestra). Il pannello delle edizioni di Shopify è una tendina di navigazione fra edizioni, non il menu principale. Larghezze diverse da 1440 sono nel contesto. Se manca: apertura del menu al computer non registrata.
- **B2** chiusura con Esc di un pannello aperto sopra la pagina (computer) [T7, U6]: Pannello di menu, tendina, pannello d'azione o finestra aperti sopra la pagina; si preme Esc con il pannello aperto. Presente = il pannello si chiude; valore: dove va il fuoco dopo la chiusura, se registrato. Assente = dopo Esc il pannello resta aperto (il tentativo è descritto). Se manca: Esc non provato su un pannello aperto.
- **B3** apertura del menu (telefono 390x844) [T7, U3]: Forma del menu aperto: «tela intera» (copre tutto lo schermo), «pannello quasi a tutto schermo» (con margine di pochi pixel sul fondo velato), «pannello laterale», «pannello sotto la testata con velo», «voci sovrapposte alla scena» (nessun pannello). Il tocco dell'emulazione arriva alla pagina come mouse (browser.md): non è un tocco vero. Se manca: menu al telefono non registrato.
- **B4** chiusura con Esc del menu (telefono 390x844) [T7, U6]: Esc da tastiera con il menu del telefono aperto (la finestra emulata ha una tastiera collegata). Presente = il menu si chiude; assente = resta aperto. Se manca: Esc non provato sul menu del telefono.
- **B5** indirizzo diretto a una sezione, a una scena o a uno stato (computer) [T7, T6, U3]: Presente = la scheda registra indirizzi che portano a una parte del sito; valore: le forme, in ordine alfabetico: «àncora #» (sezione della stessa pagina), «percorso /» (pagina o scena), «parametro ?» (stato di ricerca). Assente = la scheda registra che il sito ha un solo indirizzo. Se manca: indirizzi diretti alle parti non verificati.
- **B6** che cosa resta dopo la ricarica (computer, ricarica di una pagina già scorsa) [T7, U3]: Valore: che cosa si ritrova dopo la ricarica o dopo il caricamento dell'indirizzo: «posizione di scorrimento», «ricerca», «nulla (si torna in cima)». Se manca: ricarica non provata sulla pagina scorsa.
- **B7** indicatore di posizione o di avanzamento (home o pagine di navigazione, computer) [T7, T9, U3]: Presente = un elemento dice dove ci si trova o quanto manca; valore: la forma. Assente = la scheda registra che nelle posizioni di scorrimento osservate non c'è né una barra né una voce corrente. Se manca: avanzamento non registrato per la home.
- **B8** indicatore di posizione o di avanzamento (pagina di articolo o di lettura lunga, computer) [T9, U3]: Come B7, ma sulla pagina di un articolo. Se manca: articolo lungo non percorso o avanzamento non registrato.
- **B9** testata che resta in vista scorrendo (computer) [T7, U3]: Presente = scorrendo la pagina la testata, la barra o la cornice resta in vista; valore: la forma. Assente = la scheda registra che a una certa posizione di scorrimento non si vede. Se manca: comportamento della testata durante lo scorrimento non registrato.
- **B10** collegamento per saltare al contenuto (computer, tastiera) [T7, U8]: Presente = esiste un collegamento «Skip to…»; valore: se è il primo punto raggiunto dal tasto Tab. Si guarda con il primo Tab. Se manca: primo Tab non provato.
- **B11** contorno di fuoco visibile da tastiera (computer) [T7, U8]: Presente = un comando che riceve il fuoco da tastiera cambia aspetto; valore: «visibile» o «quasi invisibile» (la scheda lo dice, o il contorno ha un contrasto che l'osservatore giudica insufficiente). Assente = outline spento o nessun cambiamento visibile. Se manca: fuoco da tastiera non provato o non fotografato.
- **B12** uso al telefono in verticale (telefono 390x844) [T7, U8]: Presente = il sito si apre e mostra il suo contenuto a 390x844 (tocco emulato come mouse); assente = il sito rifiuta la finestra con un messaggio. La velocità con cui la scena 3D gira in software è nella descrizione. Se manca: telefono non provato.
- **B13** ricerca interna: quando risponde (computer) [T6, U6]: Valore: «mentre si digita» (nessun invio richiesto) oppure «all'invio». Se manca: ricerca interna non provata o non presente.
- **C1** conferma della copia di un comando o di un codice (computer) [T4, T6, U6]: Valore: come la pagina conferma che ha copiato. Solo dove la pagina ha blocchi di codice o comandi. Se manca: non pertinente o non osservato: nessun blocco di codice o comando da copiare nelle pagine viste.
- **C2** carattere del codice (computer) [T4, T6, T9, U5]: Classe del carattere dei blocchi di codice e dei comandi; la famiglia e le misure stanno in base.json. Se manca: non pertinente o non osservato: nessun blocco di codice nelle pagine viste.
- **C3** elenco apribile nel contenuto (computer) [T6, U6]: Fisarmonica o domande frequenti nel corpo della pagina (non nel menu). Valore: se apertura e chiusura sono animate o a taglio (durata visibile ≈ 0). Se manca: elenco apribile non provato.
- **C4** carosello: comandi (computer e telefono, clic sulla freccia) [U6]: Valore: i comandi che il carosello offre, in ordine alfabetico («frecce», «pausa», «punti»). Il contesto (computer o telefono) è per sito. Se manca: carosello non provato.
- **C5** consenso ai cookie: rifiuto e peso dei pulsanti (computer, primo schermo) [T2, U6]: Valore: «rifiuto_al_primo_livello» (c'è un pulsante di rifiuto senza passare da Personalizza) e, se registrato, «peso_pari» (rifiuto e accettazione hanno lo stesso peso visivo). Se manca: banner dei cookie non descritto o non presente.
- **C6** forma dei comandi principali (computer 1440x900) [estetica, U6]: Dai valori misurati dei pulsanti: «pillola» = raggio ≥ metà dell'altezza (come il flag pillola di valori.js); «angoli vivi» = raggio ≤ 2 px; «angoli arrotondati» = raggio fra 2 px e la metà dell'altezza; «poligono» = forma non rettangolare descritta dalla scheda. Raggi e altezze in misure. Se manca: forma dei pulsanti non misurata nel primo schermo.
- **B14** scorrimento della pagina con i tasti (computer, freccia giù o PageDown) [T7, U8]: Presente = freccia giù o PageDown fanno scorrere il contenuto; assente = la scheda registra che i tasti non cambiano lo schermo. Se manca: tasti di scorrimento non provati.
- **B15** chiusura rispetto all'apertura (durata visibile) (menu del telefono 390x844) [T7, U7]: Come D2, per il menu del telefono: rapporto fra durata visibile di chiusura e di apertura; «più breve» sotto 0,9, «uguale» da 0,9 a 1,1, «più lunga» sopra 1,1; un taglio conta 0 ms. Il tocco dell'emulazione arriva come mouse e alcune chiusure sono innescate da script. Se manca: chiusura del menu del telefono non misurata o non separabile dal resto della pagina.
- **D1** comportamento visibile all'apertura del pannello di navigazione (computer) [T7, U7]: Da movimento-visibile.mjs sullo screencast: «salto» = almeno il 60% dei punti cambiato passa di colpo e meno del 60% sfuma; «dissolvenza» = almeno il 60% sfuma; «taglio» = il cambio sta in un solo fotogramma; «crescita» = il pannello si espande dall'elemento che lo apre. Dove la scheda non riporta la quota dei punti non si classifica (non osservato). Le durate stanno in misure e in base.json. Se manca: apertura non registrata con la misura dei punti.
- **D2** chiusura rispetto all'apertura (durata visibile) (pannello aperto sopra la pagina, computer) [T7, U7]: Rapporto fra la durata visibile della chiusura e quella dell'apertura dello stesso pannello, dallo screencast (precisione di un fotogramma, 33-150 ms): «più breve» sotto 0,9; «uguale» da 0,9 a 1,1; «più lunga» sopra 1,1. Un taglio conta come 0 ms. I due versi possono avere inneschi diversi (Esc, ×, clic). Se manca: i due versi non sono stati registrati sullo stesso pannello.
- **D3** risposta al passaggio del mouse (computer) [U6, U7]: Che cosa cambia quando il mouse passa su una voce, un pulsante, una scheda o una foto, visto in foto o in video (non solo dichiarato nel CSS). Valore: elenco alfabetico fra «azione che compare», «colore dei pulsanti», «colore del testo», «cursore personalizzato», «didascalia sovrapposta», «etichetta sulla copertina», «pannello attorno alla card», «pennellata dietro la voce», «scala dei pulsanti», «scala dell'immagine», «scambio del testo su due strati», «scorrimento verticale del testo», «sottolineatura». Se manca: passaggio del mouse non osservato (o solo dichiarato nel CSS).
- **D4** movimento continuo a riposo (computer, senza toccare nulla) [U7]: Presente = qualcosa si muove senza gesto, in modo continuo, in pagina; valore: le forme, in ordine alfabetico, fra «galleggiamento», «grana», «pulsazione», «righello con indicatore», «rotazione 3D», «scorrimento orizzontale». Gli scheletri di caricamento non contano. Se manca: a riposo non registrato.
- **D5** movimento guidato dallo scorrimento (computer) [T3, U7]: Presente = lo scorrimento (o lo scorrimento di un contenitore) governa un cambiamento; valore: i meccanismi, in ordine alfabetico, fra «cambio di sfondo per sezione», «fissaggio con scorrimento», «innesco a soglia» (parte quando entra in vista), «posizione legata allo scorrimento», «scorrimento in un contenitore interno» (la finestra non scorre), «scorrimento virtuale» (la pagina non è più alta dello schermo), «sezioni che si sovrappongono». Con WebGL in software molti siti girano a pochi fotogrammi al secondo: la lettura è dalle foto e dal runtime. Se manca: scorrimento della pagina lunga non percorso o movimento non classificato.
- **D6** scorrimento della pagina smorzato da una libreria o da CSS (computer) [U7]: Valore: il meccanismo rilevato nel runtime o nel sorgente: «Lenis» o «scroll-behavior: smooth». Assente = la scheda registra che le librerie non ci sono (o scroll-behavior è auto). Se manca: meccanismo di scorrimento non rilevato.
- **D7** scorrimento animato a un collegamento d'àncora (computer, mouse) [T7, U7]: Presente = il clic su un collegamento interno fa scorrere la pagina con un movimento visibile; la durata è in misure. Se manca: collegamento d'àncora non provato.
- **D8** prefers-reduced-motion: effetto sulla pagina (computer, emulazione) [U8]: Con la preferenza emulata (Emulation.setEmulatedMedia o equivalente) si guarda se la pagina cambia. Presente = qualcosa si ferma o si semplifica; valore: che cosa, in ordine alfabetico. Assente = la scheda registra che il comportamento resta quello normale. Non emulato = non osservato. Se manca: preferenza non emulata.
- **D9** regole prefers-reduced-motion nei fogli di stile leggibili (CSS leggibile) [U8]: Conteggio delle regole @media (prefers-reduced-motion) nei fogli leggibili. Presente = almeno una regola; assente = conteggio zero. Un sito può rispettare la preferenza da script (suno-studio) senza regole CSS. Se manca: fogli di stile non letti per questa regola.
- **D10** suono all'arrivo (computer) [U8]: Presente = la pagina emette suono senza gesto; assente = la scheda registra che non c'è nessun suono all'arrivo (nessun elemento audio, video muti o registrazione in silenzio con elementi audio assenti). Un suono registrato in silenzio con un comando audio presente non conta come assenza: è non osservato. Se manca: suono non registrato.
- **E1** classe del carattere dei titoli (computer 1440x900, primo schermo) [estetica]: Classe dichiarata dalla scheda del sito (sezione tipografia e foto), non misurata: «serif» (con le grazie), «sans» (senza grazie, neutro o geometrico), «monospazio», «display» (disegnato per i titoli: condensato, a mano o proprietario). Famiglia, peso e grandezza stanno nelle misure e in base.json; qui contano per la classe, non per il nome. Se manca: titoli non descritti.
- **E2** classe del carattere del testo corrente (computer 1440x900) [estetica, T9]: Come E1, per il testo che si legge in corpo normale (non le etichette). Dove il sito ha più voci vale quella del corpo; le altre sono nella descrizione. Se manca: testo corrente non descritto.
- **E3** corpo e colonna del testo di lettura lunga (articolo o documentazione, computer) [T9, U5]: Misure del testo di una pagina di lettura lunga: corpo, interlinea e larghezza della colonna, in px CSS a 1440 px di larghezza. Il parametro non misurato va in non_misurati. Se manca: pagina di lettura lunga non percorsa o non misurata.
- **F1** contenuto principale nell'HTML ricevuto dal server (sorgente, senza eseguire JavaScript) [U8, T11]: Presente = il testo principale della pagina è nell'HTML scaricato dal server (senza eseguire JavaScript); assente = l'HTML contiene solo struttura o è quasi vuoto. Il conteggio dei caratteri, dove la scheda lo dà, sta in misure. Chrome MCP non spegne JavaScript: è una lettura del sorgente, non una visita senza JavaScript. Se manca: senza JavaScript non provato, nemmeno come lettura del sorgente.
- **F2** <title> della pagina (sorgente della home) [T11, U12]: Presente = la pagina ha un <title> non vuoto. letto con curl il 13/12/2026, non è una visita. Per follow-art il sorgente è quello di /our-product, per lonely-planet quello dell'articolo, per pentagram quello di una pagina di risultati. Se manca: sorgente non letto.
- **F2b** meta description (sorgente della home) [T11, U12]: Presente = la pagina ha una meta description; assente = non c'è nel sorgente letto. letto con curl il 13/12/2026, non è una visita. Per follow-art il sorgente è quello di /our-product, per lonely-planet quello dell'articolo, per pentagram quello di una pagina di risultati. Se manca: sorgente non letto.
- **F3** immagine di anteprima Open Graph (og:image) (sorgente della home) [T11, U12]: Presente = la pagina dichiara og:image; assente = l'elenco delle meta lo registra come assente. letto con curl il 13/12/2026, non è una visita. Dove la scheda dà le dimensioni, stanno in misure. Se manca: sorgente non letto.
- **F4** Twitter Card (sorgente della home) [T11, U12]: Valore: il tipo di card dichiarato. letto con curl il 13/12/2026, non è una visita. Se manca: sorgente non letto.
- **F5** indirizzo canonico (sorgente della home) [T11, U12]: Presente = c'è <link rel="canonical">. letto con curl il 13/12/2026, non è una visita. Per follow-art è quello di /our-product (canonico per pagina); per bruno-simon il DOM serializzato. Se manca: sorgente non letto.
- **F6** dati strutturati JSON-LD (sorgente della home) [T11, U12]: Presente = almeno un blocco application/ld+json; valore: i tipi, dove noti, altrimenti il numero di blocchi. letto con curl il 13/12/2026, non è una visita. Per follow-art il sorgente è quello di /our-product, per lonely-planet quello dell'articolo. Se manca: sorgente non letto.
- **F7** robots.txt (origine del sito) [T11, U12]: Presente = /robots.txt risponde 200 con un file di regole; assente = 404 (con la pagina del sito). letto con curl il 13/12/2026, non è una visita. Se manca: robots.txt non letto.
- **F8** istruzioni per assistenti e crawler IA nel robots.txt (origine del sito) [T11, U12]: Presente = il robots.txt contiene una dichiarazione rivolta ad assistenti o crawler di IA (Content-Signal, blocchi per crawler specifici); valore: la forma. Assente = il file letto non ne ha. letto con curl il 13/12/2026, non è una visita. Se manca: contenuto del robots.txt non salvato o non letto per questo punto.
- **F9** sitemap.xml (origine del sito) [T11, U12]: Presente = /sitemap.xml risponde 200 con una mappa; assente = 404, o 200 che restituisce l'applicazione al posto del file. letto con curl il 13/12/2026, non è una visita. Se manca: sitemap non letta.
- **F10** llms.txt (origine del sito) [T11, U12]: Presente = /llms.txt risponde 200 con un file di testo; assente = 404, o 200 che restituisce l'applicazione. Un 302 con destinazione non seguita è non osservato. letto con curl il 13/12/2026, non è una visita. Se manca: llms.txt non letto.
- **G1** hreflang: voci per lingua (sorgente della home) [T12, U11]: Valore: numero di voci hreflang (senza x-default) e presenza di x-default. Assente = nessun link alternate con hreflang. shopify-renaissance ha 12 voci per 6 lingue (varianti regionali di en e fr). letto con curl il 13/12/2026, non è una visita. Se manca: sorgente non letto.
- **G2** attributo lang dell'html (sorgente della home) [T12, U11]: Presente = <html lang> valorizzato; valore: il codice. Assente = lang vuoto o mancante. letto con curl il 13/12/2026, non è una visita. Se manca: lang non registrato.
- **G3** selettore di lingua visibile (interfaccia, computer o telefono) [T12, U11]: Presente = nell'interfaccia c'è un comando per cambiare lingua; valore: dove, in ordine alfabetico fra «banner dei cookie» e «piè di pagina». Assente = la scheda registra che nelle pagine viste (testata, menu, piè di pagina, snapshot di accessibilità salvati) non c'è. Non vale come selettore il «Traduci» per singola voce di aws-builder. Se manca: selettore non cercato o piè di pagina non percorso.
- **G4** tenuta dell'impaginazione con testi più lunghi e altri alfabeti (interfaccia in una lingua diversa dall'inglese) [T12, U11]: Presente = la scheda registra come l'interfaccia regge lingue con parole più lunghe (de, fi, hu) o alfabeti greco e cirillico. Nessun riferimento ha una prova: la riga resta tutta non osservata e dichiara il motivo di ciascuno. Se manca: sito in una sola lingua (o con una sola lingua visitata): la tenuta con altre lingue non è applicabile né provata.
- **G5** cambio di lingua: che cosa resta della posizione (interfaccia in una lingua diversa dall'inglese) [T12, U11]: Presente = la scheda registra che dopo il cambio di lingua si resta nello stesso punto della pagina. Nessun riferimento ha una prova: la riga resta tutta non osservata. Se manca: sito in una sola lingua: cambio non applicabile.
- **F11** ripiego con contenuto leggibile quando manca WebGL (computer, senza WebGL (prima visita)) [U8]: Presente = senza WebGL la pagina mostra comunque il suo contenuto e i suoi comandi; assente = resta vuota, bloccata o senza avanzare. Solo per i siti che usano una scena WebGL; gli altri non sono pertinenti. Se manca: non pertinente: nessuna scena WebGL osservata in questo sito.

## File e controlli

- `design/confronto.json`, `design/confronto.md`, `design/base.json`, `design/progresso-05.md`.
- `node confronta-riferimenti.mjs --controlla` su tutte le `osservazioni.json` originali e su `confronto.json`: formato pulito. Rigenerazione del confronto da `confronto.json`: uguale.
- Lo script di costruzione (normalizzazione, specchio dei valori, assemblaggio) sta nella cartella di lavoro della sessione, non nel progetto (l'incarico ammette solo i file elencati); i suoi esiti sono interamente nel JSON.
