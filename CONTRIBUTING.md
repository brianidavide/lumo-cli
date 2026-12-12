# Contributing

## Versions and releases

Every merge into `main` can publish a release by itself (`.github/workflows/release.yml`):

1. `scripts/release.mjs` reads the commits since the last `v*` tag and picks the next version (semantic versioning):

   | commit or PR title | version |
   |---|---|
   | `fix: …` | patch: 0.3.0 → 0.3.1 |
   | `feat: …` | minor: 0.3.1 → 0.4.0 |
   | `feat!: …`, or `BREAKING CHANGE:` in the body | major (before 1.0, the minor) |
   | `docs:`, `chore:`, `test:`, `ci:`, `build:`, `style:`, `refactor:` | no release |

   A scope is fine: `feat(acp): …`.
2. It writes the version into `package.json`, `package-lock.json` and `src/config.ts`, commits `chore(release): vX.Y.Z`, tags `vX.Y.Z` and creates the GitHub release, with notes grouped from the commit titles.
3. It builds the executables for the five platforms and attaches them to the release.
4. It publishes to npm when the repository variable `NPM_PUBLISH` is `true` (with the `NPM_TOKEN` secret, or npm trusted publishing).

Pull requests are merged with squash, so **the PR title becomes the commit title**: write it in the form above. To write the notes of a version by hand, add `.github/release-notes/vX.Y.Z.md`. To pick a version by hand, set it in `package.json`: a version without a tag is released as it is.

Preview the next release locally: `node scripts/release.mjs plan`.
