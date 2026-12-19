import { execFileSync } from 'node:child_process';
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import { beforeEach, describe, expect, it } from 'vitest';

import { addMarketplace, addPlugin, autoUpdatePlugins, gitUrl, installedPlugins, listMarketplaces, readState, removeMarketplace, removePlugin, setPluginEnabled, updatePlugins } from '../src/agent/plugin-store.js';
import { discoverPlugins, olderVersion, pluginAgentModels, pluginAgentsDir, pluginSkillsDir, readPlugin } from '../src/agent/plugins.js';
import { loadAgents, routeModel } from '../src/agent/subagents.js';
import { tempConfigHome } from './helpers/mock-lumo.js';

let base: string;
const git = (cwd: string, ...args: string[]) => execFileSync('git', ['-c', 'user.name=t', '-c', 'user.email=t@t', '-c', 'init.defaultBranch=main', ...args], { cwd, stdio: 'pipe' });

async function files(dir: string, map: Record<string, string>): Promise<string> {
    for (const [p, text] of Object.entries(map)) {
        await mkdir(join(dir, p, '..'), { recursive: true });
        await writeFile(join(dir, p), text);
    }
    return dir;
}
async function repo(name: string, map: Record<string, string>): Promise<string> {
    const dir = await files(join(base, name), map);
    git(dir, 'init', '-q');
    git(dir, 'add', '-A');
    git(dir, 'commit', '-qm', 'one');
    return dir;
}
const skill = (n: string) => ({ [`skills/${n}/SKILL.md`]: `---\nname: ${n}\ndescription: ${n}.\n---\nDo ${n}.\n` });

beforeEach(async () => {
    await tempConfigHome();
    base = await mkdtemp(join(tmpdir(), 'lumo-store-'));
});

