/**
 * The system keychain: macOS Keychain (`security`) and the Secret Service on Linux (`secret-tool`,
 * GNOME Keyring, KWallet, KeePassXC). The secret always travels on stdin, never on the command line,
 * where other users could read it. Windows, or a Linux without a Secret Service: not available, and
 * the session stays in the 0600 file.
 */
import { spawn } from 'node:child_process';
import { existsSync } from 'node:fs';

const SERVICE = 'lumo-cli';
const ACCOUNT = 'session';

export interface Keychain {
    name: string;
    /** `account` defaults to the Proton session; `api-key` holds a Lumo API key. */
    get(account?: string): Promise<string | null>;
    set(secret: string, account?: string): Promise<void>;
    delete(account?: string): Promise<void>;
}

function exec(cmd: string, args: string[], input?: string): Promise<{ code: number; stdout: string; stderr: string }> {
    return new Promise((done) => {
        let child;
        try {
            child = spawn(cmd, args, { stdio: ['pipe', 'pipe', 'pipe'] });
        } catch (error) {
            done({ code: -1, stdout: '', stderr: (error as Error).message });
            return;
        }
        let stdout = '';
        let stderr = '';
        const timer = setTimeout(() => child.kill('SIGKILL'), 15_000);
        child.stdout.on('data', (d) => (stdout += d));
        child.stderr.on('data', (d) => (stderr += d));
        child.on('error', (e) => {
            clearTimeout(timer);
            done({ code: -1, stdout, stderr: e.message });
        });
        child.on('close', (code) => {
            clearTimeout(timer);
            done({ code: code ?? -1, stdout, stderr });
        });
        // A program that exits before reading its input (a keyring that is not there) must not
        // turn into an unhandled EPIPE.
        child.stdin.on('error', () => undefined);
        child.stdin.end(input ?? '');
    });
}

function onPath(cmd: string): boolean {
    return (process.env.PATH ?? '').split(':').some((d) => d && existsSync(`${d}/${cmd}`));
}

const secretTool: Keychain = {
    name: 'Secret Service (secret-tool)',
    async get(account = ACCOUNT) {
        const r = await exec('secret-tool', ['lookup', 'service', SERVICE, 'account', account]);
        return r.code === 0 && r.stdout ? r.stdout : null;
    },
    async set(secret, account = ACCOUNT) {
        const r = await exec('secret-tool', ['store', `--label=lumo-cli ${account}`, 'service', SERVICE, 'account', account], secret);
        if (r.code !== 0) throw new Error(`secret-tool store failed: ${r.stderr.trim() || r.code}`);
    },
    async delete(account = ACCOUNT) {
        await exec('secret-tool', ['clear', 'service', SERVICE, 'account', account]);
    },
};

// `security -i` reads commands from stdin, so the secret is not on the command line.
const quote = (s: string) => `"${s.replace(/\\/g, '\\\\').replace(/"/g, '\\"')}"`;
const macKeychain: Keychain = {
    name: 'macOS Keychain',
    async get(account = ACCOUNT) {
        const r = await exec('security', ['find-generic-password', '-s', SERVICE, '-a', account, '-w']);
        return r.code === 0 && r.stdout.trim() ? r.stdout.trim() : null;
    },
    async set(secret, account = ACCOUNT) {
        const r = await exec('security', ['-i'], `add-generic-password -U -s ${SERVICE} -a ${account} -w ${quote(secret)}\n`);
        if (r.code !== 0 || /error/i.test(r.stderr)) throw new Error(`security add-generic-password failed: ${r.stderr.trim() || r.code}`);
    },
    async delete(account = ACCOUNT) {
        await exec('security', ['delete-generic-password', '-s', SERVICE, '-a', account]);
    },
};

let probed: Promise<Keychain | null> | undefined;

/** The keychain of this system, or null. LUMO_CLI_SESSION_STORE=file turns it off. Probed once. */
export function systemKeychain(): Promise<Keychain | null> {
    if (process.env.LUMO_CLI_SESSION_STORE === 'file') return Promise.resolve(null);
    probed ??= (async () => {
        if (process.platform === 'darwin') return onPath('security') ? macKeychain : null;
        if (process.platform !== 'linux' || !onPath('secret-tool')) return null;
        // Without a session bus there is no Secret Service; a lookup tells whether one answers.
        const r = await exec('secret-tool', ['lookup', 'service', SERVICE, 'account', 'probe']);
        return /could not connect|cannot autolaunch|no such secret collection|not provided by any \.service/i.test(r.stderr) || r.code === -1
            ? null
            : secretTool;
    })();
    return probed;
}

/** For tests: forget the probe. */
export function resetKeychainProbe(): void {
    probed = undefined;
}
