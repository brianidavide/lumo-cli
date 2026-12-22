# Website copy · 21 December 2026

## Tone

Sobrio (saved for sito).

## Genre

Public product page.

## Language

English, followed by the other official EU languages.

## Reader

A terminal user deciding whether to install lumo-cli or compare its benchmark results.

## Goal

Explain the measured performance, its limits and how to start a session. Keep each label short enough for the mobile layout.

## Position

Informative. Report what the agents did and what the judges found.

## Owner's words
> «controlla il sito e vedi di aggiornarlo per far in modo che racconti lo stato as is del progetto, con i benchmark (anche dettagliati) etc... perché così non è che si capisca molto ed è un wall of text fastidioso da leggere» (chat, 21/12/2026)


## Sources

- /workspace/LUMO CLI/README.md — commands, permissions, providers, integrations and model allowances.
- /workspace/LUMO CLI/design/incarichi/21-fatti-stato.md — current results, failure cases and roadmap.
- /workspace/LUMO CLI/design/incarichi/18-fatti-0-18.md — conditions and limits of the measured series.
- /workspace/LUMO CLI/design/incarichi/17-fatti-benchmark.md — method and automatic checks.
- /workspace/LUMO CLI/design/percorso/richieste-testi.md — placement and length of each block.

## Facts

The benchmark uses blind grades and task-specific checks. The judges also competed. Errors include incorrect report figures, unrequested data removal and timestamps accepted without a time zone (assignment 21 fact sheet). Task titles come from each run's original request. The README documents the default model, plan and API billing, and the approval rules for commands.

## Decisions taken

Use the page's placeholders for measured values. Keep older copy in its source file.

## Constraints

Use the 105 identifiers and individual limits in the 21 December request. Keep commands and template variables literal.

## What moved into the short blocks

| Previous copy | What readers still get | Detail left in the source or README |
| --- | --- | --- |
| First session, files and schedules | How to steer, queue or stop a reply, paste an image, attach a document, turn off reasoning and schedule a read-only weekday run. | Steering timing, Linux clipboard utilities, paste folding, terminal bell, export formats, background jobs and unattended-run restrictions. |
| Models, API keys and limits | Which plan balance a model uses, how to check the balance, set the reserve or step limit, skip titles and select API billing. Image generation has its own allowance. | Key creation, expiry and removal, context pruning, repeated-call detection, feedback and commit signing. |
| Permissions | Approval for flagged actions in the relevant modes, the effect of outside content, rule precedence and project trust. | The local settings file, filtering invisible controls and how hosts record trust. The separate shell warning stays visible. |
| Data | Local files and tool execution, the contents of an encrypted Lumo request, exposed tool definitions and what changes with another provider. | Encryption key handling and external connections made by hooks or MCP servers. The protocol link remains. |
| Plugins, servers and mail | Install or enable plugins, opt into Claude Code plugins, list servers, sign in and approve mail sent through Bridge. | Daily plugin updates, manifest details, Bridge credentials and mail search. |
| Benchmark | The comparison method, original tasks, grading criteria, errors and relative speed. Tables and charts supply the measurements. The roadmap names the proposed changes. | Grade history, reused runs, earlier implementation changes and trials that failed to improve the blind grade. The detailed benchmark remains linked. |
| Project footer | The version check, the update check and what the update command does for standalone and npm installations. | The project and release links remain in the footer. |

The ten row names follow the original Italian requests in `~/.cache/lumo-bench/a-quattro-2026-12-20-v018/<task>--max--1/_prompt.md`. The current release and the benchmarked version come from separate build inputs. The session-refresh fix in `next` is outside the released feature copy.

## Open questions

None. The README specifies the Lite allowance for apertus-15 without recommending a particular task. Its row gives the selection option.

## Writer checks

The brief check found all required fields and readable sources. The editor reviewed the 105 new blocks against the sources. The revision clarifies the regression test, the unrequested removal of sales rows, the message saved by skipping a title, the scope of encryption and the language of the CLI.

| English additions only | Words | Sentences | Syntax | Concision | Prose | Vocabulary |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Before local edits | 646 | 114 | 1 | 0 | 1 | 0 |
| After local edits | 647 | 114 | 0 | 0 | 1 | 0 |

The remaining prose finding concerns consecutive English articles at the start of separate list items. Each item names the task that failed. The checker ran with English, the saved sober tone, the owner’s words and an 800-word screening threshold. The individual block limits govern the copy.

**Sentences without a supporting fact: 0.** Control labels describe the action shown in the prototype. The benchmark method, observed errors and roadmap use the dated fact sheets. Commands, permissions, model choices and quotas follow the README and existing sourced product copy.

## Words per new block

This count includes visible commands and template variables, counts space-separated words and excludes headings. The writer script uses its own tokenizer.