describe('lumo-cli plugin', () => {
    it('reads owner/repo as GitHub and leaves other text alone', () => {
        expect(gitUrl('RSNNC/swissknife')).toBe('https://github.com/RSNNC/swissknife.git');
        expect(gitUrl('file:///x/y')).toBe('file:///x/y');
        expect(gitUrl('git@github.com:a/b.git')).toBe('git@github.com:a/b.git');
        expect(gitUrl('kit')).toBeUndefined();
    });

    it('clones the branch given after #', async () => {
        const r = await repo('br', { '.claude-plugin/plugin.json': JSON.stringify({ name: 'br', version: '1.0.0' }) });
        git(r, 'checkout', '-qb', 'stable');
        await files(r, { '.claude-plugin/plugin.json': JSON.stringify({ name: 'br', version: '2.0.0' }) });
        git(r, 'commit', '-qam', 'stable');
        git(r, 'checkout', '-q', 'main');
        const { plugin, entry } = await addPlugin(`file://${r}#stable`, base);
        expect(plugin.version).toBe('2.0.0');
        expect(entry.git?.ref).toBe('stable');
    });

    it('installs from a git repository, updates it, disables and removes it', async () => {
        const r = await repo('kit', { '.claude-plugin/plugin.json': JSON.stringify({ name: 'kit', version: '1.0.0' }), ...skill('saluta') });
        const { name, entry } = await addPlugin(`file://${r}`, base);
        expect(name).toBe('kit');
        expect(entry.git).toBeDefined();
        expect((await installedPlugins()).map((p) => p.name)).toEqual(['kit']);
        await files(r, skill('congeda'));
        git(r, 'add', '-A');
        git(r, 'commit', '-qm', 'two');
        expect(await updatePlugins([])).toEqual(['kit']);
        expect(await readFile(join(entry.dir, 'skills', 'congeda', 'SKILL.md'), 'utf8')).toContain('congeda');
        await setPluginEnabled('kit', false);
        expect(await installedPlugins()).toEqual([]);
        expect(await removePlugin('kit')).toBe(true);
        expect((await readState()).plugins).toEqual({});
    });

    it('uses a local folder in place, and wins over nothing but --plugin-dir', async () => {
        const dir = await files(join(base, 'dev'), { '.claude-plugin/plugin.json': JSON.stringify({ name: 'dev' }) });
        const { entry } = await addPlugin('dev', base);
        expect(entry.dir).toBe(dir);
        expect(entry.git).toBeUndefined();
        const all = await discoverPlugins([], base, false, await installedPlugins());
        expect(all.map((p) => p.source)).toEqual([`lumo-cli plugin (${dir})`]);
    });

    it('installs name@marketplace, and the only plugin of a marketplace repository', async () => {
        const m = await repo('market', {
            '.claude-plugin/marketplace.json': JSON.stringify({ name: 'mk', plugins: [{ name: 'uno', source: './uno', description: 'Primo.' }, { name: 'due', source: './due' }] }),
            'uno/.claude-plugin/plugin.json': JSON.stringify({ name: 'uno' }),
            'due/.claude-plugin/plugin.json': JSON.stringify({ name: 'due' }),
        });
        await expect(addPlugin(`file://${m}`, base)).rejects.toThrow(/marketplace with 2 plugins.*plugin add <name>@mk/);
        expect(await addMarketplace(`file://${m}`, base)).toEqual({ name: 'mk', plugins: ['uno', 'due'] });
        const { name, entry } = await addPlugin('uno@mk', base);
        expect(name).toBe('uno');
        expect(entry.marketplace).toBe('mk');
        expect((await listMarketplaces())[0]!.plugins).toEqual([{ name: 'uno', description: 'Primo.', installed: true }, { name: 'due', installed: false }]);
        await expect(addPlugin('tre@mk', base)).rejects.toThrow(/no plugin "tre"/);
        // Updating it updates the marketplace's clone, where it lives.
        await files(m, { 'uno/skills/nuova/SKILL.md': '---\nname: nuova\ndescription: n.\n---\nn\n' });
        git(m, 'add', '-A');
        git(m, 'commit', '-qm', 'nuova');
        expect(await updatePlugins(['uno'])).toEqual(['uno']);
        expect(await readFile(join(entry.dir, 'skills', 'nuova', 'SKILL.md'), 'utf8')).toContain('nuova');
        await removeMarketplace('mk');
        expect((await readState()).plugins).toEqual({});

        const single = await repo('single', {
            '.claude-plugin/marketplace.json': JSON.stringify({ name: 'solo', plugins: [{ name: 'kit', source: './plugin' }] }),
            'plugin/.claude-plugin/plugin.json': JSON.stringify({ name: 'kit' }),
        });
        // A checkout with the plugin in plugin/ (as swissknife) is a plugin already.
        expect((await addPlugin(`file://${single}`, base)).name).toBe('kit');
    });

    it('refuses what is neither a folder, a repository nor name@marketplace', async () => {
        await expect(addPlugin('niente', base)).rejects.toThrow(/not a folder/);
        await expect(addPlugin('kit@altrove', base)).rejects.toThrow(/no marketplace "altrove".*marketplace add/);
    });
});

describe('.lumo-plugin manifest', () => {
    it('is read before Claude Code\'s, with its own paths and models', async () => {
        const dir = await files(join(base, 'both'), {
            '.claude-plugin/plugin.json': JSON.stringify({ name: 'both', description: 'per Claude Code' }),
            '.lumo-plugin/plugin.json': JSON.stringify({
                name: 'both',
                description: 'per lumo-cli',
                lumoCli: '0.1.0',
                skills: 'lumo/skills',
                agents: 'lumo/agents',
                agentModels: { research: { model: 'lumo-lite', reasoning: false } },
            }),
            ...skill('claude-only'),
            'lumo/skills/lumo-only/SKILL.md': '---\nname: lumo-only\ndescription: x.\n---\nx\n',
            'lumo/agents/research.md': '---\nname: research\ndescription: Fonti.\nmodel: opus\n---\nCerca.\n',
        });
        const p = (await readPlugin(dir, 't'))!;
        expect(p.manifest).toBe('lumo');
        expect(p.description).toBe('per lumo-cli');
        expect(pluginSkillsDir(p)).toBe(join(dir, 'lumo', 'skills'));
        const [agent] = await loadAgents([pluginAgentsDir(p)], p.name);
        expect(agent!.name).toBe('both:research');
        const table = { opus: { model: 'lumo-max' as const }, ...pluginAgentModels(p) } as Parameters<typeof routeModel>[1];
        expect(routeModel(agent, table, { model: 'lumo-max', reasoning: true })).toMatchObject({ model: 'lumo-lite', reasoning: false });
    });

    it('marks a plugin that needs a newer lumo-cli, and installing it fails', async () => {
        await files(join(base, 'future'), { '.lumo-plugin/plugin.json': JSON.stringify({ name: 'future', lumoCli: '99.0.0' }) });
        expect((await readPlugin(join(base, 'future'), 't'))!.problem).toMatch(/needs lumo-cli 99\.0\.0/);
        await expect(addPlugin('future', base)).rejects.toThrow(/needs lumo-cli/);
        expect(olderVersion('0.13.0', '0.14.0')).toBe(true);
        expect(olderVersion('0.13.1', '0.13.0')).toBe(false);
        expect(olderVersion('1.0.0', '1.0.0-beta')).toBe(false);
    });
});

