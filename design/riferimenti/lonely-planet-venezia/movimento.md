# Movimento: Lonely Planet, Venezia (campione n. 6)

Visita del 13/12/2026, Chrome MCP (posto `lumo-visita-2`). Misure di `movimento-visibile.mjs` in `video/m-*/misure.json`; fotogrammi ogni
33-150 ms, macchina con carico ~3-4. **M** misurato, **V** visto, **L** letto da runtime, **I** interpretazione. La pagina non usa librerie di
animazione visibili (nessun GSAP/Lenis in cerca); le transizioni sono CSS e il menu è un'isola JavaScript (Astro) [L, sorgente].

## Elenco degli effetti

| ID | Effetto | Trigger | Bersagli e proprietà | Tempo | Curva | Funzione [I] | Prova |
|---|---|---|---|---|---|---|---|
| LP-01 | arrivo della pagina | caricamento/ricarica | nessuna animazione progettata: `getAnimations()` = 0; il video mostra solo il ripaint della ricarica (un fotogramma bianco, poi composizione completa) | 499 ms visibili dal bianco alla composizione, metà a 166 ms [M] (tempo della rete e della macchina, non dell'effetto) | – | – | `video/m01-arrivo/tratto-1.jpg` |
| LP-02 | mega menu «DESTINATIONS» | passaggio del mouse sulla voce (`aria-expanded` passa a `true`) | pannello a larghezza piena sotto la testata e velo scuro sulla pagina; voce attiva con fondo grigio e puntino blu sotto | **134 ms visibili**, 5 fotogrammi ogni 34 ms, la comparsa è un taglio (100% salta, 0% sfuma, ogni punto 0 ms) [M, `video/m-02-menu-destinazioni-desktop`] | n/d | dare accesso rapido alle destinazioni, senza clic | `foto/004`, strisce |
| LP-03 | permanenza del menu | mouse spostato sul tasto Condividi | il menu resta aperto (`aria-expanded` `true` dopo 1,8 s) | – | – | – | `evaluate_script` (M) |
| LP-04 | chiusura del mega menu con Esc | tasto Esc | pannello e velo spariscono | **un solo fotogramma**: cambio istantaneo, 84% dello schermo [M, `video/m-03-menu-chiusura-esc`] | – | – | `aria-expanded` `false` dopo il tasto |
| LP-05 | tasto Condividi che si apre in linea | clic | la pillola si allarga con sei icone; il resto della pagina scende di 62 px | non registrato in video (solo foto prima/dopo) | non misurata | – | `foto/001` → `foto/005` (V) |
| LP-06 | menu al telefono (pannello a tutta altezza) | tocco (arrivato come clic) sul pulsante a tre righe, che diventa X | la voce di testata cambia in X (fondo grigio), l'elenco bianco occupa il resto; corpo bloccato (`overflow: auto hidden` letto sul body) | apertura **184 ms** visibili (6 fotogrammi ogni 34 ms), metà a 84 ms, nove decimi a 150 ms [M, `video/m-04-menu-tel`] | n/d | sostituire la pagina con la navigazione | `foto/009` |
| LP-07 | chiusura del menu al telefono con Esc | Esc | l'elenco sparisce, `overflow` torna `visible` | un fotogramma (cambio istantaneo, 79% dello schermo) [M] | – | – | `video/m-04-menu-tel/tratto-3.jpg` |
| LP-08 | carosello dei libri | clic su «Next slide» (freccia destra) | scorrimento orizzontale delle schede; | **629 ms visibili**, 15 fotogrammi ogni 33 ms, metà a 296 ms, nove decimi a 395 ms; ogni punto passa in 100 ms (mediana) [M, `video/m-05-carosello`, telefono] | n/d | sfogliare i libri consigliati | `foto/011` |
| LP-09 | colore delle voci e dei link | hover/fuoco | `color` 150 ms `cubic-bezier(0,0,.2,1)`; `all` 150 ms `cubic-bezier(.4,0,.2,1)` [L, valori.js] | 150 ms | esatte (L) | risposta al passaggio | `valori/desktop-primo-schermo.json` |
| LP-10 | voci del selettore lingua | hover | fondo grigio e grassetto (`hover:bg-secondary`, `hover:font-bold`) [L, classi] | transizione di colore, non misurata | – | – | `foto/007` (V) |
| LP-11 | skip link | primo Tab | il collegamento «Skip to Main Content» appare in alto a sinistra (rettangolo 251x48 a 8,8) | non misurato | – | – | `foto/012` |

## Interruzioni, uscite, ripetizioni, varianti
- **Uscita**: il menu si apre in 134 ms (computer) o 184 ms (telefono) e si chiude con Esc in un fotogramma; nessuna uscita visibile: un
  taglio. Apertura e chiusura non sono simmetriche. La chiusura con il clic fuori dal pannello non è registrata [lacuna].
- **Interruzione**: non provata (aprire/chiudere in fretta, passare da una voce all'altra del menu con il mouse).
- **Movimento ridotto**: non provato come stato separato; non ci sono animazioni a riposo e il resto è CSS di 150 ms o salti.
- **Scroll**: nessun effetto legato allo scorrimento rilevato (testata non fissa, nessun indicatore, nessuna comparsa progressiva vista a 1000, 4142
  e fondo pagina) [V].
- **Telefono**: stessi effetti, il menu è un pannello a tutta pagina; il passaggio del mouse non esiste.
- **Tastiera**: Esc chiude il menu al computer e al telefono; il fuoco visibile non è stato misurato oltre allo skip link.
- **Costo e controllo**: nessun movimento continuo; nessun costo misurato.

## Che cosa si porta al sistema [I]
- Meccanismo comune da confrontare: apertura di un pannello di navigazione (LP-02, LP-06) breve e a taglio, chiusura istantanea con Esc.
- Peculiarità: un solo sito dove il menu da hover resta aperto finché non si chiude; sito che non usa il movimento per nulla di non funzionale.
- Lacune: carosello al computer, tasto condividi in movimento, uscita con il clic fuori, interruzioni.
