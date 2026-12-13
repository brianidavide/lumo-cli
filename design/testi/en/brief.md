# lumo-cli public website

## Tone

Sobrio. The saved setting for the site is in `.swissknife/writer.json`. Use plain English, short factual sentences and direct instructions where someone needs to run a command.

## Genre

Public product page, written from the product. Search results, social previews, structured data and the machine-readable index also introduce the project to first-time visitors.

## Language

English. Commands, paths, flags and program output keep their original spelling. The English copy is the source for a later translation assignment.

## Reader

Someone who uses Lumo and wants to work on a project in a terminal. Some readers are installing their first terminal agent. Others come for a particular flag, a Claude Code configuration, Zed setup, protocol details or the project's source. Readers deciding whether to sign in need to know who handles their password, which actions require approval and what stays on disk.

## Goal

Make the independent status clear on first contact. Let a reader choose an installation, sign in, check quota and start in a project folder. Give technical readers direct routes to permissions, storage, integrations, measurements and source documents. Use the same answers in the visible FAQ and structured data.

## Position

Informative. lumo-cli lets developers use their Lumo plan to work on local files from the terminal.

## Owner's words

The following are editorial instructions, recorded in `design/decisioni-proprietario.md` on 13 December 2026.

> «Fai anche un sito carino su github pages già che ci sei va»
>
> «ok per tutto»
>
> «mi raccomando, fai anche una bella seo, geo, tutti gli ogtag etc. Voglio un lavoro fatto bene.»
>
> «Il copy lascialo a codex da fargli fare con writer.»
>
> «Traduzione in tutte le lingue UE.»
>
> «Sobrio»

The owner also documented two implementation limits:

> «Implementato in #50: macOS Keychain e Secret Service, con il file come ripiego.» [Issue 8, maintainer comment](https://github.com/brianidavide/lumo-cli/issues/8#issuecomment-7661409205)
>
> «Il caricatore di ricette esterne (F2, sideload con consenso) invece non esiste ancora, quindi l'add-on non ha dove essere installato.» [Issue 11, maintainer comment](https://github.com/brianidavide/lumo-cli/issues/11#issuecomment-7661485955)

## Owner's answers

No follow-up answers. The assignment calls for a complete English edition using the evidence on hand.

## Sources

- /workspace/LUMO CLI/design/progetto.md — audiences, T1–T12, claims register §§13–14, languages and discovery §16.
- /workspace/LUMO CLI/design/decisioni-proprietario.md — editorial decisions and exact wording.
- /workspace/LUMO CLI/README.md — installation, sign-in, tools, usage, models, quotas, storage and integrations.
- /workspace/LUMO CLI/package.json — package, version, runtime and license identifier.
- /workspace/LUMO CLI/LICENSE — GNU General Public License, version 3.
- /workspace/LUMO CLI/CONTRIBUTING.md — contribution and release process.
- /workspace/LUMO CLI/.github/workflows/binaries.yml — release targets, executable names and archive formats.
- /workspace/LUMO CLI/.github/release-notes/v0.3.0.md — scope and plan used for the project's live verification.
- /workspace/LUMO CLI/docs/ROADMAP.md — dated milestones, quota per round, protocol drift and usage policy.
- /workspace/LUMO CLI/docs/protocollo-lumo.md — chat endpoint, encrypted turns, usage channels, quota, models and image routing.
- /workspace/LUMO CLI/docs/benchmark-modelli.md — results and limitations of the 12 December model comparison.
- /workspace/LUMO CLI/src/auth/fork.ts — sign-in timeout.
- /workspace/LUMO CLI/src/config.ts — configuration paths and version.
- /workspace/LUMO CLI/src/agent/sessions.ts — local conversation history.
- /workspace/LUMO CLI/src/agent/guard.ts — actions flagged for confirmation.
- /workspace/LUMO CLI/src/agent/agent.ts — checks used by each permission mode.
- /workspace/LUMO CLI/src/cli/main.ts — approval prompt, diff and command-line options.
- /workspace/LUMO CLI/src/agent/tools/files.ts — edit summary, change preview and exact-text replacement.
- /workspace/LUMO CLI/src/output/diff.ts — hunk header, removed and added lines in the illustrated one-line edit.
- /workspace/LUMO CLI/src/lumo/body.ts — encrypted turn content, separate tool definitions and automatic model selection.
- /workspace/LUMO CLI/src/lumo/crypto.ts — encryption key generation and wrapping.

