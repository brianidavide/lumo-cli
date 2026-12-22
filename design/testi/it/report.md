# Traduzione italiana del sito lumo-cli · v0.12.0

## Controlli

La traduzione conserva tutti i 65 blocchi nell’ordine della pagina inglese e aggiunge in coda i cinque blocchi richiesti per il menu, la scena dei dati e la pagina 404, per un totale di 70. Il confronto con l’originale ha verificato i 12 blocchi di codice, il codice in linea, le sei righe numeriche del benchmark e le destinazioni dei 26 link della pagina e degli 11 link di `llms.txt`. Le tre domande frequenti e le relative risposte coincidono parola per parola nella pagina, in `FAQPage` e nell’indice.

Il controllo dei caratteri include gli spazi. I titoli per la ricerca, Open Graph e Twitter usano 60 caratteri su 60. La descrizione per la ricerca ne usa 152 su 155. Le due descrizioni social e la descrizione di SoftwareApplication ne usano 155 su 155. Il JSON conserva le chiavi dell’originale, la versione 0.12.0 e il prezzo di download di 0 USD.

| Testo | Parole | Frasi | Sintassi | Sintesi | Prosa | Vocabolario |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Pagina | 1.752 | 167 | 4 | 2 | 0 | 0 |
| Testi dei metadati | 161 | 15 | 0 | 7 | 0 | 0 |
| Indice con le FAQ | 295 | 25 | 0 | 0 | 0 | 1 |

I conteggi provengono da `controlli.py --lang it --tone sobrio`. Per i metadati il controllo comprende i sette testi di ricerca e anteprima, la descrizione dell’applicazione e il nome dell’offerta. Le sette ripetizioni riguardano campi mostrati separatamente. La pagina supera di 552 parole l’obiettivo indicativo di 1.200 del brief inglese. Le quattro segnalazioni di sintassi riguardano «generazione di immagini» (due volte), «disponibilità di Preview» e «funzionamento della CLI». Le due ripetizioni nella pagina corrispondono alle quattro voci comuni ai menu e al collegamento della pagina 404, che riprende l’istruzione sopra il pulsante. La segnalazione lessicale nell’indice riguarda «implementazione», usato per il collegamento al codice.

## Registro e terminologia

Le istruzioni si rivolgono al lettore con il tu. Le descrizioni indicano quando agiscono Lumo, Proton, Bridge o la CLI. «Piano» indica il piano Lumo, «quota» il limite condiviso con l’app web e «crediti API» l’unità consumata usando una chiave. «Token di sessione» e «passkey» distinguono i token ricevuti dalla CLI dal metodo di accesso gestito da Proton. «macOS Keychain» e «Linux Secret Service» conservano i nomi dei servizi di sistema. I comandi, le opzioni, i nomi dei modelli, gli esempi del terminale e i tasti mantengono la grafia inglese. Il piè di pagina indica la lingua dei comandi, dei messaggi e della guida.

«Alle 9 dal lunedì al venerdì» esplicita l’orario della pianificazione. «Con un oggetto per riga» descrive il formato JSON di Claude Code. «Messaggi rimasti» rende il saldo del piano dove la riga di stato mostra il numero di messaggi. «Non isolano la shell in una sandbox» conserva il limite dei controlli. Le etichette della demo usano «ripeti» perché l’azione si può provare di nuovo.

Nessuna affermazione aggiunta. Nessun dubbio aperto.

## Aggiornamento v0.16.1

Sono cambiati 10 dei 70 blocchi della pagina. In questi 10 blocchi i 2 esempi di terminale e i 63 frammenti di codice in linea corrispondono all’inglese. In `llms.txt` sono cambiati i due paragrafi iniziali ed è comparso il link alla guida ai plugin. Tutti i 12 link puntano alle stesse destinazioni dell’indice inglese. Le tre FAQ coincidono parola per parola nella pagina, nei dati strutturati e nell’indice.

| Testo controllato con `controlli.py --lang it --tone sobrio` | Parole | Frasi | Sintassi | Sintesi | Prosa | Vocabolario |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Dieci blocchi della pagina | 1.053 | 98 | 2 | 1 | 0 | 0 |
| Descrizione di SoftwareApplication | 28 | 2 | 0 | 0 | 0 | 0 |
| Tre passaggi aggiornati di llms.txt | 143 | 10 | 0 | 0 | 0 | 0 |

Le due segnalazioni di sintassi riguardano «disponibilità di Preview» e «generazione di immagini». La ripetizione riguarda le righe `ask` e `auto-edit` della tabella, dove chi legge deve poter verificare i permessi di ciascuna modalità. Nel JSON è cambiata solo la descrizione di SoftwareApplication, che occupa 155 caratteri. Il titolo e la descrizione per la ricerca ne occupano rispettivamente 60 e 152.

«Confrontare ciò che affermano» riferisce il confronto alle affermazioni delle due bozze. «Se nessuno può approvarle» rende esplicito quando la CLI rifiuta le azioni segnalate. Per la quota Lite il costo è espresso per passaggio con nuove immagini. Nessun dubbio aperto.

## Aggiornamento v0.18 (benchmark)

Sui sette blocchi aggiornati o nuovi e sulla riga del benchmark in `llms.txt`, `controlli.py --lang it --tone sobrio` conta 566 parole e 33 frasi. Segnala una frase lunga nel menu, dove conta insieme le nove voci. Sintesi, prosa e vocabolario hanno zero segnalazioni.

«Voto alla cieca» indica il giudizio sul lavoro anonimo, «posizione media» il posto in classifica. «Appunti di lavoro» indica ciò che la versione 0.18.0 conserva tra i passaggi. I voti e le posizioni usano la virgola decimale. Le quattro righe conservano nomi, versioni e diciture inglesi per modello e accesso. I comandi e le destinazioni dei link corrispondono alla fonte. Nessun dubbio aperto.

## Aggiornamento 20/12 (benchmark 0.18)

Sui due blocchi aggiornati, `controlli.py --lang it --tone sobrio` conta 407 parole e 24 frasi. Le due segnalazioni di sintesi riguardano i nomi ripetuti nel confronto fra i giudici e nella frase sulle prove riutilizzate. I nomi servono a distinguere chi ha assegnato ciascun voto e quali prove provengono dalle serie precedenti. Sintassi, prosa e vocabolario hanno zero segnalazioni.

«Nel cruscotto alcune cifre erano inserite direttamente nel codice» rende *hardcoded dashboard figures*. I voti e le posizioni usano la virgola decimale. La roadmap distingue le funzioni già presenti dagli interventi previsti. Nessun dubbio aperto.

## Aggiornamento 21/12 (sito nuovo)

I 105 blocchi seguono l’ordine inglese. Le istruzioni mantengono il tu, mentre i titoli dei compiti usano l’infinito. «Voto alla cieca» riprende la terminologia del confronto esistente. Nei testi sui permessi restano distinti i casi in cui serve conferma e la precedenza delle regole. Sui soli blocchi nuovi, `controlli.py --lang it --tone sobrio` conta 692 parole e 113 frasi dopo la revisione, con zero segnalazioni di sintassi, sintesi, prosa o vocabolario.
