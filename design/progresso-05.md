# Progresso incarico 05 (confronto dei riferimenti e base estetica)

Avvio e chiusura: 2026-12-13. Ruolo design-build, senza altri agenti. Fonti: le 16 cartelle di `design/riferimenti/`. Non letto `design/visione.json`: la base è composta senza visione.

| Unità | Stato | Note |
|---|---|---|
| Lettura di skill, `confronto.md`, `metodo.md` §3, strumenti | fatto | `confronta-riferimenti.mjs` e `base-estetica.mjs` letti per intero |
| Lettura delle 16 `osservazioni.json`, delle sezioni U1-U12, peculiarità e lacune delle schede, di `movimento.md` dove serviva, di foto e sorgenti grezzi | fatto | 308 osservazioni originali, 233 coppie caratteristica/ambito, quasi tutte di un solo sito |
| Normalizzazione in unità di confronto | fatto | 62 righe normalizzate con regola scritta; 49 osservazioni tenute come riga propria (47 righe); nessuna osservazione originale perduta (`mappa_osservazioni_originali`) |
| `design/confronto.json` | fatto | 109 righe; intersezione identica: solo `<title>` (banale); 4 sottogruppi dichiarati con criterio |
| `design/base.json` | fatto | 16 riferimenti, 85 misure, 63 colori, 48 caratteri, 114 durate CSS, 75 tempi visibili; senza visione; correzioni e avvertenze dichiarate |
| `design/confronto.md` | fatto | riassunto in testa (intersezione, sottogruppi, T1-T12, lacune T2, T11, T12), poi tabelle e sezioni per sito generate dal JSON, appendice con le regole |

## Controlli eseguiti (stessi file finali)
- `node confronta-riferimenti.mjs --controlla` su `confronto.json` e sulle 16 `osservazioni.json`: «Formato pulito».
- Rigenerazione: `node confronta-riferimenti.mjs design/confronto.json altro.json` dà `confronti`, `comuni_identiche`, `peculiarita`, `campione`, `riferimenti` uguali a quelli scritti.
- `node controlla-valori.mjs <token di prova> --base design/base.json`: la base è leggibile e traccia i colori e i caratteri.
- Impronte sha256 (13/12/2026): base.json 52b428bc…8e03, confronto.json ab2534c6…5c10, confronto.md efd19d3e…2f80 (il md può cambiare solo per correzioni di testo).
- Ultimo comando: `node confronta-riferimenti.mjs --controlla design/confronto.json design/riferimenti/*/osservazioni.json`.

## Problemi aperti (non miei da decidere)
- `design/riferimenti/aether-1/valori/testo-specs-dom.json` non è JSON (è il testo del DOM, esiste già come `.txt`): `base-estetica.mjs` si ferma su quel file. Per rifare la base direttamente da `design/riferimenti` va rinominato da chi ha visitato aether-1. Non ho cancellato né rinominato nulla.
- `valori.js` legge male `oklch()` (Lonely Planet): colori tolti dalla base e sostituiti con quelli risolti con canvas (`colori-risolti-fondi.json`), con quota per conteggio di elementi. Lo stesso strumento andrebbe corretto o il visitatore dovrebbe risolvere sempre i colori con canvas.
- I sorgenti di AWS Builder Center, Pixis, Suno Studio e Tailscale (T11) sono nelle schede e non come file grezzo (manca l'output di curl); il sorgente di Wildlife Society è troncato a dodici voci di meta (og:image non verificabile).
- Lo script che costruisce il confronto (normalizzazione, specchio dei valori, assemblaggio) sta nella cartella di lavoro della sessione, non nel progetto: l'incarico ammette solo i file elencati. Il JSON contiene tutti i dati per rifare il confronto.
- Lacune forti per compito (dettaglio in `confronto.md`): T2 (4 siti su 11 osservati dichiarano limiti, 6 su 15 portano una fonte verificabile, nessuno ha una pagina di fiducia), T11 (nessuna anteprima resa guardata), T12 (nessun sito provato con testi lunghi, altri alfabeti, cambio lingua), T5 (nessun controllo comparabile alle modalità).
- Da chiedere ai raccoglitori o al proprietario: un riferimento per T2 fuori dal campione; la visita in altra lingua di Suno e Shopify; la riga A6 per Aether 1, AWS, Bruno Simon, Chronically Online, FOLLOW.ART; gli output grezzi di curl per i quattro siti.
