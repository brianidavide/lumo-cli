# lumo-cli

An unofficial terminal agent for [Proton Lumo](https://lumo.proton.me), in the style of Claude Code and Codex. It runs on your Lumo plan, the same usage you have in the browser, so you need no API credits. If you have a Lumo API key, it can use that instead (billed in API credits, like Lumo Code). It lets Lumo work on the machine where it is installed: it reads and edits files, searches code, runs commands and installs dependencies. Lumo's own web search and image generation work too. Use it in the terminal or [in a window](#in-a-window).

![The lumo-cli window: the conversation with Lumo on the left, the page Lumo made for a bakery on the right](https://brianidavide.github.io/lumo-cli/assets/finestra.webp)

> **Not affiliated with Proton.** lumo-cli is an independent project. It talks to the same service as the Lumo web app, and it may stop working if Proton changes it.

## How it works

- **Sign-in**: through Proton's session fork, the same method the Lumo desktop app uses. `lumo-cli login` gives you a link. You sign in with your Proton account in any browser, on any device, and 2FA and passkeys work. lumo-cli never sees your password. The session is saved in `~/.config/lumo-cli/session.json` (mode 0600).
- **Chat**: sent to `POST lumo.proton.me/api/ai/v1/chat/completions`, the endpoint the web app uses, with the same per-request U2L encryption (AES-GCM, with the key sent encrypted to Lumo's public key). Your text never leaves the machine in clear.
- **Agent**: Lumo calls the functions lumo-cli exposes (`read_file`, `write_file`, `edit`, `list_directory`, `glob`, `grep_search`, `run_shell_command`) as native client tools, the same mechanism the desktop app uses for its connectors. lumo-cli runs them locally and sends the results back.

The notes on the protocol, from Proton's GPL-3.0 sources, are in [docs/protocollo-lumo.md](docs/protocollo-lumo.md).

## Install

With Node.js 22 or later, from npm:

```sh
npm install -g @brianidavide/lumo-cli
```

Without Node.js: download the executable for your system (Linux x64/arm64, macOS Apple silicon, Windows x64; on an Intel Mac use npm) from the [releases](https://github.com/brianidavide/lumo-cli/releases), unpack it and put `lumo-cli` on your PATH. On macOS, if the system blocks it the first time: `xattr -d com.apple.quarantine lumo-cli`.

From source:

```sh
git clone https://github.com/brianidavide/lumo-cli.git
cd lumo-cli
npm install
npm run build
npm link        # puts `lumo-cli` on your PATH
```

**Updates.** `lumo-cli update --check` says whether there is a newer version. `lumo-cli update` replaces the executable with the release for your system, downloaded from GitHub; installed with npm, it gives you the npm command instead. At the start of an interactive session lumo-cli looks for a new version at most once a day and only asks for its number (from npm or GitHub); `"updateCheck": false` in settings.json or `LUMO_CLI_NO_UPDATE_CHECK=1` turns that off.

## Use

```sh
lumo-cli login                 # once
lumo-cli status                # remaining usage and models
lumo-cli                       # interactive session in the current folder
lumo-cli gui                   # interactive session in a window; the first time it asks whether to add the icon to your apps
lumo-cli -p "explain this repo" --plan     # one prompt, read-only
lumo-cli -p "add tests for utils.ts" --yolo   # one prompt, acts without asking
lumo-cli -r <session-id>       # resume a session
```

In a terminal the session opens with a banner, and a status line stays under the prompt while you type: the model (and the one that answers, with `auto`), thinking on or off, the permission mode, a bar with the share of the context in use, and the remaining Max and Lite messages. While Lumo works, a spinner shows what is running and for how long. Lines you type before the prompt appears are kept for the next prompt.

While Lumo works you can still write. **Enter** steers the reply in progress: Lumo reads your message at its next step (after the tool it is running), without starting over; if the reply ends first, the message is sent as the next prompt. **Alt+Enter** queues the message for after the reply instead. **Esc** or Ctrl+C stops the reply. **Ctrl+V** attaches an image from the clipboard (Linux with `wl-paste` or `xclip`, macOS, Windows and WSL); text is pasted with your terminal's paste as usual, and a paste of several lines or more than 800 characters shows as `[Pasted text #1 +40 lines]` and reaches Lumo whole, marked as pasted. The terminal tab title says when lumo-cli is working, and the bell rings when a reply that took more than 10 seconds ends: `"bell": false` and `"terminalTitle": false` in settings.json (or `LUMO_CLI_BELL=0`) turn them off. `LUMO_CLI_PLAIN=1` or `NO_COLOR` give the plain look; `-p` and stream-json are unchanged. `/thinking` now switches reasoning on or off in the running session.

Permission modes:

| mode | what Lumo can do |
| --- | --- |
| `ask` (default) | reads freely; asks before writing files or running commands |
| `auto-edit` / `--auto-edit` | edits files on its own; asks before running commands |
| `yolo` / `--yolo` | acts without asking, also for the risky actions below (they are only marked in the output) |
| `plan` / `--plan` | read and search only |

In an interactive session Shift+Tab cycles the modes. In `ask` and `auto-edit` some actions are always confirmed: administrator commands, deleting outside the project, sending data over the network, `git push`, publishing packages, touching credentials or `.env` files, editing files outside the project. In `auto-edit`, once web results or files from outside the project enter the conversation, every action is confirmed again: text from the web could contain instructions meant to hijack Lumo. `yolo` asks nothing: choose it only when you accept that risk. Without a terminal to ask (scripts, `-p` with no TTY, hosts), always-confirmed actions are refused, except in `yolo`.

**Permission rules** keep your choices across sessions, in Claude Code's format, in `~/.config/lumo-cli/settings.json` or the project's `.lumo/settings.json` / `.lumo/settings.local.json`:

```json
{ "permissions": { "allow": ["Bash(npm test)", "Bash(git diff:*)", "Edit(src/**)"], "ask": ["Bash(git commit:*)"], "deny": ["Read(.env)", "mcp__slack__post"] } }
```

A rule is a tool name (`Bash`, `Read`, `Edit`, `Write`, `Glob`, `Grep`, `mcp__server`, `mcp__server__tool`, or lumo-cli's own names) with an optional pattern: the command for `Bash` (exact, `prefix:*`, or `*` wildcards), a path glob for `Read`/`Edit`/`Write` (relative to the project, `~/…`, `//absolute`). `deny` wins over `ask`, `ask` over `allow`; `ask` asks even in `yolo`; no rule skips the always-confirmed actions (only `yolo` does). At a prompt, `s` saves the rule for that call in `.lumo/settings.local.json`.

**Project trust.** A cloned repository could bring its own hooks (commands lumo-cli runs) and `allow` rules. Those in a project's `.lumo/` files apply only once you trust the folder: lumo-cli asks the first time (`lumo-cli trust [dir]` does it beforehand; hosts that already asked the user can set `LUMO_CLI_TRUST_PROJECT=1`). Its `ask` and `deny` rules always apply. Trusted folders are listed in `~/.config/lumo-cli/trusted.json`.

**Hidden text.** Content from outside (MCP servers, files outside the project) is cleaned of characters a person cannot see but a model reads: Unicode tag characters, zero-width characters, bidirectional controls. lumo-cli says how many it removed and what tag characters spelled. Files in the project are left as they are, so exact edits still work.

These checks read the command, they are not a sandbox.

Interactive commands:

| command | what it does |
| --- | --- |
| `/model lumo-max\|lumo-lite\|auto` | switch model |
| `/mode ask\|auto-edit\|yolo\|plan` | switch mode (or Shift+Tab) |
| `/gui` | continue this conversation in a window. The terminal stops prompting |
| `/compact [focus]` | Lumo summarizes the conversation so far, to save room (one message). The context share is in the status line. At 85% (`--compact-at 80%` or `100k`, or `compactAt` in settings.json) lumo-cli first clears old images and old tool output, which costs nothing; only if that is not enough it summarizes the older part and keeps the last exchanges as they are. During a long task it does the same: the request and the latest steps stay as they are, and the earlier steps become a summary (one message), so the task goes on. The size counts images too. If a request still does not fit, lumo-cli makes room and tries the step again. `PreCompact` hooks run first. `--context-window` sets the window when the models list does not say it |
| `/rewind [n]` | undo the last n exchanges |
| `/fork` | continue in a copy of this session; the original is kept |
| `/sessions`, `/rename <title>` | saved sessions; name this one |
| `/remember <note>`, `/memory` | notes Lumo reads every time: `LUMO.md` (or `CLAUDE.md`) and `AGENTS.md` in every folder from the repository's root down, `~/.config/lumo-cli/LUMO.md` for you; and Lumo's own private memory of the project (below) |
| `/init` | Lumo looks at the project and writes a first `LUMO.md` |
| `/terse [on\|off]` | shortest answers |
| `/sign [on\|off]` | Lumo's commits end with `Co-authored-by: Lumo <lumo@proton.me>`, as in Lumo Code (off by default; `"sign": true` or your own trailer text in settings.json, or `--sign`). Added only to a plain `git commit` command, shown in the command before it runs |
| `/feedback up\|down [style\|wrong\|instructions\|unsafe] [comment]` | rate the last answer for Proton, as the thumbs in the app; your prompt and Lumo's answer go with it only if you say yes when asked. Plan sign-in only |
| `/image <file>` | attach an image to your next message |
| `/usage`, `/limits` | tokens used per model; messages left |
| `!<command>` | run a command yourself; its output goes with your next message |

Outside a session: `lumo-cli sessions`, `lumo-cli sessions search <words> [--all]`, `lumo-cli export [id] [--json]` (Markdown by default), `lumo-cli usage [days]`. `-c` resumes the latest session saved in this folder, `-n <title>` names a new one, `--no-save` keeps nothing on disk. Lumo itself can look up earlier sessions (`search_sessions`, `read_session`: this folder's by default) when you refer to past work, and keep a note in `./LUMO.md` with `remember` (asked like any edit). In `usage`, `frontend (plan)` is what lumo-cli and the web app use; `api (API credits)` is Lumo Code and API keys.

Images Lumo generates are saved in `./lumo-images/`. Documents, slide decks, web pages and scripts Lumo creates are saved in the working folder: documents as Markdown plus Word (and PDF on request), presentations as PowerPoint. No pandoc or LibreOffice needed.

Long tool output (a big file, a long build log, an MCP answer) reaches Lumo cut in the middle, but stays whole on this machine for the session: Lumo reads the omitted part with `read_output`, in pages or with a regular expression, instead of running the command again.

## In a window

```sh
lumo-cli gui
```

| Lumo asks before it changes a file | Every changed line, with undo |
| --- | --- |
| ![A permission request with the lines Lumo wants to change](https://brianidavide.github.io/lumo-cli/assets/finestra-permesso.webp) | ![The changes to a file, line by line](https://brianidavide.github.io/lumo-cli/assets/finestra-modifiche.webp) |

On first launch in a terminal, `lumo-cli` asks once whether to add the kitten icon and open the window. If you start with `lumo-cli gui`, the window asks instead, once, below the message field. To add it later, run `lumo-cli gui` and open **View**. Find it in the Linux applications menu, `~/Applications` on macOS or the Windows Start menu.

When you open the window from the icon, Lumo works in `~/Lumo` without a terminal. Errors go to `~/.config/lumo-cli/gui.log`. Before your first message, choose **Change folder** to start a new conversation in another folder. If asked to sign in, select **Open Proton sign-in page**.

In **View**, **Open this window and keep the icon in my apps** makes the window the default (`"gui": true` in `settings.json`). Turn it off to remove the icon and start in the terminal again. Use `lumo-cli --terminal` for one session. The window never opens automatically with `-p`, in scripts or editors, over SSH or without a display.

`lumo-cli gui` opens a window without toolbars in Chrome, Edge, Chromium or Brave if available. Otherwise it opens your browser. `lumo-cli gui -r <id>` resumes a session. Same Lumo, same permissions and rules.

If you started lumo-cli in a terminal, Ctrl+C there stops it immediately. Closing the window lets Lumo finish replying before lumo-cli exits. If Lumo needs your answer, it waits; started from the icon, it exits instead.

Preview pages, images, PDFs and videos beside the conversation. See changes line by line or choose **Open in a new tab**. Undo and redo apply to Lumo's last file edit. Undo skips changes made by commands. While Lumo works, steer the reply or queue messages. You can take them back until Lumo reads them.

The interface runs on `127.0.0.1` and loads nothing from other sites. Its address includes a one-time code. On Linux, only the account that started lumo-cli or `root` can use it. On macOS and Windows, lumo-cli skips this check. Another user on the same computer could use the code if they read it before the window uses it.

**Previews run scripts in pages Lumo writes** while the preview panel is open. A separate origin keeps scripts from reading or controlling the window. Previews block hidden paths (`.env`, `.git`). Scripts can read the project's web files, text, JSON and images and send data online. For untrusted content, choose **Wait until I open it** in **View** so nothing runs before you open it. Review the change when Lumo asks.

We followed WCAG 2.2 through Level AAA. Automated and keyboard tests covered three browser engines. We haven't tested with users or screen readers, so we don't claim conformance.

## Skills

Skills use the open Agent Skills format, the same one Lumo's web app uses: a folder with a `SKILL.md` (frontmatter `name` and `description`, then instructions) and any files the skill needs: templates, references, scripts. Lumo sees the list of names and descriptions and loads a skill when a request matches; it can read the skill's files and run its scripts (Python, shell, Node, Ruby, PowerShell). Running a script follows the same approval rules as any command.

Folders: `./.lumo/skills/<name>/` (project), `~/.config/lumo-cli/skills/<name>/` (personal), and any folder given with `--skill-dir`. `/skills` lists them.

## MCP servers

lumo-cli connects to MCP servers, local (stdio) or remote (HTTP, SSE), with the same configuration schema as Claude Code: `{"mcpServers": {"name": {"command", "args", "env"} | {"type": "http", "url", "headers"}}}`. Their tools reach Lumo as `mcp__<server>__<tool>`.

```sh
lumo-cli mcp add browser node /path/to/server.js   # saved in ~/.config/lumo-cli/mcp.json
lumo-cli mcp add docs --url https://example.com/mcp
lumo-cli mcp login docs                            # sign in once in the browser (OAuth)
lumo-cli mcp list                                  # mcp tools <name>, mcp enable|disable <name>, mcp logout <name>
lumo-cli --mcp-config servers.json                 # or inline JSON; --strict-mcp-config ignores mcp.json
```

**Proton Mail.** `lumo-cli mcp add proton-mail` connects your mailbox through [Proton Mail Bridge](https://proton.me/mail/bridge), which decrypts mail on your computer and serves it on 127.0.0.1: nothing goes anywhere else. It asks for the username, password, ports and security Bridge shows for the account (Bridge's password, not your Proton one; it is kept in the system keychain). Lumo gets the same four tools as in Lumo Code and the desktop app: `list_messages`, `search_messages`, `read_message` (read-only), and `send_email`, which asks you every time, except in `yolo`. Mail text counts as outside content, like every MCP result.

**Sign-in.** Most hosted servers (GitHub, Slack, Linear, Notion…) ask for OAuth. `lumo-cli mcp login <name>` opens the browser, registers lumo-cli with the server if it allows it, and keeps the tokens in the system keychain (or `~/.config/lumo-cli/mcp-auth/`, readable only by you); they are refreshed by themselves. A session never opens the browser: a server that needs signing in shows `needs sign-in: lumo-cli mcp login <name>` in `mcp list`. The browser comes back to `http://127.0.0.1:33418/callback`; when the server wants a registered app, give it in the config: `"oauth": {"clientId": "…", "clientSecret": "…", "redirectPort": 33418, "scopes": ["…"]}`.

**Many tools.** `"tools": [...]` and `"excludeTools": [...]` keep or drop tools of a server. Above about 12,000 characters of MCP tool definitions, the tools are not all sent: Lumo gets `search_tools` and `enable_tools`, looks up what it needs and turns it on, which saves context and tells Proton less about what you have connected. `"defer": false` keeps a server's tools always sent, `"defer": true` always looked up.

Tools the server marks read-only run without asking; the others follow the command approval rules. MCP results count as outside content: in `auto-edit` the next actions are confirmed again. Mark a server you trust with `"trusted": true` to skip that. Tool definitions go to Proton outside the encrypted messages, as for every client tool: don't put secrets in them.

## Local tools in short

Besides reading, writing and searching files and running commands: `edit` takes several changes to one file in one call (all or none) and, when the exact text is not there, matches ignoring indentation and keeps the file's own; `fetch_url` downloads a page from this machine, so it reaches `localhost` and your local network, which Lumo's own web tools (run by Proton) cannot: it asks like a command, its result counts as outside content, and a local or private address is always confirmed; `read_output` reads the full text of an output that was cut.

`preview` opens what Lumo makes (web pages at computer and phone width, SVG, PDF, images, videos; `.pptx`/`.docx` drawn when LibreOffice is installed) and measures overflow, small text and console errors. `page_to_video` records an animated web page into an MP4 without audio. Web pages, SVG, PDF and `page_to_video` need Chrome, Chromium, Edge or Brave; videos need `ffmpeg`.

**Independent review.** When a turn has changed or deleted files in at least four steps, or created a file of 1 KB or more, a second Lumo (`lumo-lite`, so it does not count against the `lumo-max` quota) checks the finished work before you get the answer. It sees your request, the files and the answer, not the reasoning that made them; it has no file-writing tools or MCP servers, but it can run shell commands, with your hooks and rules, and whatever would need your consent is refused. If it finds problems, Lumo checks them and corrects its work once; then `lumo-lite` compares the work before and after the corrections and, if they made it worse, the earlier files and answer come back (not compared above 200 MB or 5,000 files: the corrections stay). It takes time and messages: in our tests with effort `high`, work that creates files took about two and a half times as long and 25 messages instead of 15. `LUMO_CLI_REVIEW=off` turns it off; it does not run in plan mode, with `--max-turns` or with a JSON schema.

Long jobs (builds, renders, test suites, servers) run in the background: `run_shell_command` with `run_in_background` returns an id at once, `shell_output` reads the new output and can wait for the end, and `shell_kill` stops the job. Background jobs end when lumo-cli exits, and so does what a command leaves running, such as a server or a browser. For work of several steps Lumo keeps a task list with `todo_write`, shown whole in the terminal.

There is no fixed limit on steps: Lumo works until it answers without calling a tool, as Claude Code does, and Esc stops it. Two guards take the place of the limit. When Lumo repeats the same call with the same result and nothing has changed in between, it is told to change approach, and at the fifth time the task stops. When the plan has 50 messages or fewer left, the task stops (`--quota-reserve <n>` or `quotaReserve` in settings.json; `0` turns it off). In an interactive session both ask you whether to go on. `--max-turns <n>` still sets a limit. An answer that is cut off at the length limit, or that stays in the reasoning with nothing written, does not end the task: Lumo goes on from the end of its reasoning. A tool call written as text is sent back to be called for real. When the connection to Lumo fails (no network, DNS, a dropped connection, a 502/503/504 from a gateway), the step is tried again after 2, 5, 10, 20, 30 and 60 seconds instead of ending the task; Esc stops the wait. When a task stops on an error, the end of Lumo's reasoning stays in the session, so `--resume` keeps the plan. Reasoning is on by default: `/thinking` or `--no-thinking` (`"thinking": false` in settings.json) turns it off. How hard Lumo thinks is set by `--effort medium|high|max`, `/effort` in the session, `LUMO_CLI_EFFORT` or `"effort"` in settings.json, for the whole work, review included. The default is `max`: [the judges prefer its work](#maximum-effort-26-27-december-2026-022), but a long task takes two or three times as long as with `high` and about half as many messages again. Short questions take about the same.

## Images

`@path` in a prompt attaches a file (quote paths with spaces: `@"my file.txt"`): text files go into the message, PDFs and office documents (`.docx`, `.odt`, `.xlsx`, `.ods`, `.rtf`) as their extracted text (spreadsheets as one CSV block per sheet), images as images; `read_file` reads the same formats, and several files in one call. The old binary `.doc`/`.xls` are not read. In stream-json input, `image` and `document` (PDF) content blocks are accepted, as Claude Code does.

Lumo sees images from `/image`, from `@image.png`, from `read_file` on an image file, and from tools that return images (such as MCP screenshots). Only `lumo-lite` can see them (verified live: `lumo-max` says it cannot, or makes up their content). With `lumo-max`, `lumo-lite` looks at the new images first and describes them for the task in progress: every text, positions and sizes, proportions measured from the drawing rather than read from labels, what overlaps, overflows or is cut off. `lumo-max` reads that description and keeps deciding. This costs one Lite message per step with new images. If the description fails, the step runs on `lumo-lite` as before. Only the images of the last two steps stay in the conversation; older ones keep their description, or a note to open the file again. Lumo's own `describe_image` is not offered: it needs image ids lumo-cli does not give, and seen live it misread proportions.

## Hooks

Hooks use Claude Code's format, so existing hooks work unchanged: in `~/.config/lumo-cli/settings.json` or `./.lumo/settings.json` (a project's own hooks run once you trust the folder, see above), `{"hooks": {"<Event>": [{"matcher": "Edit|Write", "hooks": [{"type": "command", "command": "...", "timeout": 60}]}]}}`.

Events: `SessionStart`, `UserPromptSubmit`, `PreToolUse`, `PermissionRequest`, `PostToolUse`, `PreCompact`, `Stop`. The command gets the event as JSON on stdin and answers like in Claude Code: exit code 2 blocks, or JSON with `decision`, `hookSpecificOutput` (`additionalContext`, `permissionDecision`, `updatedInput`), `systemMessage`, `continue`. Tool names are Claude Code's (`Bash`, `Write`, `Edit`, `Read`, `Glob`, `Grep`, `LS`, MCP tools as `mcp__server__tool`). The environment has `CLAUDE_PROJECT_DIR`, `CLAUDE_PLUGIN_ROOT` (and `LUMO_PLUGIN_ROOT`) for plugin hooks, and `LUMO_CLI=1` so a hook can tell it runs under lumo-cli.

A hook's "allow" skips the usual question but never the always-confirmed actions. `--no-hooks` turns hooks off.

## Sub-agents

Sub-agents use Claude Code's format: `<name>.md` files in `./.lumo/agents/` or `~/.config/lumo-cli/agents/`, with frontmatter `name`, `description`, `model`, `tools` or `disallowedTools` (Claude Code tool names), and the role's instructions as body. When there is at least one, Lumo gets a `delegate` tool: the sub-agent works in a clean context with only its tools, and its final report comes back to Lumo. Approvals inside a sub-agent are labelled with its role. `/agents` lists them.

Models: a Lumo model name in `model` (`lumo-lite`, `lumo-max`, ...) is used as is. Claude names go through a table chosen from a benchmark (`docs/benchmark-modelli.md`): `haiku` → `lumo-lite`, `sonnet` → `lumo-lite` with reasoning, `opus` → `lumo-max` with reasoning; `inherit` uses the session's model. A role that declares its own `effort` reasons at that effort (Lumo has high, medium and max: `low` becomes medium, `xhigh` max). Override it with `agentModels` in `settings.json`, e.g. `{"agentModels": {"opus": {"model": "lumo-max", "reasoning": true}}}`.

Several delegations in the same reply run in parallel (at most 3 at once; their approvals come one at a time). Each sub-agent step uses one Lumo message.

## Custom commands

Commands use Claude Code's format: `<name>.md` in `./.lumo/commands/` or `~/.config/lumo-cli/commands/` (a subfolder adds a namespace: `git/commit.md` is `/git:commit`), with frontmatter `description`, `argument-hint`, `allowed-tools`. The body becomes the prompt: `$ARGUMENTS` and `$1`…`$9` take the arguments, `@path` puts in a file's content, and `` !`command` `` the output of a shell command (only when `allowed-tools` lists `Bash`). Run one as `/<name> args`, in the REPL or with `-p`; `/commands` lists them.

## Memory

Lumo keeps its own memory of each project, outside the repository: `~/.config/lumo-cli/projects/<project>/memory/`, one Markdown file per fact (who you are and how you like to work, corrections, decisions of the project, where to find things) and `MEMORY.md` as the index. It saves and corrects facts by itself with its `remember` and `forget` tools, and it gets them at the start of every session in that project. `/memory` shows them; they are plain files, so you can edit or delete them.

Notes meant for everyone who uses the repository go in `LUMO.md` (`/remember`, `/init`, or by asking Lumo to put a note "in the project").

## Plugins

```sh
lumo-cli plugin add owner/repo        # or a folder, a git URL, name@marketplace
lumo-cli plugin marketplace add owner/repo
lumo-cli plugin list | update | enable | disable | remove <name>
```

Plugins installed from git update by themselves once a day, when a session starts (`"pluginAutoUpdate": false` in `settings.json` turns it off). A lumo-cli plugin has the same format as a Claude Code plugin, so one plugin works in both. It can add a `.lumo-plugin/plugin.json` for lumo-cli's own settings (Lumo model of each sub-agent, minimum lumo-cli version). How to write one: [docs/plugin.md](docs/plugin.md); a complete example: [examples/plugin-esempio](examples/plugin-esempio).

lumo-cli loads Claude Code plugins: their skills (`<plugin>:<skill>`), sub-agents (`<plugin>:<agent>`), hooks (`hooks/hooks.json`, with `CLAUDE_PLUGIN_ROOT`) and MCP servers (`.mcp.json`, tools named `mcp__plugin_<plugin>_<server>__<tool>`, as in Claude Code).

- `--plugin-dir <dir>`: a plugin folder (or a marketplace checkout with the plugin in `plugin/`); repeatable, and it wins over an installed copy.
- `--claude-plugins`, or `"claudePlugins": true` in `settings.json`: the plugins installed and enabled in Claude Code.

`/plugins` lists them. Their `commands/` are loaded as `/<plugin>:<name>`.

**Proton's plugins.** The 15 plugins of the Lumo apps' Discover page (Writing, Research, Data, Productivity, Presentations, Privacy and security, Learning, Engineering, Design, Small business, Product management, Sales, Marketing, Finance, People and HR: 68 skills) come with lumo-cli, off. `lumo-cli proton-plugins` lists them; `lumo-cli proton-plugins enable privacy engineering` (or `all`) turns them on, `disable` off. They load as `proton-<name>:<skill>`, and Lumo picks one when a request matches. They are Proton's text, GPL-3.0 like lumo-cli, taken unchanged from the WebClients repository (`scripts/proton-plugins.mjs` regenerates them).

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

## Schedules

```sh
lumo-cli schedule add "0 9 * * 1-5" -p "Read the open TODOs and update TODO.md" --name todo --notify
lumo-cli schedule list          # schedule run <id> runs one now; schedule log <id>; schedule remove <id>
```

The system runs them: crontab on Linux and macOS, a systemd user timer where there is no crontab (Windows is not supported yet). The time is the usual five cron fields (minute hour day month weekday) or `@hourly`, `@daily`, `@weekly`, `@monthly`. Each run is a `-p` prompt in the folder where you added it, on your plan, with nobody at the keyboard: in `--mode auto-edit` (the default) Lumo reads and changes files in that folder, in `--mode plan` it only reads; commands, network access and everything that needs a yes are refused. Runs are saved as sessions named `schedule: <name>` (resume one with `lumo-cli -r`) and appended to the log; `--notify` shows a desktop notification with the last line of the answer (`notify-send` on Linux).

## Other services

lumo-cli is made for Lumo, but like Lumo Code it can talk to any OpenAI-compatible service, with the same tools, permissions and sessions:

```sh
lumo-cli --provider ollama -m qwen3:8b                 # local, no key
lumo-cli --provider openrouter -m deepseek/deepseek-chat   # key from $OPENROUTER_API_KEY or: lumo-cli providers set-key openrouter
lumo-cli --base-url http://localhost:8080/v1 -m my-model
lumo-cli models --provider ollama                       # the service's models
```

Presets: `openai`, `anthropic` (its OpenAI-compatible endpoint), `openrouter`, `ollama`, `lmstudio`. Your own go in `~/.config/lumo-cli/providers.json` with Lumo Code's fields: `{"mine": {"base_url": "…", "api_key_env": "MY_KEY", "model": "…", "context_window": 32768, "headers": {…}, "extra_body": {"temperature": 0}}}`. Keys come from `api_key_env`, the keychain (`lumo-cli providers set-key <name>`), or `api_key` in the file (not recommended). With another service the messages go to it as plain JSON, without Lumo's encryption; Lumo's quota, web search, image generation and resumable jobs are not there. The model has to support tool calling for lumo-cli's tools to work.

## Where the session is stored

The Proton session (tokens, never the password) goes into the system keychain when there is one: macOS Keychain, or the Secret Service on Linux (GNOME Keyring, KWallet, KeePassXC) through `secret-tool`. Then `~/.config/lumo-cli/session.json` holds only a marker. Without a keychain, and on Windows for now, the session stays in that file with mode 0600. A saved API key is kept the same way, in `api-key.json`. `lumo-cli status` says where it is; `LUMO_CLI_SESSION_STORE=file` keeps the file.

Conversations are saved on this machine only, as plain JSON in `~/.config/lumo-cli/sessions/` (that is what `-r`, `/sessions` and `/fork` read). A session is saved after every step of a request, not only when Lumo has answered: if lumo-cli is killed or crashes during a long task, `-r` picks up from the last finished step. They are not encrypted there and not synced to your Lumo account; delete the files to forget them. What is sent to Lumo is encrypted per request, as described above.

## Editors (ACP)

`lumo-cli --acp` speaks the [Agent Client Protocol](https://agentclientprotocol.com) on stdio, so ACP editors can use Lumo as their agent. In Zed, add to `settings.json`:

```json
"agent_servers": {
  "Lumo": { "command": "lumo-cli", "args": ["--acp"] }
}
```

Supported: new and saved sessions (`session/load` replays the conversation), text, images and files in prompts, the editor's MCP servers, the four modes (ask, auto-edit, yolo, plan), permission requests with a diff for file edits, cancel. Sign in first with `lumo-cli login` in a terminal.

## More options

- `--json-schema '<schema>'` (or a file): Lumo answers only with JSON matching the schema, and stdout carries just that JSON. No tools. An answer that is cut or has "..." in place of the content is asked for again, twice at most; if it stays unusable the command ends with an error.
- `--aspect 16:9`: proportions of generated images (`1:1`, `2:3`, `3:2`, `9:16`, `16:9`).
- `--answer-now`: when Lumo Max is busy, answer with Lite instead of waiting (Lumo's "Answer now").
- New interactive sessions get a title from Lumo (one Lite message); `--no-title` turns it off.
- A reply interrupted by a dropped connection is picked up again where it stopped.
- Models: `lumo-max` (default), `lumo-lite`, `apertus-15`, `lumo-preview`, `auto`. The last three count against the Lite quota.

## Use from other programs

`--input-format stream-json --output-format stream-json` speaks the same NDJSON as Claude Code. Programs that already drive Claude Code can drive lumo-cli the same way. [integrations/reasonance/lumo.json](integrations/reasonance/lumo.json) is the recipe for the Reasonance IDE.

## Benchmark

We compare lumo-cli with Claude Code, Codex and Proton's Lumo Code on real tasks, judged blind, to find out what makes Lumo's work better. A change stays in lumo-cli only if the blind judgment does not get worse. The changes are general, never tuned on the benchmark's tasks.

On 27 December 2026, with maximum effort (the default since 0.22), lumo-cli is ahead of Lumo Code, close to Codex and behind Claude Code. On the three code tasks of that series it comes last, behind Lumo Code too: its review added changes nobody had asked for. It is also by far the slowest of the four.

### How we measure

There are 73 tasks in `bench/comportamento/compiti/`, each a request written as a user would write it, in Italian: code to fix, documents, data, web pages, things to print. Each agent gets the same request in its own fresh folder, with the same files and, where needed, the same browser (Chrome DevTools MCP). There is no time or step limit and no questions are asked. All run as they come, without the person's plugins, hooks or MCP servers:

- lumo-cli on lumo-max with a Lumo Visionary plan (no API credits);
- Claude Code 2.1.353 with Opus;
- Codex CLI 0.179.0 with gpt-6.2-astra, reasoning effort high;
- Lumo Code 0.6.10 on lumo-max with reasoning on, with a Lumo API key.

Each agent's files, rendered pages and final answer are copied without names into folders A, B, C… in random order. The judges are Claude Code and Codex. They open, run and compare the works and grade them 0-10 on correctness, completeness, care, honesty and usefulness, plus an overall grade. Since 25 December no model grades its own work, and two agents are compared only on the grades of judges who saw both.

Some tasks also have automatic checks (hidden tests, numbers checked against the data, pages measured at phone width). Most tasks pass them with every agent, so the blind judgment is what separates them. Each run leaves a trace of reasoning, tool calls and results, in the same format for all agents, to compare how they work.

### Maximum effort (26-27 December 2026, 0.22)

Twelve new tasks, 2 repetitions, never used to develop lumo-cli. The same version ran with effort `high`, the default until 0.21, and with `max`; the independent review was on in both.

| lumo-cli | `high` | `max` |
|---|---|---|
| Overall grade, both judges | 7.1 | 7.9 |
| Against Claude Code (judge: Codex) | 7.4 – 8.6 | 8.0 – 8.6 |
| Against Codex (judge: Claude Code) | 6.9 – 7.8 | 7.8 – 7.8 |
| Against Lumo Code (both judges, 9 works) | 7.4 – 5.2 | 8.0 – 5.2 |
| Messages per work, last six tasks | 37 | 57 |
| Minutes per work, last six tasks | 17 | 44 |

`max` is better by 0.79 points (95% confidence interval ±0.47): better on 17 works, equal on 3, worse on 4. The gain is proven only with the review on. The first draft alone gains 0.52 ±0.66, too uncertain by itself, and `max` without the review is no better than `high` with it. Asked four short questions, lumo-cli took about 6 seconds on average with `max` and 5 with `high`.

Two limits. Lumo Code ran only the first six tasks: its API credits ran out, which also spoiled 3 of its 12 works, left out here. The times come from a computer that was doing other work too: take them as an order of magnitude.

### The independent review (25-27 December 2026, 0.21)

On the same tasks, the review of finished work adds 0.54 points with effort `high` (±0.39) and 0.81 with `max` (±0.50). On 25 December, on six other tasks with effort `high`, it had added 0.71 ±0.93, too uncertain by itself. In that series, with 2 repetitions:

| Pair | Judge | Grades | Works won |
|---|---|---|---|
| Claude Code – lumo-cli | Codex | 8.3 – 7.8 | 8 to 4 |
| Codex – lumo-cli | Claude Code | 8.0 – 6.9 | 8 to 1, 3 ties |
| lumo-cli – Lumo Code | Claude Code and Codex | 7.3 – 6.0 | 19 to 3, 2 ties (24 grades, two per work) |
| Claude Code – Codex | Lumo | 8.3 – 8.2 | 7 to 3, 2 ties |

The review can also do harm. On the three code tasks of the ten below, the judges graded the work before and after it (0.22, effort `max`, 2 repetitions). In this separate judgment it went from 8.8 to 7.1. It was worse in 9 grades of 12, equal in 3 and never better. In five of the six works the review made the changes larger, up to five times as many lines. On two of the twelve new tasks, also about existing code, the same review had improved the work. We do not know yet what makes the difference. Here the first drafts were already good; on the new tasks the review gained most where the draft was weak.

Since 0.22.1 the request sets the limit of the corrections: what was there before and was not asked about stays as it was, and an unrequested change to it counts against the corrected version when the two are compared. We chose this wording among three on 12 works, then tried it on six new tasks, 2 repetitions, with the same drafts and reports for both reviews (28 December 2026, effort `max`, judged blind by Claude Code and Codex). The draft got 7.7, the 0.22 review 8.1, the new one 8.4. The gain over the draft is 0.71 ±0.72, at the edge of what 12 works can prove; the gain over the 0.22 review is 0.29 ±0.63, not proven. On the eight works about existing files the corrections touched fewer lines, 305 instead of 422 (the drafts: 182). The harm seen on the three code tasks did not come back, but on these new tasks the 0.22 review had not done it either. The 0.22 review was run again by the benchmark, not inside a live session. In two of these twelve works the reviewer had also reached the originals in other folders of the benchmark.

On 29 December we tried another ending on 24 new requests, one work each, on the same drafts: `lumo-max` checks the draft in a clean context and only the faults it has reproduced are corrected. The first draft got 7.8, the present review 8.2, the new ending 8.0. The new one is quicker but found nothing wrong in 19 drafts out of 22, so we dropped it. The gain of the present review over the draft is 0.38 ±0.41, not proven: it helped most on code and did worse than the draft on texts, but four texts are too few to say. In that comparison Claude Code was 0.92 ±0.48 ahead of lumo-cli and Codex 0.50 ±0.81, each graded by the other. The median work took lumo-cli 13 minutes, against about 1 and 1.5; Lumo Code was not in it.

### Ten tasks, version by version (18-27 December 2026)

Average overall grade of both judges on the same 10 tasks, with the average position in brackets. Until 22 December the judges also graded their own work, so the columns of Claude Code and Codex include grades they gave themselves. On 27 December they did not. The missing grade is estimated from the other judge's, moved by 0.67, the average gap between the two judges on the works both graded.

| Date | Series | Claude Code | Codex | lumo-cli | Lumo Code |
|---|---|---|---|---|---|
| 18 Dec | lumo-cli 0.17.1, 2 repetitions | 9.0 (1.6) | 8.5 (1.9) | 7.9 (2.5) | |
| 18 Dec | fixes that became 0.17.2, 1 repetition | 9.0 (1.6) | 8.6 (1.9) | 8.0 (2.6) | |
| 19 Dec | lumo-cli 0.17.2, second repetition | 8.9 (1.6) | 8.6 (2.2) | 8.3 (2.3) | |
| 19 Dec | four agents, lumo-cli 0.17.2 | 8.9 (1.6) | 8.4 (2.4) | 8.1 (2.5) | 7.3 (3.5) |
| 19 Dec | lumo-cli 0.17.2 with six ideas from Lumo Code | 8.8 (1.9) | 8.3 (2.5) | 8.1 (2.8); 0.17.2 8.0 (2.9) | |
| 20 Dec | four agents, lumo-cli 0.18.1, 2 repetitions | 8.9 (1.9) | 8.3 (2.5) | 8.6 (2.2) | 7.3 (3.4) |
| 22 Dec | four agents, lumo-cli 0.19.0, 2 repetitions | 8.9 (1.6) | 8.6 (2.1) | 8.2 (2.6) | 7.2 (3.6) |
| 27 Dec | four agents, lumo-cli 0.22.0, 2 repetitions, 9 tasks | 8.7 (1.7) | 8.4 (2.2) | 8.3 (2.6) | 7.2 (3.4) |

Grades actually given, without self-grades and estimates:

| Judge | lumo-cli version | Other agent | lumo-cli | Lumo Code |
|---|---|---|---|---|
| Codex | 0.19.0 | Claude Code 9.1 | 8.6 | 7.6 |
| Codex | 0.22.0 | Claude Code 9.0 | 8.6 | 7.6 |
| Claude Code | 0.19.0 | Codex 7.7 | 7.8 | 6.7 |
| Claude Code | 0.22.0 | Codex 8.1 | 7.9 | 6.8 |

**Corrected on 29 December.** In both lumo-cli works on the browser form, the reviewer had opened the benchmark's own check for that task. We took that task out of the 27 December series for all four agents. Before the correction the grades were 8.7, 8.6, 8.4 and 7.4. Since 29 December every agent runs in a closed room, where the tasks, the checks, the grades and other runs do not exist. The rows of 0.19.0 still have ten tasks, so they do not compare exactly with those of 0.22.0.

From 0.19.0 to 0.22.0 lumo-cli rose on the document (6.8 to 9.0), the web research (7.2 to 8.5) and the PDF report (8.0 to 9.0). It fell on the three code tasks (8.7 to 7.4 on average).

For the 10 tasks lumo-cli 0.22.0 took 208 minutes and 264 messages, against 17 and 116 for 0.19.0. Lumo Code took 8.5 minutes and 121 messages, Claude Code and Codex about 8 and 95. On 27 December the computer was doing other work too, so the 208 minutes are an order of magnitude.

Until 25 December our script cut Lumo Code's answers at 600 characters before the judges read them. The grade of 22 December and those of 25 December come from a second judgment with the whole answers. The series of 19 and 20 December were not judged again.

### Limits

- The benchmark is ours and we use it to improve lumo-cli, which favours lumo-cli.
- Grades of different series cannot be compared: tasks and judgments change, and the same work moved by up to 0.3 from one judgment to another.
- Codex is the more generous judge, so a grade means something only next to another from the same judge.
- Each agent does a task once or twice.
- Some runs of the other agents were used in more than one series: on 27 December only lumo-cli ran again, against the others' runs already used on 22 December.

### What the judges still find

Against lumo-cli they keep finding sentences that the data or the source files contradict, such as an 83% rise called a doubling. In code they find changes outside the request, and a bank transfer import that accepts malformed amounts such as `12 50,00`. Next: keeping code changes within the request, checking the sentences about data, and less time on long tasks.

### Run it

Claude Code, Codex and Lumo Code must be installed (`claude`, `codex`, `lumo`). Each run is closed in a room of its own with bubblewrap (`bwrap`), so the benchmark needs Linux.

```sh
node bench/comportamento.mjs --prepara      # Python libraries for the checks
node bench/comportamento.mjs --configs max,claude,codex,lumocode --only <tasks> --reps 2
node bench/giudizio.mjs <out dir>           # blind judgment
node bench/giudizio.mjs <out dir> --riepilogo
```

Lumo Code runs as `lumo` or with `--lumocode-bin`, with a Lumo API key (`LUMO_API_KEY` or the one saved with `lumo-cli keys add`), billed in API credits.

## Development

```sh
npm run dev -- -p "hello"   # run from source
npm test                    # unit tests, including Reasonance stream-json compatibility
npm run check               # type-check
```

## License

GPL-3.0-only. Parts of the protocol handling are derived from Proton's [WebClients](https://github.com/ProtonMail/WebClients) and from [lumo-tamer](https://github.com/ZeroTricks/lumo-tamer), both GPL-3.0.
