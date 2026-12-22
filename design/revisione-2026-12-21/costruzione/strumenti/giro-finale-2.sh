#!/bin/bash
# Giro 2 (incarico 25, ruolo build): i miei strumenti di sempre (giro-finale.sh) e le misure nuove del giro (giro2.mjs), sul sito costruito, uno dopo l'altro.
# Uso: giro-finale-2.sh <corsa> <sito>   — scrive in giro-2/finale/<corsa>/
set -u
CORSA="$1"; SITO="$2"; D="/workspace/LUMO CLI/design/revisione-2026-12-21/costruzione"; T="$D/strumenti"; O="$D/giro-2/finale/$CORSA"; M="$O/misure"
export PLAYWRIGHT=/workspace/test-playwright/node_modules/playwright/index.mjs
mkdir -p "$O" "$M"; cd "/workspace/LUMO CLI"
run() { nome="$1"; shift; case " ${SALTA:-} " in *" $nome "*) return;; esac; "$@" > "$O/$nome.txt" 2>&1; echo "$nome uscita $?" >> "$O/riepilogo.txt"; } # SALTA="nome nome": le misure già fatte altrove sugli stessi file
run testata-100 node "$T"/giro2.mjs testata "$SITO" "$M/testata-100.json"
run testata-200 node "$T"/giro2.mjs testata "$SITO" "$M/testata-200.json" 1920,1440,1280,1100,1024,900,820,700,640,520,440,390,360,320 --ingrandito 2
run testata-150 node "$T"/giro2.mjs testata "$SITO" "$M/testata-150.json" 1440,1100,820,640,390,320 --ingrandito 1.5
run striscia node "$T"/giro2.mjs striscia "$SITO" "$M/striscia.json" 1920,1600,1440,1366,1280,1180,1100,1060,1024,900,820,700,640,600,520,440,412,390,360,340,320
run modelli node "$T"/giro2.mjs modelli "$SITO" "$M/modelli.json"
run integrazioni node "$T"/giro2.mjs integrazioni "$SITO" "$M/integrazioni.json"
run primoschermo node "$T"/giro2.mjs primoschermo "$SITO" "$M/primoschermo.json"
run senzajs node "$T"/giro2.mjs senzajs "$SITO" "$M/senzajs.json"
run testo200 node "$T"/giro2.mjs testo200 "$SITO" "$M/testo200.json" 320,360,390,412,520,640,820,1024 --ingrandito 2
run ripiego node "$T"/giro2.mjs ripiego "$SITO" "$M/ripiego.json" 1440,390 "" --solo "sessione.js non arriva|sessione.js va in errore"
run schermi-390 node "$T"/schermi.mjs "$SITO" "$M/schermi.json"
run sfora node "$T"/sfora.mjs "$SITO" "$M/sfora.json" 320,340,360,390,412,600,768,1024,1140,1260,1440,1920
run frammenti node "$T"/frammenti.mjs "$SITO" "$M/frammenti.json" 320,390,820,1440
run nomi node "$T"/nomi.mjs "$SITO" "$M/nomi.json" 1440,390
run aperti node "$T"/aperti.mjs "$SITO" "$M/aperti.json"
run ancore node "$T"/ancore.mjs "$SITO" "$M/ancore.json"
run tastiera node "$T"/tastiera.mjs "$SITO" "$M/tastiera.json"
run piede node "$T"/piede.mjs "$SITO" "$M/piede.json" 300,320,340,360,390,430,500,600,640
run piede-x200 node "$T"/piede.mjs "$SITO" "$M/piede-x200.json" 320,390,600 2
echo FINE >> "$O/riepilogo.txt"
