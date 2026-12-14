# esempio

An example plugin that works in lumo-cli and in Claude Code. It has one of each part:

| Part | File | In lumo-cli |
| --- | --- | --- |
| Skill | `skills/riassunto/SKILL.md` | `esempio:riassunto` |
| Sub-agent | `agents/revisore.md` | `esempio:revisore`, on lumo-lite with reasoning (from `.lumo-plugin/plugin.json`) |
| Command | `commands/saluta.md` | `/esempio:saluta Davide` |
| Hook | `hooks/hooks.json` | blocks `rm -rf /` before it runs |
| MCP server | `.mcp.json`, `server/orologio.mjs` | tool `mcp__plugin_esempio_orologio__ora` |

Try it without installing: `lumo-cli --plugin-dir examples/plugin-esempio`. Install it: `lumo-cli plugin add examples/plugin-esempio`.

The guide is [docs/plugin.md](../../docs/plugin.md).