describe('examples/plugin-esempio', () => {
    it('loads every part: skill, sub-agent with its model, command, hook, MCP server', async () => {
        const { HookRunner } = await import('../src/agent/hooks.js');
        const { McpHub, parseMcpConfig } = await import('../src/agent/mcp.js');
        const { loadSkills } = await import('../src/agent/skills.js');
        const { loadCommands } = await import('../src/agent/commands.js');
        const { pluginCommandsDir, pluginHooks, pluginMcpConfig } = await import('../src/agent/plugins.js');
        const p = (await readPlugin('examples/plugin-esempio', 't'))!;
        expect(p).toMatchObject({ name: 'esempio', manifest: 'lumo' });
        expect((await loadSkills([pluginSkillsDir(p)], p.name)).map((s) => s.handle)).toEqual(["esempio:riassunto"]);
        expect((await loadCommands([pluginCommandsDir(p)], p.name)).map((c) => c.name)).toEqual(['esempio:saluta']);
        const [agent] = await loadAgents([pluginAgentsDir(p)], p.name);
        expect(routeModel(agent, { ...pluginAgentModels(p) } as Parameters<typeof routeModel>[1], { model: 'lumo-max', reasoning: false })).toMatchObject({ model: 'lumo-lite', reasoning: true });
        const hooks = new HookRunner({ cwd: base, sessionId: 's' });
        hooks.add(await pluginHooks(p), 'plugin esempio', p.root);
        expect((await hooks.run('PreToolUse', { tool_name: 'Bash', tool_input: { command: 'rm -rf /' } }, 'Bash')).permissionReason).toMatch(/refusing/);
        expect((await hooks.run('PreToolUse', { tool_name: 'Bash', tool_input: { command: 'ls' } }, 'Bash')).permission).toBeUndefined();
        const hub = await McpHub.connect(parseMcpConfig((await pluginMcpConfig(p))!, { CLAUDE_PLUGIN_ROOT: p.root }), base);
        try {
            expect(hub.status).toMatchObject([{ name: 'plugin_esempio_orologio', ok: true }]);
            expect(hub.tools.map((t) => t.definition.function.name)).toEqual(['mcp__plugin_esempio_orologio__ora']);
        } finally {
            await hub.close();
        }
    });
});

describe('automatic update', () => {
    it('updates the clones once a day, says which plugins changed, and never stops on a repository it cannot reach', async () => {
        const r = await repo('auto', { '.claude-plugin/plugin.json': JSON.stringify({ name: 'auto', version: '1.0.0' }) });
        const { entry } = await addPlugin(`file://${r}`, base);
        const day0 = Date.now();
        // Nothing new upstream: checked, nothing changed.
        expect(await autoUpdatePlugins(day0)).toEqual({ updated: [], failed: [] });
        await files(r, { '.claude-plugin/plugin.json': JSON.stringify({ name: 'auto', version: '2.0.0' }) });
        git(r, 'commit', '-qam', 'two');
        // Within the day: no check at all.
        expect(await autoUpdatePlugins(day0 + 3600_000)).toBeUndefined();
        // The day after: updated.
        expect(await autoUpdatePlugins(day0 + 25 * 3600_000)).toEqual({ updated: ['auto'], failed: [] });
        expect((await readPlugin(entry.dir, 't'))!.version).toBe('2.0.0');
        // The source is gone: reported, not fatal, and the installed copy stays.
        await rm(r, { recursive: true, force: true });
        expect(await autoUpdatePlugins(day0 + 50 * 3600_000)).toEqual({ updated: [], failed: ['auto'] });
        expect((await readPlugin(entry.dir, 't'))!.version).toBe('2.0.0');
    });
});
