#!/usr/bin/env node
/**
 * Raw terminal output -> PNG. The bytes recorded by drive.py are replayed in xterm.js (a page with a dark
 * theme close to Konsole's Breeze: background #232627, text #fcfcfc, 14px monospace) and photographed with
 * headless Chromium (no window on any screen). Pictures made:
 *   <prefix>-<moment>.png   the visible screen at each marked moment (rows x cols, like a real window)
 *   <prefix>-tutto.png      the whole transcript: same width, as tall as the output, so nothing that
 *                           scrolled away is lost
 *
 *   node render.mjs --raw raw.json --prefix /path/scenario-80 [--tools DIR]
 *
 * xterm.js and playwright-core are NOT dependencies of the project: they are looked up in --tools
 * (default $SHOTS_TOOLS, a folder where `npm install @xterm/xterm playwright-core` was run).
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { homedir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

const arg = (name, fallback) => {
    const i = process.argv.indexOf(`--${name}`);
    return i > 0 ? process.argv[i + 1] : fallback;
};
const rawFile = arg('raw');
const prefix = arg('prefix');
const tools = arg('tools', process.env.SHOTS_TOOLS);
if (!rawFile || !prefix || !tools) {
    process.stderr.write('usage: render.mjs --raw raw.json --prefix path/scenario-80 --tools DIR   (or SHOTS_TOOLS)\n');
    process.exit(2);
}
const require = createRequire(join(tools, 'package.json'));
const { chromium } = require('playwright-core');
const xtermJs = require.resolve('@xterm/xterm/lib/xterm.js');
const xtermCss = require.resolve('@xterm/xterm/css/xterm.css');

const raw = JSON.parse(readFileSync(rawFile, 'utf8'));
const bytes = Buffer.concat(raw.events.map(([, b64]) => Buffer.from(b64, 'base64')));

// Konsole "Breeze" palette.
const THEME = {
    background: '#232627',
    foreground: '#fcfcfc',
    cursor: '#fcfcfc',
    cursorAccent: '#232627',
    selectionBackground: '#3a4044',
    black: '#232627',
    red: '#ed1515',
    green: '#11d116',
    yellow: '#f67400',
    blue: '#1d99f3',
    magenta: '#9b59b6',
    cyan: '#1abc9c',
    white: '#fcfcfc',
    brightBlack: '#7f8c8d',
    brightRed: '#c0392b',
    brightGreen: '#1cdc9a',
    brightYellow: '#fdbc4b',
    brightBlue: '#3daee9',
    brightMagenta: '#8e44ad',
    brightCyan: '#16a085',
    brightWhite: '#ffffff',
};

const html = `<!doctype html><meta charset="utf-8">
<link rel="stylesheet" href="${pathToFileURL(xtermCss).href}">
<style>
  html, body { margin: 0; background: #1b1e20; }
  #win { display: inline-block; background: #232627; }
  #bar { height: 26px; line-height: 26px; padding: 0 12px; font: 13px "Noto Sans", "DejaVu Sans", sans-serif; color: #eff0f1; background: #31363b; white-space: nowrap; overflow: hidden; }
  #term { padding: 4px 6px; }
  .xterm .xterm-rows { font-variant-ligatures: none; }
</style>
<div id="win"><div id="bar"></div><div id="term"></div></div>
<script src="${pathToFileURL(xtermJs).href}"></script>
<script>
  const FONT = '"DejaVu Sans Mono", "Liberation Mono", "Noto Sans Mono", monospace';
  async function draw(base64, cols, rows, theme, title) {
    document.getElementById('term').innerHTML = '';
    const term = new Terminal({ cols, rows, fontFamily: FONT, fontSize: 14, lineHeight: 1.2, theme, scrollback: 0, cursorBlink: false, allowProposedApi: true });
    let shownTitle = title;
    term.onTitleChange((t) => { shownTitle = t; });
    term.open(document.getElementById('term'));
    term.focus();
    const bin = atob(base64);
    const data = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) data[i] = bin.charCodeAt(i);
    await new Promise((r) => term.write(data, r));
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
    document.getElementById('bar').textContent = shownTitle || 'Konsole';
    const used = (() => {
      const b = term.buffer.active;
      let last = b.cursorY + b.baseY;
      for (let y = b.length - 1; y > last; y--) { if (b.getLine(y).translateToString(true).trim()) { last = y; break; } }
      return last + 1;
    })();
    const el = document.getElementById('win');
    const r = el.getBoundingClientRect();
    const rowH = document.querySelector('.xterm-rows').getBoundingClientRect().height / rows;
    // The text on the screen, one string per logical line (rows the terminal wrapped are joined).
    const text = [];
    const buf = term.buffer.active;
    for (let y = 0; y < used; y++) {
      const line = buf.getLine(y);
      const t = line.translateToString(!buf.getLine(y + 1)?.isWrapped);
      if (line.isWrapped && text.length) text[text.length - 1] += t; else text.push(t);
    }
    // How each logical line is painted: the palette colours of its characters, and whether any is dim.
    const cells = [];
    for (let y = 0; y < used; y++) {
      const line = buf.getLine(y);
      const fg = new Set();
      let dim = false;
      for (let x = 0; x < cols; x++) {
        const cell = line.getCell(x);
        if (!cell || !cell.getChars().trim()) continue;
        fg.add(cell.isFgPalette() ? cell.getFgColor() : cell.isFgRGB() ? 'rgb' : 'default');
        if (cell.isDim()) dim = true;
      }
      if (line.isWrapped && cells.length) {
        const last = cells[cells.length - 1];
        fg.forEach((f) => last.fg.add(f));
        last.dim = last.dim || dim;
      } else cells.push({ fg, dim });
    }
    return { w: Math.ceil(r.width), h: Math.ceil(r.height), used, rowH, text, cells: cells.map((c) => ({ fg: [...c.fg], dim: c.dim })) };
  }
  window.draw = draw;
</script>`;

const exe = process.env.SHOTS_CHROMIUM ?? join(homedir(), '.cache/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-linux64/chrome-headless-shell');
const browser = await chromium.launch({ headless: true, executablePath: exe });
const page = await browser.newPage({ viewport: { width: 1600, height: 900 }, deviceScaleFactor: 1 });
// A file page (not setContent): the script and the stylesheet are file:// URLs.
const pageFile = join(tools, `page-${prefix.split('/').pop()}.html`);
writeFileSync(pageFile, html);
await page.goto(pathToFileURL(pageFile).href, { waitUntil: 'load' });
await page.evaluate(() => document.fonts.ready);

const made = [];
async function shot(file, buf, cols, rows, spare = 0) {
    const info = await page.evaluate(([b, c, r, t]) => window.draw(b, c, r, t, ''), [buf.toString('base64'), cols, rows + spare, THEME]);
    await page.setViewportSize({ width: Math.max(info.w + 20, 400), height: Math.min(Math.max(info.h + 20, 300), 16000) });
    const box = await page.locator('#win').boundingBox();
    // Spare rows below keep a cursor that moves down from scrolling the picture; they are cropped away.
    await page.screenshot({ path: file, clip: { x: box.x, y: box.y, width: box.width, height: box.height - spare * info.rowH } });
    made.push(file);
    return info;
}

// Moments: the screen as it was.
for (const snap of raw.snaps) {
    await shot(`${prefix}-${snap.name}.png`, bytes.subarray(0, snap.bytes), raw.cols, raw.rows);
}

// The whole transcript: first find how many rows the output uses, then draw it in a terminal that tall.
const probe = await page.evaluate(([b, c, t]) => window.draw(b, c, 4000, t, ''), [bytes.toString('base64'), raw.cols, THEME]);
const tall = await shot(`${prefix}-tutto.png`, bytes, raw.cols, Math.min(probe.used, 900), 4);
// The same transcript as text, for the checks (check.mjs).
writeFileSync(`${prefix}-tutto.txt`, `${tall.text.join('\n')}\n`);
writeFileSync(`${prefix}-tutto.cells.json`, JSON.stringify(tall.cells));
writeFileSync(`${prefix}.json`, JSON.stringify({ cols: raw.cols, rows: raw.rows, snaps: raw.snaps, lines: probe.used, files: made }, null, 1));
await browser.close();
process.stdout.write(`${made.join('\n')}\n(${probe.used} lines in the whole transcript)\n`);
