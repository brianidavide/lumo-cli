import { spawn } from 'node:child_process';

import { shortenOutput } from './compress.js';
import { num, str, type LocalTool } from './types.js';

const DEFAULT_TIMEOUT_MS = 2 * 60 * 1000;
const MAX_TIMEOUT_MS = 10 * 60 * 1000;
/** Output kept per background command (the oldest part is dropped beyond this). */
const MAX_BG_OUTPUT = 400_000;
const MAX_WAIT_S = 600;

/** Commands started with run_in_background: they keep running across steps, until they end or are killed. */
interface BackgroundJob {
    id: string;
    command: string;
    output: string;
    /** Characters of output already returned by shell_output. */
    read: number;
    dropped: number;
    code?: number | null;
    started: number;
    ended?: number;
    kill: () => void;
    done: Promise<void>;
}
const jobs = new Map<string, BackgroundJob>();
let nextJob = 1;

function shellCommand(command: string): [string, string[]] {
    return process.platform === 'win32'
        ? ['powershell.exe', ['-NoProfile', '-NonInteractive', '-Command', command]]
        : [process.env.SHELL?.endsWith('zsh') ? process.env.SHELL : 'bash', ['-o', 'pipefail', '-c', command]];
}

function killGroup(child: ReturnType<typeof spawn>): void {
    try {
        if (process.platform !== 'win32' && child.pid) process.kill(-child.pid, 'SIGTERM');
        else child.kill();
    } catch {
        /* already gone */
    }
}

/** Commands running in the foreground now (each in a process group of its own). */
const running = new Set<ReturnType<typeof spawn>>();

/** Commands that ended but left a process of their group running (`server &`, a script that opens a browser). */
const leftBehind = new Set<ReturnType<typeof spawn>>();

function noteLeftBehind(child: ReturnType<typeof spawn>): void {
    if (process.platform === 'win32' || !child.pid) return;
    try {
        process.kill(-child.pid, 0);
        leftBehind.add(child);
    } catch {
        /* the whole group is gone */
    }
}

/** Stop every command lumo-cli started that is still running, in the foreground or in the background, and what they left running. */
export function stopAllCommands(): void {
    for (const j of jobs.values()) if (j.ended === undefined) j.kill();
    for (const child of running) killGroup(child);
    for (const child of leftBehind) killGroup(child);
    leftBehind.clear();
}

/**
 * Commands do not outlive lumo-cli. They run in process groups of their own (so Ctrl+C reaches lumo-cli
 * only), which also means that closing the terminal does not reach them: stop them on exit, and on the
 * signals that end lumo-cli without an exit event (terminal closed, kill). SIGKILL cannot be caught.
 */
process.once('exit', stopAllCommands);
for (const [signal, code] of [['SIGHUP', 1], ['SIGTERM', 15]] as const) {
    process.once(signal, () => {
        stopAllCommands();
        process.exit(128 + code);
    });
}

function startBackground(command: string, cwd: string): BackgroundJob {
    const [cmd, argv] = shellCommand(command);
    const child = spawn(cmd, argv, {
        cwd,
        env: { ...process.env, CI: process.env.CI ?? '1', PAGER: 'cat', GIT_PAGER: 'cat' },
        stdio: ['ignore', 'pipe', 'pipe'],
        detached: process.platform !== 'win32',
        windowsHide: true, // from the icon there is no console: Windows would open one for each command
    });
    const job: BackgroundJob = { id: `bg-${nextJob++}`, command, output: '', read: 0, dropped: 0, started: Date.now(), kill: () => killGroup(child), done: Promise.resolve() };
    const add = (d: Buffer) => {
        job.output += d.toString();
        if (job.output.length > MAX_BG_OUTPUT) {
            const cut = job.output.length - MAX_BG_OUTPUT;
            job.output = job.output.slice(cut);
            job.dropped += cut;
            job.read = Math.max(0, job.read - cut);
        }
    };
    child.stdout?.on('data', add);
    child.stderr?.on('data', add);
    job.done = new Promise<void>((resolve) => {
        child.on('error', (err) => {
            add(Buffer.from(`Failed to start command: ${err.message}\n`));
            job.code = -1;
            job.ended = Date.now();
            resolve();
        });
        child.on('close', (code) => {
            job.code = code;
            job.ended = Date.now();
            noteLeftBehind(child);
            resolve();
        });
    });
    jobs.set(job.id, job);
    return job;
}

const seconds = (ms: number) => `${Math.round(ms / 1000)}s`;

function jobStatus(j: BackgroundJob): string {
    return j.ended === undefined ? `running for ${seconds(Date.now() - j.started)}` : `ended after ${seconds(j.ended - j.started)}, exit code ${j.code}`;
}

