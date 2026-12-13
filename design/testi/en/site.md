## hero.title

lumo-cli | Unofficial terminal agent for Proton Lumo

## hero.lead

lumo-cli is an independent project with no affiliation to Proton. Use your Lumo plan to read and edit project files, search code and run commands from your terminal.

## hero.install

[Install for Linux, macOS or Windows](#installtitle)

## nav.sections

[First session](#starttitle) · [Example edit](#exampletitle) · [Permissions](#permissionstitle) · [Data and storage](#datatitle) · [Integrations](#integrationstitle) · [Models and quota](#quotatitle) · [Benchmark](#benchmarktitle) · [FAQ](#faqtitle)

## nav.language

Page language

## nav.current

English

## install.title

Install lumo-cli

## install.npm

With Node.js 22 or later, install from npm.

```sh
npm install -g @brianidavide/lumo-cli
```

## install.binary

To install without Node.js, download the archive for your computer. [Download lumo-cli 0.4.0](https://github.com/brianidavide/lumo-cli/releases/tag/v0.4.0)

| System | Archive for version 0.4.0 |
| --- | --- |
| Linux x64 | `lumo-cli-0.4.0-linux-x64.tar.gz` |
| Linux arm64 | `lumo-cli-0.4.0-linux-arm64.tar.gz` |
| macOS, Apple silicon | `lumo-cli-0.4.0-macos-arm64.tar.gz` |
| macOS, Intel | `lumo-cli-0.4.0-macos-x64.tar.gz` |
| Windows x64 | `lumo-cli-0.4.0-windows-x64.zip` |

Unpack the archive. Put `lumo-cli` (or `lumo-cli.exe` on Windows) in a folder on your PATH. If macOS blocks the downloaded executable on first launch, run this from its folder.

```sh
xattr -d com.apple.quarantine lumo-cli
```

## install.source

Building from source requires Node.js 22 or later.

```sh
git clone https://github.com/brianidavide/lumo-cli.git
cd lumo-cli
npm install
npm run build
npm link
```

## start.title

Sign in and start a project session

## start.login

Start sign-in from a terminal in your project folder.

```sh
lumo-cli login
```

Follow the link in a browser on any device. Sign in with Proton, then return to the terminal. The CLI waits up to ten minutes. If it times out, run the login command again.

## start.run

Check the available models and remaining messages, then start the interactive session.

```sh
lumo-cli status
lumo-cli
```

## example.title

An example of approving a file edit

## example.edit

Suppose `README.md` contains only `# Setup`. Enter this request in the default `ask` mode.

```text
Change the README.md heading from “Setup” to “Installation”.
```

Before writing, the CLI shows the proposed change and asks for permission.

```text
  @@ -1,1 +1,1 @@
  -# Setup
  +# Installation
? Allow edit README.md ? [y]es / [n]o / [a]lways for edit / [f] always for this file:
```

Enter `y` to apply the edit or `n` to keep the original heading.

## work.files

Lumo can also search the web and save generated images in `./lumo-images/`. It saves documents in the working folder as Markdown and Word, with PDF on request, and slide decks as PowerPoint.

## permissions.title

Choose what Lumo can change

## permissions.modes

Press Shift+Tab or use `/mode` to switch modes during a session.

| Mode | Local tools |
| --- | --- |
| `ask` (default) | Reads files. Asks before edits and shell commands. |
| `auto-edit` | Makes ordinary edits. Asks before shell commands. |
| `yolo` | Runs ordinary tools without asking. |
| `plan` | Reads and searches. |

## permissions.guards

When the CLI flags an action, it requires approval even in `yolo`. Examples include `git push`, uploads, package publishing, administrator commands, access to credentials or `.env` files, and edits or deletions outside the project. Without a way to ask, the CLI refuses flagged actions. These checks do not sandbox the shell.

After untrusted web content or an outside file enters the session, interactive `auto-edit` and `yolo` ask before further edits and commands.

## data.title

What goes to Lumo and what stays on disk

## data.network

File and shell tools run locally and return results to Lumo. For each chat request, the CLI encrypts the message content with a new AES-GCM key and encrypts that key for Lumo.

Client tool definitions, including MCP definitions, travel outside the encrypted message body. Keep secrets out of them. Configured hooks and MCP servers can contact other services. [Protocol notes (Italian)](https://github.com/brianidavide/lumo-cli/blob/main/docs/protocollo-lumo.md)

## data.history

The CLI saves conversation history in plain JSON at `~/.config/lumo-cli/sessions/<id>.json` by default. Local sessions do not sync with the Lumo web app. Use `lumo-cli sessions` to find an ID and `lumo-cli -r <session-id>` to resume.

## integrations.title

Claude Code configurations and editor integrations

## integrations.claude

lumo-cli reads Claude Code formats for hooks, MCP servers, sub-agents, slash commands and plugins. It also loads Agent Skills. Use `--claude-plugins` to load plugins enabled in Claude Code. The project ran swissknife unchanged in live checks on a Visionary plan, 12–13 December 2026. [Project roadmap](https://github.com/brianidavide/lumo-cli/blob/main/docs/ROADMAP.md)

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

[Reasonance configuration recipe](https://github.com/brianidavide/lumo-cli/blob/main/integrations/reasonance/lumo.json)

## quota.title

Models and plan usage

## quota.models

`lumo-max` is the default. Max and Lite have separate message allowances. `lumo-lite`, `apertus-15`, `lumo-preview` and `auto` use the Lite allowance. Preview availability can vary. Steps that inspect new images use Lite. Image generation has a separate allowance.

## quota.rounds

Each agent round uses one plan message, including each sub-agent step. A single request can take several rounds. An automatic session title uses one Lite message. Start with `lumo-cli --no-title` to skip it.

The status line shows remaining messages and the share of the context window in use. Enter `/limits` to check the message balance.

## quota.limits

Long automated sessions can use many messages. The project’s roadmap notes that Lumo treats usage far beyond normal patterns as excessive. Changes to the web service can interrupt the CLI. The CLI has no automatic updater. [Project roadmap](https://github.com/brianidavide/lumo-cli/blob/main/docs/ROADMAP.md)

## benchmark.title

Model benchmark

## benchmark.results

On 12 December 2026 the project scored five tasks with automatic checks from 0 to 1. Each configuration ran the coding task once, with a 20-message limit, and each other task twice. The small sample limits comparisons.

| Configuration | Research | Editing | Writing | Coding | Judgment | Mean score | Total messages | Mean time |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Max | 1.00 | 1.00 | 1.00 | 1.00 | 1.00 | 1.00 | 34 | 52 s |
| Max with reasoning | 1.00 | 1.00 | 1.00 | 1.00 | 1.00 | 1.00 | 35 | 84 s |
| Lite | 1.00 | 1.00 | 1.00 | 1.00 | 0.80 | 0.96 | 40 | 27 s |
| Lite with reasoning | 1.00 | 1.00 | 1.00 | 1.00 | 1.00 | 1.00 | 33 | 35 s |
| Preview | 1.00 | 0.90 | 1.00 | 1.00 | 1.00 | 0.98 | 31 | 22 s |
| Apertus | 0.44 | 0.00 | 0.75 | 0.00 | 0.00 | 0.24 | 20 | 27 s |

[Benchmark tasks, results and limitations (Italian)](https://github.com/brianidavide/lumo-cli/blob/main/docs/benchmark-modelli.md)

## faq.title

Frequently asked questions

## faq.cost.question

Does lumo-cli cost anything or require API credits?

## faq.cost.answer

The CLI is free and open source. It uses the same quota as the Lumo web app on your plan. You need no API credits.

## faq.password.question

Who handles my Proton password?

## faq.password.answer

You sign in with Proton in a browser. Proton handles your password, two-factor authentication and passkeys. The CLI receives session tokens.

## faq.tokens.question

Where does the CLI keep my sign-in tokens?

## faq.tokens.answer

It uses macOS Keychain or Linux Secret Service when available. On Windows or without a keychain, the tokens go in ~/.config/lumo-cli/session.json by default. With a keychain, that file holds only a marker. Run lumo-cli status to check which store is in use.

## footer.project

These examples use lumo-cli 0.4.0. The CLI’s commands, prompts and help are in English.

[Source code](https://github.com/brianidavide/lumo-cli) · [Command reference](https://github.com/brianidavide/lumo-cli/blob/v0.4.0/README.md) · [Releases](https://github.com/brianidavide/lumo-cli/releases) · [Report an issue](https://github.com/brianidavide/lumo-cli/issues) · [Contributing guide](https://github.com/brianidavide/lumo-cli/blob/main/CONTRIBUTING.md) · [GPL-3.0-only license](https://github.com/brianidavide/lumo-cli/blob/main/LICENSE)
