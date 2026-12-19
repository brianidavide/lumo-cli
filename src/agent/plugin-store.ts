/**
 * Plugins installed in lumo-cli itself (`lumo-cli plugin add ...`), without Claude Code: from a git
 * repository, a local folder (used in place, so a plugin under development is read as it is) or a
 * marketplace. Marketplaces use Claude Code's format (`.claude-plugin/marketplace.json`), with
 * `.lumo-plugin/marketplace.json` read first, so the same repository serves both programs.
 *
 * State: ~/.config/lumo-cli/plugins.json; clones under ~/.config/lumo-cli/plugins/.
 */
import { execFile } from 'node:child_process';
import { mkdir, readFile, rm, stat, writeFile } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { promisify } from 'node:util';

import { configDir } from '../config.js';
import { readPlugin, type Plugin } from './plugins.js';

const run = promisify(execFile);

interface GitSource {
    url: string;
    ref?: string;
    /** The clone (under our store). */
    repo: string;
}
export interface InstalledPlugin {
    /** What the user typed (or name@marketplace). */
    source: string;
    /** The plugin's folder (inside the clone, or the user's own folder). */
    dir: string;
    git?: GitSource;
    marketplace?: string;
    enabled: boolean;
}
export interface Marketplace {
    source: string;
    /** Folder holding .claude-plugin/ or .lumo-plugin/ marketplace.json. */
    dir: string;
    git?: GitSource;
}
interface State {
    plugins: Record<string, InstalledPlugin>;
    marketplaces: Record<string, Marketplace>;
}
interface MarketplaceFile {
    name?: string;
    plugins?: { name: string; source: unknown; description?: string; version?: string }[];
}

const storeDir = () => join(configDir(), 'plugins');
const stateFile = () => join(configDir(), 'plugins.json');

async function isDir(p: string): Promise<boolean> {
    return stat(p).then(
        (s) => s.isDirectory(),
        () => false
    );
}

async function readJson<T>(file: string): Promise<T | undefined> {
    try {
        return JSON.parse(await readFile(file, 'utf8')) as T;
    } catch {
        return undefined;
    }
}

export async function readState(): Promise<State> {
    const s = await readJson<Partial<State>>(stateFile());
    return { plugins: s?.plugins ?? {}, marketplaces: s?.marketplaces ?? {} };
}

async function saveState(s: State): Promise<void> {
    await mkdir(configDir(), { recursive: true, mode: 0o700 });
    await writeFile(stateFile(), `${JSON.stringify(s, null, 2)}\n`);
}

