# English website copy review · v0.16.1

The English copy covers the six releases from v0.12.1 through v0.16.1 (15 December 2026). The build uses the literal `0.12.0` in the copy, tag links, source-build command and structured data to insert the current version. The archive link points to `releases/latest`.

## Blocks for translation

| Changed ID | Change |
| --- | --- |
| `start.run` | Compose a message during a reply, steer the current task or queue the next. Read tables and code blocks in the terminal. |
| `work.files` | A writing example, default reasoning, the task list, background commands and local network requests. |
| `permissions.modes` | How `yolo` handles risky actions. |
| `permissions.guards` | Confirmation in `ask` and `auto-edit`, and the effect of outside content on `auto-edit`. |
| `permissions.rules` | Explicit rules and hooks in `yolo`. |
| `data.history` | Recovery after a crash or connection loss, private project memory, shared notes and `/init`. |
| `integrations.claude` | Direct installation, marketplaces, the optional manifest, daily Git updates and Claude Code plugin opt-in. |
| `integrations.mail` | When sending through Bridge prompts for approval. |
| `quota.models` | The Lite message used to describe new images for Max. |
| `quota.rounds` | Default stopping conditions, optional limits, truncated answers, images and context recovery. |

**New blocks and proposed placements** — None. All ten changes use existing blocks. The other 55 blocks retain their earlier text.

## Delivery checks

- All 65 block IDs are unique, nonempty and in their original order. All six internal links resolve.
- All three FAQ questions and answers match word for word across the page, FAQPage and `llms.txt`. The search title uses 52 of 60 characters and the description uses 154 of 155.
- The six benchmark rows match the source data. The 20-message limit describes the historical coding test.
- The README and documentation paths in versioned links, including the three FAQ fragments, exist in the supplied checkout.

## Writer checks

The writer reviewed the brief for missing information, then assembled the changes. `brief_check.py` found all required fields present and local sources readable. Counts below use `controlli.py --lang en --tone sobrio`. The page check includes the earlier 1,200-word target and the owner’s quoted wording.

| Text | Words | Sentences | Syntax | Concision | Prose | Vocabulary |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Page after assembly | 1,655 | 184 | 0 | 1 | 0 | 1 |
| Final page | 1,668 | 186 | 0 | 1 | 0 | 1 |
| Search, social and application copy | 156 | 14 | 0 | 7 | 0 | 0 |
| Final llms.txt, including FAQ | 273 | 27 | 0 | 0 | 0 |

The page exceeds the earlier target by 468 words. The vocabulary finding concerns the Italian word *anche* in the owner’s editorial instructions. The seven concision findings in metadata come from repeated wording across search and social previews.

The editor proposed seven local changes covering Enter, background jobs at exit, built-in prompts, flagged actions, session saves, Git plugin updates and the plan reserve. `applica.py` applied all seven. `distorsione.py` measured 98% retention of the assembled draft’s content words.

## Claims without a source

None in the delivered copy. The brief records the README and documentation passages for the changes. All six release notes were read on GitHub after `gh release view` could not connect.

## Open question for the owner

Which passage in the product documentation or release notes describes word wrapping and the separate on-screen reasoning display? It would support one more sentence in `start.run`. The current copy covers the tables and code blocks named in the release notes. [v0.12.1 release notes](https://github.com/brianidavide/lumo-cli/releases/tag/v0.12.1)
