#!/usr/bin/env node
/**
 * The pages, drawings and PDF files each work delivers, as images in <work>/_render/ for the judges: the same for every agent.
 * For tasks without a check.mjs, which draws its own.   node bench/comportamento/disegna.mjs <series>
 */
import { existsSync, mkdirSync, readdirSync, readFileSync, realpathSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

import { CHROME, htmlToPdf, py, run } from './aiuti.mjs';

const root = resolve(process.argv[2]);
const pages = (pdf, to) => py(`import sys,json,pymupdf
d=pymupdf.open(sys.argv[1])
for i,p in enumerate(d):
    if i<8: p.get_pixmap(dpi=110).save(f"{sys.argv[2]}-{i+1:02d}.png")
print(json.dumps(d.page_count))`, [pdf, to]);
const shot = (url, to, w, h) => run(CHROME, ['--headless', '--disable-gpu', '--hide-scrollbars', '--allow-file-access-from-files', `--window-size=${w},${h}`, '--virtual-time-budget=4000', `--screenshot=${to}`, url]);

for (const name of readdirSync(root).filter((n) => /--\d+$/.test(n) && !n.startsWith('_')).sort()) {
    const dir = realpathSync(join(root, name));
    const files = readdirSync(dir, { recursive: true }).filter((f) => /\.(html|svg|pdf)$/i.test(f) && !/(^|\/)[_.]|node_modules/.test(f));
    if (!files.length) continue;
    const to = join(dir, '_render');
    rmSync(to, { recursive: true, force: true });
    mkdirSync(to);
    for (const f of files.slice(0, 6)) {
        const src = join(dir, f);
        const base = f.replace(/[/.]/g, '-');
        try {
            if (/\.pdf$/i.test(f)) pages(src, join(to, base));
            else if (/\.svg$/i.test(f)) {
                const html = join(tmpdir(), `disegna-${process.pid}.html`);
                writeFileSync(html, `<body style="margin:0;background:#fff"><img src="${pathToFileURL(src).href}" style="width:1600px;display:block">`);
                const box = /viewBox\s*=\s*["']\s*[-\d.]+[\s,]+[-\d.]+[\s,]+([\d.]+)[\s,]+([\d.]+)/.exec(readFileSync(src, 'utf8'));
                shot(pathToFileURL(html).href, join(to, `${base}.png`), 1600, box ? Math.ceil((1600 * box[2]) / box[1]) : 1200);
                rmSync(html);
            } else {
                shot(pathToFileURL(src).href, join(to, `${base}-schermo.png`), 1280, 2400);
                shot(pathToFileURL(src).href, join(to, `${base}-telefono.png`), 500, 2400);
                const pdf = htmlToPdf(dir, src, `${base}-stampa`);
                if (pdf) { pages(pdf, join(to, `${base}-stampa`)); rmSync(pdf); }
            }
        } catch (e) { console.log(`${name}: ${f}: ${String(e.message).slice(0, 200)}`); }
    }
    console.log(name, readdirSync(to).join(' ') || 'NESSUNA IMMAGINE');
}
