## hero.title

lumo-cli, an unofficial terminal agent for Proton Lumo

## hero.lead

lumo-cli is independent and unaffiliated with Proton. Read and edit project files, search code and run commands with your Lumo plan or a Lumo API key. This guide covers v0.12.0.

## hero.install

[Install for Linux, macOS or Windows](#installtitle)

## a11y.skip

Skip to content

## nav.label

Page sections

## nav.menu

Sections

## nav.sections

[First session](#starttitle) · [Permissions](#permissionstitle) · [Data and storage](#datatitle) · [FAQ](#faqtitle)

## nav.all

[Install lumo-cli](#installtitle) · [First session](#starttitle) · [Example edit](#exampletitle) · [Permissions](#permissionstitle) · [Data and storage](#datatitle) · [Integrations](#integrationstitle) · [Models and quota](#quotatitle) · [Agent benchmark](#benchmarktitle) · [FAQ](#faqtitle)

## nav.language

Page language

## nav.current

English

## lang.unavailable

Translation pending

## copy.button

Copy to clipboard

## copy.done

Copied to clipboard

## copy.failed

Copy failed. Select and copy the text manually.

## install.title

Install lumo-cli

## install.tabs

npm · Archive · Source

## install.npm

Install the published npm package with Node.js 22 or later.

```sh
npm install -g @brianidavide/lumo-cli
```

## install.binary

To install without Node.js, [download the v0.12.0 archive for your system](https://github.com/brianidavide/lumo-cli/releases/latest).

| System | Archive ending |
| --- | --- |
| Linux x64 | `linux-x64.tar.gz` |
| Linux arm64 | `linux-arm64.tar.gz` |
| macOS, Apple silicon | `macos-arm64.tar.gz` |
| Windows x64 | `windows-x64.zip` |

Unpack the archive. Put `lumo-cli` (`lumo-cli.exe` on Windows) on your PATH. If macOS blocks the first launch, run this from the executable’s folder.

```sh
xattr -d com.apple.quarantine lumo-cli
```

## install.source

Build this edition from source with Node.js 22 or later.

```sh
git clone --branch v0.12.0 https://github.com/brianidavide/lumo-cli.git
cd lumo-cli
npm install
npm run build
npm link
```

## start.title

Sign in and start a project session

## start.login

Sign in from your project folder.

```sh
lumo-cli login
```

Follow the link on any device. Return to the terminal after signing in. If the CLI times out after ten minutes, run the command again.

## start.run

Check the models and, on a Lumo plan, the remaining messages. Then start a session.

```sh
lumo-cli status
lumo-cli
```

Type while Lumo works. Enter steers the current reply at the next step, after any running tool finishes. If the reply ends first, the message becomes the next prompt. Alt+Enter queues it for the next reply. Esc stops the current reply.

The terminal renders Markdown tables and code blocks. Ctrl+V attaches a clipboard image (Linux needs `wl-paste` or `xclip`). Long pastes fold onscreen and reach Lumo in full. The terminal title indicates activity. By default, replies longer than ten seconds ring the bell.

## example.title

An example of approving a file edit

## example.edit

Suppose `README.md` contains only `# Setup`. In `ask` mode, enter this request.

```text
Change the README.md heading from “Setup” to “Installation”.
```

The CLI shows the change and asks for permission.

```text
  @@ -1,1 +1,1 @@
  -# Setup
  +# Installation
? Allow edit README.md ? [y]es / [n]o / [a]lways for edit / [f] always for this file / [s]ave as a rule:
```

## demo.hint

Try y to apply the edit, n to decline, or switch modes to see when the CLI asks.

## demo.keys

Edit approval keys

## demo.replay

Replay edit

## demo.mode

| Current mode | Button label |
| --- | --- |
| ask | Switch from ask to auto-edit |
| auto-edit | Switch from auto-edit to yolo |
| yolo | Switch from yolo to plan |
| plan | Switch from plan to ask |

## work.files

Attach PDFs or Office files (DOCX, ODT, XLSX, ODS or RTF) with `@path`. The CLI extracts their text and can read several files together. It can apply multiple edits to one file in one call. Documents save as Markdown and Word, with PDF on request. Slides save as PowerPoint and generated images go in `./lumo-images/`.

For a writing task, ask Lumo to read two drafts, compare their claims and save a summary. For research, Lumo can search the web through Proton. Local `fetch_url` requests can reach localhost and private network addresses.

Reasoning is on by default for any request. Use `/thinking` to switch it off. For work with several steps, Lumo shows its task list (`todo_write`) in the terminal. Long commands such as builds can run in the background. Background jobs stop when the CLI exits.

## work.schedules

On Linux or macOS, run this from the project folder to request a TODO.md update at 9 a.m. on weekdays.

```sh
lumo-cli schedule add "0 9 * * 1-5" -p "Read the open TODOs and update TODO.md" --name todo
```

Runs use your Lumo plan. Crontab starts them, with a systemd user timer as a fallback on Linux. The default `auto-edit` mode allows project edits. Use `--mode plan` for read-only work. Unattended runs refuse shell commands, network tool actions and anything that requires approval.

## permissions.title

Choose what Lumo can change

## permissions.modes

Press Shift+Tab or use `/mode` to switch modes during a session.

| Mode | Local tools |
| --- | --- |
| `ask` (default) | Reads files. Asks before edits and shell commands. |
| `auto-edit` | Makes ordinary edits. Asks before shell commands. |
| `yolo` | Skips built-in prompts and marks risky actions in the output. |
| `plan` | Reads and searches. |

## permissions.try

Choose a mode to try the same six tool calls again.

## permissions.web

Add web content to this session.

## permissions.guards

In `ask` and `auto-edit`, flagged actions require approval even with an `allow` rule. Examples include uploads, requests to private addresses, `git push`, administrator commands, credential or `.env` access, and edits outside the project. Without an approver, the CLI refuses them. These checks do not sandbox the shell.

After untrusted outside content enters a session, `auto-edit` asks before further actions. The CLI strips invisible controls from outside files and MCP results.

## permissions.rules

At an ordinary approval prompt, `s` saves an allow rule in `.lumo/settings.local.json` for later sessions. Claude Code permission rules give `deny` precedence over `ask`, and `ask` over `allow`. An explicit `ask` rule or a hook can require approval even in `yolo`.

## permissions.trust

Run `lumo-cli trust` in the project folder to enable its hooks and allow rules. Its ask and deny rules apply even before that.

## data.title

What goes to Lumo and what stays on disk

## data.machine

On this computer

## data.lumo

Sent to Lumo

## data.network

In a Lumo session, file and shell tools run locally and return results to Lumo. For each Lumo chat request, the CLI encrypts message content with a fresh AES-GCM key and encrypts that key for Lumo.

Tool definitions, including MCP definitions, travel outside the encrypted content. Keep secrets out of them. Hooks and MCP servers can contact other services. [Protocol notes (Italian)](https://github.com/brianidavide/lumo-cli/blob/v0.12.0/docs/protocollo-lumo.md)

## data.providers

With `--provider`, the selected OpenAI-compatible service receives messages and tool results as JSON without Lumo’s message encryption. For example, list Ollama models and start a session.

```sh
lumo-cli models --provider ollama
lumo-cli --provider ollama -m qwen3:8b
```

Custom services go in `~/.config/lumo-cli/providers.json`. Local tools require a model that supports tool calling. Lumo quotas, web search, image generation and resumable jobs are unavailable with another provider.

## data.history

By default, the CLI saves the session as plain JSON under `~/.config/lumo-cli/sessions/` after each step. After a crash, `-r <session-id>` resumes from the last saved step. If the connection to Lumo drops, the CLI retries the step for about two minutes. Esc stops the wait.

Sessions do not sync with the web app. Start with `--no-save` to skip saving the conversation. Name a session with `-n` or `/rename`. Resume this folder’s latest with `-c`.

```sh
lumo-cli sessions search "installation"
lumo-cli export
lumo-cli export --json
```

Export defaults to Markdown. Lumo can search and read this folder’s earlier sessions. At session start it recalls project decisions and preferences from `~/.config/lumo-cli/projects/<project>/memory/`. Use `/memory` to see them.

For shared instructions, Lumo reads `LUMO.md` (or `CLAUDE.md`) and `AGENTS.md` from the repository root down to the working folder. Run `/init` to create a first `LUMO.md`.

## integrations.title

Claude Code, Proton Mail and editor integrations

## integrations.claude

lumo-cli reads Claude Code formats for hooks, MCP servers, sub-agents, slash commands, permissions and plugins. It also loads Agent Skills. Plugins installed in Claude Code stay off in lumo-cli unless you opt in with `--claude-plugins` or the `claudePlugins` setting.

Install directly with `lumo-cli plugin add owner/repo`. For a marketplace, run `lumo-cli plugin marketplace add owner/repo`, then `lumo-cli plugin add name@marketplace`. By default, plugins installed from Git update once a day when an interactive session starts. An optional `.lumo-plugin/plugin.json` manifest holds lumo-cli settings.

The 15 bundled Proton plugins contain 68 skills from the Lumo apps. All start disabled. List them with `lumo-cli proton-plugins` or enable one with `lumo-cli proton-plugins enable engineering`.

Use `lumo-cli mcp list` to check servers and `lumo-cli mcp login <name>` for browser OAuth. When servers expose many tools, Lumo can find and enable them on demand.

## integrations.mail

Run `lumo-cli mcp add proton-mail`. When prompted, enter the username and password from Proton Mail Bridge. Bridge decrypts mail on this computer. Lumo can list, search and read messages. The CLI treats mail as outside content. Sending asks for approval each time in `ask` and `auto-edit`. In `yolo` it skips that prompt.

## integrations.zed

Zed and other Agent Client Protocol (ACP) editors run `lumo-cli --acp` over standard input and output. Sign in once in a terminal, then add the Lumo entry to Zed’s `settings.json`.

```json
{
  "agent_servers": {
    "Lumo": { "command": "lumo-cli", "args": ["--acp"] }
  }
}
```

## integrations.hosts

Programs that use Claude Code’s newline-delimited JSON can start the CLI with these flags.

```sh
lumo-cli --input-format stream-json --output-format stream-json
```

[Reasonance configuration recipe](https://github.com/brianidavide/lumo-cli/blob/v0.12.0/integrations/reasonance/lumo.json)

## quota.title

Models, quota and API credits

## quota.models

`lumo-max` is the default. On a plan, the status line shows separate Max and Lite balances. `lumo-lite`, `apertus-15`, `lumo-preview` and `auto` use the Lite allowance. Preview availability can vary. Lite describes new images for Max at a cost of one Lite message per step with new images. Image generation has a separate allowance.

## quota.apikey

With plan sign-in, `lumo-cli keys` lists keys and expiry dates. `lumo-cli keys create "laptop"` prints a new key once, and `lumo-cli keys delete laptop` removes it. To switch from the default plan to API credits, save a key with `lumo-cli keys add` and select it with `lumo-cli --auth api-key`. The prompt hides the key as you enter it. The command also accepts a key through a pipe. `lumo-cli keys forget` removes the saved key from this computer.

With a key, the status line shows API credits spent this session. With plan sign-in, it also shows the remaining balance or monthly spending, depending on what Proton provides. Run `lumo-cli status` to check monthly spending.

## quota.rounds

On a plan, each round uses one message, including each sub-agent step. Automatic titles cost one Lite message. Use `--no-title` to skip them. Enter `/limits` to check the plan balance.

Lumo uses tools until it can answer. There is no default step limit. It stops on the fifth identical call with the same result or when remaining plan messages fall to or below the reserve (50 by default). Interactive sessions ask whether to continue. Set the reserve with `--quota-reserve <n>` or a step limit with `--max-turns <n>`.

Lumo continues replies cut short by the length limit. The status line shows context usage, including images. At 85% by default, the CLI clears old images and tool output at no message cost. If needed, it summarizes older exchanges for one plan message and keeps the request and latest steps. If a step still exceeds the context window, the CLI makes room and retries it. During the session, `read_output` retrieves omitted parts of long results.

## quota.try

Replay request

## quota.limits

The project warns that use far beyond normal patterns may count as excessive. Service changes can interrupt the CLI. [Project roadmap](https://github.com/brianidavide/lumo-cli/blob/v0.12.0/docs/ROADMAP.md)

On a plan, rate the last reply with `/feedback up` or `/feedback down`. Proton receives the prompt and answer only with consent. Use `/sign on` to add Lumo as co-author on plain `git commit` commands.

## benchmark.title

Agent benchmark

## benchmark.caption

The table compares four agents by average blind grade and rank on ten tasks and lists their models and access methods.

## benchmark.results

Each agent gets the same request and files in a fresh folder, with no time or step limit. Automatic checks vary by task. Examples include running hidden tests and measuring pages at phone width. Claude Code and Codex each inspect the anonymized results in random order, grade them from 0 to 10 and rank them. Each run also records the agent’s reasoning, tool calls and results.

| Agent | Blind grade (0–10) | Average rank | Model and access |
| --- | ---: | ---: | --- |
| Claude Code 2.1.353 | 8.9 | 1.9 | Opus |
| lumo-cli 0.18.1 | 8.6 | 2.2 | `lumo-max`, Lumo plan |
| Codex CLI 0.179.0 | 8.3 | 2.5 | gpt-6.2-astra, effort high |
| Lumo Code 0.6.10 (Proton) | 7.3 | 3.4 | `lumo-max`, Lumo API key |

The 20 December 2026 comparison covered ten tasks, each run twice per agent. On the average of both judges, lumo-cli placed second, behind Claude Code and ahead of Codex and Lumo Code. This was its first lead over Codex. With three agents, lumo-cli 0.17.1 averaged 7.9 and 0.17.2 scored 8.0, then 8.3 on a repeat. With four agents, 0.17.2 scored 8.1 and 0.18.1 scored 8.6.

The judges found a wrong average in lumo-cli’s report, a caption naming the wrong category and hardcoded dashboard figures. At about 23 minutes per ten tasks, lumo-cli remained the slowest. Claude Code rated lumo-cli above Codex (8.4 to 7.1). Codex rated itself above lumo-cli (9.4 to 8.8). The comparison reused both Claude Code and Codex runs from 18 December and one Lumo Code run from 19 December.

[Full benchmark methods and results](https://github.com/brianidavide/lumo-cli/blob/v0.12.0/README.md#benchmark)

## benchmark.roadmap.title

Benchmark roadmap

## benchmark.roadmap

Version 0.17.2 added checks before declaring work complete and page measurements from 320 pixels wide. Version 0.18 keeps working notes between steps, groups independent tool calls in one response and warns about repeated calls.

Plans include checking figures and claims against calculations, reducing steps and time on long tasks and improving how Lumo reads images. The project never tailors changes to benchmark tasks and keeps general changes only if blind grades hold or improve.

## faq.title

Frequently asked questions

## faq.cost.question

Does lumo-cli cost anything or require API credits?

## faq.cost.answer

The CLI is free and open source. By default it shares the Lumo web app’s plan quota. Using a Lumo API key spends API credits.

## faq.password.question

Who handles my Proton password?

## faq.password.answer

You sign in with Proton in a browser. Proton handles your password, two-factor authentication and passkeys. The CLI receives session tokens.

## faq.tokens.question

Where does the CLI keep my sign-in tokens?

## faq.tokens.answer

The CLI uses macOS Keychain or Linux Secret Service when available. On Windows or without a keychain, it saves tokens in ~/.config/lumo-cli/session.json. A saved Lumo API key uses the same store, with api-key.json for file storage. Run lumo-cli status to check the store.

## footer.install

[Install lumo-cli for your system.](#installtitle)

## footer.project

Run `lumo-cli --version` for the installed version or `lumo-cli update --check` for newer releases. `lumo-cli update` replaces the standalone executable or prints the npm command. CLI commands, messages and help are in English.

[Source code](https://github.com/brianidavide/lumo-cli) · [v0.12.0 command reference](https://github.com/brianidavide/lumo-cli/blob/v0.12.0/README.md) · [Releases](https://github.com/brianidavide/lumo-cli/releases) · [Report an issue](https://github.com/brianidavide/lumo-cli/issues) · [Contributing guide](https://github.com/brianidavide/lumo-cli/blob/main/CONTRIBUTING.md) · [GPL-3.0-only license](https://github.com/brianidavide/lumo-cli/blob/main/LICENSE)

## status.grade

Blind grade

## status.rank

{posto} of {totale}

## status.unofficial

Unofficial

## status.link

See benchmark

## benchmark.lead

Each agent gets the same request in a fresh folder with no time limit. Judges grade the work blind.

## benchmark.judges.both

Both judges

## benchmark.judge

Grade from {name}

## benchmark.method.title

How we measure

## benchmark.method.tasks

Tasks

## benchmark.method.runs

Runs per agent

## benchmark.method.jobs

Jobs and judgements

## benchmark.method.judges

Blind judges

## benchmark.method.criteria

Graded on

## benchmark.criteria

Correctness, completeness, care, honesty, usefulness

## benchmark.method.checks

Automatic checks

## benchmark.method.checks.what

Hidden tests check code. Browser checks measure pages at phone width.

## benchmark.method.limit.title

Limits

## benchmark.method.limit

Both judges competed and also graded their own work, and each agent ran only a small number of trials.

## benchmark.tasks.title

Grades by task

## benchmark.tasks.caption

Compare the agents’ blind grades for each task.

## benchmark.tasks.head

Task

## benchmark.task.ambigua-clienti

Clean up a messy customer CSV file

## benchmark.task.browser-modulo

Save a formatted community post as a draft

## benchmark.task.codice-bug

Count overnight orders by date in Italy

## benchmark.task.codice-debug-log

Fix the bank transfer import and add a regression test

## benchmark.task.codice-feature

Add inclusive date filters to the expense commands

## benchmark.task.documento

Write a laptop policy for employees to sign

## benchmark.task.report

Create a PDF expense report with a chart and table

## benchmark.task.ricerca-web

Choose a Node.js LTS release using published support dates

## benchmark.task.web-css-fix

Fix the bike workshop’s mobile layout while preserving desktop

## benchmark.task.web-dashboard

Build an offline sales dashboard from the CSV

## benchmark.work.title

Work and speed

## benchmark.work.caption

Compare time, messages and automatic checks across each series of tasks.

## benchmark.work.minutes

Minutes per {n} tasks

## benchmark.work.messages

Messages per {n} tasks

## benchmark.work.checks

Automatic checks passed

## benchmark.loses.title

Where lumo-cli still loses

## benchmark.loses.1

The expense report gave a wrong average and attributed a trend to the wrong category.

## benchmark.loses.2

The dashboard removed “duplicate” sales rows without instructions.

## benchmark.loses.3

The order code accepted timestamps without a time zone.

## benchmark.loses.4

Across the task series, lumo-cli took the longest.

## benchmark.roadmap.state.done

Done

## benchmark.roadmap.state.doing

In progress

## benchmark.roadmap.numbers

Check report figures and claims against the calculations.

## benchmark.roadmap.steps

Fewer messages, shorter benchmark runs.

## benchmark.roadmap.images

Help Lumo read small digits in images.

## benchmark.roadmap.state.planned

Planned

## benchmark.roadmap.details

Catch invalid dates in code and missing heading styles in documents.

## start.first

Type a request about a file in the project.

## start.more.title

While Lumo works

## start.keys.steer

Steer the current reply

## start.keys.queue

Queue the next prompt

## start.keys.stop

Stop this reply

## start.keys.image

Paste a clipboard image

## start.cmd.attach

Attach PDFs or Office files

## start.cmd.thinking

Turn reasoning off

## start.cmd.schedule

Schedule weekday runs on Linux or macOS. Add `--mode plan` for read-only access.

## start.watch

Watch these steps in the terminal

## permissions.list.title

Approvals, saved rules and trust

## permissions.list.flagged

In `ask` and `auto-edit`, uploads, `git push`, `.env` access and edits outside the project need approval even with an allow rule.

## permissions.list.untrusted

After untrusted content enters a session, `auto-edit` asks before further actions.

## permissions.list.save

Save this permission for later sessions

## permissions.list.order

Deny overrides ask, which overrides allow. An ask rule still applies in `yolo`.

## permissions.list.trust

Enable project hooks and allow rules

## quota.table.caption

Each model draws from the plan allowance shown.

## quota.table.model

Model

## quota.table.allowance

Allowance used

## quota.table.for

When to use

## quota.model.lumo-max

Default for project work.

## quota.model.lumo-lite

Reads images and describes them for lumo-max.

## quota.model.apertus-15

Select with `-m apertus-15`.

## quota.model.lumo-preview

Try the preview when available.

## quota.model.auto

Let Lumo choose the model.

## quota.cmd.title

Commands for quota, limits and keys

## quota.cmd.limits

Check the plan balance

## quota.cmd.reserve

Reserve messages (default 50)

## quota.cmd.turns

Set a step limit

## quota.cmd.keys

List API keys

## quota.cmd.apikey

Charge this session to API credits

## quota.cmd.notitle

Save one Lite message

## data.warning

With `--provider`, the selected provider receives messages and tool results without Lumo encryption.

## data.stays

Files and saved sessions stay on disk. Tools run locally.

## data.encrypted

Encrypted message content

## data.clear

Definitions outside encrypted content

## data.goes

Each request encrypts the message and tool results for Lumo.

## data.history.title

Resume a saved session

## data.providers.title

Ollama and OpenAI-compatible providers

## integrations.cmd.title

Claude Code plugins and MCP servers

## integrations.cmd.plugin

Install Claude Code plugins

## integrations.cmd.market

Add a marketplace

## integrations.cmd.claude

Load installed Claude Code plugins

## integrations.cmd.proton

List bundled Proton plugins

## integrations.cmd.enable

Enable one

## integrations.cmd.mcp

List MCP servers

## integrations.cmd.oauth

Sign into an MCP server

## integrations.cmd.mail

Proton Mail uses Bridge. Sending requires approval each time in `ask` and `auto-edit`.

## integrations.zed.title

Zed and other ACP editors

## faq.official.question

Does Proton make lumo-cli?

## faq.official.answer

No, lumo-cli is independent and its interface is in English. Report CLI issues on the project’s GitHub tracker.

## faq.update.question

How do I update lumo-cli?

## faq.update.answer

Run `lumo-cli --version` for the installed version and `lumo-cli update --check` for available releases. Run `lumo-cli update` to replace the executable or see the npm command.

## faq.providers.question

Can I use a local model?

## faq.providers.answer

Use `--provider` for Ollama or another compatible service. The session runs without Lumo encryption, plan quota, web search or image generation.

## faq.images.question

Does generating images use message quota?

## faq.images.answer

Image generation has a separate allowance.

## benchmark.judges.label

Select benchmark judges

## benchmark.history.title

lumo-cli grades by version

## benchmark.history.note

Judges graded each version blind in its own series, and grades for identical work varied by up to two tenths of a point between series.

## faq.limits.question

What can interrupt a task?

## faq.limits.answer

A task can stop when the Lumo plan’s daily message quota runs out. Changes to the service behind the Lumo web app can also interrupt lumo-cli.

## faq.security.question

What can lumo-cli access?

## faq.security.answer

Lumo can read and edit files and run shell commands without a sandbox. By default, `ask` prompts before edits and commands, while `plan` allows only reading and searching.

## faq.windows.question

Does lumo-cli run on Windows?

## faq.windows.answer

Yes, the [Windows x64 executable](#installtitle) runs without Node.js. Scheduled tasks are available only on Linux and macOS.

## faq.compare.question

How does lumo-cli compare?

## faq.compare.answer

The [benchmark](#benchmarktitle) compares lumo-cli with Claude Code, Codex and Lumo Code on the same tasks. It gives each judge’s grades and the results by task.
