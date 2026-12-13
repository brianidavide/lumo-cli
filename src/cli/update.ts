/**
 * Updates. Installed with npm: lumo-cli says the command to run (npm owns the install). Installed
 * as a standalone executable (GitHub release): `lumo-cli update` downloads the release for this
 * system over HTTPS from GitHub and replaces the executable.
 * Automatic check: at most once a day, in the background, at the start of an interactive session;
 * off with "updateCheck": false in settings.json or LUMO_CLI_NO_UPDATE_CHECK=1. It asks the npm
 * registry or GitHub for the latest version number and sends nothing else.
 */
import { execFileSync } from 'node:child_process';
import { chmod, mkdir, mkdtemp, readFile, rename, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import { CLI_VERSION, configDir } from '../config.js';

const PACKAGE = '@brianidavide/lumo-cli';
const REPO = 'brianidavide/lumo-cli';
const DAY = 24 * 3600_000;

export type InstallKind = 'binary' | 'npm';

export async function installKind(): Promise<InstallKind> {
    try {
        const sea = (await import('node:sea')) as { isSea?: () => boolean };
        if (sea.isSea?.()) return 'binary';
    } catch {
        /* older Node */
    }
    return 'npm';
}

/** -1, 0, 1 comparing x.y.z versions (a pre-release counts as older than its release). */
export function compareVersions(a: string, b: string): number {
    const parse = (v: string) => {
        const [main = '', pre] = v.replace(/^v/, '').split('-', 2);
        return { nums: main.split('.').map((n) => Number(n) || 0), pre };
    };
    const x = parse(a);
    const y = parse(b);
    for (let i = 0; i < 3; i++) {
        const d = (x.nums[i] ?? 0) - (y.nums[i] ?? 0);
        if (d) return Math.sign(d);
    }
    if (x.pre && !y.pre) return -1;
    if (!x.pre && y.pre) return 1;
    return 0;
}

export async function latestVersion(kind: InstallKind, timeoutMs = 5000): Promise<string> {
    const signal = AbortSignal.timeout(timeoutMs);
    if (kind === 'npm') {
        const res = await fetch(`https://registry.npmjs.org/${PACKAGE.replace('/', '%2f')}/latest`, { signal, headers: { Accept: 'application/json' } });
        if (!res.ok) throw new Error(`npm registry: HTTP ${res.status}`);
        return String(((await res.json()) as { version?: string }).version ?? '');
    }
    const res = await fetch(`https://api.github.com/repos/${REPO}/releases/latest`, { signal, headers: { Accept: 'application/vnd.github+json', 'User-Agent': 'lumo-cli' } });
    if (!res.ok) throw new Error(`GitHub: HTTP ${res.status}`);
    return String(((await res.json()) as { tag_name?: string }).tag_name ?? '').replace(/^v/, '');
}

export function updateCommand(kind: InstallKind): string {
    return kind === 'npm' ? `npm install -g ${PACKAGE}@latest` : 'lumo-cli update';
}

const cacheFile = () => join(configDir(), 'update-check.json');

/**
 * The notice to show now, from the last check, and a new check in the background when the last is
 * older than a day. Never throws and never waits for the network.
 */
export async function updateNotice(kind: InstallKind): Promise<string | undefined> {
    let cached: { checkedAt?: number; latest?: string } = {};
    try {
        cached = JSON.parse(await readFile(cacheFile(), 'utf8'));
    } catch {
        /* first time */
    }
    if (!cached.checkedAt || Date.now() - cached.checkedAt > DAY) {
        void latestVersion(kind, 3000)
            .then(async (latest) => {
                await mkdir(configDir(), { recursive: true, mode: 0o700 });
                await writeFile(cacheFile(), JSON.stringify({ checkedAt: Date.now(), latest }));
            })
            .catch(() => undefined);
    }
    if (cached.latest && compareVersions(cached.latest, CLI_VERSION) > 0) {
        return `lumo-cli ${cached.latest} is available (you have ${CLI_VERSION}): ${updateCommand(kind)}`;
    }
    return undefined;
}

export function assetName(version: string, platform = process.platform, arch = process.arch): string | undefined {
    const os = platform === 'linux' ? 'linux' : platform === 'darwin' ? 'macos' : platform === 'win32' ? 'windows' : undefined;
    const cpu = arch === 'x64' ? 'x64' : arch === 'arm64' ? 'arm64' : undefined;
    if (!os || !cpu || (os === 'windows' && cpu !== 'x64')) return undefined;
    return `lumo-cli-${version}-${os}-${cpu}.${os === 'windows' ? 'zip' : 'tar.gz'}`;
}

/** Download the release for this system and put it in place of the running executable. */
export async function selfUpdate(version: string, log: (s: string) => void): Promise<void> {
    const name = assetName(version);
    if (!name) throw new Error(`no release executable for ${process.platform}-${process.arch}`);
    const url = `https://github.com/${REPO}/releases/download/v${version}/${name}`;
    log(`downloading ${url}`);
    const res = await fetch(url, { signal: AbortSignal.timeout(120_000) });
    if (!res.ok) throw new Error(`download failed: HTTP ${res.status}`);
    const dir = await mkdtemp(join(tmpdir(), 'lumo-cli-update-'));
    try {
        const archive = join(dir, name);
        await writeFile(archive, Buffer.from(await res.arrayBuffer()));
        const exe = process.platform === 'win32' ? 'lumo-cli.exe' : 'lumo-cli';
        if (process.platform === 'win32') {
            execFileSync('powershell', ['-NoProfile', '-Command', `Expand-Archive -LiteralPath '${archive}' -DestinationPath '${dir}' -Force`], { stdio: 'ignore' });
        } else {
            execFileSync('tar', ['xzf', archive, '-C', dir, exe], { stdio: 'ignore' });
        }
        const fresh = join(dir, exe);
        const got = execFileSync(fresh, ['--version'], { encoding: 'utf8' }).trim();
        if (!got.includes(version)) throw new Error(`the downloaded executable says "${got}", not ${version}: not installed`);
        const target = process.execPath;
        // Replace next to the old one, then swap: a running executable can be renamed but (on Windows) not overwritten.
        const staged = `${target}.new`;
        await writeFile(staged, await readFile(fresh));
        await chmod(staged, 0o755);
        const old = `${target}.old`;
        await rm(old, { force: true }).catch(() => undefined);
        await rename(target, old);
        await rename(staged, target);
        await rm(old, { force: true }).catch(() => undefined); // on Windows it stays until the next update
    } finally {
        await rm(dir, { recursive: true, force: true });
    }
}