| Identifier | Words |
| --- | ---: |
| `status.grade` | 2 |
| `status.rank` | 3 |
| `status.unofficial` | 1 |
| `status.link` | 2 |
| `benchmark.lead` | 19 |
| `benchmark.judges.both` | 2 |
| `benchmark.judge` | 3 |
| `benchmark.method.title` | 3 |
| `benchmark.method.tasks` | 1 |
| `benchmark.method.runs` | 3 |
| `benchmark.method.jobs` | 3 |
| `benchmark.method.judges` | 2 |
| `benchmark.method.criteria` | 2 |
| `benchmark.criteria` | 5 |
| `benchmark.method.checks` | 2 |
| `benchmark.method.checks.what` | 11 |
| `benchmark.method.limit.title` | 1 |
| `benchmark.method.limit` | 13 |
| `benchmark.tasks.title` | 3 |
| `benchmark.tasks.caption` | 8 |
| `benchmark.tasks.head` | 1 |
| `benchmark.task.ambigua-clienti` | 7 |
| `benchmark.task.browser-modulo` | 8 |
| `benchmark.task.codice-bug` | 7 |
| `benchmark.task.codice-debug-log` | 10 |
| `benchmark.task.codice-feature` | 8 |
| `benchmark.task.documento` | 8 |
| `benchmark.task.report` | 10 |
| `benchmark.task.ricerca-web` | 9 |
| `benchmark.task.web-css-fix` | 9 |
| `benchmark.task.web-dashboard` | 8 |
| `benchmark.work.title` | 3 |
| `benchmark.work.caption` | 11 |
| `benchmark.work.minutes` | 4 |
| `benchmark.work.messages` | 4 |
| `benchmark.work.checks` | 3 |
| `benchmark.loses.title` | 4 |
| `benchmark.loses.1` | 15 |
| `benchmark.loses.2` | 8 |
| `benchmark.loses.3` | 9 |
| `benchmark.loses.4` | 8 |
| `benchmark.roadmap.state.doing` | 2 |
| `benchmark.roadmap.numbers` | 8 |
| `benchmark.roadmap.steps` | 8 |
| `benchmark.roadmap.images` | 7 |
| `benchmark.roadmap.state.planned` | 1 |
| `benchmark.roadmap.details` | 11 |
| `start.first` | 9 |
| `start.more.title` | 3 |
| `start.keys.steer` | 4 |
| `start.keys.queue` | 4 |
| `start.keys.stop` | 3 |
| `start.keys.image` | 4 |
| `start.cmd.attach` | 5 |
| `start.cmd.thinking` | 3 |
| `start.cmd.schedule` | 13 |
| `start.watch` | 6 |
| `permissions.list.title` | 5 |
| `permissions.list.flagged` | 21 |
| `permissions.list.untrusted` | 11 |
| `permissions.list.save` | 6 |
| `permissions.list.order` | 13 |
| `permissions.list.trust` | 6 |
| `quota.table.caption` | 8 |
| `quota.table.model` | 1 |
| `quota.table.allowance` | 2 |
| `quota.table.for` | 3 |
| `quota.model.lumo-max` | 4 |
| `quota.model.lumo-lite` | 7 |
| `quota.model.apertus-15` | 4 |
| `quota.model.lumo-preview` | 5 |
| `quota.model.auto` | 5 |
| `quota.cmd.title` | 6 |
| `quota.cmd.limits` | 4 |
| `quota.cmd.reserve` | 4 |
| `quota.cmd.turns` | 4 |
| `quota.cmd.keys` | 3 |
| `quota.cmd.apikey` | 6 |
| `quota.cmd.notitle` | 4 |
| `data.warning` | 13 |
| `data.stays` | 10 |
| `data.encrypted` | 3 |
| `data.clear` | 4 |
| `data.goes` | 10 |
| `data.history.title` | 4 |
| `data.providers.title` | 4 |
| `integrations.cmd.title` | 6 |
| `integrations.cmd.plugin` | 4 |
| `integrations.cmd.market` | 3 |
| `integrations.cmd.claude` | 5 |
| `integrations.cmd.proton` | 4 |
| `integrations.cmd.enable` | 2 |
| `integrations.cmd.mcp` | 3 |
| `integrations.cmd.oauth` | 5 |
| `integrations.cmd.mail` | 13 |
| `integrations.zed.title` | 5 |
| `faq.official.question` | 4 |
| `faq.official.answer` | 18 |
| `faq.update.question` | 5 |
| `faq.update.answer` | 26 |
| `faq.providers.question` | 6 |
| `faq.providers.answer` | 21 |
| `faq.images.question` | 6 |
| `faq.images.answer` | 6 |
| `benchmark.judges.label` | 3 |

## Integration check

The project builder accepted all 24 languages using release 0.18.1. The generated benchmark shows the grades, ranks and judge names. Its work table still prints `{n}` literally in both column headings: the renderer reads these as plain labels. The source copy keeps the requested template.

