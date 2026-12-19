# Inventario di effetti e animazioni: Tailscale (ID 15)

Visita del 2026-12-13, Chrome MCP (Chrome 158, grafica in software). Durate visibili da `movimento-visibile.mjs` (strisce e stampe: `movimento-*/`, `movimento-*.txt`); CSS dal runtime (`valori/*.json`). Sigle: **[M]** misura, **[S]** stima dalle strisce, **[L]** runtime/DOM, **[I]** interpretazione. Il sito è quasi statico: gli effetti sono pochi e brevi. `<html>` ha `scroll-behavior: smooth` (`data-scroll-behavior="smooth"`) [L]: uno `scrollTo` dall'alto in basso scorre in modo animato (osservato: da 4782 a 640 px in 600 ms); per le misure ho messo `auto` provvisoriamente.

## Riepilogo da `valori.js` (computer, home)
150 ms `cubic-bezier(0.4,0,0.2,1)` su `color` (10 elementi); 200 ms stessa curva su `transform`, `all`, `color` (7); 150 ms `cubic-bezier(0,0,0.2,1)` su `background-color` (5); 300 ms stessa curva su `color`, `opacity` (3); una continua di **150 s lineare** su `transform` (la striscia dei marchi, `animate-scroll`, 1 elemento) [L: `valori/d-hero-valori.json`]. Non ci sono animazioni a ciclo breve.

## Effetti

### TS-M1 Arrivo del banner di consenso e dello scrim
- **Prova**: `video/d-arrivo.mp4`, `movimento-d-arrivo/tratto-2.jpg`, `movimento-d-arrivo.txt`, `foto/d-01`.
- **Funzione**: chiedere il consenso prima di mostrare il sito: scurisce la pagina e blocca lo scorrimento (altezza del documento 900 a banner aperto). [L/I]
- **Trigger**: automatico, circa 3 s dopo il caricamento [M: tratto 1 a 3,02 s, un fotogramma].
- **Proprietà** [S]: lo scrim (grigio scuro) compare in dissolvenza sulla pagina; nelle stesse strisce l'immagine del prodotto del primo riquadro si dissolve in ingresso (è il caricamento lento di un'immagine, non del banner); il banner entra con un taglio nell'ultimo fotogramma della striscia.
- **Tempo** [M]: tratto 2: 533 ms visibili (16 fotogrammi, uno ogni 33 ms), metà del cambiamento entro 133 ms, nove decimi entro 466 ms.
- **Curva**: non ispezionata.
- **Ciclo di vita**: il fuoco è già su «Reject All» [L].
- **Varianti**: telefono non osservato con banner (il rifiuto data già nel contesto).

### TS-M2 Banner di consenso: uscita
- **Prova**: `video/d-cookie-rifiuta.mp4`, `movimento-d-cookie.txt`.
- **Trigger**: clic su «Reject All».
- **Esito** [M]: un solo fotogramma (da 0,48 a 0,51 s, 33 ms visibili) cambia l'89% dello schermo: **taglio**, banner e scrim spariscono insieme; 96% dei punti saltano, nessuna dissolvenza. Dopo il rifiuto il corpo torna a scorrere (5682 px) [L].
- **Confronto interno**: l'entrata dello scrim dura 533 ms visibili; l'uscita 33 ms.

