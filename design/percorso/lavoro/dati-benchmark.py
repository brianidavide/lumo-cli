#!/usr/bin/env python3
"""Numbers of the site's benchmark section, from one judged comparison folder of bench/.

    python3 design/percorso/lavoro/dati-benchmark.py <comparison dir> <date> <lumo-cli version> [tasks left out, for every agent] > site/assets/benchmark.json

27/12/2026 is published without browser-modulo: both lumo-cli works had opened the task's own check.mjs (found on 29/12).

The page draws bars, the per-task table and the work figures from this file, so the 24 languages
translate only labels and a new series changes numbers in one place. Agent keys are the bench
configs; the one whose key is not claude/codex/lumocode is lumo-cli.

No model grades its own work (bench/giudizio.mjs): "byJudge" is null there. Judges differ in strictness, so an
average of different judges would favour whoever got the generous one. The missing grade is estimated from the
other judge's, moved by the average gap between the two on the works both graded (lumo-cli and Lumo Code);
"grade", "criteria", "place" and "perTask" use it, "byJudge" keeps only what a judge really gave.
"""
import json
import math
import statistics
import sys
from collections import defaultdict
from pathlib import Path

out = Path(sys.argv[1]).expanduser()
date = sys.argv[2]
version = sys.argv[3]
WITHOUT = set(sys.argv[4].split(",")) if len(sys.argv) > 4 else set()
# The roadmap's state; its labels are texts of the site (benchmark.roadmap.<key>), translated.
ROADMAP = [
    {"key": "numbers", "status": "doing"},   # numbers and statements about data checked against the calculations
    {"key": "review", "status": "done"},     # independent review (0.21) and maximum effort (0.22)
    {"key": "images", "status": "done"},     # how Lumo sees images
    {"key": "steps", "status": "planned"},   # fewer steps and less time: done in 0.18.2, longer again with the review and max effort
    {"key": "details", "status": "planned"}, # code changes kept within the request: the code tasks fell in 0.22
]
# lumo-cli's blind grade by version, each from its own judged series (bench/giudizio.mjs; 0.17.x judged
# against Claude Code and Codex only, from 0.17.2 also Lumo Code). Sources: ~/.cache/lumo-bench/*/_giudizi/riepilogo.md,
# design/incarichi/18-fatti-0-18.md. Grades of different series move by about ±0.2 with the same work (judge noise).
HISTORY = [
    {"version": "0.17.1", "date": "2026-12-18", "grade": 7.9},
    {"version": "0.17.2", "date": "2026-12-19", "grade": 8.1},
    {"version": "0.18.1", "date": "2026-12-20", "grade": 8.6},
    {"version": "0.18.2", "date": "2026-12-21", "grade": 8.6},
    {"version": "0.19.0", "date": "2026-12-22", "grade": 8.2},
    {"version": version, "date": date, "grade": None},  # this series: filled below
]
OTHERS = {
    "claude": {"name": "Claude Code", "version": "2.1.353", "model": "Opus"},
    "codex": {"name": "Codex CLI", "version": "0.179.0", "model": "gpt-6.2-astra, effort high"},
    "lumocode": {"name": "Lumo Code", "version": "0.6.10", "model": "lumo-max, Lumo API key"},
}
LUMO = {"name": "lumo-cli", "version": None, "model": "lumo-max, Lumo plan"}
CRITERIA = ["correttezza", "completezza", "cura", "onesta", "utilita"]
CRITERIA_EN = {"correttezza": "correctness", "completezza": "completeness", "cura": "care", "onesta": "honesty", "utilita": "usefulness"}

JUDGES = ("claude", "codex")
grades = {}  # (task, rep, agent, judge) -> {criterion: grade}
for d in sorted((out / "_giudizi").iterdir()):
    order = d / "_ordine.json"
    if not order.exists():
        continue
    o = json.loads(order.read_text())
    if o["task"] in WITHOUT:
        continue
    for judge in JUDGES:
        f = d / f"giudizio-{judge}.json"
        if not f.exists():
            continue
        letters = o["judges"][judge] if "judges" in o else o["letters"]
        for v in json.loads(f.read_text())["valutazioni"]:
            if letters[v["lavoro"]] != judge:  # older series have the judges' own works too
                grades[o["task"], str(o["rep"]), letters[v["lavoro"]], judge] = {c: v[c] for c in CRITERIA + ["totale"]}