Chrome measurements below use the initial page with its mobile sections collapsed and fonts loaded. One screen is 390 × 844 CSS pixels. The comparison column uses the same translated page with only its 105 new blocks swapped back to English. This isolates the contribution of the new translations from that of the older page text. At 320 px the remaining horizontal overflows come from existing command-reference links in the Danish, Dutch and Swedish footers.

| Language | Screens, final text | Screens, new blocks in English | Document width at 320 px |
| --- | ---: | ---: | ---: |
| en | 9.68 | 9.68 | 320 |
| bg | 10.54 | 10.17 | 320 |
| cs | 9.81 | 9.75 | 320 |
| da | 10.05 | 9.89 | 335 |
| de | 10.13 | 9.91 | 320 |
| el | 10.76 | 10.35 | 320 |
| es | 10.17 | 9.96 | 320 |
| et | 10.08 | 9.95 | 320 |
| fi | 10.21 | 10.04 | 320 |
| fr | 10.39 | 10.19 | 320 |
| ga | 10.44 | 10.18 | 320 |
| hr | 10.04 | 9.84 | 320 |
| hu | 10.55 | 10.24 | 320 |
| it | 9.94 | 9.91 | 320 |
| lt | 10.11 | 9.99 | 320 |
| lv | 10.00 | 9.82 | 320 |
| mt | 10.36 | 9.81 | 320 |
| nl | 10.23 | 9.99 | 346 |
| pl | 10.18 | 10.06 | 320 |
| pt | 10.24 | 10.07 | 320 |
| ro | 9.93 | 9.84 | 320 |
| sk | 9.87 | 9.81 | 320 |
| sl | 9.93 | 9.84 | 320 |
| sv | 10.03 | 9.87 | 337 |

## Aggiornamento: incarico 23

Version 0.18.2 matched 0.18.1’s blind grade. The benchmark took about a quarter less time and used about a quarter fewer messages, according to the evening update in [assignment 23](../../incarichi/23-testo-roadmap-fatto.md).

All 24 languages now have a one-word `benchmark.roadmap.state.done` label. The English roadmap pairs “Done” with “Fewer messages, shorter benchmark runs.” Each translation fits within its previous description’s word and character counts.

The site’s Markdown parser found a local label and description for each of the four roadmap entries in all 24 languages. The two English blocks total six words and passed the writer checks for the saved sober tone.

## Aggiornamento: incarico 26

The four new FAQ entries cover interruptions, access to the computer, Windows and comparison with the other agents. The Windows answer links to the installation section and distinguishes the x64 executable from the scheduler, which runs on Linux and macOS. The comparison links to the results by task and judge. Average grade and average place are separate measures.

The history note uses “up to two tenths of a point” for the largest observed difference when judges assessed identical work in different series. The chart’s grades and version numbers come from `benchmark.json`. The renderer uses `nav.menu` for the one-word menu label and `nav.sections` for a list of links. Both blocks already exist in every language.

| Copy | Source |
| --- | --- |
| Grade history and variation between series | [Benchmark method and limits](../../incarichi/17-fatti-benchmark.md) |
| Plan quota and changes to the web service | [README](../../../README.md), opening note and plan authentication |
| Shell access, approval in `ask`, read-only `plan` | [README](../../../README.md), permission modes, and the CLI help for `--mode` |
| Windows x64 download and scheduling limits | [README](../../../README.md), installation and scheduling, and the Windows entry in `install.binary` |
| Shared tasks, blind grading and per-task results | [Benchmark series](../../incarichi/18-fatti-0-18.md) and [benchmark data](../../../site/assets/benchmark.json) |

The English editor clarified what happens when the quota runs out, identified the executable inside the Windows archive and removed a ranking that depended on the measure used. No unsupported claims or open questions.

| English block | Visible words |
| --- | ---: |
| `benchmark.history.title` | 4 |
| `benchmark.history.note` | 25 |
| `faq.limits.question` | 5 |
| `faq.limits.answer` | 26 |
| `faq.security.question` | 4 |
| `faq.security.answer` | 28 |
| `faq.windows.question` | 5 |
| `faq.windows.answer` | 17 |
| `faq.compare.question` | 4 |
| `faq.compare.answer` | 25 |

The visible-word count excludes link destinations and headings. On the ten block bodies, the writer checker’s own tokenizer counted 152 English words and 165 Italian words. Both passed the syntax, concision, prose and vocabulary checks for the saved sober tone. The checker supports these two languages. The other translations were read against the final English text.

The site parser accepted all 240 additions in the same order. Every history title has three or four words and every note is one sentence. Each new question has at most six words and each answer has two sentences. Every Windows link leads to installation and every comparison link leads to the benchmark.

An isolated build generated 24 pages. All eleven visible questions and answers on each page matched its FAQPage data. The history blocks are ready for assignment 25 to connect to the chart. The builder also flagged the older series in the pre-existing `benchmark.results` table. The displayed benchmark draws its figures from the JSON data.
