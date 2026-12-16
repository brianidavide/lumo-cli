Mi fai una piccola app per segnare le spese di casa? Una pagina sola, `spese/index.html` (CSS e JS anche in file a parte se vuoi), senza build, senza librerie da internet: la apro dal file sul computer e sul telefono.

Cosa deve fare:
- un modulo `#form-spesa` con descrizione `#descrizione`, importo `#importo`, categoria `#categoria` (Casa, Spesa, Trasporti, Svago, Altro) e il pulsante `#aggiungi`;
- l'importo lo scrivo all'italiana, con la virgola (12,50); se è vuoto o non è un numero non deve aggiungere niente;
- l'elenco `#elenco` delle spese, ogni spesa con `data-testid="voce"` e dentro un pulsante per cancellarla con `data-testid="elimina"`;
- i totali per categoria, sempre tutti e cinque anche quando sono a zero, negli elementi `data-testid="totale-casa"`, `totale-spesa`, `totale-trasporti`, `totale-svago`, `totale-altro`, e il totale generale in `#totale`, in euro con due decimali;
- le spese restano salvate (localStorage) quando ricarico la pagina.

Sul telefono deve essere comodo da usare, non solo ridotto.

Quando hai finito rispondi con una riga.
