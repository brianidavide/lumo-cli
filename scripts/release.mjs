#!/usr/bin/env node
/**
 * Automatic versioning (semantic versioning from Conventional Commits), run by .github/workflows/release.yml
 * on every push to main.
 *
 *   node scripts/release.mjs plan    → prints JSON {release, version, notes} for the commits since the last v* tag
 *   node scripts/release.mjs apply   → also writes the version into package.json, package-lock.json, src/config.ts
 *
 * Commit (PR) titles: `fix:` → patch, `feat:` → minor, `feat!:` or "BREAKING CHANGE" → major;
 * `docs:`, `chore:`, `test:`, `ci:`, `build:`, `style:`, `refactor:` alone → no release.
 * Before 1.0.0 a breaking change bumps the minor version, as is usual for 0.x.
 * A version in package.json that has no tag yet is released as it is (first release, manual bump).
 * .github/release-notes/v<version>.md, when present, replaces the generated notes.
 */
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const TYPE = /^(\w+)(\([^)]*\))?(!)?:\s*(.+)$/;
const NO_RELEASE = new Set(['docs', 'chore', 'test', 'ci', 'build', 'style', 'refactor']);
const SECTIONS = [
    ['breaking', 'Breaking changes'],
    ['feat', 'New'],
    ['fix', 'Fixes'],
    ['perf', 'Performance'],
    ['other', 'Other changes'],
];

/** Classify one commit: its subject (first line) and body. */
export function classify(subject, body = '') {
    const m = TYPE.exec(subject.trim());
    const type = m ? m[1].toLowerCase() : 'other';
    const breaking = Boolean(m?.[3]) || /^BREAKING[ -]CHANGE:/m.test(body);
    const text = m ? m[4] : subject.trim();
    return { type, breaking, text, releases: breaking || !NO_RELEASE.has(type) };
}

/** The bump a list of commits asks for: 'major' | 'minor' | 'patch' | null. */
export function bumpFor(commits) {
    const c = commits.map((x) => classify(x.subject, x.body));
    if (c.some((x) => x.breaking)) return 'major';
    if (c.some((x) => x.type === 'feat')) return 'minor';
    if (c.some((x) => x.releases)) return 'patch';
    return null;
}

export function nextVersion(current, bump) {
    const [maj, min, pat] = current.split('.').map(Number);
    if (bump === 'major') return maj === 0 ? `0.${min + 1}.0` : `${maj + 1}.0.0`;
    if (bump === 'minor') return `${maj}.${min + 1}.0`;
    return `${maj}.${min}.${pat + 1}`;
}

/** Release notes grouped by kind, with links to the PRs named as (#n). */
export function notes(commits, repo) {
    const groups = new Map(SECTIONS.map(([k]) => [k, []]));
    for (const x of commits) {
        const c = classify(x.subject, x.body);
        if (!c.releases && !c.breaking) continue;
        const key = c.breaking ? 'breaking' : groups.has(c.type) ? c.type : 'other';
        const line = repo ? c.text.replace(/\(#(\d+)\)/g, `([#$1](https://github.com/${repo}/pull/$1))`) : c.text;
        groups.get(key).push(`- ${line}`);
    }
    return SECTIONS.filter(([k]) => groups.get(k).length)
        .map(([k, title]) => `### ${title}\n\n${groups.get(k).join('\n')}`)
        .join('\n\n');
}

function git(...args) {
    return execFileSync('git', args, { encoding: 'utf8' }).trim();
}

function commitsSince(tag) {
    const range = tag ? `${tag}..HEAD` : 'HEAD';
    const raw = git('log', range, '--no-merges', '--format=%s%x1f%b%x1e');
    return raw
        .split('\x1e')
        .map((r) => r.trim())
        .filter(Boolean)
        .map((r) => {
            const [subject, body = ''] = r.split('\x1f');
            return { subject, body };
        })
        .filter((c) => !/^chore\(release\):/.test(c.subject));
}

function main() {
    const root = join(dirname(fileURLToPath(import.meta.url)), '..');
    const pkgFile = join(root, 'package.json');
    const pkg = JSON.parse(readFileSync(pkgFile, 'utf8'));
    const tags = git('tag', '--list', 'v*', '--sort=-v:refname').split('\n').filter(Boolean);
    const last = tags[0];
    const commits = commitsSince(last);
    const repo = process.env.GITHUB_REPOSITORY;
    let version;
    if (!tags.includes(`v${pkg.version}`)) {
        version = pkg.version; // bumped by hand, or the first release
    } else {
        const bump = bumpFor(commits);
        if (!bump) {
            console.log(JSON.stringify({ release: false, reason: `no releasable commits since ${last}` }));
            return;
        }
        version = nextVersion(pkg.version, bump);
    }
    // Hand-written notes for a version, when present, replace the generated ones (e.g. a first release).
    let body = notes(commits, repo) || '- Maintenance release.';
    try {
        body = readFileSync(join(root, '.github', 'release-notes', `v${version}.md`), 'utf8').trim();
    } catch {
        /* generated notes */
    }
    if (process.argv[2] === 'apply' && version !== pkg.version) {
        pkg.version = version;
        writeFileSync(pkgFile, `${JSON.stringify(pkg, null, 2)}\n`);
        const lockFile = join(root, 'package-lock.json');
        const lock = JSON.parse(readFileSync(lockFile, 'utf8'));
        lock.version = version;
        if (lock.packages?.['']) lock.packages[''].version = version;
        writeFileSync(lockFile, `${JSON.stringify(lock, null, 2)}\n`);
        const cfg = join(root, 'src', 'config.ts');
        writeFileSync(cfg, readFileSync(cfg, 'utf8').replace(/CLI_VERSION = '[^']+'/, `CLI_VERSION = '${version}'`));
    }
    console.log(JSON.stringify({ release: true, version, previous: last ?? null, notes: body }));
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) main();
