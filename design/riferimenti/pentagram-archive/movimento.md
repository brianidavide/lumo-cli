# Inventario del movimento: Pentagram Archive (ID 3)

Visita 2026-12-13, Chrome MCP (Chrome 158 della skill), 1440x900 densità 1 e 390x844 densità 2 `mobile,touch`. **[M]** misurato (`video/m-*/misure.json` da `movimento-visibile.mjs`, runtime), **[S]** stima dai fotogrammi, **[I]** interpretazione. Precisione di un fotogramma (33-100 ms). Applicazione JavaScript senza libreria globale nota (`window.gsap` assente [M]); gli `ease` delle singole animazioni non sono stati estratti, tranne quelli dichiarati nelle transizioni CSS di `valori.js`. Nessun canvas né 3D (0 canvas [M]). Fotogrammi al secondo non misurati. Movimento ridotto non provato su questo sito.

## A. Transizioni CSS dichiarate [M] (`valori/desktop-risultati.json`, `valori/desktop-primo-schermo.json`)
1000 ms `ease` su `transform, opacity` (24 elementi: le immagini dei risultati), 500 ms `cubic-bezier(0.4,0,0.2,1)` su `opacity` (12), 500 ms `cubic-bezier(0,0,0.65,1)` su `all` (12), 150 ms `cubic-bezier(0.4,0,0.2,1)` su `all` (2), 300 ms lineare (1), 500 ms `ease` su `opacity` (una animazione). Al telefono solo 300 ms lineare sul primo schermo e le stesse 1000/500/500 ms sui risultati.

## B. Scene

### E1. Dialogo di benvenuto (arrivo)
- **Prova**: `video/01-arrivo-desktop.mp4` (`m-01`), `foto/001`, `002`.
- **Funzione**: presenta lo strumento e chiede un gesto («Explore the Archive»). [I]
- **Trigger**: caricamento della pagina `/archive` alla prima visita (non riapparso alla seconda visita nella stessa sessione al telefono, né sui risultati diretti).
- **Valori** [M]: tratto 1: 350 ms visibili (0,63-0,98 s) nella zona 513,180 417x537: la scheda compare (metà e nove decimi del cambiamento non distinguibili, 0 e 284 ms); tratto 2: 771 ms (1,32-2,09 s) nella zona della testata (24,0 1392x51): compaiono «Archive» e le voci. Il pulsante resta grigio dopo 4 s: stato di riposo, non di caricamento. Il disco di luce tenue dietro la scheda è visibile in `foto/002` (zona a 440-1000 x 400-500) e non l'ho misurato.
- **Curva**: non ispezionata. **Fisica**: nessuna.

### E2. Chiusura del dialogo e testo che si scrive da solo
- **Prova**: `video/02-esplora-archivio.mp4`, `m-02/`.
- **Chiusura** [M]: 533 ms visibili (0,51-1,04 s), 25% dello schermo, metà entro 317 ms, nove decimi entro 533 ms: la scheda sfuma (e il disco di luce con lei).
- **Testo d'esempio** [M]: tratti da 2 a 7 (1,46-3,56 s): un carattere appare ogni ~0,3-0,5 s (istanti 1,46, 1,76, 2,16, 2,75, 3,15, 3,56 s), ognuno è un cambio istantaneo in un rettangolo di 9-15x18 px. Il testo scelto («geometric logos») cambia da visita a visita (`foto/003`: «geometric logos»; `foto/012` al telefono: «billboards in New York»). Cursore lampeggiante a fine scrittura [F].
- **Controllo**: nessuno (si ferma digitando). **Movimento ridotto**: non provato.

