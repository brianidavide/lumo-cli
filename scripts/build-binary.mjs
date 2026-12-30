#!/usr/bin/env node
/**
 * Standalone executable: one ESM bundle (esbuild), then a Node single executable application.
 *
 *   node scripts/build-binary.mjs            → dist-bin/lumo-cli (or lumo-cli.exe), for this OS and CPU
 *   node scripts/build-binary.mjs --bundle   → only dist-bin/lumo-cli.mjs
 *
 * Libraries that read data files next to their code (`readFileSync(new URL("./x", import.meta.url))`)
 * get the file inlined, since a single executable has no such folder.
 */
import { execFileSync } from 'node:child_process';
import { copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

import { build } from 'esbuild';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const out = join(root, 'dist-bin');
rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
const version = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8')).version;

const inlineAssets = {
    name: 'inline-assets',
    setup(b) {
        b.onLoad({ filter: /node_modules[\\/].*\.(m?js|cjs)$/ }, async (args) => {
            const src = readFileSync(args.path, 'utf8');
            if (!src.includes('import.meta.url')) return undefined;
            let changed = false;
            const code = src.replace(/readFileSync\d*\(\s*new URL\(\s*["'](\.\/[^"']+)["']\s*,\s*import\.meta\.url\s*\)\s*\)/g, (m, rel) => {
                const file = join(dirname(args.path), rel);
                if (!existsSync(file)) return m;
                changed = true;
                return `Buffer.from(${JSON.stringify(readFileSync(file).toString('base64'))}, "base64")`;
            });
            return changed ? { contents: code, loader: 'js' } : undefined;
        });
    },
};

// pdf.js is served as text to the headless browser that draws PDF pages (preview): carry its bytes.
const pdfjsAsset = {
    name: 'pdfjs-asset',
    setup(b) {
        b.onLoad({ filter: /preview[\\/]pdfjs-source\.ts$/ }, () => {
            const file = join(root, 'node_modules', 'unpdf', 'dist', 'pdfjs.mjs');
            return {
                contents: `export async function pdfjsSource() { return Buffer.from(${JSON.stringify(readFileSync(file).toString('base64'))}, "base64"); }`,
                loader: 'js',
            };
        });
    },
};

// The window's page (HTML, CSS, scripts, fonts): carry its bytes.
const pageAssets = {
    name: 'page-assets',
    setup(b) {
        b.onLoad({ filter: /gui[\\/]assets\.ts$/ }, (args) => {
            const page = join(root, 'src', 'gui', 'page');
            const files = Object.fromEntries(
                readdirSync(page, { recursive: true, withFileTypes: true })
                    .filter((f) => f.isFile())
                    .map((f) => join(f.parentPath, f.name))
                    .map((f) => [relative(page, f).split(sep).join('/'), readFileSync(f).toString('base64')])
            );
            const read = 'return readFile(new URL(`./page/${name}`, import.meta.url)).catch(() => undefined);';
            const src = readFileSync(args.path, 'utf8');
            if (!src.includes(read)) throw new Error('gui/assets.ts changed: update the page-assets plugin');
            return { contents: `const FILES: Record<string, string> = ${JSON.stringify(files)};\n${src.replace(read, () => "return Object.hasOwn(FILES, name) ? Buffer.from(FILES[name]!, 'base64') : undefined;")}`, loader: 'ts' };
        });
    },
};

const bundle = join(out, 'lumo-cli.mjs');
await build({
    entryPoints: [join(root, 'src/cli/main.ts')],
    bundle: true,
    platform: 'node',
    format: 'esm',
    target: 'node22',
    outfile: bundle,
    logLevel: 'error',
    plugins: [inlineAssets, pdfjsAsset, pageAssets],
    define: { 'process.env.LUMO_CLI_BUNDLED': '"1"' },
    banner: {
        js:
            "import { createRequire as __lumoRequire } from 'node:module';" +
            "import { fileURLToPath as __lumoPath } from 'node:url';" +
            "import { dirname as __lumoDir } from 'node:path';" +
            'const require = __lumoRequire(import.meta.url);' +
            'const __filename = __lumoPath(import.meta.url);' +
            'const __dirname = __lumoDir(__filename);',
    },
});
console.log(`bundle: ${bundle}`);
if (process.argv.includes('--bundle')) process.exit(0);

const exe = join(out, process.platform === 'win32' ? 'lumo-cli.exe' : 'lumo-cli');
const config = join(out, 'sea-config.json');
writeFileSync(config, JSON.stringify({ main: bundle, mainFormat: 'module', output: exe, disableExperimentalSEAWarning: true, useCodeCache: false }));
execFileSync(process.execPath, ['--build-sea', config], { stdio: 'inherit' });
if (process.platform === 'darwin') execFileSync('codesign', ['--sign', '-', exe], { stdio: 'inherit' });
console.log(`executable: ${exe} (lumo-cli ${version}, ${process.platform}-${process.arch})`);
copyFileSync(join(root, 'LICENSE'), join(out, 'LICENSE'));
