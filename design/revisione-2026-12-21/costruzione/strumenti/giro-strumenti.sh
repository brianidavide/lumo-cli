#!/bin/bash
# Gli strumenti di questo incarico, uno dopo l'altro sul sito costruito, con l'esito di ognuno in esiti/<corsa>/ (cartella nuova per ogni corsa).
# Uso: giro-strumenti.sh <corsa> <sito>
set -u
CORSA="$1"; SITO="$2"; D="/workspace/LUMO CLI/design/revisione-2026-12-21/costruzione"; T="$D/strumenti"; O="$D/esiti/$CORSA"; M="$D/misure/$CORSA"
export PLAYWRIGHT=/workspace/test-playwright/node_modules/playwright/index.mjs
mkdir -p "$O" "$M"
cd "/workspace/LUMO CLI"
run() { nome="$1"; shift; "$@" > "$O/$nome.txt" 2>&1; echo "$nome uscita $?" >> "$O/riepilogo.txt"; }
run sfora node "$T"/sfora.mjs "$SITO" "$M/sfora.json" 320,340,360,390,412,600,768,1024,1440
run piede-320-640 node "$T"/piede.mjs "$SITO" "$M/piede.json" 300,310,320,330,340,350,360,370,380,390,400,412,430,460,500,540,600,640
run piede-x125 node "$T"/piede.mjs "$SITO" "$M/piede-x125.json" 320,390,600 1.25
run piede-x150 node "$T"/piede.mjs "$SITO" "$M/piede-x150.json" 320,390,600 1.5
run piede-x200 node "$T"/piede.mjs "$SITO" "$M/piede-x200.json" 320,390,600 2
run frammenti node "$T"/frammenti.mjs "$SITO" "$M/frammenti.json" 320,390,820,1440
run nomi node "$T"/nomi.mjs "$SITO" "$M/nomi.json" 1440,390
run aperti node "$T"/aperti.mjs "$SITO" "$M/aperti.json"
run testata node "$T"/testata.mjs "$SITO" "$M/testata.json"
run schermi node "$T"/schermi.mjs "$SITO" "$M/schermi.json"
echo FINE >> "$O/riepilogo.txt"