### E3. Risultati: ingresso della griglia
- **Prova**: `video/03-ricerca-logo.mp4` (`m-03-ricerca`), `video/06-ricerca-per-colore.mp4` (`m-06`), `foto/004`, `009`.
- **Trigger**: invio della ricerca o clic su una tinta.
- **Valori** [M]: ricerca testuale: 1534 ms visibili (2,22-3,75 s), fino al 36% dello schermo; il 62% dei punti sfuma, 19% salta, 19% spostato; metà del cambiamento entro 450 ms, nove decimi entro 951 ms; ogni punto passa da prima a dopo in 399 ms (mediana). Ricerca per colore: 1430 ms visibili (1,00-2,43 s), 40% dello schermo, metà entro 300 ms, nove decimi entro 749 ms. Dichiarate nel CSS: 1000 ms `ease` su `transform, opacity` per immagine (24 volte): **l'ingresso è sfalsato per immagine** [S dai tempi], non verificato fotogramma per fotogramma.
- **Bersagli**: immagini della griglia; la barra di ricerca che sale in testata (nella ricerca testuale).
- **Interruzione**: non provata (nuova ricerca durante l'ingresso).

### E4. Passaggio del mouse su un risultato
- **Prova**: `foto/005` (nessun video del solo hover: **non misurato**).
- **Osservato [F/M]**: l'immagine passa da 234 a 246 px di larghezza (scala ~1,05), compare la didascalia in basso al centro («London Design Festival 2021 / Domenic Lippa») che si sovrappone alle immagini sotto. Durata e curva non misurate (transizione CSS da 150 ms `cubic-bezier(0.4,0,0.2,1)` dichiarata per 2 elementi, non collegata con certezza).

### E5. Apertura di un elemento
- **Prova**: `video/04-apri-elemento.mp4`, `m-04-elemento/`, `foto/006`, `007`.
- **Valori** [M]: tratto 1: 666 ms (0,46-1,13 s), 3% dello schermo (zona 111,255 885x612): il 46% dei punti salta, 42% sfuma; metà entro 200 ms; tratto 2: 167 ms (1,51-1,68 s), 39% dello schermo, 94% salta (arrivo del testo/dock); tratto 3: 901 ms (2,08-2,98 s), 38% dello schermo, il 59% sfuma, metà entro 184 ms (le immagini affini sotto entrano).
- **Nota**: la pagina cambia indirizzo (`/archive/item/33136`) a pagina nuova, senza trasformazione condivisa fra l'immagine cliccata e quella grande (non rilevata: l'immagine grande compare con dissolvenza). [S]

### E6. Palette dei colori
- **Prova**: `video/05-palette-colore.mp4` (`m-05`), `foto/008`.
- **Valori** [M]: 283 ms visibili (0,41-0,69 s), 43% dello schermo (la pagina è anche scesa di scroll per portare il dock in vista: lo scorrimento è dentro questa misura, non attribuibile solo alla pillola). La pillola compare insieme ai cinque colori; `aria-expanded` passa a true [M].
- **Chiusura**: non registrata.

### E7. Scorrimento dei risultati e caricamento di altri
- **Prova**: `video/07-scorri-risultati.mp4` (non misurato con `movimento-visibile`: lo scorrimento continuo tiene lo schermo sempre in cambiamento), `foto/010`.
- **Valori** [M]: scorrimento programmato (JS `scrollTo`, 8 s): le immagini passano da 25 a 49 nel DOM; scroll totale 1297 px. Nessun effetto legato allo scorrimento (non `scrub`): le immagini entrano con la transizione E3 quando arrivano nella vista [S, non verificato].

### E8. Telefono: menu «About» e ricerca
- **Prova**: `video/08-mobile-menu-e-ricerca.mp4` (`m-08`), `foto/013-015`.
- **Apertura** [M]: 1272 ms visibili (0,49-1,76 s), 52% dello schermo (zona 20,69 353x485), metà entro 183 ms, nove decimi entro 833 ms. **Chiusura** [M]: 416 ms visibili (10,27-10,69 s), 53% dello schermo, metà entro 200 ms, nove decimi entro 300 ms: **la chiusura è un terzo dell'apertura**.
- **Ricerca**: la pagina dei risultati arriva da nera (`foto/014` colta a 0-1 s di attesa) a piena in circa 3 s.
- **Tocco**: provato con clic di Chrome MCP (mouse): non è un test del dito.

## C. Riepilogo per il confronto

| Gesto | Durata visibile | Metà cambiamento | Come cambia ciò che c'era |
|---|---|---|---|
| Dialogo di benvenuto, compare | 350 ms | non distinguibile | sfuma |
| Dialogo, chiusura | 533 ms | 317 ms | sfuma |
| Ingresso risultati (testo) | 1534 ms | 450 ms | sfuma 62% |
| Ingresso risultati (colore) | 1430 ms | 300 ms | n/d |
| Apertura elemento | 666 + 901 ms (due tratti) | 200 / 184 ms | salta 46% / sfuma 59% |
| Palette (con scroll) | 283 ms | 0 ms | n/d |
| Menu About al telefono, apertura | 1272 ms | 183 ms | n/d |
| Menu About al telefono, chiusura | 416 ms | 200 ms | n/d |

## D. Gesti che il prodotto avrà di sicuro, e che qui ci sono
- **Pannello/menu che si apre e chiude**: sì, a due versi, con asimmetria misurata (E8: apertura 1272 ms, chiusura 416 ms). **Dialogo modale**: sì (E1-E2). **Cambio di vista**: sì (E3, E5). **Cambio di tema**: no.

## E. Lacune dichiarate
Easing dei singoli tween non estratti; hover non registrato; interruzioni e ripetizioni non provate; chiusura della palette non registrata; movimento ridotto non provato; ingresso sfalsato delle immagini non verificato fotogramma per fotogramma; fotogrammi al secondo e CPU non misurati; dialogo al telefono alla prima visita non visto.
