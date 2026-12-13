import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

import { beforeEach, describe, expect, it } from 'vitest';

import { discoverPlugins } from '../src/agent/plugins.js';
import { configDir } from '../src/config.js';
import { disableProtonPlugins, enabledProtonPlugins, enableProtonPlugins, PROTON_CATALOG, pluginFiles, protonPluginDirs } from '../src/proton-plugins/index.js';
import { tempConfigHome } from './helpers/mock-lumo.js';

beforeEach(async () => {
    await tempConfigHome();
});

describe('Proton plugins', () => {
    it('the catalog has the 15 plugins and their skills, with the source', () => {
        expect(PROTON_CATALOG.plugins).toHaveLength(15);
        expect(PROTON_CATALOG.plugins.reduce((n, p) => n + p.skills.length, 0)).toBe(68);
        expect(PROTON_CATALOG.source).toMatch(/^https:\/\/github.com\/ProtonMail\/WebClients\/tree\/[0-9a-f]{40}\//);
        for (const p of PROTON_CATALOG.plugins) for (const s of p.skills) expect(s.instructions.length).toBeGreaterThan(200);
    });

    it('off by default; enable writes a Claude Code plugin that loads; disable removes it', async () => {
        expect(await protonPluginDirs()).toEqual([]);
        await enableProtonPlugins(['privacy', 'proton-writing']);
        expect(await enabledProtonPlugins()).toEqual(['privacy', 'writing']);
        const dirs = await protonPluginDirs();
        const plugins = await discoverPlugins(dirs, '/', false);
        expect(plugins.map((p) => p.name).sort()).toEqual(['proton-privacy', 'proton-writing']);
        const skill = await readFile(join(configDir(), 'proton-plugins', 'privacy', 'skills', 'phishing-check', 'SKILL.md'), 'utf8');
        expect(skill).toMatch(/^---\nname: "phishing-check"\ndescription: ".+"\n---\n\n# /);
        expect(await readFile(join(dirs[0]!, 'NOTICE'), 'utf8')).toContain('GPL-3.0');
        expect(await disableProtonPlugins(['privacy'])).toEqual(['privacy']);
        expect(await enabledProtonPlugins()).toEqual(['writing']);
        await expect(enableProtonPlugins(['nope'])).rejects.toThrow(/no Proton plugin "nope"/);
    });

    it('descriptions with quotes stay valid frontmatter', () => {
        const files = pluginFiles({ ...PROTON_CATALOG.plugins[0]!, skills: [{ name: 'x', description: 'Use for "what\'s wrong?": yes', instructions: 'body' }] });
        expect(files['skills/x/SKILL.md']).toBe('---\nname: "x"\ndescription: "Use for \\"what\'s wrong?\\": yes"\n---\n\nbody\n');
    });
});
