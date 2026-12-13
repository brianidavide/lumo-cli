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

## Sources

- /workspace/LUMO CLI/design/progetto.md — audiences, T1–T12, claims register and discovery requirements.
- /workspace/LUMO CLI/design/decisioni-proprietario.md — editorial decisions quoted above.
- /workspace/LUMO CLI/design/percorso/richieste-testi.md — block identifiers, control behavior and label lengths.
- /workspace/LUMO CLI/design/incarichi/10-testi-aggiornati.md — previous delivery and retained block requirements.
- /workspace/LUMO CLI/design/incarichi/12-testi-v012.md — owner’s release confirmation, reference tag and revision scope.
- /tmp/claude-1000/s/293156063793/scratchpad/ref-next/README.md — Primary reference for the features, commands and license in this edition.
- /tmp/claude-1000/s/293156063793/scratchpad/ref-next/package.json — package version 0.12.0.
- /tmp/claude-1000/s/293156063793/scratchpad/ref-next/src/cli/schedule.ts — scheduler support by operating system.
- /tmp/claude-1000/s/293156063793/scratchpad/ref-next/src/config.ts — Version printed by this checkout and default configuration paths.
- /tmp/claude-1000/s/293156063793/scratchpad/ref-next/src/cli/main.ts — Help, status, edit approval prompt, session controls, feedback consent and update commands.
- /tmp/claude-1000/s/293156063793/scratchpad/ref-next/src/cli/screen.ts — Terminal status line and context bar.
- /tmp/claude-1000/s/293156063793/scratchpad/ref-next/src/cli/update.ts — Release archive names, version check and installation method.
- /tmp/claude-1000/s/293156063793/scratchpad/ref-next/src/auth/fork.ts — Ten-minute timeout for browser sign-in.
- /tmp/claude-1000/s/293156063793/scratchpad/ref-next/src/agent/sessions.ts — Local conversation files, naming, continuation and export.
- /tmp/claude-1000/s/293156063793/scratchpad/ref-next/src/agent/tools/recall.ts — Recall scope and project memory.
- /tmp/claude-1000/s/293156063793/scratchpad/ref-next/src/agent/guard.ts — Actions that require approval.
- /tmp/claude-1000/s/293156063793/scratchpad/ref-next/src/agent/rules.ts — Saved permission rules.
- /tmp/claude-1000/s/293156063793/scratchpad/ref-next/src/agent/trust.ts — Project trust.
- /tmp/claude-1000/s/293156063793/scratchpad/ref-next/src/agent/hidden-text.ts — Cleaning invisible characters in outside content.
- /tmp/claude-1000/s/293156063793/scratchpad/ref-next/src/agent/context.ts — Context threshold and clearing old output.
- /tmp/claude-1000/s/293156063793/scratchpad/ref-next/src/agent/tools/files.ts — Changes to a file and diff preview.
- /tmp/claude-1000/s/293156063793/scratchpad/ref-next/src/output/diff.ts — Diff used in the example.
- /tmp/claude-1000/s/293156063793/scratchpad/ref-next/src/lumo/body.ts — Encrypted message contents and separate tool definitions.
- /tmp/claude-1000/s/293156063793/scratchpad/ref-next/src/lumo/crypto.ts — Per-request encryption.
- /tmp/claude-1000/s/293156063793/scratchpad/ref-next/docs/protocollo-lumo.md — Protocol and separate limits for Max, Lite and images.
- /tmp/claude-1000/s/293156063793/scratchpad/ref-next/docs/ROADMAP.md — Compatibility evidence, service changes and usage policy.
- /tmp/claude-1000/s/293156063793/scratchpad/ref-next/docs/benchmark-modelli.md — Six configurations, five tasks, scores, messages, timing and sample size.

