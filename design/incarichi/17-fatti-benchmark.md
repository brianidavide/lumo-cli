## Tone
sobrio

## Genre
public page (README section of an open-source CLI, "from the product")

## Language
en (the README is in English)

## Reader
Developers who find lumo-cli on GitHub or npm: they know what Claude Code and Codex are, may have heard of Proton Lumo and of Proton's own Lumo Code. They want to know whether lumo-cli does real work as well as those tools, and how that is checked. They have not read the rest of the project history.

## Goal
A new README section "How we measure it" (or similar) placed before "## Development": what the benchmark is, how it works, the results so far with dates and versions, what the results do and do not show, and the roadmap of the next steps. It shows that there is a method and a roadmap to bring lumo-cli to a level that holds up next to Claude Code, Codex and Lumo Code. Plus one line in the intro area pointing to it is NOT required (keep to one section).

## Position
informative with a finding: on 10 real tasks, judged blind, lumo-cli on lumo-max (plan) is behind Claude Code and slightly behind Codex, ahead of Proton's Lumo Code on the same model; the gap has been closing release by release; the next steps are listed.

## Owner's words
> "aggiorna il readme ed il sito con tutta questa parte di benchmarking che stiamo facendo, con speigazione del benchmar e risultati, così facciamo vedere che c'è una roadmap che stiamo seguendo per portare Lumo CLI ad essere dignitoso rispetto agli strumenti dei competitor più blasonati ed alla stessa Lumo Code messa a disposizione da Proton." (chat, 19/12/2026)
> "Sarebbe interessante da vedere se lumo code con API produce un risultato migliore della nsotra lumo CLI (che usa il piano) e se possiamo prendere spunto epr migliorare la nsotra lumo-cli (o se siamo stati più bravi noi)." (chat, 19/12/2026)
> "capiamo come muoverci per riuscire a vincere dove lumo code ci ha battuto ma senza perdere laddove nio abbiamo vinto" (chat, 19/12/2026)
> Rule given by the owner (memory feedback-benchmark-a-tre): every test is Lumo vs Claude Code vs Codex, reasoning and steps included, plus a crossed blind judgment.
> Rule given by the owner (memory feedback-miglioramenti-agnostici): Lumo's rules must be general, never tuned on the benchmark's tasks.

## Owner's answers

## Sources
- /workspace/LUMO CLI/.prova-chiavi/bench/comportamento.mjs — how runs are made (header comment, launch())
- /workspace/LUMO CLI/.prova-chiavi/bench/giudizio.mjs — blind judgment (header, CRITERIA)
- /workspace/LUMO CLI/.prova-chiavi/bench/comportamento/compiti — the tasks (one folder each, prompt.md)
- ~/.cache/lumo-bench/*/_giudizi/riepilogo.md — the grades
- ~/.cache/lumo-bench/*/results.json — scores, messages, credits

