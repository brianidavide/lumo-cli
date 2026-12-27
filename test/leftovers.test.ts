import { spawn } from 'node:child_process';
import { join } from 'node:path';

import { afterEach, describe, expect, it } from 'vitest';

import { shellTool, stopAllCommands } from '../src/agent/tools/shell.js';

const alive = (pid: number) => {
    try {
        process.kill(pid, 0);
        return true;
    } catch {
        return false;
    }
};
const gone = async (pid: number) => {
    for (let i = 0; i < 40 && alive(pid); i++) await new Promise((r) => setTimeout(r, 50));
    return !alive(pid);
};

describe.skipIf(process.platform === 'win32')('what a command leaves running', () => {
    afterEach(stopAllCommands);

    it('goes on after the command and stops with lumo-cli', async () => {
        const result = await shellTool.run({ command: 'sleep 60 >/dev/null 2>&1 & echo "pid=$!"' }, { cwd: process.cwd() } as never);
        const pid = Number(/pid=(\d+)/.exec(result.content)![1]);
        expect(alive(pid)).toBe(true);
        stopAllCommands();
        expect(await gone(pid)).toBe(true);
    });
});

describe.skipIf(process.platform === 'win32')('a reader that closes the pipe', () => {
    it('ends lumo-cli without a stack trace', async () => {
        const child = spawn(process.execPath, ['--import', 'tsx', join('src', 'cli', 'main.ts'), '--help'], { stdio: ['ignore', 'pipe', 'pipe'] });
        let stderr = '';
        child.stderr.on('data', (d: Buffer) => (stderr += d.toString()));
        child.stdout.destroy();
        const code = await new Promise((resolve) => child.on('close', resolve));
        expect(stderr).toBe('');
        expect(code).toBe(0);
    }, 30_000);
});
