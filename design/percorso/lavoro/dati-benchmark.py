#!/usr/bin/env python3
"""Numbers of the site's benchmark section, from one judged comparison folder of bench/.

    python3 design/percorso/lavoro/dati-benchmark.py <comparison dir> <date> <lumo-cli version> > site/assets/benchmark.json

The page draws bars, the per-task table and the work figures from this file, so the 24 languages
translate only labels and a new series changes numbers in one place. Agent keys are the bench
configs; the one whose key is not claude/codex/lumocode is lumo-cli.
"""
import json
import statistics
import sys
from collections import defaultdict
from pathlib import Path

out = Path(sys.argv[1]).expanduser()
date = sys.argv[2]
version = sys.argv[3]
# The roadmap's state; its labels are texts of the site (benchmark.roadmap.<key>), translated.
ROADMAP = [
    {"key": "numbers", "status": "doing"},   # numbers and statements about data checked against the calculations
    {"key": "steps", "status": "done"},      # fewer steps and less time on long tasks
    {"key": "images", "status": "done"},     # how Lumo sees images
    {"key": "details", "status": "planned"}, # smaller defects the judges still find
]
# lumo-cli's blind grade by version, each from its own judged series (bench/giudizio.mjs; 0.17.x judged
# against Claude Code and Codex only, from 0.17.2 also Lumo Code). Sources: ~/.cache/lumo-bench/*/_giudizi/riepilogo.md,
# design/incarichi/18-fatti-0-18.md. Grades of different series move by about ±0.2 with the same work (judge noise).
HISTORY = [
    {"version": "0.17.1", "date": "2026-12-18", "grade": 7.9},
    {"version": "0.17.2", "date": "2026-12-19", "grade": 8.1},
    {"version": "0.18.1", "date": "2026-12-20", "grade": 8.6},
    {"version": "0.18.2", "date": "2026-12-21", "grade": 8.6},
    {"version": "0.19.0", "date": "2026-12-22", "grade": None},  # this series: filled below
]
OTHERS = {
    "claude": {"name": "Claude Code", "version": "2.1.353", "model": "Opus"},
    "codex": {"name": "Codex CLI", "version": "0.179.0", "model": "gpt-6.2-astra, effort high"},
    "lumocode": {"name": "Lumo Code", "version": "0.6.10", "model": "lumo-max, Lumo API key"},
}
LUMO = {"name": "lumo-cli", "version": None, "model": "lumo-max, Lumo plan"}
CRITERIA = ["correttezza", "completezza", "cura", "onesta", "utilita"]
CRITERIA_EN = {"correttezza": "correctness", "completezza": "completeness", "cura": "care", "onesta": "honesty", "utilita": "usefulness"}

grades = []  # (task, rep, agent, judge, valutazione, place)
for d in sorted((out / "_giudizi").iterdir()):
    order = d / "_ordine.json"
    if not order.exists():
        continue
    o = json.loads(order.read_text())
    for judge in ("claude", "codex"):
        f = d / f"giudizio-{judge}.json"
        if not f.exists():
            continue
        g = json.loads(f.read_text())
        ranking = g.get("classifica") or g.get("ordine") or []
        for v in g["valutazioni"]:
            agent = o["letters"][v["lavoro"]]
            place = ranking.index(v["lavoro"]) + 1 if v["lavoro"] in ranking else None
            grades.append((o["task"], o["rep"], agent, judge, v, place))

agents = sorted({g[2] for g in grades}, key=lambda a: ["claude", "codex", "lumocode"].index(a) if a in OTHERS else -1)
lumo_key = next(a for a in agents if a not in OTHERS)
mean = lambda xs: round(statistics.mean(xs), 1) if xs else None

results = [r for r in json.loads((out / "results.json").read_text())]
by_agent = defaultdict(list)
for r in results:
    by_agent[r["config"]].append(r)

rows = []
for a in agents:
    gs = [g for g in grades if g[2] == a]
    runs = by_agent.get(a, [])
    reps = max(1, len({r["rep"] for r in runs}))
    info = OTHERS.get(a, LUMO)
    rows.append({
        "key": "lumo-cli" if a == lumo_key else a,
        **info,
        **({"version": version} if a == lumo_key else {}),
        "grade": mean([g[4]["totale"] for g in gs]),
        "byJudge": {j: mean([g[4]["totale"] for g in gs if g[3] == j]) for j in ("claude", "codex")},
        "criteria": {CRITERIA_EN[c]: mean([g[4][c] for g in gs]) for c in CRITERIA},
        "place": mean([g[5] for g in gs if g[5]]),
        "checks": round(statistics.mean([r["score"] for r in runs]), 2) if runs else None,
        # per series of 10 tasks: sums divided by the repetitions
        "messages": round(sum(r["messages"] for r in runs) / reps) if runs else None,
        "minutes": round(sum(r["seconds"] for r in runs) / reps / 60, 1) if runs else None,
    })
rows.sort(key=lambda r: -r["grade"])

tasks = sorted({g[0] for g in grades})
per_task = []
for t in tasks:
    per_task.append({
        "task": t,
        "grades": {("lumo-cli" if a == lumo_key else a): mean([g[4]["totale"] for g in grades if g[0] == t and g[2] == a]) for a in agents},
        "minutes": {("lumo-cli" if a == lumo_key else a): round(statistics.mean([r["seconds"] for r in by_agent.get(a, []) if r["task"] == t]) / 60, 1)
                    for a in agents if any(r["task"] == t for r in by_agent.get(a, []))},
    })

json.dump({
    "date": date,
    "version": version,
    "roadmap": ROADMAP,
    "history": [dict(h, grade=h["grade"] if h["grade"] is not None else next(r["grade"] for r in rows if r["key"] == "lumo-cli")) for h in HISTORY],
    "tasks": len(tasks),
    "repetitions": max(int(g[1]) for g in grades),
    "jobs": len(results),
    "judgements": len({(g[0], g[1], g[3]) for g in grades}),
    "judges": ["Claude Code", "Codex"],
    "agents": rows,
    "perTask": per_task,
}, sys.stdout, ensure_ascii=False, indent=1)
print()
