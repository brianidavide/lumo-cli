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

## M1: solid agent

- Each agent round counts as one Lumo message: batch tool calls where possible to save quota
- Context management: estimate tokens, compact long sessions (summary turn, as the web app does)
- Better editing: show diffs, approve once per file, undo the last change
- Interrupting a running tool cleanly; long-running commands in the background
- Images and files in input (paste a screenshot, attach a PDF)
- Project instructions file (`LUMO.md`/`AGENTS.md`) loaded into the system prompt

## M2: on par with the other CLIs

- MCP servers (stdio and HTTP), so Reasonance can inject its own (`mcpInject`)
- Document creation helpers (DOCX, PDF, PPTX through local converters)
- Session list and picker, conversation export
- Keychain storage for the session (macOS Keychain, libsecret, Windows Credential Manager)
- Prebuilt binaries / npm package, `lumo-cli update`

## M3: Reasonance

- Add-on `addon-lumo-cli` in `reasonance-addons` with the recipe
- Lumo-only extras that make Reasonance worth it: remaining-usage gauge, generated-image gallery, model picker (needs a contract extension, to be discussed)
- Agent Client Protocol (ACP) mode, which also makes lumo-cli usable from Zed and other ACP editors

## Known risks

- **Protocol drift**: Proton can change the web endpoint at any time. The protocol code is isolated in `src/lumo/` and follows Proton's open-source client, so it is easy to resync.
- **Usage policy**: Lumo's terms treat usage that greatly exceeds normal patterns as excessive. lumo-cli sends one request per agent step, as the desktop app does with its connectors. Keep this in mind when you run long automated sessions.
