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

Informative. The Lumo plan is the default for terminal work on a project. A developer can choose a Lumo API key billed in credits or select a separate OpenAI-compatible service.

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

## Owner's answers

> La release che riunisce tutto è **v0.12.0** (pubblicata il 13/12/2026, `gh release view v0.12.0 -R brianidavide/lumo-cli`). Il ramo `main` e il README di quel tag sono ora la fonte: `https://github.com/brianidavide/lumo-cli/blob/v0.12.0/README.md`. Una copia locale, sola lettura: `/tmp/claude-1000/s/293156063793/scratchpad/ref-next/` (stesso contenuto del tag). Metti `softwareVersion` nei dati strutturati e collega il riferimento dei comandi al tag.

Source: `design/incarichi/12-testi-v012.md`, 13 December 2026.

Assignment 15 sets the version convention for this delivery.

> I testi restano scritti per **v0.12.0** dove nominano la versione e nei link ai tag (`blob/v0.12.0/…`, `--branch v0.12.0`): la build mette da sola l'ultima versione al posto di 0.12.0. Non cambiarli in 0.16.1. Il link per scaricare è già `releases/latest`: lascialo così.

## Sources

- /workspace/LUMO CLI/design/progetto.md — audiences, T1–T12, claims register and discovery requirements.
- /workspace/LUMO CLI/design/decisioni-proprietario.md — editorial decisions quoted above.
- /workspace/LUMO CLI/design/percorso/richieste-testi.md — block identifiers, control behavior and label lengths.
- /workspace/LUMO CLI/design/incarichi/10-testi-aggiornati.md — previous delivery and retained block requirements.
- /workspace/LUMO CLI/design/incarichi/12-testi-v012.md — owner’s release confirmation, reference tag and revision scope.
- /workspace/LUMO CLI/design/incarichi/15-testi-v016.md — release scope and build substitution for version strings.
- /tmp/claude-1000/s/707699099651/scratchpad/ref-next/README.md — current product behavior and command reference.
- /tmp/claude-1000/s/707699099651/scratchpad/ref-next/docs/plugin.md — plugin install sources, manifests, activation and updates.
- /tmp/claude-1000/s/707699099651/scratchpad/ref-next/docs/protocollo-lumo.md — Lumo protocol and quota.
- /tmp/claude-1000/s/707699099651/scratchpad/ref-next/docs/benchmark-modelli.md — historical benchmark conditions and results.
- /tmp/claude-1000/s/707699099651/scratchpad/ref-next/docs/ROADMAP.md — dated milestones and known risks.

Release notes consulted for assignment 15:

- Terminal output, tables, code blocks and yolo prompts. [v0.12.1 release notes](https://github.com/brianidavide/lumo-cli/releases/tag/v0.12.1)
- Compose the next message during a reply. [v0.13.0 release notes](https://github.com/brianidavide/lumo-cli/releases/tag/v0.13.0)
- Project memory, repository notes and plugin installation. [v0.14.0 release notes](https://github.com/brianidavide/lumo-cli/releases/tag/v0.14.0)
- Daily updates for installed plugins. [v0.15.0 release notes](https://github.com/brianidavide/lumo-cli/releases/tag/v0.15.0)
- Claude Code’s working method on every request and recovery on long tasks. [v0.16.0 release notes](https://github.com/brianidavide/lumo-cli/releases/tag/v0.16.0)
- Save each step and retry after a broken connection. [v0.16.1 release notes](https://github.com/brianidavide/lumo-cli/releases/tag/v0.16.1)

## Facts

Assignment 15 updates the guide through v0.16.1 (15 December 2026). Check new facts against the current README and docs listed above. README line numbers refer to the current checkout. Details retained verbatim from earlier editions (including the illustrative diff and the sign-in timeout) retain their original editorial provenance in assignments 10 and 12.

| Visitor need | Facts and limits | Source |
| --- | --- | --- |
| Identify the project and its cost | Independent and unaffiliated with Proton. Reads and edits files, searches code and runs shell commands on the developer’s machine. The CLI download is free, GPL-3.0-only. The default login shares the Lumo web plan’s quota. An optional API key spends API credits. | README 3–11, 187–207, License |
| Install and update | npm and source builds use Node.js 22+. Standalone builds cover Linux x64/arm64, macOS Apple silicon, Windows x64. Unpack onto PATH. Unix archives end in tar.gz, Windows archives in zip. The macOS quarantine command applies when first launch is blocked. The interactive CLI checks for a new version at most daily. The user runs `lumo-cli update` to replace a standalone executable. For npm it prints the install command. | README 15–35; archive endings verified in src/cli/update.ts for the preceding edition |
| Sign in and start | Browser sign-in through Proton supports 2FA and passkeys. The CLI receives tokens. Login times out after ten minutes. In the project folder run `lumo-cli status`, then `lumo-cli`. Status identifies the credential in use and fetches models. The remaining quota check needs plan sign-in. | README 7–11, 37–48, 187–207; ten-minute timeout verified in src/auth/fork.ts for the preceding edition |
| Read terminal output (T4/T9) | The terminal renders tables and code blocks. The v0.12.1 notes name both. Neither the current README nor the release text describes where lines wrap or how on-screen reasoning is separated. | v0.12.1 release notes (fixes #86–87); README 48–50 for other interactive display behavior |
| Steer a reply | The next message can be composed while Lumo works. Enter sends a correction at the next step after the running tool. If the reply finishes first, the text becomes the next prompt. Alt+Enter queues for after the reply, Esc stops it. Ctrl+V attaches a clipboard image (on Linux needs wl-paste or xclip). Multiline or long pastes fold onscreen and arrive whole. The terminal title indicates work, and replies taking over 10 seconds ring the bell by default. | README 48–50 |
| See what an edit will do | Use an illustrative one-line README edit in default ask mode. The terminal shows the diff, then prompts for y, n, a, f or s on an ordinary edit. The demo lets a visitor try y/n and change the mode. Its six calls and web-content control illustrate permission decisions. | README 52–71; example and interface labels from the existing demo and design/percorso/richieste-testi.md |
| Control access | Shift+Tab or /mode selects ask, auto-edit, yolo or plan. In ask and auto-edit, flagged calls require consent and are refused without an approver. Yolo marks risky actions in output and proceeds. Explicit ask rules and hooks can still require approval. After untrusted outside content, auto-edit asks again. These checks do not sandbox the shell. Claude Code permission rules persist across sessions. Deny precedes ask, then allow. At an ordinary prompt s saves a local allow rule. Project hooks and allow rules need folder trust. Project ask and deny always apply. Outside-project files and MCP results are cleaned of specified invisible characters. | README 52–75, 120–130, 142–148 |
| Work with files | Attach PDFs and office documents as extracted text, including DOCX/ODT, XLSX/ODS and RTF. Legacy DOC/XLS are unsupported. read_file can read several files at once. edit applies several changes to one file together. fetch_url runs locally and can reach localhost and the local network. The private-address check falls under the permission-mode rules. Avoid promising a confirmation in yolo. Lumo’s web search is server-side. Generated images go in ./lumo-images/. Documents save as Markdown and Word, with PDF on request, and slides as PowerPoint. | README 96–100, 128–140 |
| Manage context | At the default 85% threshold, the CLI clears old images and old tool output without a model call. If space is still tight, it summarizes older exchanges, retaining the most recent ones. /compact [focus] requests a summary for one message on the plan. Long tool results remain available on the machine for the session. read_output retrieves omitted text by page or pattern. | README 77–83, 96–100, 128–140 |
| Save, recall or export work | Conversations are plain local JSON under ~/.config/lumo-cli/sessions/ and do not sync with the web app. Use -c for this folder’s latest session, -r for an ID, -n for a new title, /rename to change it. sessions search and export (Markdown or --json) work outside the session. --no-save suppresses the session file and automatic title. search_sessions searches this folder by default. read_session opens a saved result by ID. By default each finished step is saved. After a crash, -r resumes there. Personal project memory and shared repository notes are distinct (see below). | README 83–100, 162–166, 231–235 |
| Understand what leaves the machine | With Lumo, file and shell tools run locally and return results to Lumo. Its chat message content uses a fresh AES-GCM key for each request, wrapped for Lumo. Client tool definitions including MCP definitions go outside that encrypted content. Configured hooks and MCP servers can contact other services. The Proton login tokens use macOS Keychain or Linux Secret Service when available (session.json holds a marker). Windows and file fallback store them in ~/.config/lumo-cli/session.json. The saved API key uses the same storage policy with api-key.json. | README 7–13, 108–126, 142–148, 187–207, 231–235 |
| Connect tools and editors | Supports Claude Code formats for hooks, MCP, sub-agents, commands, plugins and permissions, plus Agent Skills. --claude-plugins loads enabled Claude Code plugins. mcp add/list/tools/enable/disable manage servers. mcp login <name> opens browser OAuth for a hosted server. With many MCP definitions, Lumo can search for and enable tools on demand. Zed runs lumo-cli --acp on stdio after terminal sign-in. The stream-json flags use newline-delimited JSON. Link the Reasonance recipe without claiming an installed add-on. | README 102–126, 142–160, 168–185, 237–247, 257–260 |
| Choose how to pay | Save a key with login --with-api-key. If a browser login and a saved key are both present, --auth api-key selects the saved key. An explicitly supplied key wins. API mode shows “API credits”. The plan-only quota check, usage history, resuming a dropped reply and answer-now are unavailable with a key. On the plan, rounds, including sub-agent steps, consume messages. An automatic title costs one Lite message. Max and Lite have separate allowances, as do images. Apertus, Preview and auto count against Lite. With Max, Lite inspects new images and sends Max a description for one Lite message per step with new images. If description fails, Lite handles the step. Preview availability is uncertain. | README 3, 48, 92–96, 140, 150–156, 187–207, 249–256, docs/protocollo-lumo.md, docs/benchmark-modelli.md |
| Optional commands and limits | /sign on adds a co-author trailer to plain git commit commands (off by default). /feedback is for plan sign-in. Include the prompt and answer in feedback only with consent. The project warns that changes to the service can interrupt the client and that use far beyond normal patterns may count as excessive. | README 3–5, 90–91, docs/ROADMAP.md (Known risks) |
| Read the status line and language selector | The terminal status line shows the share of context in use and remaining Max and Lite plan messages. With API authentication it shows API credits. Page translations concern the website. Program commands, help and prompts are in English. | README 37–50, 187–207; project brief T10/T12 |
| Read the benchmark | Six configurations on five tasks on 12 December 2026. Use the first results table exactly. Automated scores range from 0 to 1. Coding ran once per model with a 20-message cap. Each other task ran twice. Keep the sample-size limit with the scores, total messages and mean time. | docs/benchmark-modelli.md (Risultati, Limiti) |
| Schedule a prompt (T4/T5) | On Linux and macOS, `lumo-cli schedule add` runs a prompt in its project folder on the plan through crontab, with a systemd user timer on Linux if crontab is absent and a user timer is available. Windows scheduling is unsupported. Default auto-edit allows project edits, plan mode only reads. Without an approver the run refuses shell commands, network tool actions and actions that require consent. | README 209–216 |
| Connect mail (T2/T5/T6) | `lumo-cli mcp add proton-mail` connects to Proton Mail Bridge on loopback. Setup prompts for the username and password Bridge supplies. Bridge decrypts messages locally. Lumo can list, search and read mail. In ask and auto-edit, sending requires confirmation each time. Yolo skips the built-in prompt. Treat mail returned to the model as outside content. | README 108–126 |
| Find Proton’s bundled skills (T6) | The CLI bundles 15 plugins with 68 skills from the Lumo apps. All start disabled. `lumo-cli proton-plugins` lists them. For example, `lumo-cli proton-plugins enable engineering` activates the Engineering plugin. | README 168–185 |
| Select another service (T2/T6) | `--provider` selects an OpenAI-compatible service. Custom definitions go in `~/.config/lumo-cli/providers.json`. `lumo-cli models --provider ollama` lists that service’s models. It receives messages and tool results as ordinary JSON without Lumo’s message encryption. Lumo quotas, web search, image generation and resumable jobs do not apply. Local tools require a model that supports tool calling. | README 218–229 |
| Manage Lumo API keys (T4/T6) | With plan sign-in, `lumo-cli keys` lists keys and their expiry. Use `keys create` or `keys delete` to create or remove a key. By default, creation prints the new key once. Creating a key and selecting it for API billing are separate steps. | README 187–207 |
| Keep project notes (T2/T6) | Lumo keeps a Markdown file per fact under `~/.config/lumo-cli/projects/<project>/memory/`. It recalls these at session start. Use `/memory` to see them. Shared instructions come from `LUMO.md` (or `CLAUDE.md`) and `AGENTS.md` from the repository root to the working folder. `/init` writes a first `LUMO.md`. | README 87–88, 162–166 |
| Install a plugin (T6) | `lumo-cli plugin add owner/repo` installs directly in lumo-cli. Register a marketplace with `lumo-cli plugin marketplace add owner/repo`, then install by `name@marketplace`. Plugins can use `.lumo-plugin/plugin.json` for lumo-cli settings. Plugins installed from Git update once a day when an interactive session starts. Plugins installed in Claude Code require an explicit opt-in. | README 168–185, docs/plugin.md 7–24, 41–54 |
| Follow a long request (T1/T5/T6/T10) | The same steps apply to research, writing and coding. Lumo can search the web and save a document or slide deck. Reasoning starts on. Lumo can track steps with `todo_write` and run long commands in the background until the CLI exits. There is no default step cap. The guards stop the task on a fifth identical tool call with the same result or when 50 or fewer plan messages remain. Both ask whether to continue in interactive sessions. `--quota-reserve <n>` sets the reserve (0 disables it). `--max-turns <n>` sets an optional cap. Lumo continues a length-truncated answer and compacts a full context before retrying. It counts images towards context size. | v0.16.0 release notes; README 3, 48–50, 83, 98, 128–140 |
| Recover a task (T4/T6) | Failed connections to Lumo trigger retries of the step for about two minutes. Esc stops the wait. By default a saved session can resume at the last completed step after a crash. | README 134, 231–235 |

## Decisions taken

The build substitutes the current release for the literal `0.12.0` in public copy, SoftwareApplication, the source-build command and versioned links. Use `releases/latest` for the archive. Use the supplied next checkout for current product facts wherever the older claims register predates a feature. Preserve the existing permission example, historical benchmark, navigation and block identifiers. Distinguish the benchmark’s 20-message test budget from the default behavior on a new request.

## Open questions

Which passage in the product documentation or release notes describes word wrapping and the separate on-screen reasoning display? It would support one more sentence in `start.run`.

## Constraints

Keep existing block identifiers. Supply every label and length requested in both tables, including the short desktop navigation and the current permission prompt. Preserve the short, copyable installation paths, three FAQs and historical benchmark. Aim for 1,200 words of page prose as counted by the writer tool. Search title ≤60 characters and description ≤155. Use matching FAQ text across deliveries. Avoid invented release tags, live transcripts, price schedules, testimonials and claims about a finished translation.
