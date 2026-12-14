import { mkdir, mkdtemp, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

import { afterEach, beforeEach, describe, expect, it } from 'vitest';

import { HookRunner } from '../src/agent/hooks.js';
import { McpHub, parseMcpConfig } from '../src/agent/mcp.js';
import { claudeCodePlugins, discoverPlugins, dormantPluginsNote, pluginAgentsDir, pluginHooks, pluginMcpConfig, pluginSkillsDir } from '../src/agent/plugins.js';
import { loadSkills } from '../src/agent/skills.js';
import { loadAgents } from '../src/agent/subagents.js';
import { tempConfigHome } from './helpers/mock-lumo.js';

let base: string;
let plug: string;
const echoServer = resolve('test/fixtures/mcp-echo-server.mjs');
const savedClaude = process.env.CLAUDE_CONFIG_DIR;

beforeEach(async () => {
    await tempConfigHome();
    base = await mkdtemp(join(tmpdir(), 'lumo-plug-'));
    // A marketplace checkout: the plugin lives in plugin/.
    plug = join(base, 'market', 'plugin');
    await mkdir(join(plug, '.claude-plugin'), { recursive: true });
    await writeFile(join(plug, '.claude-plugin', 'plugin.json'), JSON.stringify({ name: 'kit', version: '1.2.3' }));
    await mkdir(join(plug, 'skills', 'saluta'), { recursive: true });
    await writeFile(join(plug, 'skills', 'saluta', 'SKILL.md'), '---\nname: saluta\ndescription: Saluta.\n---\nDi ciao.\n');
    await mkdir(join(plug, 'agents'), { recursive: true });
    await writeFile(join(plug, 'agents', 'research.md'), '---\nname: research\ndescription: Fonti.\nmodel: haiku\n---\nCerca.\n');
    await mkdir(join(plug, 'hooks'), { recursive: true });
    await writeFile(
        join(plug, 'hooks', 'hooks.json'),
        JSON.stringify({ hooks: { SessionStart: [{ hooks: [{ type: 'command', command: 'echo "root=${CLAUDE_PLUGIN_ROOT}"' }] }] } })
    );
    await writeFile(join(plug, '.mcp.json'), JSON.stringify({ mcpServers: { echo: { command: 'node', args: [echoServer], env: { X: '${CLAUDE_PLUGIN_ROOT}/x' } } } }));
});
afterEach(() => {
    if (savedClaude === undefined) delete process.env.CLAUDE_CONFIG_DIR;
    else process.env.CLAUDE_CONFIG_DIR = savedClaude;
});

describe('Claude Code plugins', () => {
    it('finds a plugin from a marketplace checkout and namespaces its skills and agents', async () => {
        const [p] = await discoverPlugins([join(base, 'market')], base, false);
        expect(p).toMatchObject({ name: 'kit', version: '1.2.3', root: plug });
        expect((await loadSkills([pluginSkillsDir(p!)], p!.name)).map((s) => s.handle)).toEqual(['kit:saluta']);
        expect((await loadAgents([pluginAgentsDir(p!)], p!.name)).map((a) => a.name)).toEqual(['kit:research']);
    });

    it('renames MCP servers as Claude Code does and runs them with CLAUDE_PLUGIN_ROOT', async () => {
        const [p] = await discoverPlugins([plug], base, false);
        const cfg = parseMcpConfig((await pluginMcpConfig(p!))!, { CLAUDE_PLUGIN_ROOT: p!.root });
        expect(Object.keys(cfg)).toEqual(['plugin_kit_echo']);
        expect((cfg.plugin_kit_echo as { env: Record<string, string> }).env).toMatchObject({ X: `${plug}/x`, CLAUDE_PLUGIN_ROOT: plug });
        const hub = await McpHub.connect(cfg, base);
        try {
            expect(hub.tools.map((t) => t.definition.function.name)).toContain('mcp__plugin_kit_echo__echo');
        } finally {
            await hub.close();
        }
    });

    it('runs plugin hooks with CLAUDE_PLUGIN_ROOT', async () => {
        const [p] = await discoverPlugins([plug], base, false);
        const h = new HookRunner({ cwd: base, sessionId: 's' });
        h.add(await pluginHooks(p!), 'plugin kit', p!.root);
        expect((await h.run('SessionStart', { source: 'startup' })).context).toEqual([`root=${plug}`]);
    });

    it('reads the plugins installed and enabled in Claude Code', async () => {
        const home = join(base, 'claude');
        process.env.CLAUDE_CONFIG_DIR = home;
        await mkdir(join(home, 'plugins'), { recursive: true });
        await writeFile(
            join(home, 'plugins', 'installed_plugins.json'),
            JSON.stringify({ version: 2, plugins: { 'kit@m': [{ installPath: plug }], 'off@m': [{ installPath: join(base, 'nope') }] } })
        );
        await writeFile(join(home, 'settings.json'), JSON.stringify({ enabledPlugins: { 'kit@m': true, 'off@m': false } }));
        const found = await claudeCodePlugins();
        expect(found.map((p) => p.name)).toEqual(['kit']);
        expect(found[0]!.source).toBe('Claude Code (kit@m)');
        // A --plugin-dir copy wins over the installed one.
        const other = join(base, 'dev-kit');
        await mkdir(join(other, '.claude-plugin'), { recursive: true });
        await writeFile(join(other, '.claude-plugin', 'plugin.json'), JSON.stringify({ name: 'kit' }));
        expect((await discoverPlugins([other], base, true)).map((p) => p.root)).toEqual([other]);
    });
    it('tells Lumo which Claude Code plugins are installed but not loaded, and how to load them', async () => {
        const home = join(base, 'claude');
        process.env.CLAUDE_CONFIG_DIR = home;
        await mkdir(join(home, 'plugins'), { recursive: true });
        await writeFile(join(home, 'plugins', 'installed_plugins.json'), JSON.stringify({ version: 2, plugins: { 'kit@m': [{ installPath: plug }] } }));
        const note = await dormantPluginsNote([], false);
        expect(note).toContain('kit');
        expect(note).toContain('--claude-plugins');
        expect(note).toContain('MCP servers: echo');
        // Loaded (with --claude-plugins, or the same plugin from --plugin-dir): nothing to say.
        expect(await dormantPluginsNote([], true)).toBe('');
        expect(await dormantPluginsNote(await claudeCodePlugins(), false)).toBe('');
    });
});
