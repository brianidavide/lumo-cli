import { spawn } from 'node:child_process';

import { num, str, truncate, type LocalTool } from './types.js';

const DEFAULT_TIMEOUT_MS = 2 * 60 * 1000;
const MAX_TIMEOUT_MS = 10 * 60 * 1000;

export const shellTool: LocalTool = {
    readOnly: false,
    exec: true,
    definition: {
        type: 'function',
        function: {
            name: 'run_shell_command',
            description:
                'Run a shell command on the local machine in the working directory (bash on Linux/macOS, PowerShell on Windows). ' +
                'Use it to install dependencies, run builds and tests, use git, and so on. ' +
                'Returns exit code, stdout and stderr. Do not start interactive programs or servers that never exit.',
            parameters: {
                type: 'object',
                properties: {
                    command: { type: 'string', description: 'The command line to run' },
                    timeout_ms: { type: 'number', description: 'Timeout in milliseconds (default 120000, max 600000)' },
                },
                required: ['command'],
            },
        },
    },
    describe: (a) => `$ ${String(a.command)}`,
    async run(args, ctx) {
        const command = str(args, 'command');
        const timeout = Math.min(num(args, 'timeout_ms') ?? DEFAULT_TIMEOUT_MS, MAX_TIMEOUT_MS);
        const isWin = process.platform === 'win32';
        const [cmd, argv] = isWin
            ? ['powershell.exe', ['-NoProfile', '-NonInteractive', '-Command', command]]
            : [process.env.SHELL?.endsWith('zsh') ? process.env.SHELL : 'bash', ['-c', command]];

        return new Promise((resolve) => {
            const child = spawn(cmd, argv as string[], {
                cwd: ctx.cwd,
                env: { ...process.env, CI: process.env.CI ?? '1', PAGER: 'cat', GIT_PAGER: 'cat' },
                stdio: ['ignore', 'pipe', 'pipe'],
                detached: !isWin,
            });
            let stdout = '';
            let stderr = '';
            let timedOut = false;
            const kill = () => {
                try {
                    if (!isWin && child.pid) process.kill(-child.pid, 'SIGTERM');
                    else child.kill();
                } catch {
                    /* already gone */
                }
            };
            const timer = setTimeout(() => {
                timedOut = true;
                kill();
            }, timeout);
            ctx.signal?.addEventListener('abort', kill, { once: true });
            child.stdout.on('data', (d: Buffer) => (stdout += d.toString()));
            child.stderr.on('data', (d: Buffer) => (stderr += d.toString()));
            child.on('error', (err) => {
                clearTimeout(timer);
                resolve({ content: `Failed to start command: ${err.message}`, isError: true });
            });
            child.on('close', (code) => {
                clearTimeout(timer);
                const parts = [`exit code: ${timedOut ? `killed after ${timeout} ms timeout` : code}`];
                if (stdout.trim()) parts.push(`stdout:\n${truncate(stdout, 20_000)}`);
                if (stderr.trim()) parts.push(`stderr:\n${truncate(stderr, 10_000)}`);
                resolve({ content: parts.join('\n'), isError: timedOut || code !== 0 });
            });
        });
    },
};
