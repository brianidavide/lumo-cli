#!/usr/bin/env python3
"""Riassume il log di esame-impaginazione.mjs / dispositivi-qa.mjs: per ogni segnalazione (categoria, elemento) quante pagine e misure la ripetono,
con un esempio. Uso: riassumi-esame.py <log> [--righe N]"""
import re, sys, collections
log = open(sys.argv[1], encoding='utf8').read().split('\n')
n = int(sys.argv[sys.argv.index('--righe') + 1]) if '--righe' in sys.argv else 40
voci = collections.OrderedDict(); intest = None
CAT = r'(SCORRE DI LATO|FUORI VISTA|COPERTO DOPO IL GESTO|NON APERTO|ERRORE IN VISTA|TAGLIATO SOTTO|TAGLIATO|SPEZZATA|A CAPO NEL MEZZO|ESCE|SOPRA|TASTI SOPRA|UNA PAROLA PER RIGA|STRETTO|COPERTO|COMPOSIZIONE|FUORI|NON SEGUE)'
for r in log:
    m = re.match(r'^(\S.*?) · (\d+×\d+)(?: · (.*))?:\s*$', r)
    if m: intest = (m.group(1), m.group(2)); continue
    m = re.match(r'^(?:NO|ok)\s+(\S+) · (.+? \d+×\d+)\s*$', r)  # dispositivi-qa: «NO  pagina · Telefono 390×844»
    if m: intest = (m.group(1), m.group(2)); continue
    m = re.match(r'^\s+' + CAT + r' (.*)$', r)
    if m and intest:
        cat, resto = m.group(1), m.group(2)
        el = re.sub(r'\s+largo.*$', '', re.sub(r'«[^»]*»', '«…»', resto))[:70]
        voci.setdefault((cat, el), []).append((intest, resto[:110]))
print(f'{sum(len(v) for v in voci.values())} segnalazioni, {len(voci)} tipi')
for (cat, el), v in sorted(voci.items(), key=lambda x: -len(x[1]))[:n]:
    pagine = sorted({a[0] for a, _ in v}); misure = sorted({a[1] for a, _ in v})
    print(f'{len(v):5d}  {cat} {el} | pagine {len(pagine)} ({", ".join(pagine[:3])}) | misure {len(misure)} ({", ".join(misure[:4])})')
    print(f'         es: {v[0][1]}')
