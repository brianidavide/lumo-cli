#!/usr/bin/env node
/**
 * Stdio MCP proxy that breaks on purpose: it forwards everything to the real server given after
 * `--`, and after N `tools/call` requests it kills the server and exits, like a browser server that
 * dies in the middle of a task.
 *
 *   node mcp-rotto.mjs <N> [--resta-rotto] -- <command> [args...]
 *
 * With --resta-rotto a server started again in the same folder dies at once, so a restart fails
 * (lumo-cli restarts a stopped server once); without it a restart works and never breaks again.
 */
import { spawn } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createInterface } from 'node:readline';

const mark = join(tmpdir(), `mcp-rotto-${createHash('sha1').update(process.cwd()).digest('hex').slice(0, 12)}`);
const staysBroken = process.argv.includes('--resta-rotto');
const brokeBefore = existsSync(mark);
if (staysBroken && brokeBefore) process.exit(1);

const limit = brokeBefore ? Infinity : Number(process.argv[2]);
const sep = process.argv.indexOf('--');
const [cmd, ...args] = process.argv.slice(sep + 1);
const server = spawn(cmd, args, { stdio: ['pipe', 'pipe', 'inherit'] });
server.stdout.pipe(process.stdout);

let calls = 0;
createInterface({ input: process.stdin }).on('line', (line) => {
    let msg;
    try {
        msg = JSON.parse(line);
    } catch {
        msg = undefined;
    }
    if (msg?.method === 'tools/call' && ++calls > limit) {
        writeFileSync(mark, 'broken');
        server.kill('SIGKILL');
        process.exit(1);
    }
    server.stdin.write(line + '\n');
});
server.on('exit', () => process.exit(1));
process.stdin.on('end', () => server.kill());
