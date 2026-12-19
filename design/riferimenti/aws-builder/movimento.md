# Inventario di effetti e animazioni: AWS Builder Center (ID 16)

Visita del 2026-12-13, Chrome MCP (Chrome 158, grafica in software). Durate visibili da `movimento-visibile.mjs` (strisce e stampe in `movimento-*/`, `movimento-*.txt`); CSS dal runtime (`valori/*.json`). Sigle: **[M]** misura, **[S]** stima dalle strisce, **[L]** runtime/DOM, **[I]** interpretazione. L'interfaccia mi è stata servita in italiano (locale del Chrome): non cambia il movimento.

## Riepilogo da `valori.js` (computer, home)
165 ms `ease` su `color` (29 elementi); 250 ms `ease` su `transform` (25); 600 ms `ease` su `transform`/`grid-template-rows` (8: l'apertura delle sezioni del menu laterale per altezza di griglia); 280 e 350 ms `cubic-bezier(0.4,0,0.2,1)` su `transform` (4+4); **500 ms `cubic-bezier(0.34,1.56,0.64,1)` su `transform` (1: curva con valore oltre 1, rimbalzo)**; 300 ms `ease` su `grid-template-rows` (1); 1000 ms `ease` su `visibility` (1). Nell'articolo con codice: 200 ms su `opacity`/`color` (9), 400 ms `cubic-bezier(0.34,1.56,0.64,1)` su `transform` (6), 150 ms `ease-in-out` (4), 450 ms (3) [L: `valori/d-hero-valori.json`, `d-articolo-codice-valori.json`]. Al telefono: 165 ms colore (17), 250 ms trasformazione (9), 300 ms (4), 135 ms `cubic-bezier(0.165,0.84,0.44,1)` (1), 300 ms `ease` animazione (1) [`valori/m-hero-valori.json`].

## Effetti

### AW-M1 Scheletri di caricamento (colonna «Spazi» e «Suggerimenti»)
- **Prova**: `video/d-arrivo.mp4`, `movimento-d-arrivo/tratto-2.jpg`, `movimento-d-arrivo.txt`; testo «Caricamento suggerimenti in corso» in `foto/d-02`.
- **Funzione**: far capire che il contenuto arriva e dove andrà. [I]
- **Trigger**: automatico al caricamento; finisce quando arrivano i dati.
- **Proprietà** [S]: barre grigie con un'onda di luminosità che le attraversa da sinistra a destra, cicli ripetuti.
- **Tempo** [M]: da 1,43 s a 7,58 s i tratti si ripetono (tratti 2-6, ciascuno 830-870 ms visibili, metà entro 433 ms, nove decimi entro 635-668 ms, uno ogni ~1,3 s); il rettangolo cambiato è la colonna destra. Dopo l'ultimo ciclo i dati sono sostituiti (foto `d-01` a ~6 s).
- **Curva**: non ispezionata.
- **Varianti**: con movimento ridotto non ci sono animazioni in corso [M: 0] (lo scheletro resta statico o assente).
- **Costo**: la macchina è in software; il carico non è stato misurato.

### AW-M2 Banner di consenso: uscita
- **Prova**: `video/d-cookie-rifiuta.mp4`, `movimento-d-cookie.txt` (zona 0,660,1440,240).
- **Esito** [M]: un fotogramma solo a 0,43 s cambia il 93% della zona: **taglio** (banner e velo spariscono insieme). L'entrata non è stata registrata (il banner era già presente all'arrivo).

### AW-M3 Navigazione laterale del telefono (apertura e chiusura)
- **Prova**: `video/m-nav-laterale-apri-chiudi.mp4`, `movimento-m-nav.txt`, `movimento-m-nav/tratto-1.jpg` (apertura), `tratto-2.jpg` (chiusura), `foto/m-02`.
- **Trigger**: clic sul pulsante `Open side navigation`; chiusura con Esc (il fuoco torna sul pulsante, `aria-expanded` = false) [L].
- **Apertura** [M]: 516 ms visibili (12 fotogrammi da 33 ms), fino al 52% dello schermo cambia; 58% salta, 37% coperto o spostato, 5% sfuma; ogni punto passa in 33 ms (mediana), **metà entro 33 ms, nove decimi entro 66 ms**: apparizione a scatto (con un residuo di assestamento nei 500 ms).
- **Chiusura con Esc** [M]: 374 ms visibili (11 fotogrammi), 30% salta, 27% sfuma, 42% coperto/spostato; ogni punto in 100 ms; **metà entro 234 ms, nove decimi entro 300 ms**: uscita più lenta dell'entrata (inversa della convenzione).
- **Ciclo di vita**: interruzione a metà non provata.
- **Curva**: non ispezionata (transizioni di 250-350 ms `cubic-bezier(0.4,0,0.2,1)` nel sito [L]).

