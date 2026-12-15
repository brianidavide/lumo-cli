import { spawn, type ChildProcess } from 'node:child_process';
import { execFileSync } from 'node:child_process';
import { mkdir, mkdtemp, readdir, readFile, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import { afterAll, beforeEach, describe, expect, it } from 'vitest';

import { loadSession, progressSaver, saveTurns, setEphemeral, withProgressSaves } from '../src/agent/sessions.js';
import { sessionsDir } from '../src/config.js';
import type { Turn } from '../src/lumo/types.js';
import { tempConfigHome } from './helpers/mock-lumo.js';

let home: string;
let cwd: string;

beforeEach(async () => {
    home = await tempConfigHome();
    cwd = await mkdtemp(join(tmpdir(), 'lumo-save-'));
    setEphemeral(false);
});

const children = new Set<ChildProcess>();
const child = join(process.cwd(), 'test', 'fixtures', 'session-crash-child.ts');
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

function start(mode: string, id: string) {
    // One process, not the tsx wrapper (which starts node as a second process that SIGKILL would leave
    // running), in a group of its own so that the kill also reaches the shell commands it started.
    const p = spawn(process.execPath, ['--import', 'tsx', child, mode, id, cwd], {
        env: { ...process.env, XDG_CONFIG_HOME: home },
        stdio: ['pipe', 'pipe', 'pipe'],
        detached: true,
    });
    children.add(p);
    p.on('exit', () => children.delete(p));
    return p;
}

/** SIGKILL to the child and everything it started. */
function killAll(p: ChildProcess): void {
    try {
        process.kill(-p.pid!, 'SIGKILL');
    } catch {
        killAll(p);
    }
}

// Whatever happens in a test, no child is left running.
afterAll(() => children.forEach(killAll));

async function until(check: () => Promise<boolean>, ms = 20_000): Promise<void> {
    const end = Date.now() + ms;
    while (Date.now() < end) {
        if (await check()) return;
        await sleep(50);
    }
    throw new Error('timed out');
}

describe('saving a session while a request runs', () => {
    it('keeps the prompt and the finished steps when the process is killed mid-request', async () => {
        const p = start('request', 'crash-1');
        const exited = new Promise((r) => p.on('exit', r));
        try {
            // The second step (sleep 600) never ends: wait until the first one is on disk.
            await until(async () => Boolean((await loadSession('crash-1'))?.turns.some((t) => t.content.includes('primo-passo-fatto'))));
        } finally {
            killAll(p);
            await exited;
        }
        const s = (await loadSession('crash-1'))!;
        expect(s.cwd).toBe(cwd);
        expect(s.turns[0]).toEqual({ role: 'user', content: 'un compito lungo' });
        expect(s.turns.map((t) => t.role).slice(0, 3)).toEqual(['user', 'tool_call', 'tool_result']);
        expect(JSON.parse(s.turns[1]!.content)).toMatchObject({ id: 'c1', name: 'run_shell_command' });
    }, 30_000);

    it('never leaves half a file when the process is killed while writing', async () => {
        for (let round = 0; round < 4; round++) {
            const p = start('write', 'crash-2');
            const exited = new Promise((r) => p.on('exit', r));
            await new Promise<void>((r) => p.stdout.once('data', () => r()));
            await sleep(150 + Math.random() * 400);
            killAll(p);
            await exited;
            const raw = await readFile(join(sessionsDir(), 'crash-2.json'), 'utf8');
            const s = JSON.parse(raw) as { turns: Turn[] };
            expect(s.turns).toHaveLength(400);
            expect(s.turns[0]!.content).toMatch(/^giro \d+$/);
        }
    }, 60_000);

    it('saves after the prompt and after each step, not only at the end', async () => {
        const turns: Turn[] = [];
        const fake = { onProgress: undefined as (() => void) | undefined };
        const seen: number[] = [];
        await withProgressSaves(
            fake,
            async () => {
                await saveTurns('steps', cwd, turns);
                seen.push((await loadSession('steps'))!.turns.length);
            },
            async () => {
                turns.push({ role: 'user', content: 'fai' });
                fake.onProgress?.();
                await sleep(20);
                turns.push({ role: 'tool_call', content: '{}' }, { role: 'tool_result', content: 'ok' }, { role: 'assistant', content: '' });
                fake.onProgress?.();
                await sleep(20);
            },
            undefined,
            0
        );
        expect(seen).toEqual([1, 4]);
        expect(fake.onProgress).toBeUndefined();
    });

    it('saves what was done when the request fails, then passes the error on', async () => {
        const turns: Turn[] = [];
        const fake = { onProgress: undefined as (() => void) | undefined };
        const run = withProgressSaves(
            fake,
            () => saveTurns('fails', cwd, turns),
            async () => {
                turns.push({ role: 'user', content: 'fai' }, { role: 'tool_call', content: '{}' }, { role: 'tool_result', content: 'ok' });
                throw new Error('rete caduta');
            }
        );
        await expect(run).rejects.toThrow('rete caduta');
        expect((await loadSession('fails'))!.turns).toHaveLength(3);
    });

    it('rewrites a large session at most once per gap, and the last change is saved', async () => {
        let saves = 0;
        const saver = progressSaver(async () => void saves++, 100);
        for (let i = 0; i < 50; i++) saver.poke();
        await sleep(1);
        expect(saves).toBe(1); // the first poke saves at once, the rest wait
        await sleep(160);
        expect(saves).toBe(2); // one save for all the pokes in between
        saver.poke();
        await saver.settle(); // the waiting save is dropped: the caller's final save follows
        expect(saves).toBe(2);
    });

    it('writes the saves in the order they were asked for and keeps the title', async () => {
        await saveTurns('order', cwd, [{ role: 'user', content: 'a' }], 'Il titolo');
        await Promise.all([1, 2, 3, 4, 5].map((n) => saveTurns('order', cwd, Array.from({ length: n }, () => ({ role: 'user' as const, content: 'a' })))));
        const s = (await loadSession('order'))!;
        expect(s.turns).toHaveLength(5);
        expect(s.title).toBe('Il titolo');
        expect((await readdir(sessionsDir())).filter((n) => n.endsWith('.tmp'))).toEqual([]);
    });

    it('keeps a title written by an earlier run of lumo-cli', async () => {
        await mkdir(sessionsDir(), { recursive: true });
        await writeFile(join(sessionsDir(), 'old.json'), JSON.stringify({ id: 'old', cwd, updatedAt: '', title: 'Vecchio', turns: [] }));
        await saveTurns('old', cwd, [{ role: 'user', content: 'x' }]);
        expect((await loadSession('old'))!.title).toBe('Vecchio');
    });

    it('writes nothing with --no-save', async () => {
        setEphemeral(true);
        const fake = { onProgress: undefined as (() => void) | undefined };
        await withProgressSaves(fake, () => saveTurns('none', cwd, [{ role: 'user', content: 'x' }]), async () => fake.onProgress?.(), undefined, 0);
        setEphemeral(false);
        expect(await loadSession('none')).toBeNull();
    });
});

describe('commands started by lumo-cli', () => {
    /** The processes still running `sleep <marker>`. */
    const left = (marker: string) => {
        try {
            return execFileSync('pgrep', ['-f', `^sleep ${marker}$`], { encoding: 'utf8' }).trim().split('\n').filter(Boolean);
        } catch {
            return [];
        }
    };

    for (const signal of ['SIGTERM', 'SIGHUP'] as const) {
        it(`do not outlive it when it ends on ${signal} (kill, terminal closed)`, async () => {
            const marker = `${300 + Math.floor(Math.random() * 600)}.${process.pid % 1000}${signal.length}`;
            const p = start('commands', marker);
            const exited = new Promise<number | null>((r) => p.on('exit', (code, sig) => r(code ?? (sig ? 128 : null))));
            try {
                await until(async () => left(marker).length === 2); // one in the background, one in the foreground
                p.kill(signal);
                await exited;
                await until(async () => left(marker).length === 0, 5000);
            } finally {
                for (const pid of left(marker)) process.kill(Number(pid), 'SIGKILL');
            }
            expect(left(marker)).toEqual([]);
        }, 30_000);
    }
});
