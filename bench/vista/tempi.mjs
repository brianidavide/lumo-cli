#!/usr/bin/env node
/**
 * How long one look takes, on images from real runs (the vision test set asks narrow questions, so its
 * descriptions are short and say nothing about time). Run one process per variant of
 * LUMO_CLI_EYES at the same time: a slow network then hits all of them.
 *
 *   node bench/vista/tempi.mjs <cases.json> --variant split,short --build <dist dir> --out <file.json> [--reps 2] [--jobs 2]
 *   cases.json: [{"id": "...", "task": "the user's request", "images": ["/abs/a.png", …]}]
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const argv = process.argv.slice(2);
const arg = (n, d) => (argv.includes(`--${n}`) ? argv[argv.indexOf(`--${n}`) + 1] : d);
const build = resolve(arg('build', 'dist'));
const load = (f) => import(pathToFileURL(join(build, f)).href);
const { Agent, TOOL_IMAGES_PREFIX } = await load('agent/agent.js');
const { runCompletion } = await load('lumo/client.js');
const { LumoApi } = await load('auth/api.js');
const variant = arg('variant', '');
process.env.LUMO_CLI_EYES = variant;
const reps = Number(arg('reps', '2'));
const jobs = Number(arg('jobs', '2'));
const cases = JSON.parse(readFileSync(argv[0], 'utf8'));
const api = await LumoApi.fromStoredSession();
const out = [];

async function look(c, rep) {
    const agent = new Agent({ api: api, completer: runCompletion, cwd: process.cwd(), model: 'lumo-max', reasoning: true, mode: 'plan', webSearch: false, images: false, clientType: 'frontend' });
    const turn = { role: 'user', content: `${TOOL_IMAGES_PREFIX} preview]`, images: c.images.map((f, i) => ({ id: String(i), data: readFileSync(f).toString('base64') })) };
    agent.turns = [{ role: 'user', content: c.task }, turn];
    const started = Date.now();
    try {
        const seen = await agent.describeImages(turn);
        out.push({ case: c.id, images: c.images.length, variant: variant || 'oggi', rep, ms: Date.now() - started, chars: seen.length, seen });
    } catch (e) {
        out.push({ case: c.id, images: c.images.length, variant: variant || 'oggi', rep, ms: Date.now() - started, error: String(e?.message ?? e) });
    }
}

const queue = [];
for (let rep = 1; rep <= reps; rep++) for (const c of cases) queue.push([c, rep]);
await Promise.all(
    Array.from({ length: jobs }, async () => {
        while (queue.length) await look(...queue.shift());
    })
);
writeFileSync(resolve(arg('out', 'tempi.json')), JSON.stringify(out, null, 1));
const ok = out.filter((r) => !r.error).map((r) => r.ms / 1000).sort((a, b) => a - b);
console.log(`${(variant || 'oggi').padEnd(16)} mediana ${ok[Math.floor(ok.length / 2)]?.toFixed(1)}s  max ${ok.at(-1)?.toFixed(1)}s  falliti ${out.length - ok.length}`);
