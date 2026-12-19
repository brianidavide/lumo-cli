# Writing plugins for lumo-cli

A lumo-cli plugin is a folder in the same format as a Claude Code plugin. A plugin written once works in both programs. A plugin can also carry a few lumo-cli settings of its own, in `.lumo-plugin/plugin.json`.

A complete example, with one of each part, is in [examples/plugin-esempio](../examples/plugin-esempio).

## Trying and installing

```sh
lumo-cli --plugin-dir ./my-plugin          # this session only, read from the folder
lumo-cli plugin add ./my-plugin            # installed; the folder is read in place, so edits apply at the next session
lumo-cli plugin add owner/repo             # from GitHub (owner/repo#branch for a branch or tag)
lumo-cli plugin add https://git.example.org/me/my-plugin.git
lumo-cli plugin marketplace add owner/repo # a marketplace; then: lumo-cli plugin add <name>@<marketplace>
lumo-cli plugin list | update [name] | enable <name> | disable <name> | remove <name>
```

Installed plugins and marketplaces are recorded in `~/.config/lumo-cli/plugins.json`, and clones are kept in `~/.config/lumo-cli/plugins/`. A private repository needs git credentials (`gh auth setup-git`, or an ssh URL).

Plugins installed from git update by themselves: once a day, when an interactive session starts and before the plugins are loaded, lumo-cli moves every clone to the latest commit of its branch and says which plugins changed. It never asks for credentials. A repository it cannot reach is tried again the next day, and the installed copy stays as it is. `"pluginAutoUpdate": false` in `~/.config/lumo-cli/settings.json`, or `LUMO_CLI_NO_PLUGIN_UPDATE=1`, turns this off. A plugin installed from a local folder is read in place and needs no update.

Plugins installed in Claude Code load only with `--claude-plugins` (or `"claudePlugins": true` in `~/.config/lumo-cli/settings.json`). They are off by default because their hooks would run without being asked for.

In a session, `/plugins`, `/skills`, `/agents`, `/commands` and `/mcp` show what was loaded.

## Layout

```
my-plugin/
├── .claude-plugin/plugin.json   name, version, description (Claude Code's manifest)
├── .lumo-plugin/plugin.json     optional: read first by lumo-cli (below)
├── skills/<name>/SKILL.md       skills: <plugin>:<name>
├── agents/<name>.md             sub-agents: <plugin>:<name>
├── commands/<name>.md           commands: /<plugin>:<name> [args]   ($ARGUMENTS, $1 … $9)
├── hooks/hooks.json             hooks
└── .mcp.json                    MCP servers: plugin_<plugin>_<server>, tools mcp__plugin_<plugin>_<server>__<tool>
```

A folder with no manifest takes its name from the folder. A repository that keeps the plugin in `plugin/` (as swissknife does) is followed into it.

## `.lumo-plugin/plugin.json`

It has the same fields as Claude Code's manifest. When it exists, lumo-cli reads it instead of `.claude-plugin/plugin.json`, and Claude Code ignores it. Every extra field is optional:

| Field | Meaning |
| --- | --- |
| `lumoCli` | Lowest lumo-cli version the plugin needs, e.g. `"0.14.0"`. An older lumo-cli does not load the plugin and says why. |
| `agentModels` | The model of each sub-agent on Lumo: `{"research": {"model": "lumo-lite", "reasoning": false}}`. It comes before the `model:` line of the agent file. The user can still override it in settings (`agentModels["<plugin>:<agent>"]`). |
| `skills`, `agents`, `commands` | Another folder for that part, relative to the plugin, e.g. `"lumo/skills"` for skills written only for Lumo. |
| `hooks`, `mcpServers` | Another file in place of `hooks/hooks.json` or `.mcp.json`. |

Without `agentModels`, the `model:` line of an agent file is mapped as follows: `haiku` → lumo-lite, `sonnet` → lumo-lite with reasoning, `opus` → lumo-max, `inherit` → the session's model. A Lumo model name (`lumo-lite`, `lumo-max`) is used as it is.

A marketplace can also have `.lumo-plugin/marketplace.json`, which lumo-cli reads before `.claude-plugin/marketplace.json`. Entry sources can be a folder in the marketplace (`"./plugin"`), `{"source": "github", "repo": "owner/repo"}`, or `{"source": "url" | "git", "url": "...", "ref": "branch"}`.

## Hooks

Hooks use the events `SessionStart`, `UserPromptSubmit`, `PreToolUse`, `PermissionRequest`, `PostToolUse`, `PreCompact` and `Stop`. They get JSON on stdin as in Claude Code. Exit code 2 blocks the action, and stderr becomes the reason given to Lumo.

lumo-cli gives tools Claude Code's names in matchers and hook input, so `"matcher": "Bash"` and `"Edit|Write"` work unchanged: `Bash`, `Write`, `Edit`, `Read`, `LS`, `Glob`, `Grep`, `Agent`, `AskUserQuestion`, `Skill`, `WebFetch` (fetch_url). Lumo's web search runs on Proton's servers, so no hook sees it.

The environment of a hook has:

| Variable | Value |
| --- | --- |
| `LUMO_CLI` | `1`: the hook runs in lumo-cli, not in Claude Code |
| `CLAUDE_PLUGIN_ROOT`, `LUMO_PLUGIN_ROOT` | the plugin's folder (both names are also replaced in the command text) |
| `CLAUDE_PROJECT_DIR` | the working folder |

A plugin that should behave differently on Lumo checks `LUMO_CLI` first, because `CLAUDE_PLUGIN_ROOT` is set in both programs.

## MCP servers

`.mcp.json` works as in Claude Code: stdio servers (`command`, `args`, `env`, `cwd`) and remote ones (`url`). `${CLAUDE_PLUGIN_ROOT}` and `${LUMO_PLUGIN_ROOT}` are replaced. A relative `cwd` is relative to the plugin.

## Things to know about Lumo

- **Quota.** Every step of a sub-agent uses one Lumo message from the user's plan. Do not start many sub-agents in parallel for small tasks.
- **Images.** Only lumo-lite sees images. With lumo-max, lumo-lite describes each new image or screenshot for the task, and lumo-max decides from that description.
- **Skills.** Lumo reads a skill when a request matches its `description`, so write the description as "what it does + when to use it".
- **Tests.** `lumo-cli --plugin-dir ./my-plugin -p "..." --model lumo-lite` tries a plugin with one question.