/** A git URL for what the user typed, or undefined when it is not one (owner/repo means GitHub). */
export function gitUrl(source: string): string | undefined {
    if (/^(https?|ssh|git|file):\/\//.test(source) || /^[\w.-]+@[\w.-]+:/.test(source) || source.endsWith('.git')) return source;
    if (/^[\w.-]+\/[\w.-]+$/.test(source)) return `https://github.com/${source}.git`;
    return undefined;
}

/** `source#ref`: a branch or tag of a git source. */
function splitRef(source: string): [string, string | undefined] {
    const i = source.lastIndexOf('#');
    return i > 0 && gitUrl(source.slice(0, i)) ? [source.slice(0, i), source.slice(i + 1) || undefined] : [source, undefined];
}

const slug = (s: string) =>
    s
        .replace(/^[a-z]+:\/\//, '')
        .replace(/\.git$/, '')
        .replace(/[^a-zA-Z0-9_.-]+/g, '-')
        .replace(/^-+|-+$/g, '')
        .slice(0, 80);

async function clone(url: string, ref: string | undefined, kind: 'repos' | 'marketplaces'): Promise<string> {
    const dest = join(storeDir(), kind, slug(`${url}${ref ? `@${ref}` : ''}`));
    await rm(dest, { recursive: true, force: true });
    await mkdir(join(dest, '..'), { recursive: true });
    try {
        await run('git', ['clone', '--quiet', '--depth', '1', ...(ref ? ['--branch', ref] : []), url, dest], { timeout: 300_000 });
    } catch (e) {
        const why = ((e as { stderr?: string }).stderr ?? (e as Error).message).trim();
        const hint = /Username|Authentication|could not read|403|404/.test(why) ? ' (a private repository needs git credentials, e.g. gh auth setup-git, or an ssh URL git@github.com:owner/repo.git)' : '';
        throw new Error(`git clone ${url} failed: ${why}${hint}`);
    }
    return dest;
}

/** Fetch and move to the source's latest commit; true when it changed. */
async function pull(g: GitSource, opts: { timeout?: number; quiet?: boolean } = {}): Promise<boolean> {
    // Unattended (automatic update): git must never stop to ask for a password or a host key.
    const env = opts.quiet ? { ...process.env, GIT_TERMINAL_PROMPT: '0', GIT_SSH_COMMAND: process.env.GIT_SSH_COMMAND ?? 'ssh -o BatchMode=yes' } : process.env;
    try {
        const head = async () => (await run('git', ['-C', g.repo, 'rev-parse', 'HEAD'], { env })).stdout.trim();
        const before = await head();
        await run('git', ['-C', g.repo, 'fetch', '--quiet', '--depth', '1', 'origin', g.ref ?? 'HEAD'], { timeout: opts.timeout ?? 300_000, env });
        await run('git', ['-C', g.repo, 'reset', '--quiet', '--hard', 'FETCH_HEAD'], { env });
        return (await head()) !== before;
    } catch (e) {
        throw new Error(`git update of ${g.url} failed: ${((e as { stderr?: string }).stderr ?? (e as Error).message).trim()}`);
    }
}

export async function readMarketplace(dir: string): Promise<MarketplaceFile | undefined> {
    return (await readJson<MarketplaceFile>(join(dir, '.lumo-plugin', 'marketplace.json'))) ?? (await readJson<MarketplaceFile>(join(dir, '.claude-plugin', 'marketplace.json')));
}

/** Where a marketplace entry's plugin is: a folder in the marketplace, or a repository to clone. */
async function entryLocation(market: string, entry: { name: string; source: unknown }): Promise<{ dir: string; git?: GitSource }> {
    const src = entry.source;
    if (typeof src === 'string') {
        if (gitUrl(src) && !src.startsWith('.')) {
            const repo = await clone(gitUrl(src)!, undefined, 'repos');
            return { dir: repo, git: { url: gitUrl(src)!, repo } };
        }
        return { dir: resolve(market, src) };
    }
    const o = (src ?? {}) as { source?: string; repo?: string; url?: string; ref?: string; path?: string };
    const url = o.source === 'github' && o.repo ? `https://github.com/${o.repo}.git` : (o.source === 'url' || o.source === 'git') && o.url ? o.url : undefined;
    if (!url) throw new Error(`plugin "${entry.name}": source ${JSON.stringify(src)} is not supported (use a relative folder, github, url or git)`);
    const repo = await clone(url, o.ref, 'repos');
    return { dir: o.path ? join(repo, o.path) : repo, git: { url, ...(o.ref ? { ref: o.ref } : {}), repo } };
}

async function pluginAt(dir: string, label: string): Promise<Plugin> {
    const p = await readPlugin(dir, label);
    if (!p) throw new Error(`${label}: not a plugin folder`);
    return p;
}

/**
 * Install a plugin from a folder, a git repository (owner/repo = GitHub), or `name@marketplace`.
 * A repository that is a marketplace with one plugin installs that plugin.
 */
export async function addPlugin(source: string, cwd: string): Promise<{ name: string; plugin: Plugin; entry: InstalledPlugin }> {
    const state = await readState();
    let entry: InstalledPlugin;
    const at = /^([\w.-]+)@([\w.-]+)$/.exec(source);
    const local = resolve(cwd, source);
    if (at && state.marketplaces[at[2]!]) {
        const m = state.marketplaces[at[2]!]!;
        const list = (await readMarketplace(m.dir))?.plugins ?? [];
        const e = list.find((x) => x.name === at[1]);
        if (!e) throw new Error(`no plugin "${at[1]}" in marketplace ${at[2]} (${list.map((x) => x.name).join(', ') || 'empty'})`);
        const loc = await entryLocation(m.dir, e);
        entry = { source, dir: loc.dir, ...(loc.git ? { git: loc.git } : {}), marketplace: at[2]!, enabled: true };
    } else if (await isDir(local)) {
        entry = { source: local, dir: local, enabled: true };
    } else if (at && !gitUrl(source)) {
        const known = Object.keys(state.marketplaces);
        throw new Error(`no marketplace "${at[2]}" (${known.length ? `added: ${known.join(', ')}` : 'add it with lumo-cli plugin marketplace add <owner/repo | folder>'})`);
    } else if (gitUrl(splitRef(source)[0])) {
        const [s, ref] = splitRef(source);
        const url = gitUrl(s)!;
        const repo = await clone(url, ref, 'repos');
        entry = { source, dir: repo, git: { url, ...(ref ? { ref } : {}), repo }, enabled: true };
    } else {
        throw new Error(`"${source}" is not a folder, a git repository (owner/repo, https://..., git@...) or name@marketplace`);
    }
    // A marketplace repository: take its only plugin, or say which ones there are.
    if (!(await hasManifest(entry.dir))) {
        const m = await readMarketplace(entry.dir);
        if (m?.plugins?.length === 1) {
            const loc = await entryLocation(entry.dir, m.plugins[0]!);
            entry = { ...entry, dir: loc.dir, ...(loc.git ? { git: loc.git } : {}) };
        } else if (m?.plugins?.length) {
            throw new Error(
                `${source} is a marketplace with ${m.plugins.length} plugins (${m.plugins.map((x) => x.name).join(', ')}): ` +
                    `lumo-cli plugin marketplace add ${source}, then lumo-cli plugin add <name>@${m.name ?? '<marketplace>'}`
            );
        }
    }
    const plugin = await pluginAt(entry.dir, source);
    if (plugin.problem) throw new Error(`${plugin.name}: ${plugin.problem}`);
    const old = state.plugins[plugin.name];
    if (old?.git && old.git.repo !== entry.git?.repo) await rm(old.git.repo, { recursive: true, force: true });
    state.plugins[plugin.name] = entry;
    await saveState(state);
    return { name: plugin.name, plugin, entry };
}

async function hasManifest(dir: string): Promise<boolean> {
    for (const d of [dir, join(dir, 'plugin')]) {
        for (const m of ['.lumo-plugin', '.claude-plugin']) if (await stat(join(d, m, 'plugin.json')).then(() => true, () => false)) return true;
    }
    return false;
}

export async function removePlugin(name: string): Promise<boolean> {
    const state = await readState();
    const e = state.plugins[name];
    if (!e) return false;
    delete state.plugins[name];
    const shared = Object.values(state.plugins).some((x) => x.git?.repo === e.git?.repo);
    if (e.git && !shared && e.git.repo.startsWith(storeDir())) await rm(e.git.repo, { recursive: true, force: true });
    await saveState(state);
    return true;
}

export async function setPluginEnabled(name: string, enabled: boolean): Promise<boolean> {
    const state = await readState();
    const e = state.plugins[name];
    if (!e) return false;
    e.enabled = enabled;
    await saveState(state);
    return true;
}

/** Update the clones (and the marketplaces they come from); folders are read in place and need nothing. */
export async function updatePlugins(names: string[]): Promise<string[]> {
    const state = await readState();
    const picked = names.length ? names : Object.keys(state.plugins);
    const done: string[] = [];
    const markets = new Set<string>();
    for (const n of picked) {
        const e = state.plugins[n];
        if (!e) throw new Error(`no installed plugin "${n}" (lumo-cli plugin list)`);
        if (e.marketplace && state.marketplaces[e.marketplace]?.git) {
            markets.add(e.marketplace);
            if (!e.git) done.push(n); // it lives in the marketplace's clone
        }
        if (e.git) {
            await pull(e.git);
            done.push(n);
        }
    }
    for (const m of markets) await pull(state.marketplaces[m]!.git!);
    return done;
}

export async function addMarketplace(source: string, cwd: string): Promise<{ name: string; plugins: string[] }> {
    const local = resolve(cwd, source);
    let m: Marketplace;
    if (await isDir(local)) m = { source: local, dir: local };
    else if (gitUrl(splitRef(source)[0])) {
        const [s, ref] = splitRef(source);
        const url = gitUrl(s)!;
        const repo = await clone(url, ref, 'marketplaces');
        m = { source, dir: repo, git: { url, ...(ref ? { ref } : {}), repo } };
    } else throw new Error(`"${source}" is not a folder or a git repository`);
    const file = await readMarketplace(m.dir);
    if (!file?.plugins) throw new Error(`${source}: no .lumo-plugin/marketplace.json or .claude-plugin/marketplace.json`);
    const name = (file.name ?? slug(source)).replace(/[^\w.-]/g, '-');
    const state = await readState();
    state.marketplaces[name] = m;
    await saveState(state);
    return { name, plugins: file.plugins.map((p) => p.name) };
}

export async function removeMarketplace(name: string): Promise<boolean> {
    const state = await readState();
    const m = state.marketplaces[name];
    if (!m) return false;
    delete state.marketplaces[name];
    if (m.git && m.git.repo.startsWith(storeDir())) {
        // Its plugins that live inside the clone go with it.
        for (const [n, e] of Object.entries(state.plugins)) if (e.marketplace === name && !e.git) delete state.plugins[n];
        await rm(m.git.repo, { recursive: true, force: true });
    }
    await saveState(state);
    return true;
}

/** The marketplaces with their plugins (name, description, installed or not). */
export async function listMarketplaces(): Promise<{ name: string; source: string; plugins: { name: string; description?: string; installed: boolean }[] }[]> {
    const state = await readState();
    const out = [];
    for (const [name, m] of Object.entries(state.marketplaces)) {
        const file = await readMarketplace(m.dir);
        out.push({
            name,
            source: m.source,
            plugins: (file?.plugins ?? []).map((p) => ({ name: p.name, ...(p.description ? { description: p.description } : {}), installed: Boolean(state.plugins[p.name]) })),
        });
    }
    return out;
}

const DAY = 24 * 3600_000;
const stampFile = () => join(configDir(), 'plugins-update.json');

/**
 * The automatic update: at most once a day (at the start of an interactive session, before the
 * plugins are loaded, so a session never mixes old and new files), every git clone of an installed
 * plugin or marketplace moves to its latest commit. No prompt for credentials, a short timeout per
 * repository; what fails is tried again the next day. Returns the plugins that changed and the errors.
 */
export async function autoUpdatePlugins(now = Date.now()): Promise<{ updated: string[]; failed: string[] } | undefined> {
    const stamp = await readJson<{ checkedAt?: number }>(stampFile());
    if (stamp?.checkedAt && now - stamp.checkedAt < DAY) return undefined;
    const state = await readState();
    // Each clone once, with the plugins that live in it.
    const clones = new Map<string, { git: GitSource; plugins: string[] }>();
    const add = (g: GitSource, plugin?: string) => {
        const c = clones.get(g.repo) ?? { git: g, plugins: [] };
        if (plugin) c.plugins.push(plugin);
        clones.set(g.repo, c);
    };
    for (const m of Object.values(state.marketplaces)) if (m.git) add(m.git);
    for (const [name, e] of Object.entries(state.plugins)) {
        if (!e.enabled) continue;
        if (e.git) add(e.git, name);
        else if (e.marketplace && state.marketplaces[e.marketplace]?.git) add(state.marketplaces[e.marketplace]!.git!, name);
    }
    const updated: string[] = [];
    const failed: string[] = [];
    await Promise.all(
        [...clones.values()].map(async (c) => {
            try {
                if (await pull(c.git, { timeout: 15_000, quiet: true })) updated.push(...c.plugins);
            } catch {
                failed.push(c.plugins.length ? c.plugins.join(', ') : c.git.url);
            }
        })
    );
    await mkdir(configDir(), { recursive: true, mode: 0o700 });
    await writeFile(stampFile(), `${JSON.stringify({ checkedAt: now })}\n`);
    return { updated: [...new Set(updated)].sort(), failed };
}

/** The enabled installed plugins, as loaded at the start of a session. */
export async function installedPlugins(): Promise<Plugin[]> {
    const state = await readState();
    const out: Plugin[] = [];
    for (const [name, e] of Object.entries(state.plugins)) {
        if (!e.enabled) continue;
        const p = await readPlugin(e.dir, `lumo-cli plugin (${e.marketplace ? `${name}@${e.marketplace}` : e.source})`);
        if (p) out.push(p);
    }
    return out;
}
