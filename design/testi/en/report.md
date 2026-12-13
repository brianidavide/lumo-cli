# English copy review for lumo-cli 0.4.0

## Delivery checks

The page has 40 nonempty blocks with unique identifiers. All nine in-page links resolve to section headings. The three visible questions and answers match the FAQPage entries exactly. The search title uses 52 of 60 characters and the description uses 155 of 155. The SoftwareApplication offer of zero applies to the CLI download. The benchmark table matches the source for all six configurations, including the message counts and times.

| Visitor tasks | Where to look |
| --- | --- |
| T1, identity and audience | Hero and install link |
| T2 and T5, data and permissions | Data and storage, permission modes, password and token FAQs |
| T3, see an edit | Example edit with a one-line diff and approval prompt |
| T4, install and start | npm, standalone and source installs, sign-in, status, first session |
| T6 and T7, find a detail or return to it | Section links, named commands, Zed settings, stream JSON and versioned command reference |
| T8 and T9, follow the project or read further | Releases, issues, contributing guide, license, protocol and benchmark links |
| T10, compare measurements | Benchmark table, sample size, model allowances and status line |
| T11, recognise the project before visiting | Search, social card, structured application description and llms.txt |
| T12, identify the language | Page language and current language labels; footer identifies the language of the program |

## Writer checks

The saved site tone is `sobrio`. The writer's four source questions covered the archive names, the plan used for live checks, local storage and the version behind the examples. The brief records the answers. `brief_check.py` found all fields present and all listed local sources readable.

The table reports the tool's counts from `controlli.py --lang en --tone sobrio`. The page check used a 1,200-word ceiling and compared the text with the owner's verbatim Italian quotations. The 250-word ceiling applies only to the index. The metadata check used its seven preview strings and the application description on separate lines. The FAQ was checked with the page.

| Text | Words counted | Sentences counted | Syntax | Concision | Prose | Vocabulary |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Page before review | 862 | 92 | 1 | 1 | 0 | 1 |
| Final page | 877 | 91 | 0 | 0 | 0 | 1 |
| Final preview and application text | 140 | 12 | 2 | 7 | 0 | 0 |
| Final llms.txt | 126 | 16 | 0 | 0 | 0 | 0 |

The tool excludes fenced commands, inline code and table rows from its sentence counts. Its remaining vocabulary finding on the page is the Italian word “anche” in the owner's instructions. In the metadata, the two syntax findings concern “is unaffiliated”. The seven concision findings reflect shared wording across previews that readers encounter separately.

## Editorial changes

`applica.py` applied all eight proposed interventions and refused none. The excerpts identify the changes and their reasons.

| Passage in draft | Change in final copy | Reason |
| --- | --- | --- |
| “If the link expires” | “If it times out” | The CLI has a ten-minute polling limit. The source gives no lifetime for the link. |
| “contains one heading” | “contains only `# Setup`” | The hunk shows a file with one line. |
| “edits to credentials or files outside the project” | “access to credentials or `.env` files, and edits or deletions outside the project” | The guard also recognises sensitive reads and certain deletion commands. |
| “the CLI asks again” | “ask before further edits and commands” | Ordinary read-only tools remain available. |
| “Tools run on your machine” | “File and shell tools run locally” | Web search and image generation run on the service. |
| “verified these integrations” | “ran swissknife unchanged in live checks” | The roadmap identifies the configuration used in the Visionary-plan checks. |
| “No API credits are required” | “You need no API credits” | Direct answer to the cost question. |
| “Command reference for version 0.4.0” | “These examples use lumo-cli 0.4.0” | The version applies to the examples as well as the reference. |

The download link beside the archive names opens their specific release. The footer links the release history. The final copy edit also shortened command introductions.

## Evidence and publication

The research check found npm version 0.4.0 and all five standalone archives on 13 December 2026. The command-line request for the release list could not connect. The browser check reached GitHub Releases and the public npm registry. [GitHub release](https://github.com/brianidavide/lumo-cli/releases/tag/v0.4.0) · [npm registry](https://registry.npmjs.org/@brianidavide%2Flumo-cli)

The edit demonstration is an illustrative one-line file change. The diff and permission prompt follow the CLI implementation. No account session was run or recorded for this assignment.

The English social-card alt text assumes the card carries the project name and the unofficial terminal-agent description. Compare the alt text with the finished card before publication.

## Claims without a source

None.

## Open questions for the owner

None.
