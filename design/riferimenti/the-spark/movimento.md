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
