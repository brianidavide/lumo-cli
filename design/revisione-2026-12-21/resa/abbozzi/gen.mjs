import {readFileSync, writeFileSync} from 'node:fs';
const B = JSON.parse(readFileSync('/workspace/LUMO CLI/site/assets/benchmark.json','utf8'));
const css = `<link rel="stylesheet" href="../../../percorso/fonts.css"><link rel="stylesheet" href="../../../percorso/tokens.css"><link rel="stylesheet" href="../../../percorso/componenti.css"><link rel="stylesheet" href="../../../percorso/pagina.css">`;
const ag = B.agents;
const tasks = B.perTask;
const order = ['lumo-cli','claude','codex','lumocode'];
const nm = Object.fromEntries(ag.map(a=>[a.key,a.name]));
const style = `<style>
body{margin:0} .tratto{padding:6rem 0}
.bar{position:relative;height:1.25rem;background:repeating-linear-gradient(90deg,var(--colore-terminale-riga) 0 calc(2.5% - 3px),transparent 0 2.5%)}
.bar i{position:absolute;inset:0 auto 0 0;background:repeating-linear-gradient(90deg,var(--colore-testo-secondario) 0 calc(var(--c) - 3px),transparent 0 var(--c))}
.bar.lumo i{background:repeating-linear-gradient(90deg,var(--colore-accento-chiaro) 0 calc(var(--c) - 3px),transparent 0 var(--c))}
.mk{position:absolute;top:-.35rem;width:2px;height:1.95rem;background:var(--colore-testo)}
.mk.x{background:none;border-left:2px dashed var(--colore-domanda)}
.row{display:grid;grid-template-columns:12rem 1fr 3rem 4rem;gap:1rem;align-items:center;padding:.75rem 0;border-bottom:1px solid var(--colore-bordo);font-family:var(--font-terminale);font-size:.875rem}
.row.lumo{background:color-mix(in oklch,var(--colore-accento) 12%,transparent)}
.grid2{display:grid;grid-template-columns:7fr 5fr;gap:4rem}
.card{border:1px solid var(--colore-bordo);border-radius:14px;padding:1.5rem;font-size:.875rem}
.card dt{color:var(--colore-testo-debole)} .card dd{margin:0 0 .75rem;font-family:var(--font-terminale)}
table.m{border-collapse:collapse;width:100%;font-size:.875rem;font-variant-numeric:tabular-nums}
table.m th,table.m td{padding:.5rem .75rem;border-bottom:1px solid var(--colore-bordo);text-align:left}
table.m td.v{font-family:var(--font-terminale);position:relative}
table.m td.v span.f{display:block;height:3px;background:var(--colore-testo-debole);width:calc(var(--g)*10%)}
table.m td.v.best{font-weight:700;color:var(--colore-testo)}
.strip{display:flex;gap:.5rem;flex-wrap:wrap;font-family:var(--font-terminale);font-size:.8125rem;padding:.5rem 1rem;border:1px solid var(--colore-terminale-riga);border-radius:6px;background:var(--colore-terminale);color:var(--colore-terminale-testo)}
.big{font-size:5rem;font-weight:650;letter-spacing:-.03em;line-height:1}
.dot{position:absolute;top:50%;width:12px;height:12px;border-radius:50%;transform:translate(-50%,-50%);background:var(--colore-testo-secondario)}
.dot.lumo{background:var(--colore-accento-chiaro);width:16px;height:16px}
.axis{position:relative;height:28px;border-bottom:1px dashed var(--colore-bordo)}
.ph{outline:1px dashed var(--colore-domanda);color:var(--colore-domanda)}
</style>`;
const lumo = ag.find(a=>a.key==='lumo-cli'); const rank = ag.indexOf(lumo)+1;
const bars = (key='grade') => ag.map(a=>`<div class="row ${a.key==='lumo-cli'?'lumo':''}"><span>${a.name}</span><div class="bar ${a.key==='lumo-cli'?'lumo':''}"><i style="width:${a.grade*10}%;--c:${100/a.grade*10/4}%"></i><span class="mk" style="left:${a.byJudge.claude*10}%"></span><span class="mk x" style="left:${a.byJudge.codex*10}%"></span></div><b>${a.grade}</b><span>${a.place}</span></div>`).join('');
const matrix = `<table class="m"><thead><tr><th>Task</th>${order.map(k=>`<th>${nm[k]}</th>`).join('')}</tr></thead><tbody>${tasks.map(t=>{const mx=Math.max(...Object.values(t.grades));return `<tr><td>${t.task}<br><small class="ph">[[TESTO: what it asks]]</small></td>${order.map(k=>`<td class="v ${t.grades[k]===mx?'best':''}" style="--g:${t.grades[k]}">${t.grades[k].toFixed(1)}<span class="f"></span></td>`).join('')}</tr>`}).join('')}</tbody></table>`;
const card = `<div class="card"><dl><dt>tasks</dt><dd>${B.tasks} × ${B.repetitions} runs = ${B.jobs} jobs</dd><dt>judges (blind)</dt><dd>${B.judges.join(', ')} · ${B.judgements} judgements</dd><dt>criteria</dt><dd>${Object.keys(ag[0].criteria).join(' · ')}</dd><dt>automatic checks</dt><dd>${ag.map(a=>a.name+' '+a.checks).join(' · ')}</dd></dl></div>`;
const A = `<div class="strip">◆ lumo-cli v0.18.1 │ blind grade ${lumo.grade}/10 · ${rank} of ${ag.length} │ unofficial │ benchmark ↓</div>
<section class="tratto tratto--superficie"><div class="tratto__dentro"><h2 class="tratto__titolo">How well it works</h2><div class="grid2"><div>${bars()}<p style="margin-top:1rem;font-size:.8rem">│ Claude Code judge &nbsp; ┆ Codex judge</p></div>${card}</div><div style="margin-top:4rem">${matrix}</div></div></section>`;
const B2 = `<section class="tratto tratto--terminale"><div class="tratto__dentro"><h2 class="tratto__titolo">How well it works</h2><div class="scelta-modo" style="margin-bottom:1.5rem"><button class="modo" aria-checked="true">both judges</button><button class="modo">Claude Code judge</button><button class="modo">Codex judge</button></div><div class="grid2"><div class="finestra" style="padding:1rem 1.5rem">${bars()}</div><div>${card}</div></div><div style="margin-top:4rem" class="grid2"><div>${matrix}</div><div class="card"><b>Where it still loses</b><ul><li class="ph">[[TESTO]]</li><li class="ph">[[TESTO]]</li></ul><b>Roadmap</b><ul><li>✓ [[TESTO]]</li><li>◐ [[TESTO]]</li><li>○ [[TESTO]]</li></ul></div></div></div></section>`;
const C = `<section class="tratto"><div class="tratto__dentro"><h2 class="tratto__titolo">How well it works</h2><div class="grid2"><div><div class="big" style="color:var(--colore-accento-chiaro)">${lumo.grade}<small style="font-size:1.5rem;color:var(--colore-testo-debole)">/10 · ${rank} of ${ag.length}</small></div><div style="margin-top:2rem">${tasks.map(t=>`<div style="display:grid;grid-template-columns:10rem 1fr;align-items:center;font-size:.8rem;font-family:var(--font-terminale)"><span>${t.task}</span><div class="axis">${order.map(k=>`<span class="dot ${k==='lumo-cli'?'lumo':''}" style="left:${(t.grades[k]-5)*20}%"></span>`).join('')}</div></div>`).join('')}</div></div>${card}</div></div></section>`;
for (const [n,b] of [['a',A],['b',B2],['c',C]]) writeFileSync(`abbozzo-${n}.html`,`<!doctype html><html lang="en"><head><meta charset="utf-8">${css}${style}</head><body>${b}</body></html>`);
