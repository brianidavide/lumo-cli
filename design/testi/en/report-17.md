# Assignment 17 · English site copy

## Changed blocks

| Block or line | Change |
| --- | --- |
| `site.md` · `benchmark.title`, `nav.all` | Renamed the section “Agent benchmark”. Copied the existing nine-link menu into the English page and updated the benchmark label to match. |
| `benchmark.caption` | Describes the grades, ranks, models and access methods for screen reader users. |
| `benchmark.results` | Replaced the model comparison with the four-agent method and results. The text distinguishes repeat runs from releases and records the judges’ findings, disagreement and reuse of earlier runs. |
| `benchmark.roadmap.title`, `benchmark.roadmap` | Added the changes shipped in 0.17.2 and 0.18.0, the planned runs and the rule for keeping general changes. |
| `quota.apikey` | Updated key storage and local removal. Added session credit use, the account figures available with plan sign-in and the command for checking monthly spending. |
| `llms.txt` · benchmark link | Replaced the model benchmark entry with a link to the four-agent comparison in the README. |

## Writer checks

`controlli.py` ran with English and the saved `sobrio` tone. The first four rows cover the edited text and the last two cover the complete files.

| Text | Words | Sentences | Syntax | Concision | Prose | Vocabulary |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Five benchmark blocks, including the roadmap | 307 | 22 | 0 | 0 | 0 | 0 |
| API key block | 94 | 7 | 0 | 0 | 0 | 0 |
| Full menu block | 27 | 1 | 0 | 0 | 0 | 0 |
| Benchmark line in `llms.txt` | 16 | 1 | 0 | 0 | 0 | 0 |
| Complete `site.md` | 2,001 | 208 | 0 | 1 | 0 | 0 |
| Complete `llms.txt` | 277 | 26 | 0 | 0 | 0 | 0 |

The page’s one concision finding flags the four navigation labels shared by the short and full menus. Both menus use the same wording for those links.

The site’s Markdown parser reads all four result rows with the blind grade in the second column. Counting the parsed text, including the table cells, caption, titles and link label, gives **325 words** for the benchmark and roadmap. The assignment limit is 350 words.

## Sentences without a supporting fact

None. The comparison, release history, limitations and plans match the supplied benchmark facts. The key commands and credit displays match the “With an API key” excerpt in the same file. [Benchmark and API key facts](../../incarichi/17-fatti-benchmark.md)
