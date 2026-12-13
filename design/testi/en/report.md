# English website copy review · v0.12.0

The English guide now covers v0.12.0, published on 13 December 2026. The owner confirmed the tag in assignment 12. The source-build command, archive link and command reference point to that release. The package manifest and the SoftwareApplication entry both give the version as `0.12.0`. [Release](https://github.com/brianidavide/lumo-cli/releases/tag/v0.12.0) · [Tagged command reference](https://github.com/brianidavide/lumo-cli/blob/v0.12.0/README.md)

## New blocks for the design

| Block ID | Reader task | Content |
| --- | --- | --- |
| `work.schedules` | Install and understand permissions (T4, T5) | A weekday prompt, supported schedulers, default project edits, read-only mode and the actions an unattended run refuses. |
| `data.providers` | Understand where data goes and select a service (T2, T6) | An Ollama example, custom provider configuration and what the selected service receives without Lumo’s message encryption. |
| `integrations.mail` | Connect a mailbox and understand approval (T2, T5, T6) | Bridge credentials, local decryption, mail the model can read and confirmation before each send. |

The bundled Proton plugins fit in `integrations.claude`, beside the existing plugin commands. Lumo key management fits in `quota.apikey`, beside the choice between plan usage and API credits.

## Delivery checks

- The page has 65 nonempty blocks with unique IDs. It retains all 62 earlier IDs. Fifty blocks keep their earlier text verbatim. All six in-page links resolve.
- All three FAQ questions and answers match word for word across the page, FAQPage and `llms.txt`. The search title uses 52 of 60 characters and the description uses 154 of 155.
- Versioned documentation paths and FAQ link targets were checked against the supplied read-only release copy. All six benchmark rows match its results table.

## Writer checks

The saved site tone is `sobrio`. The writer’s five questions covered unattended permissions, Bridge credentials, plugin activation, the recipient of provider requests and key management versus billing. The tagged README answers all five. The answers and their sources are in the brief. `brief_check.py` found all required fields present and local sources readable.

| Text | Words counted | Sentences counted | Syntax | Concision | Prose | Vocabulary |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Page after assembly | 1,384 | 160 | 0 | 1 | 0 | 1 |
| Final page | 1,390 | 160 | 0 | 1 | 0 | 1 |
| Search, social and application titles and descriptions | 151 | 14 | 0 | 7 | 0 | 0 |
| Final llms.txt, including FAQ | 250 | 25 | 0 | 0 | 0 | 0 |

Counts use `controlli.py --lang en --tone sobrio`. The final page exceeds the earlier 1,200-word target by 190 words. The new material retains the operating-system, approval, billing and encryption limits alongside the commands. The vocabulary finding comes from comparing English copy with the owner’s Italian instructions. The seven metadata findings count shared wording across separate previews. The tool excludes headings, code, table rows and blockquotes from these prose counts.

## Editorial review

`applica.py` applied all five of the editor’s proposals. The schedule now requests a TODO update and identifies the Linux timer fallback. The provider passage names local tool results among the data sent. Mail setup prompts for Bridge credentials, and the key example says when the new secret appears. The final key-management block fits the requested three sentences. The editor found no further changes necessary in the metadata or index. `distorsione.py` reports that the final page retains 99% of the assembled draft’s content words.

## Claims without a source

None.

## Open questions for the owner

None.
