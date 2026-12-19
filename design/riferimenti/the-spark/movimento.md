# Movimento: The Spark (campione n. 8)

Visita del 13/12/2026, Chrome MCP (posto `lumo-visita-2`). **Limiti**: il Chrome non ha WebGL (cables.gl: «NO_WEBGL»); il racconto a scorrimento non ha avanzato con tasti né con rotellina sintetica;
il gesto «tieni premuto» è stato **sintetico** (eventi `pointerdown`/`mousedown` mandati con `evaluate_script`, 4 s, poi `pointerup`/`mouseup`/`click`). **M** misurato (movimento-visibile o runtime), **V** visto, **L** letto.

## Elenco degli effetti osservati

| ID | Effetto | Trigger | Bersagli e proprietà | Tempo | Curva | Funzione [I] | Prova |
|---|---|---|---|---|---|---|---|
| SP-01 | ingresso: grana e croci di allineamento sul nero | arrivo | sfondo: `backgroundPositionX/Y` | **200 ms** `ease`, infinita [L, valori.js]; il video registra variazioni continue dello schermo | `ease` | materia, tensione | `valori/desktop-capitolo-01-hud.json` |
| SP-02 | le tre righe dell'ingresso si compongono carattere per carattere | arrivo | testo su fondo bianco per riga (SplitText/TextPlugin letti nel sorgente) | **3217 ms visibili** (98 fotogrammi ogni 33 ms), metà a 1608 ms, nove decimi a 2885 ms; ogni punto passa in 0 ms (compare di colpo); salta 80%, sfuma 15% [M, `video/m01-arrivo`] | n/d | dichiarare le condizioni | `video/m01-arrivo/tratto-2.jpg`, `foto/001` |
| SP-03 | caricamento in alto a sinistra | arrivo | «SYS DOWNLOADING DATA PACKAGE...» ripetuto (due copie) | testo statico; resta | – | – | `foto/001` (V) |
| SP-04 | passaggio dall'ingresso al capitolo 01 dopo il gesto «tieni premuto» (sintetico) | pressione 4 s + rilascio | dissolvenza dell'ingresso, comparsa del cielo e dei riquadri HUD | tratto 1: **4241 ms visibili**, metà a 2334 ms, nove decimi a 3869 ms, ogni punto passa in 102 ms (mediana); sfuma 59%, salta 37%; tratto 2: **1699 ms**; tratto 3: 5217 ms [M, `video/m-02-hold`]; include il tempo di pressione di 4 s | n/d | avvio | `foto/002`, `video/m-02-hold/tratto-1.jpg` |
| SP-05 | indicatore del righello in alto | continuo dal capitolo 01 | `opacity` di `indicator` | **4500 ms** `linear`, infinita [L] | `linear` | segnala posizione | `foto/003`; `valori/telefono-intro.json` |
| SP-06 | transizioni dei riquadri | stato | `opacity, transform` 500 ms `ease`; `opacity` 1000 ms `ease` [L, valori.js] | 500/1000 ms | `ease` | entrata dei pannelli | valori |
| SP-07 | animazione `b` | continuo al telefono | non identificata | **200 ms** `linear`, infinita [L] | `linear` | – | valori (telefono) |
| SP-08 | scorrimento del racconto | rotellina/tasti | **non osservato**: PageDown ×2, ArrowDown, 30 eventi `wheel` da 120 px non cambiano lo schermo (nessun tratto in `video/m-04-ruota`); `scrollY` 0, documento 900 px | – | – | – | `video/03`, `video/04` |
| SP-09 | uscita dal capitolo/ritorno | – | non provati | – | – | – | – |

## Interruzioni, uscite, ripetizioni, varianti
- **Interruzione**: non provata; il tenere premuto rilasciato prima del tempo non è stato verificato (il rilascio è avvenuto dopo 4 s).
- **Ripetizione**: l'ingresso si ricompone a ogni ricarica (visto due volte: computer e telefono).
- **Telefono**: nessun movimento d'esperienza; un blocco di testo fisso «OH SNAP!» su nero con grana; le animazioni `indicator` 4500 ms e `b` 200 ms restano in esecuzione [M].
- **Movimento ridotto**: non provato.
- **Tastiera**: PageDown e ArrowDown non avanzano il racconto (senza WebGL).
- **Costo e controllo**: grana e indicatore continui; il suono ha un interruttore ON/OFF; nessun comando per fermare il movimento.
- **WebGL/3D**: il racconto è disegnato nel canvas di cables.gl; non misurabile nel DOM; qui assente.

