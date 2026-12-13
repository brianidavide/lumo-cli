#!/usr/bin/env node
/**
 * Regenerate src/proton-plugins/catalog.json from Proton's WebClients repository (GPL-3.0, like
 * lumo-cli): the plugins the Lumo apps offer under Customize → Discover, each with its skills.
 *
 *   node scripts/proton-plugins.mjs <path to a WebClients checkout>
 *
 * The catalog module is bundled with its UI imports stubbed (translations give the English text).
 */
import { execFileSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { build } from 'esbuild';

const web = resolve(process.argv[2] ?? '');
const skills = join(web, 'applications/lumo/src/app/features/skills');
const entry = join(skills, 'protonCatalog.ts');
const commit = execFileSync('git', ['-C', web, 'rev-parse', 'HEAD'], { encoding: 'utf8' }).trim();

const stubs = {
    name: 'stubs',
    setup(b) {
        b.onResolve({ filter: /^ttag$/ }, () => ({ path: 'ttag', namespace: 'stub' }));
        b.onResolve({ filter: /^@proton\/shared\/lib\/constants$/ }, () => ({ path: 'constants', namespace: 'stub' }));
        // Everything next to the catalog except protonPlugins/: helpers for the app's own storage.
        b.onResolve({ filter: /^\.\/(skillBundle|skillFiles|skillMarkdown|types)$/ }, (a) => ({ path: a.path, namespace: 'stub' }));
        b.onLoad({ filter: /.*/, namespace: 'stub' }, (a) => {
            if (a.path === 'ttag') return { contents: 'export const c = () => ({ t: (s, ...v) => String.raw({ raw: s }, ...v) });', loader: 'js' };
            if (a.path === 'constants') return { contents: "export const BRAND_NAME = 'Proton'; export const LUMO_SHORT_APP_NAME = 'Lumo';", loader: 'js' };
            return { contents: 'export const CONNECTORS_MARKDOWN_PATH = ""; export const README_PATH = ""; export const SKILL_MARKDOWN_PATH = ""; export const encodeText = (t) => t; export const getSkillFileMimeType = () => ""; export const buildSkillMarkdown = () => "";', loader: 'js' };
        });
    },
};

const out = join(process.env.TMPDIR ?? '/tmp', `proton-catalog-${process.pid}.mjs`);
await build({ entryPoints: [entry], bundle: true, format: 'esm', platform: 'node', outfile: out, plugins: [stubs], logLevel: 'error' });
const { getProtonPlugins } = await import(pathToFileURL(out).href);
const plugins = getProtonPlugins().map((p) => ({
    id: p.id,
    name: p.id.replace(/^proton-plugin-/, ''),
    version: p.version,
    title: p.getTitle(),
    description: p.getDescription(),
    example: p.getExample(),
    skills: p.skills.map((s) => ({ name: s.name, description: s.description, instructions: s.instructions })),
    connectors: p.connectors,
}));
const catalog = {
    source: 'https://github.com/ProtonMail/WebClients/tree/' + commit + '/applications/lumo/src/app/features/skills',
    commit,
    license: 'GPL-3.0-or-later (Proton AG), see the WebClients repository',
    plugins,
};
const target = resolve(import.meta.dirname, '..', 'src', 'proton-plugins', 'catalog.json');
writeFileSync(target, `${JSON.stringify(catalog, null, 2)}\n`);
console.log(`${plugins.length} plugins, ${plugins.reduce((n, p) => n + p.skills.length, 0)} skills → ${target}`);
