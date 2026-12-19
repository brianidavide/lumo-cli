# Progresso incarico 03-2 (posto lumo-visita-2)

Avvio: 2026-12-13. Strumento: Chrome MCP, isolatedContext lumo-visita-2.

| Riferimento | Stato | Note |
|---|---|---|
| chronically-online | finito (scheda, movimento, osservazioni.json controllato, valori/, foto/, video/) | lacune nella scheda: scrub, uscita hover, no-JS |
| lonely-planet-venezia | finito (scheda, movimento, osservazioni.json controllato, valori/, foto/, video/) | lacune: cambio lingua, cookie, movimento ridotto, no-JS; valori.js legge male oklch (colori risolti a parte) |
| aether-1 | consegnato con BLOCCO: il Chrome del posto non ha WebGL, scena 3D non osservata (scheda, movimento, osservazioni.json controllato) | da rifare con WebGL |
| the-spark | consegnato con BLOCCO PARZIALE: senza WebGL il racconto non avanza; visti ingresso, avvio (gesto sintetico) e telefono (scheda, movimento, osservazioni.json controllato) | da rifare con WebGL e una rotellina vera |

Ultimo comando: confronta-riferimenti.mjs --controlla the-spark/osservazioni.json (pulito). Schede del posto chiuse con close_page.
Problemi aperti: (1) WebGL assente nel Chrome del posto lumo-visita-2 (webgl e webgl2 null) -> Aether 1 non visto, The Spark visto solo fino al capitolo 01; chrome.mjs stato dice «scheda grafica» ma il Chrome non crea contesti WebGL. (2) valori.js legge male i colori oklch() (Lonely Planet): colori risolti a parte. (3) Nessun gesto di rotellina vera, tenere premuto vero o tocco col dito possibile con Chrome MCP.