## Che cosa si porta al sistema [I]
- Il meccanismo «tieni premuto per iniziare» con dissolvenza lenta (> 4 s) e l'avvertenza di ingresso sono da confrontare, non da copiare: un tempo di 4 s sarebbe un ostacolo per T4 (installare).
- Lacune: tutto il racconto, il suono, l'interruzione e il movimento ridotto.

---

# Seconda visita con WebGL (13/12/2026)

Posto `lumo-webgl`, WebGL in software. **⚠ LENTO**: 2,5 fps a 1440x813, 3,1 fps a 1024x576 (la misura usata per quasi tutto) [M]. I gesti di pressione sono sintetici (`isTrusted` falso); lo scorrimento è `scrollTop` sul contenitore `.scroll-container`,
non la rotellina. **M** misurato, **V** visto, **L** letto.

| ID | Effetto | Trigger | Bersagli e proprietà | Misura | Prova |
|---|---|---|---|---|---|
| SP-20 | prima scena: titolo «T H E S P A R K» che compare | primo tieni premuto | lettere spaziate in bianco su pittura nuvolosa, riquadri di tracking con linee di richiamo | solo foto e foglio di fotogrammi (il video non è misurabile: grana e scena sempre in moto, `movimento-visibile` non trova tratti) [V] | `foto/w02`, `video/foglio-w01-hold.png` |
| SP-21 | anello di scariche azzurre attorno alla torre | secondo tieni premuto | particelle/shader nel canvas | continuo; pulsa a ogni fotogramma [V] | `foto/w03`, `video/foglio-w01-hold.png` |
| SP-22 | **discesa della camera** lungo la torre e nei vicoli | scorrimento 0→100% del capitolo 01 | camera 3D e livelli dipinti con parallasse; sfocatura di profondità sui bordi | avanzamento a 100 px ogni 1,5 s: `progress` 0 → 7 → 14 → 21 → 22 → 23 → 25 → 28 → 31 → 35 (non lineare: rallenta a metà, riprende) [M, variabile `data-progress`] | `foto/w04`-`w08` |
| SP-23 | didascalia a riquadri bianchi con testo nero | scorrimento | testo che compare per righe, nuova didascalia ogni circa 20% | [V] | `foto/w04`, `w05`, `w12` |
| SP-24 | elenco «IDENTIFYING SUBJECT / SUBJECT: SPARK / CAPTURING NEURAL ACTIVITY / TRANSCODING OUTPUT» con la riga attiva evidenziata | scorrimento | `opacity`, fondo | [V] | `foto/w04`, `w05` |
| SP-25 | **passaggio di capitolo** (01→02, 02→03, 03→04, 04→05, 05→06) | pressione sintetica sul comando in fondo | cambia scena 3D e palette; il numero del capitolo cambia | dopo la pressione `data-scene` passa al valore successivo entro 3-6 s di orologio (a 3 fps); il progresso si azzera; `scene-change` = 1 per un campione [M] | `foto/w09`, `w11`, `w14`, `w16`, `w20`-`w21` |
| SP-26 | cambio del linguaggio dell'interfaccia alla scena 5 | passaggio 04→05 | HUD con VT323 a spigoli vivi → PP Eiko serif, pillola tonda, reticolo circolare; palette da notte a giorno | prima/dopo [V] | `foto/w15` → `w16` |
| SP-27 | titolo e liste del finale che compaiono parola per parola | scorrimento in fondo alla scena 6 | `TextPlugin`/`SplitText` di GSAP; due liste con puntini | [V: «A Great Idea Just Needs Someone Brave Enough» a metà del testo] | `foto/w22` |
| SP-28 | comando di avanzamento che compare solo a fine corsa | fine dello scorrimento di un capitolo | opacità del comando (0 → 1) | variabile `show-next-button` 0 → 1 [M] | log |
| SP-29 | testi dei comandi per capitolo | avanzamento | CONTINUE / RUN AWAY / ESCAPE / FIGHT / SAY GOODBYE / RESTART THE EXPERIENCE | [L, DOM] | `foto/w08`, `w13`, `w19` |

Interruzioni e inversioni: non provate (rilascio della pressione prima del tempo; scorrimento all'indietro nei capitoli). Scorrimento all'indietro: `scrollTop = 0` all'inizio del capitolo 2 e 3 è tornato al principio senza errore [M, parziale].
Movimento ridotto non provato. Suono: nessun suono registrato. Costo: scena continua (canvas) con grana e linee di scansione sempre in moto; nessun comando per fermarlo; ⚠ LENTO.
Trasferimento (proposta): passaggio per capitoli con un comando che cambia testo; didascalia da registro, tempo del racconto governato da chi scorre. Il comando a pressione lunga è una scelta da escludere per un prodotto che chiede velocità.
