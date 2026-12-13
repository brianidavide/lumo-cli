# English website copy review

## Release scope

The guide covers the forthcoming release from `next`. On 13 December 2026 GitHub marked v0.11.0 Latest and listed five standalone downloads. The tagged README lacks the signing and feedback commands documented on `next`. The installation section therefore identifies npm and archives as published builds and gives a source command for the edition described here. The footer links the corresponding command reference. The optional structured-data field `softwareVersion` awaits the release tag. [Published releases](https://github.com/brianidavide/lumo-cli/releases) · [Tagged README](https://github.com/brianidavide/lumo-cli/blob/v0.11.0/README.md) · [Guide command reference](https://github.com/brianidavide/lumo-cli/blob/next/README.md)

The requested `gh release list -R brianidavide/lumo-cli` could not connect to the GitHub API from the sandbox. The release tag, archive names and README links were checked in an interactive browser. Product behavior was checked against the supplied read-only checkout. The edit demonstration is an example.

## Delivery checks

- The page has 62 nonempty blocks with unique identifiers. It retains all 40 existing identifiers and includes all 24 identifiers named in the two request tables, including the revised title and short navigation. All six in-page links resolve to section IDs.
- The demo provides a label for each mode in the switch order. Its example reproduces the CLI’s ordinary edit prompt, including `s`. The hint describes the controls a visitor can try on the page.
- All three FAQ questions and answers match word for word across the page, FAQPage and llms.txt. The search title uses 52 of 60 characters and the description uses 150 of 155. The zero-price offer applies to the CLI download. Both authentication options appear in the search and social descriptions.
- All six benchmark rows match the first results table in the source, including individual scores, means, total messages and average times. The date, number of runs and coding limit accompany the table.

## Writer checks

The saved site tone is `sobrio`. The writer’s source questions covered the release tag, billing, credential storage, platform archives and the approval prompt. The brief records the answers and source paths. `brief_check.py` found all fields present and local sources readable.

| Text | Words counted | Sentences counted | Syntax | Concision | Prose | Vocabulary |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Page before review | 1,175 | 140 | 0 | 0 | 0 | 1 |
| Final page | 1,197 | 141 | 0 | 0 | 0 | 1 |
| Search, social and application descriptions and titles | 148 | 14 | 0 | 7 | 0 | 0 |
| Final llms.txt, including FAQ | 232 | 24 | 0 | 0 | 0 | 0 |

Counts come from `controlli.py --lang en --tone sobrio`. The page check used a 1,200-word ceiling and the owner’s quoted instructions. The single vocabulary finding concerns “anche” in those Italian instructions. The metadata check used the seven preview strings and the application description on separate lines. Its seven repetition findings come from wording shared by separate previews. The index check used a 250-word ceiling. The tool excludes code, headings, table rows and blockquotes from its prose counts.

## Editorial review

`applica.py` applied all 11 local interventions proposed by the editor and refused none. The changes distinguish the sign-in timeout from link expiry, name the alternative credential and its billing conditions, identify the edit approval keys and attribute text extraction to the local CLI. They also clarify the Max/Lite balances, context indicator, feedback command, benchmark caption and CLI language. Final wording makes the copy control usable for both commands and configuration, and restores PDF output on request. The final page retains 97% of the assembled draft’s content words according to `distorsione.py`.

## Claims without a source

None.

## Open question for the owner

Which tag will identify the release containing all the documented `next` features? Its publication would allow the footer to link to a versioned command reference and the application metadata to include `softwareVersion`.