### AW-M4 Sezioni del menu laterale (apri/chiudi)
- **Valori** [L]: `grid-template-rows` e `transform` da 300 a 600 ms `ease`: l'altezza delle sottosezioni si anima con le righe della griglia.
- **Prova visiva**: non registrata (nessun gesto sulle sezioni del menu desktop): lacuna.

### AW-M5 Tooltip «Codice copiato» e tasto di copia
- **Prova**: `foto/d-04-codice-copia-clic.png` (tooltip con spunta verde a sinistra del tasto); transizioni di 200 ms `opacity`/`color` e 400 ms `cubic-bezier(0.34,1.56,0.64,1)` `transform` nell'articolo [L].
- **Esito** [O]: dopo il clic compare un fumetto bianco «✓ Codice copiato» accanto al tasto; la durata di permanenza e l'uscita non sono state misurate (non ho registrato il gesto: lacuna).

### AW-M6 Caricatore a mosaico nella ricerca
- **Prova**: `foto/d-05-ricerca-suggerimenti.png` (pannello bianco con un mosaico di quadrati colorati in costruzione a sinistra), `foto/d-06-ricerca-risultati.png`.
- **Funzione**: attesa dei risultati; usa il marchio come caricatore. [I]
- **Esito** [O]: il mosaico appare incompleto (si costruisce quadrato per quadrato); tempo e curva non misurati (nessun video). Il pannello dei risultati sostituisce il caricatore dopo meno di ~3 s (secondo screenshot).

### AW-M7 Carosello «Spotlight»
- **Prova**: `foto/d-01-primo-schermo.png`.
- **Stato** [O/L]: pulsanti «precedente», «pausa», «successivo» e sei punti; secondo punto attivo a 6 s dall'arrivo. In un campionamento di 14 s, con il cursore fermo, `scrollLeft` del contenitore rilevato è rimasto 0: **non ho rilevato un avanzamento automatico** (il contenitore potrebbe non essere quello giusto).
- **Tempi visibili**: non misurati (nessun gesto sul carosello): lacuna.

### AW-M8 Pulsanti e collegamenti (microinterazioni)
- **Valori** [L]: 165 ms `ease` su `color` per 29 elementi: è la transizione comune di colore al passaggio e al fuoco; nessun spostamento del bersaglio osservato.
- **Tempi visibili**: non misurati.

## Interruzioni, uscite, varianti: tabella riassuntiva
| Gesto | Entrata (visibile) | Uscita (visibile) | Interruzione provata | Telefono | Movimento ridotto |
|---|---|---|---|---|---|
| Scheletri | cicli di ~870 ms ogni ~1,3 s | sostituiti dai dati | no | non osservati | nessuna animazione in corso |
| Banner di consenso | già presente | taglio, 1 fotogramma | no | non provato | non provato |
| Navigazione laterale (telefono) | 516 ms, metà a 33 ms (scatto) | 374 ms, metà a 234 ms (Esc) | no | — | non provato |
| Tooltip copia | non misurato | non misurato | no | non provato | non provato |
| Caricatore a mosaico | non misurato | sostituito dai risultati | no | non provato | non provato |
| Carosello | non misurato | — | — | non provato | non provato |

Con `prefers-reduced-motion: reduce`: 0 animazioni in corso e 97 regole `@media (prefers-reduced-motion)` nei fogli [M/L].

## Cosa non si è potuto osservare
Curve esatte; durata del tooltip e del caricatore; auto-avanzamento e scorrimento del carosello; apertura delle sezioni del menu desktop; interruzioni a metà; scorrimento fluido o a scatto della pagina (nessuna libreria rilevata; `scroll-behavior: auto`).