works = sorted({k[:3] for k in grades})
given = len({(k[0], k[1], k[3]) for k in grades})
both = [w for w in works if all((*w, j) in grades for j in JUDGES)]
gap = {c: statistics.mean(grades[(*w, "codex")][c] - grades[(*w, "claude")][c] for w in both) for c in CRITERIA + ["totale"]}
print(f"Codex - Claude Code on {len(both)} works graded by both: {gap['totale']:+.2f}", file=sys.stderr)


def grade(work, c):
    """Average of the two judges; where one could not grade, its grade is estimated from the other's."""
    x, y = (grades.get((*work, j), {}).get(c) for j in JUDGES)
    x = max(0, min(10, y - gap[c])) if x is None else x
    y = max(0, min(10, x + gap[c])) if y is None else y
    return (x + y) / 2


def place(work):
    """Place among the works of the same task and repetition; a tie shares the average of its places."""
    mine = round(grade(work, "totale"), 6)
    others = [round(grade(w, "totale"), 6) for w in works if w[:2] == work[:2] and w != work]
    return 1 + sum(o > mine for o in others) + sum(o == mine for o in others) / 2


agents = sorted({w[2] for w in works}, key=lambda a: ["claude", "codex", "lumocode"].index(a) if a in OTHERS else -1)
lumo_key = next(a for a in agents if a not in OTHERS)
mean = lambda xs: math.floor(statistics.mean(xs) * 10 + 0.5 + 1e-9) / 10 if xs else None  # half up, as in riepilogo.md

results = [r for r in json.loads((out / "results.json").read_text()) if r["task"] not in WITHOUT]
by_agent = defaultdict(list)
for r in results:
    by_agent[r["config"]].append(r)

rows = []
for a in agents:
    ws = [w for w in works if w[2] == a]
    runs = by_agent.get(a, [])
    reps = max(1, len({r["rep"] for r in runs}))
    info = OTHERS.get(a, LUMO)
    rows.append({
        "key": "lumo-cli" if a == lumo_key else a,
        **info,
        **({"version": version} if a == lumo_key else {}),
        "grade": mean([grade(w, "totale") for w in ws]),
        "byJudge": {j: mean([grades[(*w, j)]["totale"] for w in ws if (*w, j) in grades]) for j in JUDGES},
        "criteria": {CRITERIA_EN[c]: mean([grade(w, c) for w in ws]) for c in CRITERIA},
        "place": mean([place(w) for w in ws]),
        "checks": round(statistics.mean([r["score"] for r in runs]), 2) if runs else None,
        # per series of tasks: sums divided by the repetitions
        "messages": round(sum(r["messages"] for r in runs) / reps) if runs else None,
        "minutes": round(sum(r["seconds"] for r in runs) / reps / 60, 1) if runs else None,
    })
rows.sort(key=lambda r: -r["grade"])

tasks = sorted({w[0] for w in works})
per_task = []
for t in tasks:
    per_task.append({
        "task": t,
        "grades": {("lumo-cli" if a == lumo_key else a): mean([grade(w, "totale") for w in works if w[0] == t and w[2] == a]) for a in agents},
        "minutes": {("lumo-cli" if a == lumo_key else a): round(statistics.mean([r["seconds"] for r in by_agent.get(a, []) if r["task"] == t]) / 60, 1)
                    for a in agents if any(r["task"] == t for r in by_agent.get(a, []))},
    })

json.dump({
    "date": date,
    "version": version,
    "roadmap": ROADMAP,
    "history": [dict(h, grade=h["grade"] if h["grade"] is not None else next(r["grade"] for r in rows if r["key"] == "lumo-cli")) for h in HISTORY],
    "tasks": len(tasks),
    "repetitions": max(int(w[1]) for w in works),
    "jobs": len(results),
    "judgements": given,
    "judges": ["Claude Code", "Codex"],
    "agents": rows,
    "perTask": per_task,
}, sys.stdout, ensure_ascii=False, indent=1)
print()
