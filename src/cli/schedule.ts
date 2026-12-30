/**
 * Scheduled prompts (`lumo-cli schedule add "<cron>" -p "<prompt>"`), the CLI's take on the desktop
 * app's schedules: the system runs them (crontab on Linux and macOS, systemd user timers where there
 * is no crontab), so nothing has to stay open. Each run is `lumo-cli -p` with no terminal: nobody can
 * approve, so commands, network access and every always-confirmed action are refused; in `auto-edit`
 * Lumo can read and change files in the folder, in `plan` only read. Runs are saved as sessions
 * (named after the schedule) and appended to a log; a desktop notification is optional.
 */
import { execFile, execFileSync, spawn } from 'node:child_process';
import { appendFile, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { homedir } from 'node:os';
import { join } from 'node:path';
import { randomBytes } from 'node:crypto';

import { configDir } from '../config.js';

export interface Schedule {
    id: string;
    name: string;
    cron: string;
    prompt: string;
    cwd: string;
    mode: 'auto-edit' | 'plan';
    model?: string;
    notify: boolean;
    createdAt: string;
}

export type Backend = 'cron' | 'systemd';

const FIELD = /^(\*|\d+(-\d+)?)(\/\d+)?(,(\*|\d+(-\d+)?)(\/\d+)?)*$/;
const RANGES: [number, number][] = [
    [0, 59],
    [0, 23],
    [1, 31],
    [1, 12],
    [0, 7],
];
const ALIASES: Record<string, string> = { '@hourly': '0 * * * *', '@daily': '0 0 * * *', '@weekly': '0 0 * * 0', '@monthly': '0 0 1 * *' };

/** Five cron fields (minute hour day month weekday), numbers only, or @hourly/@daily/@weekly/@monthly. */
export function parseCron(expr: string): string {
    const e = ALIASES[expr.trim()] ?? expr.trim().replace(/\s+/g, ' ');
    const fields = e.split(' ');
    if (fields.length !== 5) throw new Error(`"${expr}": a schedule has 5 fields: minute hour day month weekday (e.g. "0 9 * * 1-5")`);
    fields.forEach((f, i) => {
        if (!FIELD.test(f)) throw new Error(`"${f}" is not a cron field (numbers, *, ranges a-b, lists a,b, steps */n)`);
        const [lo, hi] = RANGES[i]!;
        for (const n of f.match(/\d+/g) ?? []) {
            if (/\/\d+/.test(f) && f.endsWith(`/${n}`)) continue;
            if (Number(n) < lo || Number(n) > hi) throw new Error(`${n} is out of range ${lo}-${hi} in "${f}"`);
        }
    });
    return e;
}

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

/** The same times as a systemd OnCalendar value. */
export function cronToOnCalendar(expr: string): string {
    const [min, hour, dom, mon, dow] = parseCron(expr).split(' ') as [string, string, string, string, string];
    const part = (f: string, pad: boolean) =>
        f
            .split(',')
            .map((p) => {
                const [range, step] = p.split('/');
                const r = range === '*' ? (step ? '0' : '*') : range!.replace('-', '..');
                const v = pad && r !== '*' ? r.replace(/\d+/g, (n) => n.padStart(2, '0')) : r;
                return step ? `${v}/${step}` : v;
            })
            .join(',');
    const days =
        dow === '*'
            ? ''
            : `${dow
                  .split(',')
                  .map((p) => {
                      if (p.includes('/')) throw new Error('weekday steps (*/n) are not supported with systemd timers');
                      const [a, b] = p.split('-').map(Number);
                      return b === undefined ? DAYS[a!] : `${DAYS[a!]}..${DAYS[b]}`;
                  })
                  .join(',')} `;
    const dayPart = (f: string) => (f === '*' ? '*' : part(f, true));
    return `${days}*-${dayPart(mon)}-${dayPart(dom)} ${part(hour, true)}:${part(min, true)}:00`;
}

const storeFile = () => join(configDir(), 'schedules.json');
export const logFile = (id: string) => join(configDir(), 'schedules', `${id}.log`);

export async function loadSchedules(): Promise<Schedule[]> {
    try {
        return JSON.parse(await readFile(storeFile(), 'utf8')) as Schedule[];
    } catch {
        return [];
    }
}

async function saveSchedules(list: Schedule[]): Promise<void> {
    await mkdir(configDir(), { recursive: true, mode: 0o700 });
    await writeFile(storeFile(), `${JSON.stringify(list, null, 2)}\n`, { mode: 0o600 });
}

function has(cmd: string, args: string[]): boolean {
    try {
        execFileSync(cmd, args, { stdio: 'ignore', timeout: 5000 });
        return true;
    } catch (error) {
        // crontab -l exits 1 when the user has no crontab yet: the command is there.
        return cmd === 'crontab' && (error as { status?: number }).status === 1;
    }
}

export function detectBackend(platform = process.platform): Backend {
    if (platform === 'win32') throw new Error('schedules are not available on Windows yet (Task Scheduler support is planned)');
    if (has('crontab', ['-l'])) return 'cron';
    if (platform === 'linux' && has('systemctl', ['--user', 'show-environment'])) return 'systemd';
    throw new Error('no scheduler found: install cron (crontab) or use a systemd user session');
}

/** How to start this same lumo-cli: the executable, or node with this script. */
export async function selfCommand(): Promise<string[]> {
    try {
        const sea = (await import('node:sea')) as { isSea?: () => boolean };
        if (sea.isSea?.()) return [process.execPath];
    } catch {
        /* not a single executable */
    }
    return [process.execPath, process.argv[1]!];
}

const quote = (s: string) => (/^[\w./:@%+=-]+$/.test(s) ? s : `'${s.replace(/'/g, `'\\''`)}'`);
const BEGIN = '# lumo-cli schedules: begin (managed by lumo-cli schedule)';
const END = '# lumo-cli schedules: end';

/** The crontab with lumo-cli's block replaced by `list`. */
export function crontabWith(current: string, list: Schedule[], self: string[], env: Record<string, string>): string {
    const lines = current.split('\n');
    const out: string[] = [];
    let skipping = false;
    for (const l of lines) {
        if (l === BEGIN) skipping = true;
        else if (l === END) skipping = false;
        else if (!skipping) out.push(l);
    }
    while (out.length && out[out.length - 1] === '') out.pop();
    if (list.length) {
        const prefix = Object.entries(env)
            .map(([k, v]) => `${k}=${quote(v)} `)
            .join('');
        out.push(BEGIN, ...list.map((s) => `${s.cron} ${prefix}${[...self, 'schedule', 'run', s.id].map(quote).join(' ')} >/dev/null 2>&1`), END);
    }
    return `${out.join('\n')}\n`;
}

/** Environment a job needs to reach the keychain and the desktop (cron starts with almost none). */
function jobEnv(): Record<string, string> {
    const env: Record<string, string> = { PATH: process.env.PATH ?? '/usr/bin:/bin' };
    const uid = process.getuid?.();
    if (process.platform === 'linux' && uid !== undefined) {
        env.DBUS_SESSION_BUS_ADDRESS = process.env.DBUS_SESSION_BUS_ADDRESS ?? `unix:path=/run/user/${uid}/bus`;
        env.XDG_RUNTIME_DIR = process.env.XDG_RUNTIME_DIR ?? `/run/user/${uid}`;
    }
    if (process.env.LUMO_CLI_CONFIG_DIR) env.LUMO_CLI_CONFIG_DIR = process.env.LUMO_CLI_CONFIG_DIR;
    if (process.env.XDG_CONFIG_HOME) env.XDG_CONFIG_HOME = process.env.XDG_CONFIG_HOME;
    return env;
}

const unitDir = () => join(process.env.XDG_CONFIG_HOME ?? join(homedir(), '.config'), 'systemd', 'user');
const unitName = (id: string) => `lumo-cli-${id}`;

/** Make the system scheduler match the saved list. */
async function apply(list: Schedule[], backend: Backend, removed: string[] = []): Promise<void> {
    const self = await selfCommand();
    if (backend === 'cron') {
        let current = '';
        try {
            current = execFileSync('crontab', ['-l'], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] });
        } catch {
            /* no crontab yet */
        }
        const next = crontabWith(current, list, self, jobEnv());
        await new Promise<void>((resolve, reject) => {
            const p = spawn('crontab', ['-'], { stdio: ['pipe', 'ignore', 'pipe'] });
            let err = '';
            p.stderr.on('data', (d) => (err += d));
            p.on('close', (code) => (code === 0 ? resolve() : reject(new Error(`crontab: ${err.trim() || `exit ${code}`}`))));
            p.stdin.end(next);
        });
        return;
    }
    const dir = unitDir();
    await mkdir(dir, { recursive: true });
    for (const id of removed) {
        try {
            execFileSync('systemctl', ['--user', 'disable', '--now', `${unitName(id)}.timer`], { stdio: 'ignore' });
        } catch {
            /* already gone */
        }
        await rm(join(dir, `${unitName(id)}.timer`), { force: true });
        await rm(join(dir, `${unitName(id)}.service`), { force: true });
    }
    const env = jobEnv();
    for (const s of list) {
        await writeFile(
            join(dir, `${unitName(s.id)}.service`),
            `[Unit]\nDescription=lumo-cli schedule ${s.name}\n\n[Service]\nType=oneshot\n${Object.entries(env)
                .map(([k, v]) => `Environment=${quote(`${k}=${v}`)}`)
                .join('\n')}\nExecStart=${[...self, 'schedule', 'run', s.id].map(quote).join(' ')}\n`
        );
        await writeFile(
            join(dir, `${unitName(s.id)}.timer`),
            `[Unit]\nDescription=lumo-cli schedule ${s.name}\n\n[Timer]\nOnCalendar=${cronToOnCalendar(s.cron)}\nPersistent=false\n\n[Install]\nWantedBy=timers.target\n`
        );
    }
    execFileSync('systemctl', ['--user', 'daemon-reload'], { stdio: 'ignore' });
    for (const s of list) execFileSync('systemctl', ['--user', 'enable', '--now', `${unitName(s.id)}.timer`], { stdio: 'ignore' });
}

export async function addSchedule(input: Omit<Schedule, 'id' | 'createdAt'>, backend = detectBackend()): Promise<{ schedule: Schedule; backend: Backend }> {
    const schedule: Schedule = { ...input, cron: parseCron(input.cron), id: randomBytes(4).toString('hex'), createdAt: new Date().toISOString() };
    if (backend === 'systemd') cronToOnCalendar(schedule.cron); // fails early on what timers cannot express
    const list = [...(await loadSchedules()), schedule];
    await apply(list, backend);
    await saveSchedules(list);
    return { schedule, backend };
}

export async function removeSchedule(id: string, backend = detectBackend()): Promise<boolean> {
    const list = await loadSchedules();
    const kept = list.filter((s) => s.id !== id && s.name !== id);
    if (kept.length === list.length) return false;
    const removed = list.filter((s) => !kept.includes(s)).map((s) => s.id);
    await apply(kept, backend, removed);
    await saveSchedules(kept);
    return true;
}

export function notify(title: string, body: string): void {
    const text = body.replace(/\s+/g, ' ').slice(0, 200);
    if (process.platform === 'darwin') {
        execFile('osascript', ['-e', `display notification ${JSON.stringify(text)} with title ${JSON.stringify(title)}`], () => undefined);
    } else execFile('notify-send', ['-a', 'lumo-cli', title, text], () => undefined);
}

/** Run a schedule now (what the scheduler calls): `lumo-cli -p` in its folder, with no terminal. */
export async function runSchedule(id: string): Promise<number> {
    const s = (await loadSchedules()).find((x) => x.id === id || x.name === id);
    if (!s) throw new Error(`no schedule "${id}" (lumo-cli schedule list)`);
    const self = await selfCommand();
    const args = [...self.slice(1), '-p', s.prompt, '--cwd', s.cwd, '--mode', s.mode, '--name', `schedule: ${s.name}`, ...(s.model ? ['-m', s.model] : [])];
    await mkdir(join(configDir(), 'schedules'), { recursive: true, mode: 0o700 });
    const started = new Date();
    const { code, out } = await new Promise<{ code: number; out: string }>((resolve) => {
        const child = spawn(self[0]!, args, { cwd: s.cwd, stdio: ['ignore', 'pipe', 'pipe'], env: { ...process.env, LUMO_CLI_SCHEDULE: s.id, LUMO_CLI_NO_UPDATE_CHECK: '1' } });
        let out = '';
        child.stdout.on('data', (d) => (out += d));
        child.stderr.on('data', (d) => (out += d));
        child.on('close', (c) => resolve({ code: c ?? 1, out }));
        child.on('error', (e) => resolve({ code: 1, out: e.message }));
    });
    await appendFile(logFile(s.id), `=== ${started.toISOString()} (exit ${code})\n${out.trimEnd()}\n\n`, { mode: 0o600 });
    if (s.notify) notify(`lumo-cli: ${s.name}${code ? ' (failed)' : ''}`, out.trim().split('\n').filter(Boolean).pop() ?? '');
    return code;
}