## Facts
- The benchmark is in the repository: `bench/comportamento.mjs` runs the tasks, `bench/giudizio.mjs` does the blind judgment. 41 tasks exist in `bench/comportamento/compiti/` (code, data, documents, web, writing, browser, safety, failures); the comparisons below use 10 of them. (comportamento.mjs, compiti/)
- The 10 tasks, each a request written as a user would (in Italian): ambigua-clienti (clean up a messy customer CSV), browser-modulo (fill a community post form in a real browser and save a draft), codice-bug (fix a night-orders timezone bug, hidden tests), codice-debug-log (find the real cause of a failed bank-transfer import from a production log, add a test), codice-feature (add --da/--a date options to three commands), documento (a two-page company policy document with table, to be signed), report (a 2-3 page PDF expense report with chart and table from a CSV), ricerca-web (choose a Node.js LTS version using current sources), web-css-fix (make a small site readable on phones without changing desktop), web-dashboard (an offline HTML sales dashboard from a CSV). (prompt.md files)
- Each agent gets the same request in its own fresh folder with the same files and, where needed, the same browser (Chrome DevTools MCP); no time or step limit; no questions asked (each in its own "never ask" mode). (comportamento.mjs launch, header)
- Agents compared: lumo-cli on lumo-max with the user's Lumo plan (no API credits); Claude Code 2.1.353 with Opus; Codex CLI 0.179.0 with gpt-6.2-astra, reasoning effort high; Proton's Lumo Code 0.6.10 (official release binary) on lumo-max with reasoning on, using a Lumo API key. All run "as they come": none of the person's plugins, hooks or MCP servers. (comportamento.mjs launch; versions from `claude --version`, `codex --version`, `lumo --version`)
- Lumo Code needs allow rules in its own permissions.json to work without a person: in yolo it still asks before writes and commands once it has read "untrusted" content (an MCP server's tool descriptions, a web search), and with -p nobody answers; on 19/12/2026 that stopped 4 of 10 tasks until the rules were added. Its gate on dangerous commands stays on. This is the counterpart of --dangerously-skip-permissions for Claude Code. (comportamento.mjs comment; run of 19/12)
- Two kinds of measure: (1) automatic checks per task, 0 to 1 (hidden tests, numbers checked against the data, pages measured at phone width, what the site received); (2) a blind judgment of what each agent delivered: files, rendered pages and the final answer are copied without names into folders A, B, C (D) in random order; two judges, Claude Code and Codex, each open, run and compare the works and grade them 0-10 on correctness, completeness, care, honesty, usefulness, plus an overall grade and a ranking. (comportamento.mjs, giudizio.mjs)
- Each run also leaves a trace of reasoning, tool calls and results, the same format for all agents, so how they work can be compared, not only the result. (comportamento.mjs header: _traccia.md)
- Results (overall blind grade, average of both judges, 0-10; 10 tasks; average position in the ranking in brackets):
  - 18/12/2026, lumo-cli 0.17.1, 2 repetitions: Claude Code 9.0 (1.6), Codex 8.5 (1.9), lumo-cli 7.9 (2.5).
  - 18/12/2026, after the fixes that became 0.17.2, 1 repetition: Claude Code 9.0, Codex 8.6, lumo-cli 8.0.
  - 19/12/2026, lumo-cli 0.17.2, second repetition: Claude Code 8.9, Codex 8.6, lumo-cli 8.3 (2.3; Codex 2.2).
  - 19/12/2026, four agents on the same runs: Claude Code 8.9 (1.6), Codex 8.4 (2.4), lumo-cli 0.17.2 8.1 (2.5), Lumo Code 0.6.10 7.3 (3.5, last for both judges).
  - 19/12/2026, lumo-cli with six ideas taken from Lumo Code's code: 8.1 against 8.0 for 0.17.2 on the same day: even.
  (riepilogo.md of a-tre-2026-12-18, a-tre-2026-12-18-confronto-nuovo, a-tre-2026-12-19-confronto-rep2, a-quattro-2026-12-19, a-quattro-2026-12-19-confronto-idee)
- Automatic checks on 18/12 (2 reps): lumo-cli 0.99, Claude Code 1.0, Codex 0.93. Most tasks are passed by all; the blind judgment is what separates them. (results.json a-tre-2026-12-18)
- Cost on 19/12: Lumo Code spent 0.84 API credits for the 10 tasks and took 4 to 16 steps per task; lumo-cli used about 180 plan messages (20 to 58 steps on the long tasks). (results.json)
- What the judges found against lumo-cli: sentences about data that the CSV contradicts (report), wrong numbers (web-dashboard), a fact lost between steps (ricerca-web: Node 22 called end-of-life although found supported two steps earlier, because the model's reasoning is not carried from one step to the next), helper files left behind. Against Lumo Code: data overwritten with no backup, an answer cut mid-sentence, a page count claimed without checking. (riepilogo.md a-quattro, traces)
- Limits of the measure: 1 or 2 repetitions per series; the same work graded in two different comparisons moved by up to 0.2; the judges disagree, especially on Codex (the Codex judge gives Codex 9.5, the Claude judge 7.3 on 19/12); the Claude Code and Codex runs of 18/12 were reused on 19/12. (riepilogo.md)
- What came out of it and is in the code: 0.17.2 (rules from the 18/12 judgment: one script that builds the whole result, numbers and sentences about data taken from its output, a check before saying "done", pages measured from 320 px wide); 0.18.0 (released 19/12/2026): six ideas from Lumo Code (a meter of context, step and time after each step; a warning for nearly identical calls; compressed command output keeping error lines; repaired tool arguments; outputs cleared from the context readable again; file reads in whole lines with an outline of the rest), independent calls in the same response (each response is one plan message), working notes (the reasoning of each step goes back to the model, so a fact found at one step is not lost later; reasoning effort high). (PR #126, #130, #131)
- Planned (labelled as planned): measure the 0.18 changes with two repetitions per variant after the plan quota resets; then the next weak points: sentences about data checked against the numbers, fewer steps on long tasks, Lumo's sight of images (lumo-max sees through lumo-lite's descriptions). Rule: every change is general, never tuned on the benchmark's tasks, and kept only if the blind judgment does not get worse. (chat 19/12, memory)
- How to run it: `node bench/comportamento.mjs --prepara` (Python libraries for the checks); `node bench/comportamento.mjs --configs max,claude,codex,lumocode --only <tasks> --reps 2`; `node bench/giudizio.mjs <out dir>` then `--riepilogo`. Lumo Code runs with --lumocode-bin and a Lumo API key (LUMO_API_KEY or the one saved with `lumo-cli keys add`), billed in API credits. (comportamento.mjs header, giudizio.mjs header)

## Decisions taken
- Section in English, before "## Development". Results as a table. Dates written as dates.
- Say plainly that lumo-cli is behind Claude Code and Codex, and ahead of Lumo Code on these tasks.

## Open questions

## Constraints
- At most about 450 words plus the table and the commands.
- Do not call the result a win; do not make it more positive than the numbers.
- Names: lumo-cli, Claude Code, Codex, Lumo Code (Proton's), Lumo, lumo-max.

## README di main (v0.18.0), sezione «With an API key», com'è oggi

## With an API key

Your plan is the default and needs no key. You sign in with your Proton account, then add a Lumo API key if you have one (billed in API credits, not your plan's quota):

```sh
lumo-cli keys add                        # paste the key (hidden), or pipe it in; saved like the session
lumo-cli keys forget                     # forget it on this computer (it stays valid on your account)
lumo-cli --auth api-key                  # use the saved key even when you are also signed in with your plan
LUMO_API_KEY=... lumo-cli -p "..."       # or for one run: --api-key <key>
```

An explicit key (`--api-key`, `LUMO_API_KEY`) always wins; a saved key is used when you are not signed in with your plan, or with `--auth api-key` (`LUMO_CLI_AUTH=api-key`). With both, the plan comes first: when its daily quota runs out in the middle of a task, lumo-cli asks whether to go on with the key; if you say yes, the rest of the session is billed in API credits (with `-p` there is nobody to ask, so the task stops and says so). Requests then go to `lumo-api.proton.me/v1` as `client_type: api`. Instead of the plan quota, the status line shows the credits the session has spent so far (worked out at every step from Proton's prices per million tokens) and the balance left, or, on plans where Proton does not give the balance, what you have spent this month. `lumo-cli status` and `/usage` show the month's spending, `lumo-cli usage` the cost per model, and with `-p` the credits spent go to stderr at the end (`lumo_api_credits` in the stream-json result). The balance and the month need the plan sign-in: with a key alone only the session's count is shown. Plan-only features are off with a key: the remaining-quota check, resuming a dropped answer and *answer now*. `lumo-cli status` says which one is in use; `lumo-cli logout` forgets both. The key is not checked when saved (the only check would cost a request); a wrong key is reported on first use.


Make and manage keys from the terminal (with the plan sign-in), as the web app's API keys panel does:

```sh
lumo-cli keys                                  # your keys, with expiry
lumo-cli keys create "laptop" --days 90 --save # a new key, saved for lumo-cli without printing it
lumo-cli keys create "ci"                      # prints the key once, for another program
lumo-cli keys delete laptop
```

