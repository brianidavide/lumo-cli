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
