# Assignment 39 · Lumo in a window and v0.23.0 release notes

## Build and outstanding checks

The requested build stopped at [site-build.mjs](../../percorso/lavoro/site-build.mjs#L374) with `ENOENT`. The source image `design/percorso/finestra.webp` is missing. The output in `/tmp/sito-prova` is incomplete.

```sh
node design/percorso/lavoro/site-build.mjs --uscita /tmp/sito-prova
```

**All 24 languages passed the language checks in an isolated build.** I copied the unchanged builder and its inputs to a temporary directory, pointed it at the project texts and benchmark data, and ran it with `--severo --versione 0.23.0`. The latest local tag was v0.22.3. I reused the existing Open Graph image and Apple touch icon, which the builder listed as extra files.

An empty file stood in for the missing screenshot during the copy step only. I removed it from the temporary output before running `controlla-sito.mjs`. Of 1,667 checks, 1,643 passed. The 24 failures all concerned the missing screenshot, once per page. The temporary report is in `/tmp/lumo39/rapporto.json` and the checks are in `/tmp/lumo39/statici.log`.

The alternative text follows [assignment 39](../../incarichi/39-gui-sito-e-note.md). I couldn't compare it with the actual screenshot. The full build and a visual check remain open until that image is available.

## Changes

- In each language, `nav.all` links to `#windowtitle` immediately after `#starttitle`. Eight `window.*` blocks describe the window, preview, commands and working folder. Two `faq.terminal.*` blocks explain when a terminal is still needed. The introduction to each `llms.txt` gained one sentence.
- The [release notes](../../../.github/release-notes/v0.23.0.md) cover the new window, icon, sign-in, file previews, changes and undo. They describe the terminal fix, the one-time code risk on shared computers and the limits of testing.
- The distinction between setting the default with `lumo-cli icon` and moving an active conversation with `/gui` follows the [README](../../../README.md#in-a-window), [CLI](../../../src/cli/main.ts) and [window labels](../../../src/gui/page/testi.js). The labels for restoring an edit include the file name. The notes use **Put back** for that action.

## Text checks

The project parser and a comparison with Git confirmed all 240 new blocks, their order, the word limits and the links. Removing just the additions reproduced the previous 48 files. All 24 generated pages contained the translated text, the four commands in order and 12 visible questions matching the structured data. All 18 tests in `test/approval.test.ts` and `test/spoofed-output.test.ts` passed.

The writer checker used the saved `sobrio` tone. It counted 175 words in the English additions, 187 in Italian and 308 in the release notes. The only finding in each language was the similarity between the FAQ and the separate `llms.txt` introduction. Both need to explain when the icon replaces the terminal. The notes had no findings.

The checker supports English and Italian. The translations were compared with the English text and existing local terminology. They have not had independent native-speaker review. No claims beyond the supplied material were added.
