# Inventario del movimento: The Wildlife Society (ID 4)

Visita 2026-12-13, Chrome MCP (Chrome 158 della skill), 1440x900 densità 1 e 390x844 densità 2 `mobile,touch`. **[M]** misurato (`video/m-*/misure.json` da `movimento-visibile.mjs`, runtime), **[S]** stima dai fotogrammi, **[I]** interpretazione. Precisione di un fotogramma (33-66 ms). Il sito è WordPress con jQuery; nessun GSAP (`window.gsap` falso [M]); gli `ease` dei movimenti fatti da script non sono stati estratti. Due `<video>` muti in loop (globo wireframe) nel DOM. Fotogrammi al secondo non misurati.

## A. Transizioni CSS dichiarate [M]
300 ms `ease` su `background-color, box-shadow, all, color, opacity, transform` (17-20 elementi: pulsanti, link, nav), 750 ms `ease` su `opacity` (4 elementi, eroe) (`valori/desktop-primo-schermo.json`). Nessuna animazione continua rilevata dal browser (`getAnimations` = 0 con movimento ridotto).

## B. Scene

### E1. Arrivo: titolo a strisce
- **Prova**: `video/01-arrivo-desktop.mp4` (`m-01-arrivo`), `foto/001`.
- **Valori** [M]: tratto 1: 216 ms (0,71-0,92 s), 85% dello schermo al massimo e alla fine 16%: un cambio di pagina che si posa; tratto 2: 1499 ms (1,27-2,77 s), 16% dello schermo (zona 30,201 1329x657): il 51% dei punti sfuma, 41% salta; metà del cambiamento entro 500 ms, nove decimi entro 933 ms. [S] sono i blocchi verdi del titolo e la foto dei bisonti che compaiono.
- **Curva**: la transizione dichiarata è 750 ms `ease` su opacity per 4 elementi (non collegata con certezza).
- **Varianti**: telefono: non registrato; movimento ridotto: non registrato l'arrivo.