### TS-M3 Pannello «Platform»
- **Prova**: `video/d-menu-platform-apri-chiudi.mp4`, `movimento-d-menu/tratto-1.jpg`, `foto/d-03`; zona 150,120,1000,660.
- **Funzione**: mostrare in una volta prodotti, risorse e anteprima di Aperture; il resto della pagina non si scurisce (nessuno scrim: solo il pannello).
- **Trigger**: clic sulla voce «Platform» (non al passaggio); il pulsante cambia sfondo grigio e il segno «+» diventa «–»; chiusura con Esc, il fuoco torna su «Platform» [L].
- **Apertura** [M]: 288 ms visibili (9 fotogrammi da 33 ms; il tratto era già in corso all'inizio della registrazione per un movimento di scorrimento fluido della pagina, quindi la misura comprende anche quello), metà entro 88 ms, nove decimi entro 221 ms; 76% dei punti salta, 24% sfuma; nella striscia il pannello è pieno già al secondo fotogramma (≤66 ms): **entrata quasi scattante**, poi assestamento.
- **Chiusura** [M]: un fotogramma solo a 14,40 s: **taglio**.
- **Curva**: non ispezionata; transizioni di 150-300 ms `cubic-bezier(0.4,0,0.2,1)` nel sito [L].
- **Ciclo di vita**: interruzione non provata.

### TS-M4 Schede-prodotto selezionabili
- **Prova**: `video/d-schede-prodotto.mp4`, `movimento-d-schede.txt` (zona 64,480,1300,420), `foto/d-04`.
- **Funzione**: cambiare il prodotto mostrato nel riquadro sotto con un clic; la scheda attiva prende il colore del prodotto.
- **Trigger**: clic su «Privileged Access» (da Business VPN rossa a viola).
- **Tempo** [M]: 150 ms visibili (5 fotogrammi da 34 ms): metà entro 83 ms, nove decimi entro 116 ms; 52% sfuma, 38% salta, 11% coperto o spostato da altro; ogni punto passa in 83 ms (mediana). Il contenuto sotto (titolo, elenco, schermata) cambia nel medesimo tratto.
- **Valori** [L]: transizioni di 150 ms `color` / `background-color` `cubic-bezier(0.4,0,0.2,1)`.
- **Ciclo di vita**: scambio diretto fra schede senza stato intermedio; riclic non provato.
- **Varianti**: al telefono le schede sono un elenco con la prima in pillola rossa (`m-02`); transizione non misurata.

### TS-M5 Striscia dei marchi (scorrimento continuo)
- **Prova**: `video/d-scroll-pagina.mp4`, `video/fotogrammi-scroll/foglio-16.png`; `valori/d-hero-valori.json`.
- **Funzione**: prova sociale senza elenco. [I]
- **Valori** [L]: animazione `scroll`, 150 s, `linear`, in corso (`running`), classe `animate-scroll`.
- **Varianti**: con `prefers-reduced-motion: reduce` resta in corso [M: `getAnimations()` → 1 in esecuzione], nessuna regola `@media (prefers-reduced-motion)` nei fogli leggibili [L].
- **Costo**: 1 animazione, trasformazione sola: leggera.

### TS-M6 Menu del telefono (apertura e chiusura)
- **Prova**: `video/m-menu-apri-chiudi.mp4`, `movimento-m-menu-apri-chiudi.txt` e `video/m-menu-chiudi-con-pulsante.mp4`, `movimento-m-menu-chiudi-con-pulsante.txt`, `foto/m-03`.
- **Trigger**: clic sul pulsante con tre linee (arriva come mouse); chiusura con lo stesso pulsante, che diventa X.
- **Apertura** [M]: 233 ms visibili (8 fotogrammi da 33 ms); fino al 48% dello schermo; 80% sfuma, 18% salta; ogni punto passa in 67 ms; metà entro 66 ms, nove decimi entro 133 ms; la fascia di annuncio scende e il pannello compare sotto la testata, con scrim sul resto.
- **Chiusura con il pulsante** [M]: 338 ms visibili (10 fotogrammi), fino al 78% dello schermo, 76% sfuma; metà entro 67 ms, nove decimi entro 167 ms; uscita più lunga dell'entrata (338 contro 233 ms).
- **Esc** [M/O]: nel tentativo registrato Esc ha cambiato solo il pulsante (tratto 3, rettangolo 40x40 px, 100 ms) e non ha chiuso il pannello (nessun cambio nella zona del pannello).
- **Ciclo di vita**: interruzione non provata.

### TS-M7 Tasto copia → spunta
- **Prova**: `foto/d-06-copia-dopo-clic.png` (spunta), `video/d-copia-comando.mp4` (zona 440,750,540,60: nessun cambiamento registrato in quella zona dalla funzione), `movimento-d-copia.txt`.
- **Funzione**: confermare la copia. 
- **Esito** [O]: dopo il clic l'icona copia diventa una spunta nello stesso punto; entro 2,5 s la stringa del pulsante risulta di nuovo «copy» [L].
- **Tempo visibile**: non misurato: lo screencast non ha registrato l'istante del cambio nella zona (la registrazione parte con un ritardo del clic: lacuna). Non so se la transizione sia animata.

### TS-M8 Scorrimento fluido dell'intera pagina
- **Valori** [L]: `html { scroll-behavior: smooth }`: ogni salto di scorrimento (link a un'ancora, `scrollTo`) è animato dal browser. Non ho misurato la durata del salto.

## Interruzioni, uscite, varianti: tabella riassuntiva
| Gesto | Entrata (visibile) | Uscita (visibile) | Interruzione provata | Telefono | Movimento ridotto |
|---|---|---|---|---|---|
| Banner di consenso | scrim 533 ms (metà a 133) | taglio, 33 ms | no | non provato | non provato |
| Pannello Platform | 288 ms, metà a 88 | taglio, 1 fotogramma | no | menu a pannello 233 ms | non provato |
| Scheda-prodotto | 150 ms, metà a 83 | scambio diretto | no | elenco di pillole (non misurato) | non provato |
| Menu telefono | 233 ms, metà a 66 | 338 ms (pulsante); Esc non chiude | no | — | non provato |
| Striscia marchi | 150 s lineare | — | — | non osservata | resta in corso |
| Tasto copia | non misurato | torna in ≤2,5 s | no | non provato | non provato |

## Cosa non si è potuto osservare
Curve esatte dei pannelli; tempo di scambio dell'icona di copia; transizione delle schede IT/Security/DevOps/Engineering; interruzioni a metà; effetti di passaggio del mouse su pulsanti e schede; riduzione del movimento sulle schede e sui pannelli.