/** For tests and /status: the background commands of this process. */
export function backgroundJobs(): { id: string; command: string; running: boolean }[] {
    return [...jobs.values()].map((j) => ({ id: j.id, command: j.command, running: j.ended === undefined }));
}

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
                'Returns exit code, stdout and stderr. Do not start interactive programs. ' +
                'For anything long (builds, renders, test suites, downloads) or that keeps running (dev servers, watchers), set ' +
                'run_in_background: it returns an id at once and the command keeps running while you work; read its output and ' +
                'wait for it with shell_output, stop it with shell_kill. A foreground command is killed at its timeout.',
            parameters: {
                type: 'object',
                properties: {
                    command: { type: 'string', description: 'The command line to run' },
                    timeout_ms: { type: 'number', description: 'Foreground only: timeout in milliseconds (default 120000, max 600000)' },
                    run_in_background: { type: 'boolean', description: 'Start it and return at once with an id (no timeout)' },
                },
                required: ['command'],
            },
        },
    },
    describe: (a) => `$ ${String(a.command)}${a.run_in_background ? '  (background)' : ''}`,
    async run(args, ctx) {
        const command = str(args, 'command');
        if (args.run_in_background === true) {
            const job = startBackground(command, ctx.cwd);
            // A command that fails at once is reported now, not at the next check.
            await Promise.race([job.done, new Promise((r) => setTimeout(r, 300))]);
            if (job.ended !== undefined) return { content: `${job.id}: ${jobStatus(job)}\n${shortenOutput(job.output, 20_000)}`, isError: job.code !== 0 };
            return { content: `Started in the background as ${job.id}. Read its output and wait for it with shell_output {"id": "${job.id}"}; stop it with shell_kill.` };
        }
        const timeout = Math.min(num(args, 'timeout_ms') ?? DEFAULT_TIMEOUT_MS, MAX_TIMEOUT_MS);
        const isWin = process.platform === 'win32';
        const [cmd, argv] = isWin
            ? ['powershell.exe', ['-NoProfile', '-NonInteractive', '-Command', command]]
            : [process.env.SHELL?.endsWith('zsh') ? process.env.SHELL : 'bash', ['-o', 'pipefail', '-c', command]];

        const started = Date.now();
        return new Promise((resolve) => {
            const child = spawn(cmd, argv as string[], {
                cwd: ctx.cwd,
                env: { ...process.env, CI: process.env.CI ?? '1', PAGER: 'cat', GIT_PAGER: 'cat' },
                stdio: ['ignore', 'pipe', 'pipe'],
                detached: !isWin,
                windowsHide: true,
            });
            running.add(child);
            child.once('close', () => {
                running.delete(child);
                noteLeftBehind(child);
            });
            child.once('error', () => running.delete(child));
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
                const secs = ((Date.now() - started) / 1000).toFixed(1);
                // With pipefail, a reader like `head` that stops early makes the writer exit with SIGPIPE.
                const sigpipe = code === 141 ? ' (a later command in the pipe, such as head, stopped reading early: usually harmless)' : '';
                const parts = [`exit code: ${timedOut ? `killed after ${timeout} ms timeout` : `${code}${sigpipe}`} (${secs}s)`];
                if (stdout.trim()) parts.push(`stdout:\n${shortenOutput(stdout, 20_000)}`);
                if (stderr.trim()) parts.push(`stderr:\n${shortenOutput(stderr, 10_000)}`);
                resolve({ content: parts.join('\n'), isError: timedOut || (code !== 0 && code !== 141) });
            });
        });
    },
};

export const shellOutputTool: LocalTool = {
    readOnly: true,
    definition: {
        type: 'function',
        function: {
            name: 'shell_output',
            description:
                'Read the new output of a background command (run_shell_command with run_in_background) and whether it is still running. ' +
                'wait_seconds (up to 600) waits until it ends, or until that time passes, before answering: use it instead of checking repeatedly. ' +
                'Without id: list the background commands.',
            parameters: {
                type: 'object',
                properties: {
                    id: { type: 'string', description: 'The id given when it started, e.g. bg-1' },
                    wait_seconds: { type: 'number', description: 'Wait for the command to end, at most this long' },
                },
            },
        },
    },
    describe: (a) => (a.id ? `output of ${String(a.id)}${a.wait_seconds ? ` (wait up to ${String(a.wait_seconds)}s)` : ''}` : 'background commands'),
    async run(args, ctx) {
        const id = typeof args.id === 'string' ? args.id : '';
        if (!id) {
            const list = [...jobs.values()].map((j) => `${j.id}  ${jobStatus(j)}  $ ${j.command}`);
            return { content: list.length ? list.join('\n') : 'No background commands.' };
        }
        const job = jobs.get(id);
        if (!job) return { content: `No background command ${id} (shell_output without id lists them).`, isError: true };
        const wait = Math.min(Math.max(num(args, 'wait_seconds') ?? 0, 0), MAX_WAIT_S);
        if (wait && job.ended === undefined) {
            await new Promise<void>((resolve) => {
                const t = setTimeout(resolve, wait * 1000);
                const stop = () => (clearTimeout(t), resolve());
                void job.done.then(stop);
                ctx.signal?.addEventListener('abort', stop, { once: true });
            });
        }
        const fresh = job.output.slice(job.read);
        job.read = job.output.length;
        const head = `${job.id}: ${jobStatus(job)}${job.dropped ? ` (the first ${job.dropped} characters of output were dropped)` : ''}`;
        return { content: fresh ? `${head}\nnew output:\n${shortenOutput(fresh, 20_000)}` : `${head}\n(no new output)`, isError: job.ended !== undefined && job.code !== 0 };
    },
};

export const shellKillTool: LocalTool = {
    readOnly: true,
    definition: {
        type: 'function',
        function: {
            name: 'shell_kill',
            description: 'Stop a background command started with run_in_background (and the processes it started).',
            parameters: { type: 'object', properties: { id: { type: 'string' } }, required: ['id'] },
        },
    },
    describe: (a) => `stop ${String(a.id)}`,
    async run(args) {
        const job = jobs.get(str(args, 'id'));
        if (!job) return { content: `No background command ${String(args.id)}.`, isError: true };
        if (job.ended !== undefined) return { content: `${job.id} had already ${jobStatus(job)}.` };
        job.kill();
        await Promise.race([job.done, new Promise((r) => setTimeout(r, 3000))]);
        return { content: `${job.id} stopped (${jobStatus(job)}).` };
    },
};