### E2. Mega menu al passaggio del mouse
- **Prova**: `video/03-hover-menu-desktop.mp4` (`m-03-menu`), `video/04-menu-chiusura-esc-desktop.mp4` (`m-04-chiusura`), `foto/002`.
- **Apertura** [M]: 299 ms visibili (0,51-0,81 s), fino al 70% dello schermo (pannello 650 px alto a tutta larghezza), il 69% dei punti salta (il bordo del pannello che passa), 19% sfuma, 12% spostato; metà del cambiamento entro 99 ms, nove decimi entro 233 ms.
- **Chiusura con ×** [M]: 300 ms (8,15-8,45 s), 69% dello schermo, 84% salta, metà entro 100 ms, nove decimi entro 233 ms: **uguale all'apertura**.
- **Esc**: nessun effetto (nel video nessun cambiamento fra l'Esc e il clic sulla ×, 8 s; il menu è rimasto `visibility: visible`, altezza 650 px) [M].
- **Il pannello contiene** 25 voci di destinazione, social e seconda riga di azioni (foto 002).
- **Interruzione**: non provata (uscita del mouse a metà apertura).

### E3. Pannello «DONATE» laterale
- **Prova**: `video/05-donate-pannello.mp4` (`m-05-donate`), `foto/003`.
- **Valori** [M]: 299 ms visibili (0,43-0,73 s), 11% dello schermo (zona 1155,150 270x570), il 72% dei punti salta (bordo che passa), 19% spostato, 9% sfuma; metà entro 133 ms, nove decimi entro 233 ms. Il pannello entra da destra [S dalla striscia].
- **Chiusura**: effettuata con clic via script (nessuna registrazione): **non misurata**.
- **Focus**: resta su `BODY` [M].

### E4. Scene a scorrimento (cerchio, parole enormi, immagini orizzontali)
- **Prova**: `video/02-scorrimento-desktop.mp4`, `video/foglio-02.jpg`, `foto/004`.
- **Osservato [F]**: (a) una foto aerea del ponte faunistico dentro un cerchio che cresce dallo schermo verde fino a coprire quasi tutto (`foto/004`, a 1500 px il cerchio occupa 1400 px di larghezza); (b) «STRENGTH IN NUMBERS» e «TWS MEMBERSHIP» come parole enormi a contorno che si muovono con lo scorrimento (nel foglio la seconda è tagliata a metà dal bordo); (c) due foto (giraffa e geco) affiancate che entrano orizzontalmente; (d) citazione con sfondo di foto che scorre più lento [S].
- **Non misurato**: durata, scrub o attivazione per soglia, curve: lo scorrimento era programmato a velocità costante (33 s per 8586 px, ~260 px/s) e non è una rotella vera; non ho estratto le posizioni dei trigger (nessuna libreria globale esposta). Il cerchio e le parole sono quindi **descritti da fotogrammi, non misurati**.
- **Movimento ridotto**: non provato su queste scene.

### E5. Contatori «Strength in Numbers»
- **Prova**: `video/07-contatori-desktop.mp4` (non misurato con `movimento-visibile`; la misura è in JS), campioni ogni 150 ms [M].
- **Valori** [M]: quando la sezione entra in vista i numeri salgono da 0: 2 000 → campioni 100, 233, 399, 550, 699, 833, 1 000, 1 150, 1 316, 1 466, 1 616, 1 766, 1 916, 2 000 (stop a 2 111 ms); gli altri (32, 900, 10 000) in parallelo. Passi quasi uguali: andamento lineare per l'intera durata (~2,1 s), arresto brusco al valore.
- **Trigger**: ingresso in vista (la sezione è a 841 px dall'alto dopo il reload, quindi parte allo scorrimento di 800 px) [M].
- **Movimento ridotto** [M]: i numeri compaiono già al valore finale (2 000 / 32 / 900 al primo campione a 200 ms).
- **Ciclo di vita**: prima visita per questa sessione; non provato il ritorno (ripetizione dopo l'uscita dalla vista).

### E6. Globo wireframe (video)
- **Prova**: DOM e `foto-02` (foglio): due `<video>` `autoplay muted loop` (`Earth-Outline-Video-Green-Cyan.webm`), larghezza 1240 px nel primo, nel DOM [M]. La riproduzione non è stata registrata né misurata: letture di `paused` incoerenti (true senza movimento ridotto, false con) → **non attendibile**.

### E7. Menu telefono
- **Prova**: `video/06-menu-mobile.mp4` (`m-06-menu-mobile`), `foto/008`.
- **Apertura** [M]: 300 ms visibili (0,47-0,77 s), 53% dello schermo, 62% salta, 30% sfuma; metà entro 133 ms, nove decimi entro 233 ms. **Chiusura**: il secondo clic è nel video ma non separato in un tratto chiaro (tratti di 1-2 fotogrammi a 2,0; 3,0; 3,9 s): **non misurata**.

### E8. Hover e focus dei link e dei pulsanti
- **Hover**: la voce di nav attiva diventa ciano `#00fbff` e sottolineata (`foto/002`); non registrato il passaggio.
- **Focus da tastiera**: nessun cambiamento visibile (outline `none`, box-shadow `none`, nessuna decorazione): **assenza di stato** [M/F `foto/006`].

## C. Riepilogo per il confronto

| Gesto | Durata visibile | Metà cambiamento | Come cambia ciò che c'era |
|---|---|---|---|
| Arrivo, titolo e foto | 1499 ms | 500 ms | sfuma 51% |
| Mega menu, apertura | 299 ms | 99 ms | salta 69% |
| Mega menu, chiusura (×) | 300 ms | 100 ms | salta 84% |
| Pannello donazioni, apertura | 299 ms | 133 ms | salta 72% |
| Menu telefono, apertura | 300 ms | 133 ms | salta 62% |
| Contatori | ~2100 ms (JS) | non applicabile | lineare |

## D. Gesti che il prodotto avrà di sicuro, e che qui ci sono
- **Pannello/menu che si apre e chiude**: sì, a due versi, simmetrico (E2: 299/300 ms). **Pannello laterale**: sì (E3). **Menu telefono**: apertura sì (E7). **Cambio di tema**: no. **Cambio di vista**: non percorso (solo la home).

## E. Lacune dichiarate
Easing dei movimenti da script non estratti; scene a scorrimento descritte da fotogrammi e non misurate; chiusura del pannello donazioni e del menu telefono non misurate; riproduzione del video del globo non osservata; interruzioni non provate; ritorno dei contatori non provato; arrivo con movimento ridotto non registrato; fotogrammi al secondo e CPU non misurati.
