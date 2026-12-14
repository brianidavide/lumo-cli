/**
 * Claude Code plugins: a folder with `.claude-plugin/plugin.json` and any of `skills/`, `agents/`,
 * `hooks/hooks.json`, `.mcp.json`. lumo-cli loads them with Claude Code's naming:
 * skills and agents as `<plugin>:<name>`, MCP servers as `plugin_<plugin>_<server>` (tools
 * `mcp__plugin_<plugin>_<server>__<tool>`), hooks with CLAUDE_PLUGIN_ROOT set.
 *
 * Sources: --plugin-dir <dir> (repeatable), and with --claude-plugins (or "claudePlugins": true in
 * settings.json) the plugins installed and enabled in Claude Code (~/.claude).
 */
import { readFile, stat } from 'node:fs/promises';
import { homedir } from 'node:os';
import { basename, join, resolve } from 'node:path';

export interface Plugin {
    name: string;
    root: string;
    version?: string;
    description?: string;
    /** Where it came from: a --plugin-dir, or Claude Code's registry. */
    source: string;
}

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

/** A plugin at `dir` (its manifest is optional; the folder name is the fallback name). */
export async function readPlugin(dir: string, source: string): Promise<Plugin | undefined> {
    const root = resolve(dir);
    if (!(await isDir(root))) return undefined;
    const manifest = await readJson<{ name?: string; version?: string; description?: string }>(join(root, '.claude-plugin', 'plugin.json'));
    // A marketplace checkout keeps the plugin in a subfolder (`plugin/` for swissknife): follow it.
    if (!manifest && (await isDir(join(root, 'plugin', '.claude-plugin')))) return readPlugin(join(root, 'plugin'), source);
    const name = (manifest?.name ?? basename(root)).replace(/[^a-zA-Z0-9_-]/g, '-');
    return {
        name,
        root,
        ...(manifest?.version ? { version: manifest.version } : {}),
        ...(manifest?.description ? { description: manifest.description } : {}),
        source,
    };
}

function claudeHome(): string {
    return process.env.CLAUDE_CONFIG_DIR ?? join(homedir(), '.claude');
}

/** Plugins installed and enabled in Claude Code. */
export async function claudeCodePlugins(): Promise<Plugin[]> {
    const home = claudeHome();
    const installed = await readJson<{ plugins?: Record<string, { installPath?: string; version?: string }[]> }>(
        join(home, 'plugins', 'installed_plugins.json')
    );
    const settings = await readJson<{ enabledPlugins?: Record<string, boolean> }>(join(home, 'settings.json'));
    const enabled = settings?.enabledPlugins ?? {};
    const out: Plugin[] = [];
    for (const [id, installs] of Object.entries(installed?.plugins ?? {})) {
        if (enabled[id] === false) continue;
        if (Object.keys(enabled).length && enabled[id] !== true) continue;
        const latest = [...(installs ?? [])].reverse().find((i) => i.installPath);
        if (!latest?.installPath) continue;
        const p = await readPlugin(latest.installPath, `Claude Code (${id})`);
        if (p) out.push(p);
    }
    return out;
}

export async function discoverPlugins(dirs: string[], cwd: string, includeClaude: boolean): Promise<Plugin[]> {
    const found: Plugin[] = [];
    for (const d of dirs) {
        const p = await readPlugin(resolve(cwd, d), `--plugin-dir ${d}`);
        if (p) found.push(p);
    }
    if (includeClaude) found.push(...(await claudeCodePlugins()));
    // First one wins on a name clash (a --plugin-dir overrides the installed copy).
    const seen = new Set<string>();
    return found.filter((p) => (seen.has(p.name) ? false : (seen.add(p.name), true)));
}

/**
 * For the system prompt: Claude Code plugins installed on this machine but not loaded in this session
 * (without --claude-plugins), so Lumo can say how to switch them on instead of only "I can't". '' when none.
 */
export async function dormantPluginsNote(loaded: Plugin[], includeClaude: boolean): Promise<string> {
    if (includeClaude) return '';
    const names = new Set(loaded.map((p) => p.name));
    const off = (await claudeCodePlugins().catch(() => [])).filter((p) => !names.has(p.name));
    if (!off.length) return '';
    const described = await Promise.all(
        off.map(async (p) => {
            const data = await readJson<{ mcpServers?: Record<string, unknown> }>(join(p.root, '.mcp.json'));
            const servers = Object.keys(data?.mcpServers ?? data ?? {});
            const bits = [p.description?.slice(0, 160), servers.length ? `MCP servers: ${servers.join(', ')}` : undefined].filter(Boolean);
            return bits.length ? `${p.name} (${bits.join('; ')})` : p.name;
        })
    );
    const list = described.join('; ');
    return (
        `Installed in Claude Code on this machine but NOT loaded in this session: ${list}. ` +
        'Their skills, sub-agents and MCP servers (a browser, for example) become available when lumo-cli is restarted with ' +
        '`--claude-plugins`, or always with "claudePlugins": true in ~/.config/lumo-cli/settings.json. ' +
        'If the user asks for one of them, tell them exactly this.'
    );
}

export const pluginSkillsDir = (p: Plugin) => join(p.root, 'skills');
export const pluginAgentsDir = (p: Plugin) => join(p.root, 'agents');

export async function pluginHooks(p: Plugin): Promise<unknown> {
    return readJson(join(p.root, 'hooks', 'hooks.json'));
}

/** The plugin's `.mcp.json` text with servers renamed `plugin_<plugin>_<server>`, or undefined. */
export async function pluginMcpConfig(p: Plugin): Promise<string | undefined> {
    const data = await readJson<{ mcpServers?: Record<string, Record<string, unknown>> }>(join(p.root, '.mcp.json'));
    const servers = data?.mcpServers ?? (data as Record<string, Record<string, unknown>> | undefined);
    if (!servers || typeof servers !== 'object') return undefined;
    const renamed: Record<string, unknown> = {};
    for (const [name, cfg] of Object.entries(servers)) {
        if (!cfg || typeof cfg !== 'object') continue;
        // A relative cwd is relative to the plugin, as in Claude Code.
        const cwd = typeof cfg.cwd === 'string' && !cfg.cwd.startsWith('/') && !cfg.cwd.includes('${') ? join(p.root, cfg.cwd) : cfg.cwd;
        const env = { ...((cfg.env as Record<string, string> | undefined) ?? {}), CLAUDE_PLUGIN_ROOT: p.root };
        renamed[`plugin_${p.name}_${name}`] = { ...cfg, env, ...(cwd ? { cwd } : {}) };
    }
    return JSON.stringify({ mcpServers: renamed });
}
