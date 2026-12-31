#!/usr/bin/env node
/** Draws the application icons from the logo (needs rsvg-convert). Run it when the logo changes; the results are kept in the repository. */
import { execFileSync } from 'node:child_process';
import { copyFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const logo = join(root, 'src/gui/page/favicon.svg');
const out = join(root, 'src/gui/page/icon');
mkdirSync(out, { recursive: true });
const png = (n) => execFileSync('rsvg-convert', ['-w', String(n), '-h', String(n), logo]);

copyFileSync(logo, join(out, 'lumo-cli.svg'));

// Windows: a directory of PNG pictures (understood since Windows Vista).
const sizes = [16, 24, 32, 48, 64, 128, 256].map((n) => [n, png(n)]);
const head = Buffer.alloc(6 + 16 * sizes.length);
head.writeUInt16LE(1, 2);
head.writeUInt16LE(sizes.length, 4);
let at = head.length;
sizes.forEach(([n, data], i) => {
    const e = 6 + 16 * i;
    head[e] = head[e + 1] = n % 256;
    head.writeUInt16LE(1, e + 4);
    head.writeUInt16LE(32, e + 6);
    head.writeUInt32LE(data.length, e + 8);
    head.writeUInt32LE(at, e + 12);
    at += data.length;
});
writeFileSync(join(out, 'lumo-cli.ico'), Buffer.concat([head, ...sizes.map(([, d]) => d)]));

// macOS: named blocks, each a PNG.
const block = (name, data) => {
    const h = Buffer.alloc(8);
    h.write(name, 0, 'latin1');
    h.writeUInt32BE(data.length + 8, 4);
    return Buffer.concat([h, data]);
};
const blocks = [['ic11', 32], ['ic12', 64], ['ic07', 128], ['ic08', 256], ['ic09', 512], ['ic10', 1024]].map(([name, n]) => block(name, png(n)));
writeFileSync(join(out, 'lumo-cli.icns'), block('icns', Buffer.concat(blocks)));
