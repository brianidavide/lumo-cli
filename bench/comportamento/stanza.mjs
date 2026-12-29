/**
 * A closed room for one run (bubblewrap). The agent sees the system, its own folder and the program it runs: not the tasks,
 * their checks and solutions, the grades, other runs, past sessions, notes or other projects. Until 29/12/2026 only /tmp was
 * private, and three published or confirmation works had opened the bench (two their own check.mjs).
 */
import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, symlinkSync } from 'node:fs';
import { homedir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const project = resolve(here, '..', '..');
const H = homedir();
const lavori = join(H, '.local', 'share', 'lavori');
const banco = join(H, '.cache', 'lumo-bench');

/** A clean lumo-cli configuration of this run alone: only a link to the sign-in, no settings and no other session. */
export function cleanConfig(base) {
    const dir = join(base, 'lumo-cli');
    mkdirSync(dir, { recursive: true, mode: 0o700 });
    const link = join(dir, 'session.json');
    if (!existsSync(link)) symlinkSync(join(process.env.XDG_CONFIG_HOME ?? join(H, '.config'), 'lumo-cli', 'session.json'), link);
    return base;
}

/**
 * @param o.dist  the build of lumo-cli to run  @param o.tmp  the folder that becomes /tmp
 * @param o.binds [from, to] folders the agent may write  @param o.read files of the project it needs, read only
 */
export function chiusa(command, args, { cwd, tmp, dist, binds = [], read = [] }) {
    mkdirSync(tmp, { recursive: true });
    const ro = [dist, join(project, 'node_modules'), join(project, 'package.json'), ...read].filter(Boolean);
    return {
        command: 'bwrap',
        args: [
            '--dev-bind', '/', '/', '--bind', tmp, '/tmp', '--tmpfs', dirname(project), '--tmpfs', banco, '--tmpfs', lavori,
            ...[join(H, '.claude', 'projects'), join(H, '.codex', 'sessions')].filter(existsSync).flatMap((p) => ['--tmpfs', p]),
            ...ro.flatMap((p) => ['--ro-bind', p, p]),
            ...binds.flatMap(([from, to]) => ['--bind', from, to]),
            '--die-with-parent', '--chdir', cwd, '--', command, ...args,
        ],
    };
}

/** What must not be readable from inside: run once at the start of a series, which stops if anything is. */
export function provaStanza(opts) {
    const secret = [join(here, 'compiti'), join(project, 'bench', 'giudizio.mjs'), join(project, 'AGENTS.md'), join(banco, 'sito-0.22-a-quattro'), join(H, '.claude', 'projects', '-workspace-LUMO-CLI')];
    const { command, args } = chiusa('sh', ['-c', 'for p in "$@"; do [ -e "$p" ] && echo "$p"; done; ls "$0" >/dev/null && echo pronta', opts.cwd, ...secret], opts);
    const r = spawnSync(command, args, { encoding: 'utf8' });
    if (r.stdout.trim() !== 'pronta') throw new Error(`la stanza non è chiusa: ${r.stdout}${r.stderr}`);
}