- [v0.12.0 release](https://github.com/brianidavide/lumo-cli/releases/tag/v0.12.0) — publication on 13 December 2026 confirmed by the owner in assignment 12.
- [v0.12.0 command reference](https://github.com/brianidavide/lumo-cli/blob/v0.12.0/README.md) — the supplied checkout is the read-only copy of this tag.

## Facts

All README references below are to the read-only copy of v0.12.0 listed above. The page design and owner decisions supply the interface labels. Product claims come from the checkout.

| Visitor need | Facts and limits | Source in v0.12.0 |
| --- | --- | --- |
| Identify the project and its cost | Independent and unaffiliated with Proton. Reads and edits files, searches code and runs shell commands on the developer’s machine. The CLI download is free, GPL-3.0-only. The default login shares the Lumo web plan’s quota. An optional API key spends API credits. | README lines 3–11, 168–178, 251–253 |
| Install and update | npm and source builds use Node.js 22+. Standalone builds cover Linux x64/arm64, macOS Apple silicon/Intel, Windows x64. Unpack onto PATH. Unix archives end in tar.gz, Windows archives in zip. The macOS quarantine command applies when first launch is blocked. The interactive CLI checks for a new version at most daily. The user runs `lumo-cli update` to replace a standalone executable. For npm it prints the install command. | README 15–35, src/cli/update.ts (assetName, updateCommand) |
| Sign in and start | Browser sign-in through Proton supports 2FA and passkeys. The CLI receives tokens. Login times out after ten minutes. In the project folder run `lumo-cli status`, then `lumo-cli`. Status identifies the credential in use and fetches models. The remaining quota check needs plan sign-in. | README 7–11, 37–48, 168–178, src/auth/fork.ts, src/cli/main.ts (cmdStatus) |
| Steer a reply | Enter sends a correction at the next step after the running tool. If the reply finishes first, the text becomes the next prompt. Alt+Enter queues for after the reply, Esc stops it. Ctrl+V attaches a clipboard image (on Linux needs wl-paste or xclip). Multiline or long pastes fold onscreen and arrive whole. The terminal title indicates work, and replies taking over 10 seconds ring the bell by default. | README 48–50 |
| See what an edit will do | Use an illustrative one-line README edit in default ask mode. The terminal shows the diff, then prompts for y, n, a, f or s on an ordinary edit. The demo lets a visitor try y/n and change the mode. Its six calls and web-content control illustrate permission decisions. | README 52–71, src/cli/main.ts (printChange, approvalQuestion), src/output/diff.ts, design/percorso/richieste-testi.md |
| Control access | Shift+Tab or /mode selects ask, auto-edit, yolo or plan. The guards require consent for flagged calls even in yolo and refuse them without a way to ask. After untrusted outside content, interactive auto-edit and yolo ask again for edits and commands. These checks do not sandbox the shell. Claude Code permission rules persist across sessions. Deny precedes ask, then allow. At an ordinary prompt s saves a local allow rule. Project hooks and allow rules need folder trust. Project ask and deny always apply. Outside-project files and MCP results are cleaned of specified invisible characters. | README 52–75, 119–129, src/agent/{guard,rules,trust,hidden-text}.ts |
| Work with files | Attach PDFs and office documents as extracted text, including DOCX/ODT, XLSX/ODS and RTF. Legacy DOC/XLS are unsupported. read_file can read several files at once. edit applies several changes to one file together. fetch_url runs locally and can reach localhost and the local network. Private addresses require approval. Lumo’s web search is server-side. Generated images go in ./lumo-images/. Documents save as Markdown and Word, with PDF on request, and slides as PowerPoint. | README 95–99, 129–135 |
| Manage context | At the default 85% threshold, the CLI clears old tool output without a model call. If space is still tight, it summarizes older exchanges, retaining the most recent ones. /compact [focus] requests a summary for one message on the plan. Long tool results remain available on the machine for the session. read_output retrieves omitted text by page or pattern. | README 77–83, 95–99, 125–129, src/agent/context.ts |
| Save, recall or export work | Conversations are plain local JSON under ~/.config/lumo-cli/sessions/ and do not sync with the web app. Use -c for this folder’s latest session, -r for an ID, -n for a new title, /rename to change it. sessions search and export (Markdown or --json) work outside the session. --no-save suppresses the session file and automatic title. search_sessions searches this folder by default. read_session opens a saved result by ID. remember can add a note to ./LUMO.md, subject to edit permissions. | README 83–99, 212–216, src/agent/sessions.ts, src/agent/tools/recall.ts, src/cli/main.ts |
| Understand what leaves the machine | With Lumo, file and shell tools run locally and return results to Lumo. Its chat message content uses a fresh AES-GCM key for each request, wrapped for Lumo. Client tool definitions including MCP definitions go outside that encrypted content. Configured hooks and MCP servers can contact other services. The Proton login tokens use macOS Keychain or Linux Secret Service when available (session.json holds a marker). Windows and file fallback store them in ~/.config/lumo-cli/session.json. The saved API key uses the same storage policy with api-key.json. | README 7–13, 107–125, 137–143, 168–178, 212–216, src/lumo/{body,crypto}.ts |
| Connect tools and editors | Supports Claude Code formats for hooks, MCP, sub-agents, commands, plugins and permissions, plus Agent Skills. --claude-plugins loads enabled Claude Code plugins. mcp add/list/tools/enable/disable manage servers. mcp login <name> opens browser OAuth for a hosted server. With many MCP definitions, Lumo can search for and enable tools on demand. Zed runs lumo-cli --acp on stdio after terminal sign-in. The stream-json flags use newline-delimited JSON. Link the Reasonance recipe without claiming an installed add-on. | README 101–123, 137–166, 218–228, 239–241 |
| Choose how to pay | Save a key with login --with-api-key. If a browser login and a saved key are both present, --auth api-key selects the saved key. An explicitly supplied key wins. API mode shows “API credits”. The plan-only quota check, usage history, resuming a dropped reply and answer-now are unavailable with a key. On the plan, rounds, including sub-agent steps, consume messages. An automatic title costs one Lite message. Max and Lite have separate allowances, as do images. Apertus, Preview and auto count against Lite. Only Lite handles steps inspecting new images. Preview availability is uncertain. | README 3, 48, 92–95, 131–135, 145–151, 168–188, 230–237, docs/protocollo-lumo.md, docs/benchmark-modelli.md |
| Optional commands and limits | /sign on adds a co-author trailer to plain git commit commands (off by default). /feedback is for plan sign-in. Include the prompt and answer in feedback only with consent. The project warns that changes to the service can interrupt the client and that use far beyond normal patterns may count as excessive. | README 3–5, 89–90, docs/ROADMAP.md (Known risks) |
| Read the status line and language selector | The terminal status line shows the share of context in use and remaining Max and Lite plan messages. With API authentication it shows API credits. Page translations concern the website. Program commands, help and prompts are in English. | README 37–50, 168–178, src/cli/main.ts (HELP, approvalQuestion), src/cli/screen.ts, project brief T10/T12 |
| Read the benchmark | Six configurations on five tasks on 12 December 2026. Use the first results table exactly. Automated scores range from 0 to 1. Coding ran once per model with a 20-message cap. Each other task ran twice. Keep the sample-size limit with the scores, total messages and mean time. | docs/benchmark-modelli.md (Risultati, Limiti) |
| Schedule a prompt (T4/T5) | On Linux and macOS, `lumo-cli schedule add` runs a prompt in its project folder on the plan through crontab, with a systemd user timer on Linux if crontab is absent and a user timer is available. Windows scheduling is unsupported. Default auto-edit allows project edits, plan mode only reads. Without an approver the run refuses shell commands, network tool actions and actions that require consent. | README 190–197, src/cli/schedule.ts (detectBackend) |
| Connect mail (T2/T5/T6) | `lumo-cli mcp add proton-mail` connects to Proton Mail Bridge on loopback. Setup prompts for the username and password Bridge supplies. Bridge decrypts messages locally. Lumo can list, search and read mail. Sending always requires approval, including in yolo. Treat mail returned to the model as outside content. | README 107–125 |
| Find Proton’s bundled skills (T6) | The CLI bundles 15 plugins with 68 skills from the Lumo apps. All start disabled. `lumo-cli proton-plugins` lists them. For example, `lumo-cli proton-plugins enable engineering` activates the Engineering plugin. | README 157–166 |
| Select another service (T2/T6) | `--provider` selects an OpenAI-compatible service. Custom definitions go in `~/.config/lumo-cli/providers.json`. `lumo-cli models --provider ollama` lists that service’s models. It receives messages and tool results as ordinary JSON without Lumo’s message encryption. Lumo quotas, web search, image generation and resumable jobs do not apply. Local tools require a model that supports tool calling. | README 199–210, src/providers/openai.ts (tool messages) |
| Manage Lumo API keys (T4/T6) | With plan sign-in, `lumo-cli keys` lists keys and their expiry. Use `keys create` or `keys delete` to create or remove a key. By default, creation prints the new key once. Creating a key and selecting it for API billing are separate steps. | README 168–188 |

## Decisions taken

Use the published v0.12.0 tag for the command reference, source build and version-specific documentation. Record `0.12.0` in SoftwareApplication. The current tagged README governs where the older claims register predates a feature. Preserve the existing permission example, historical benchmark, navigation and block identifiers.

## Open questions

None.

## Constraints

Keep existing block identifiers. Supply every label and length requested in both tables, including the short desktop navigation and the current permission prompt. Preserve the short, copyable installation paths, three FAQs and historical benchmark. Aim for 1,200 words of page prose as counted by the writer tool. Search title ≤60 characters and description ≤155. Use matching FAQ text across deliveries. Avoid invented release tags, live transcripts, price schedules, testimonials and claims about a finished translation.
