#!/bin/bash
# Giro 2, completamento: ciò che il giro finale (giro-finale-2.sh) ha misurato prima dell'ultimo ritocco ai fogli di stile (testata a 100 e 200 %),
# le misure nuove (metodo), i controlli sul testo e sul sito, il catalogo, e le stesse misure sulla copia di prima (prova che falliscono lì).
# Uso: giro-finale-3.sh <corsa> <sito> <copia di prima>
set -u
CORSA="$1"; SITO="$2"; PRIMA="$3"; D="/workspace/LUMO CLI/design/revisione-2026-12-21/costruzione"; T="$D/strumenti"; O="$D/giro-2/finale/$CORSA"; M="$O/misure"
export PLAYWRIGHT=/workspace/test-playwright/node_modules/playwright/index.mjs
SK=/home/dev/.claude/plugins/cache/swissknife/swissknife/0.56.2/skills/design-system-generator/scripts
mkdir -p "$O" "$M"; cd "/workspace/LUMO CLI"
run() { nome="$1"; shift; "$@" > "$O/$nome.txt" 2>&1; echo "$nome uscita $?" >> "$O/riepilogo.txt"; }
run testata-100 node "$T"/giro2.mjs testata "$SITO" "$M/testata-100.json"
run testata-200 node "$T"/giro2.mjs testata "$SITO" "$M/testata-200.json" 1920,1440,1280,1100,1024,900,820,700,640,520,440,390,360,320 --ingrandito 2
run metodo node "$T"/giro2.mjs metodo "$SITO" "$M/metodo.json"
run striscia node "$T"/giro2.mjs striscia "$SITO" "$M/striscia.json" 1920,1600,1440,1366,1280,1180,1100,1060,1024,900,820,700,640,600,520,440,412,390,360,340,320
run controlla-sito node design/percorso/lavoro/controlla-sito.mjs
run controprova-sito node design/percorso/lavoro/controprova-sito.mjs "$O/controprova-sito-cartella"
run controprova-versione node design/percorso/lavoro/controprova-versione.mjs "$O/controprova-versione-cartella"
run catalogo bash -c "cd /workspace/LUMO\ CLI/design/percorso && PROVE='$D/prove' RAPPORTO='$D/giro-2/rapporto-build.json' node lavoro/genera-catalogo.mjs && node lavoro/genera-dati-catalogo.mjs && node lavoro/controlli-catalogo.mjs chromium"
# le stesse misure sulla copia di prima: devono fallire dove il giudizio vedeva il difetto
run prima-testata node "$T"/giro2.mjs testata "$PRIMA" "$M/prima-testata.json" 1440,1100,820,640,390,320
run prima-striscia node "$T"/giro2.mjs striscia "$PRIMA" "$M/prima-striscia.json" 1440,1024,390 en,hu,de
run prima-modelli node "$T"/giro2.mjs modelli "$PRIMA" "$M/prima-modelli.json" 1440,1280 en,hu,de
run prima-integrazioni node "$T"/giro2.mjs integrazioni "$PRIMA" "$M/prima-integrazioni.json" 390,320 en,hu,de
run prima-ripiego node "$T"/giro2.mjs ripiego "$PRIMA" "$M/prima-ripiego.json" 1440 en,hu --solo "sessione.js non arriva|sessione.js va in errore"
run prima-testo200 node "$T"/giro2.mjs testo200 "$PRIMA" "$M/prima-testo200.json" 320,390 en,fi,de,sv,hu --ingrandito 2
run prima-metodo node "$T"/giro2.mjs metodo "$PRIMA" "$M/prima-metodo.json" 320,360 en,hu,da
echo FINE >> "$O/riepilogo.txt"