Public sources checked on 13 December 2026:

- [GitHub releases](https://github.com/brianidavide/lumo-cli/releases) — v0.4.0, marked Latest at the time of inspection, with five platform archives plus two source archives.
- [npm registry record](https://registry.npmjs.org/@brianidavide%2Flumo-cli) — latest tag 0.4.0, package and Node.js requirement.
- [Keychain issue](https://github.com/brianidavide/lumo-cli/issues/8), [Reasonance add-on](https://github.com/brianidavide/lumo-cli/issues/11), [editor quota and image support](https://github.com/brianidavide/lumo-cli/issues/12) — the owner's issue notes distinguish implemented CLI features from pending integration work.
- [llms.txt proposal](https://llmstxt.org/) — Markdown H1, blockquote, optional detail and H2 sections containing lists of descriptive links.

## Facts

- **Identity and cost.** Independent, unofficial terminal agent for Proton Lumo, unaffiliated with Proton. It reads and edits local files, searches code and runs shell commands on the developer's machine. It uses the same quota as the Lumo web app without API credits. The CLI itself is free, open-source software under GPL-3.0-only. The price of a Lumo subscription is outside this offer. Sources: README introduction and License, LICENSE, package.json, assignment 06 §3.
- **Distribution at verification.** The current published npm version and the release marked Latest on GitHub were both 0.4.0. The v0.4.0 release attached all five binary archives matching the workflow. Sources: public registry and releases above, checked 13 December 2026.
- **Installation.** Node.js 22+ for npm. The documented command is `npm install -g @brianidavide/lumo-cli`. Standalone builds target Linux x64 and arm64, macOS Intel and Apple silicon, and Windows x64. Unpack the matching archive and place the executable on PATH. The Unix archives contain `lumo-cli`; the Windows ZIP contains `lumo-cli.exe`. The README gives the conditional macOS first-run command and all five source-install commands. Sources: README Install, package.json, .github/workflows/binaries.yml.
- **First session.** In a project folder, run `lumo-cli login`, follow the link in a browser on any device, then return to the terminal. Proton handles the password, 2FA and passkeys; the CLI waits ten minutes. Request a fresh link by running login again if it times out. `lumo-cli status` shows remaining usage, available models and where the sign-in session is stored. `lumo-cli` opens the interactive session. Sources: README How it works, Use and Where the session is stored; src/auth/fork.ts.
- **Work and permissions.** Tools run locally and return results to Lumo. In an interactive session, ask (default) asks before writes and commands, auto-edit permits ordinary edits, yolo skips ordinary prompts, and plan restricts local tools to reading and searching. Shift+Tab or `/mode` switches modes. The guards flag recognised risky operations across modes, including administrator commands, uploads, git push, package publication, credential files and certain operations outside the project. Without a way to ask, flagged risky calls are refused. Interactive auto-edit and yolo ask again after untrusted web or outside-project content. Command inspection creates no sandbox. Edits can show a diff before approval. Sources: README Use, src/agent/guard.ts, src/agent/agent.ts, src/cli/main.ts.
- **Example.** A prompt in a named example can ask for an edit to a file. Show when the diff and approval are presented, and describe what accepting or declining would do. There is no recorded session in the evidence and no measured result to quote. Sources: README Use, src/cli/main.ts, design/progetto.md §§9,14.
- **Other work.** Lumo can search the web and generate images (saved under `./lumo-images/`). Documents go to the working folder as Markdown and Word, with PDF on request, and slides as PowerPoint. The CLI can resume saved sessions. Only Lite inspects new images. Sources: README Use and Images.
- **Data boundaries.** The client encrypts chat content per request with a fresh AES-GCM key wrapped for Lumo's public key. Local tool results go back to Lumo. Client tool definitions, including MCP definitions, travel outside the encrypted message body, so keep secrets out of them. A configured MCP server or hook can contact other services. Conversation history is plain JSON under `~/.config/lumo-cli/sessions/<id>.json` by default (mode 0600 when created). Separate Proton tokens go in macOS Keychain or Linux Secret Service when available. With a keychain the session file holds a marker. Windows or fallback uses `~/.config/lumo-cli/session.json` (0600 on POSIX). Local sessions do not sync with the web app. Sources: README How it works, MCP servers and Where the session is stored; docs/protocollo-lumo.md, src/agent/sessions.ts, src/config.ts, design/progetto.md §§10,13.
- **Integrations.** The CLI understands Claude Code's formats for hooks, MCP configuration, sub-agents, slash commands and plugins, plus Agent Skills. A compatibility statement about unchanged configurations must attribute the project's live checks on 12–13 December 2026 to its Visionary plan. Zed and other ACP editors use `lumo-cli --acp` over standard input/output after terminal login. README Editors gives the Zed settings fragment. Stream JSON is a separate host interface with newline-delimited JSON and `--input-format stream-json --output-format stream-json`. A Reasonance recipe exists, with no claim about an installed loader. Sources: README integration sections, .github/release-notes/v0.3.0.md, docs/ROADMAP.md, design/progetto.md §13.
- **Quota and limits.** Default lumo-max; lumo-lite, apertus-15, lumo-preview and auto are selectable. The latter three use Lite quota; preview availability is uncertain. Each agent round uses one plan message, including sub-agent steps. Max and Lite have separate counts, images have a separate allowance. New interactive session titles use one Lite message unless disabled with `--no-title`. The status line shows remaining messages and the context share; `/limits` shows remaining messages. No automatic CLI updater. The service protocol can change. The project's roadmap warns that usage far beyond normal patterns can count as excessive, relevant to long automated runs. Sources: README Use and More options, docs/protocollo-lumo.md, docs/ROADMAP.md Known risks, docs/benchmark-modelli.md, design/progetto.md §13.
- **Reading and comparisons.** Use the six original rows for research, editing, writing, coding and judgment on 12 December 2026. Preserve automatic scores (0–1), message totals and mean time. Coding ran once per model with a 20-message limit; each other task ran twice. These are small-sample observations. The document also contains a later design benchmark; keep it separate. The benchmark and protocol notes are in Italian. Source: docs/benchmark-modelli.md, docs/protocollo-lumo.md.
- **Following and navigation.** Link to the repository, release list, README, protocol, benchmark, roadmap, issues, contributing guide and license. The program's commands, help and prompts are in English. A page-language control labels the website language. Project contact points and version are in package.json, README, CONTRIBUTING.md and design/progetto.md §§9,16.

## Decisions taken

The writer's source questions resolve as follows. The workflow pairs Linux x64/arm64 and macOS x64/arm64 with tar.gz, Windows x64 with zip. The v0.3.0 release note names the Visionary plan. The authentication file and the conversation directory are separate (README, src/config.ts and src/agent/sessions.ts). The examples describe version 0.4.0 (package.json and src/config.ts). The status of a published release or package is a separate check.

Use the local version as the command reference, label the illustrative session as an example and state the on-disk conversation format. Prefer the ongoing releases listing for downloads. Use plain-text identification for the social card alt text; it must match the eventual English card.

## Open questions

Any remaining publication decisions belong in the delivery report.

## Constraints

English page copy in short, independently addressable Markdown blocks; working ceiling of 1,200 words of prose for this page. Keep platform instructions copyable. Search title ≤60 characters, description ≤155. Use the same FAQ strings on the page and in the metadata. No brand imagery, invented quotations, testimonials, plan prices, ratings, usage guarantees or live demo transcript.
