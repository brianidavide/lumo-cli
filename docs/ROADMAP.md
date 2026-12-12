# Roadmap

What lumo-cli should become: a terminal agent as useful as Claude Code or Codex that runs on your Proton Lumo plan, plus first-class support inside Reasonance.

## M0: first testable version (v0.1)

- [x] Sign-in with session fork (link, any browser, 2FA and passkeys)
- [x] Session saved locally, tokens refreshed automatically
- [x] Lumo chat endpoint with U2L encryption, streaming, reasoning
- [x] Local tools: read, write, edit, list, glob, grep, shell
- [x] Lumo server tools: web search, image generation (saved to `lumo-images/`)
- [x] Permission modes: ask, auto, plan
- [x] Interactive session, one-shot `-p`, resume with `-r`
- [x] `stream-json` input/output compatible with Claude Code (Reasonance dialect `claude-stream-json`)
- [x] Reasonance recipe that passes the add-on contract validator
- [x] Verified end to end on a real Lumo account (12/12/2026): sign-in, limits, chat, local tools, web search, image generation, stream-json, resume

## v0.2 (12/12/2026), all verified live

- [x] Documents, slide decks, web pages, scripts: Lumo's `create_artifact`, saved as Word/PDF/PowerPoint/HTML (#15)
- [x] Modes `auto-edit` and `yolo`, Shift+Tab; risky actions always confirmed; confirmation again after web content (#16, #17)
- [x] `/compact`, `/rewind`, `/fork`, `/sessions`, `/rename`, `/remember` + `LUMO.md`, `/terse`, `/image`, `/usage`, `!cmd` (#18)
- [x] Lumo's multiple-choice questions as a terminal menu (#19)
- [x] `--json-schema`, `--aspect`, `--answer-now` (not seen live yet), session titles, resume of dropped streams (#20)
- [x] Local skills in the Agent Skills format (#21)

## v0.3 (13/12/2026), all verified live

- MCP servers (Claude Code's schema), hooks, sub-agents (`delegate`, in parallel), custom `/` commands, and Claude Code plugins (`--claude-plugins`, `--plugin-dir`): swissknife runs unchanged.
- Model table for sub-agent roles, from a benchmark ([benchmark-modelli.md](benchmark-modelli.md)).
- Images from tools and from `@file`: only lumo-lite sees images, so the steps that look at them run on lumo-lite.
- Files as input: `@path`, PDFs as text, image and document blocks in stream-json.
- Session in the system keychain (macOS Keychain, Secret Service), with the 0600 file as fallback.
- ACP mode (`--acp`) for Zed and other editors.
- Distribution: npm package `@brianidavide/lumo-cli` and standalone executables for five platforms.

## M1: solid agent

- Each agent round counts as one Lumo message: batch tool calls where possible to save quota
- Context management: estimate tokens and suggest `/compact` before the window fills
- Better editing: show diffs, approve once per file, undo the last change
- Interrupting a running tool cleanly; long-running commands in the background
- Files in input (attach a PDF); images already work with `/image`
- Also read `AGENTS.md` next to `LUMO.md`

## M2: on par with the other CLIs

- MCP servers (stdio and HTTP), so Reasonance can inject its own (`mcpInject`)
- Spreadsheets (XLSX) from `create_artifact`; conversation export
- Sync sessions with the Lumo account, so they show in the web app (#22, needs a decision on storing the key password)
- Keychain storage for the session (macOS Keychain, libsecret, Windows Credential Manager)
- Prebuilt binaries / npm package, `lumo-cli update`

## M3: Reasonance

- Add-on `addon-lumo-cli` in `reasonance-addons` with the recipe
- Lumo-only extras that make Reasonance worth it: remaining-usage gauge, generated-image gallery, model picker (needs a contract extension, to be discussed)
- Agent Client Protocol (ACP) mode, which also makes lumo-cli usable from Zed and other ACP editors

## Known risks

- **Protocol drift**: Proton can change the web endpoint at any time. The protocol code is isolated in `src/lumo/` and follows Proton's open-source client, so it is easy to resync.
- **Usage policy**: Lumo's terms treat usage that greatly exceeds normal patterns as excessive. lumo-cli sends one request per agent step, as the desktop app does with its connectors. Keep this in mind when you run long automated sessions.
