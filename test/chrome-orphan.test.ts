import { spawn } from 'node:child_process';
import { mkdtemp, readFile, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import { transform } from 'esbuild';
import { expect, it } from 'vitest';

import { findChrome } from '../src/agent/preview/chrome.js';

const alive = (pid: number) => {
    try {
        process.kill(pid, 0);
        return true;
    } catch {
        return false;
    }
};

it.skipIf(!findChrome() || process.platform === 'win32')('the browser quits when lumo-cli is killed in the middle of a preview', async () => {
    const dir = await mkdtemp(join(tmpdir(), 'lumo-orphan-'));
    const { code } = await transform(await readFile('src/agent/preview/chrome.ts', 'utf8'), { loader: 'ts', format: 'esm' });
    await writeFile(join(dir, 'chrome.mjs'), code);
    await writeFile(join(dir, 'run.mjs'), "import { Headless } from './chrome.mjs'; const h = await Headless.start(); await h.eval('1'); console.log(h.proc.pid); setInterval(() => {}, 1000);");
    const lumo = spawn(process.execPath, [join(dir, 'run.mjs')], { stdio: ['ignore', 'pipe', 'inherit'] });
    const browser = await new Promise<number>((ok, fail) => {
        lumo.stdout.once('data', (d) => ok(Number(String(d))));
        lumo.once('exit', () => fail(new Error('the browser did not start')));
    });
    expect(alive(browser)).toBe(true);
    lumo.removeAllListeners('exit');
    lumo.kill('SIGKILL');
    for (let i = 0; i < 100 && alive(browser); i++) await new Promise((r) => setTimeout(r, 100));
    const left = alive(browser);
    if (left) process.kill(browser);
    expect(left).toBe(false);
}, 60_000);
