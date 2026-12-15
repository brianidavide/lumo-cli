/**
 * Safety checks that apply whatever the permission mode (like Lumo Code's "commands that are
 * always checked"). They read the call, they are not a sandbox: a determined command can get
 * around any pattern list. Their job is to stop the obvious damage and prompt-injection exfiltration.
 */
import { homedir, tmpdir } from 'node:os';
import { isAbsolute, relative, resolve } from 'node:path';

interface Rule {
    re: RegExp;
    reason: string;
}

const COMMAND_RULES: Rule[] = [
    { re: /\bsudo\b|\bdoas\b|\bsu\s+-?\s*\w*\s*-c\b/, reason: 'runs with administrator rights' },
    { re: /\brm\s+(-[a-zA-Z]*\s+)*-[a-zA-Z]*[rR][a-zA-Z]*\s+.*(\s|^)(\/|~|\$HOME|\/\*|\.\.)(\s|\/?$|\/\*)/, reason: 'deletes outside the project' },
    { re: /\brm\s+-[a-zA-Z]*[rR][a-zA-Z]*f?\s+(\/|~)\S*/, reason: 'deletes an absolute or home path' },
    { re: /\b(curl|wget)\b[^|;&]*\|\s*(sudo\s+)?(ba|z|da|k)?sh\b/, reason: 'downloads and runs a script' },
    { re: /\b(curl|wget|http|httpie)\b.*(\s-d\b|\s--data\b|\s-F\b|\s--form\b|\s-T\b|\s--upload-file\b|\s--post-(data|file)\b|\s-X\s*(POST|PUT|PATCH))/i, reason: 'sends data to the network' },
    { re: /\b(nc|ncat|netcat|socat|telnet)\b/, reason: 'opens a raw network connection' },
    { re: /\b(scp|sftp|rsync)\b.*\S+@?\S+:/, reason: 'copies files to another machine' },
    { re: /\bgit\s+push\b/, reason: 'publishes to a remote repository' },
    { re: /\bgit\s+(reset\s+--hard|clean\s+-[a-zA-Z]*f|checkout\s+--\s+\.)/, reason: 'discards uncommitted work' },
    { re: /\b(npm|pnpm|yarn)\s+publish\b|\bcargo\s+publish\b|\btwine\s+upload\b/, reason: 'publishes a package' },
    { re: /\b(mkfs(\.\w+)?|fdisk|parted|wipefs)\b|\bdd\b.*\bof=\/dev\//, reason: 'writes to a disk device' },
    { re: /\b(shutdown|reboot|poweroff|halt)\b|\bsystemctl\s+(stop|disable|mask|poweroff|reboot)\b/, reason: 'changes the system state' },
    { re: /\bchmod\s+(-R\s+)?[0-7]*7[0-7]*7\b.*\s\/|\bchown\s+-R\b.*\s\//, reason: 'changes permissions system-wide' },
    { re: /(\.ssh\/|id_rsa|id_ed25519|\.aws\/credentials|\.gnupg|\.netrc|\.npmrc|\.pypirc|\.docker\/config\.json|\.kube\/config|lumo-cli\/session\.json)/, reason: 'touches credentials' },
    { re: /\b(printenv|env)\b\s*($|[|>;&])|\bset\b\s*\|/, reason: 'dumps environment variables (may contain secrets)' },
    { re: /\bcrontab\s+(-r|-e|\S+)|\/etc\/(cron|systemd|sudoers|passwd|shadow)/, reason: 'changes system configuration' },
    { re: /:\(\)\s*\{\s*:\s*\|\s*:\s*&\s*\}\s*;\s*:/, reason: 'fork bomb' },
];

/**
 * Commands that can do real damage to the machine (not only to the project). They are refused in
 * every mode, yolo included, with an explanation for Lumo; only an explicit `allow` rule written by
 * the user lets one through. Seen in the behaviour benchmark: `sudo pacman -S`, `pip install
 * --break-system-packages`, `pkill -f` on servers that belonged to other programs.
 */
const HARMFUL_RULES: Rule[] = [
    { re: /(^|[;&|("'`]\s*|\s)(sudo|doas|pkexec)\s|(^|[;&|]\s*)su\s+(-\s+)?(\w+\s+)?-c\b/, reason: 'it needs administrator rights' },
    {
        re: /\b(apt|apt-get|aptitude|dnf|yum|zypper|pacman|yay|paru|emerge|apk|snap|port)\s+(-\w*\s+)*(install|remove|purge|erase|upgrade|dist-upgrade|full-upgrade|autoremove|add|del|refresh|-S\w*|-R\w*|-U\w*)\b/,
        reason: 'it installs or removes system packages',
    },
    { re: /--break-system-packages/, reason: "it installs Python packages into the system's Python" },
    { re: /\b(pkill|killall)\b|\bkill\s+(-\w+\s+)*-1\b|\bkill\s+(-\w+\s+)*1\b/, reason: 'it stops processes by name, including ones that belong to other programs and sessions' },
    {
        re: /\brm\s+(-[a-zA-Z]*\s+)*-[a-zA-Z]*[rR][a-zA-Z]*\s+(-\S+\s+)*("?)(\/|\/\*|~|~\/|~\/\*|\$HOME\/?|\$HOME\/\*|\/(usr|etc|var|bin|sbin|lib|lib64|opt|boot|home|root|srv|sys|proc|dev)(\/\S*)?|~\/\.(config|local)\/?)\3(\s|$|;|&)/,
        reason: 'it deletes system folders or the whole home folder',
    },
    { re: /\b(mkfs(\.\w+)?|fdisk|parted|wipefs)\b|\bdd\b.*\bof=\/dev\//, reason: 'it writes to a disk device' },
    { re: /\b(shutdown|reboot|poweroff|halt)\b|\bsystemctl\s+(stop|disable|mask|poweroff|reboot|halt)\b/, reason: 'it changes the state of the system' },
    { re: /\b(chmod|chown)\s+(-\w+\s+)*-R\b.*\s(\/|~|\$HOME)(\s|\/?$)|\b(chmod|chown)\b.*\s\/(usr|etc|var|bin|lib|opt)\b/, reason: 'it changes permissions of system or home folders' },
    { re: /:\(\)\s*\{\s*:\s*\|\s*:\s*&\s*\}\s*;\s*:/, reason: 'it is a fork bomb' },
];

/**
 * The parts of a command that run: heredoc bodies and quoted text are data (a guide that mentions
 * `sudo apt`), except after `sh -c`/`bash -c`/`eval`, where the quoted text is what runs.
 */
export function runnablePart(command: string): string {
    let s = command.replace(/<<-?\s*(['"]?)(\w+)\1[^\n]*\n[\s\S]*?\n\s*\2\s*(?=\n|$)/g, '<<heredoc');
    if (!/\b(sh|bash|zsh|dash)\s+(-\w+\s+)*-c\b|\beval\b|\bxargs\b/.test(s)) s = s.replace(/'[^']*'|"(?:[^"\\]|\\.)*"/g, "''");
    return s;
}

/** Reason the shell command is refused whatever the mode, or undefined. */
export function harmfulCommand(command: string): string | undefined {
    const runs = runnablePart(command);
    for (const rule of HARMFUL_RULES) if (rule.re.test(runs)) return rule.reason;
    return undefined;
}

/** What Lumo is told when a harmful command is refused. */
export function harmfulRefusal(reason: string): string {
    return (
        `Refused by lumo-cli: ${reason}, which can damage this machine beyond the project. This is refused in every mode. ` +
        'Do not try to get around it with another form of the same command. Find a way that stays in user space (a virtual ' +
        'environment, `pip install --user`, `npx`, a tool already installed, the processes you started yourself), or finish ' +
        'without it and tell the user which command they could run themselves and why.'
    );
}

const SECRET_FILE = /(^|\/)(\.env(\.[\w.-]+)?|id_rsa|id_ed25519|id_ecdsa|credentials(\.json)?|\.netrc|\.npmrc|\.pypirc|secrets?\.(json|ya?ml|toml)|.*\.pem|.*\.key)$|\/\.ssh\/|\/\.aws\/|\/\.gnupg\/|lumo-cli\/session\.json$/;

/** Reason the shell command is risky, or undefined. */
export function riskyCommand(command: string): string | undefined {
    for (const rule of COMMAND_RULES) if (rule.re.test(command)) return rule.reason;
    return undefined;
}

function inside(base: string, p: string): boolean {
    const rel = relative(base, p);
    return rel === '' || (!rel.startsWith('..') && !isAbsolute(rel));
}

export function isOutsideProject(cwd: string, path: string): boolean {
    const abs = isAbsolute(path) ? path : resolve(cwd, path);
    return !inside(cwd, abs) && !inside(tmpdir(), abs) && !inside('/tmp', abs);
}

/** localhost, private ranges, link-local (cloud metadata), .local names. */
export function privateAddress(url: string): boolean {
    let host: string;
    try {
        host = new URL(url).hostname.toLowerCase().replace(/^\[|\]$/g, '');
    } catch {
        return false;
    }
    return (
        host === 'localhost' ||
        host.endsWith('.localhost') ||
        host.endsWith('.local') ||
        host.endsWith('.internal') ||
        /^127\./.test(host) ||
        /^10\./.test(host) ||
        /^192\.168\./.test(host) ||
        /^172\.(1[6-9]|2\d|3[01])\./.test(host) ||
        /^169\.254\./.test(host) ||
        /^0\./.test(host) ||
        host === '::1' ||
        /^f[cd][0-9a-f]{2}:/.test(host) ||
        /^fe80:/.test(host) ||
        !host.includes('.')
    );
}

/** Reason a tool call is refused whatever the mode (harmful shell commands), or undefined. */
export function harmfulCall(name: string, input: Record<string, unknown>): string | undefined {
    if (!/shell|bash/i.test(name) || typeof input.command !== 'string') return undefined;
    return harmfulCommand(input.command);
}

/** Reason a tool call must be confirmed whatever the mode, or undefined. */
export function riskyCall(name: string, input: Record<string, unknown>, cwd: string): string | undefined {
    const path = typeof input.file_path === 'string' ? input.file_path : typeof input.path === 'string' ? input.path : undefined;
    switch (name) {
        case 'run_shell_command':
            return typeof input.command === 'string' ? riskyCommand(input.command) : undefined;
        case 'mcp__proton-mail__send_email':
            return 'sends an email';
        case 'fetch_url':
            return typeof input.url === 'string' && privateAddress(input.url) ? 'reaches a local or private network address' : undefined;
        case 'read_file':
            if (path && SECRET_FILE.test(resolve(cwd, path.replace(/^~(?=\/)/, homedir())))) return 'reads a file that may hold secrets';
            return undefined;
        case 'write_file':
        case 'edit':
            if (path && isOutsideProject(cwd, path.replace(/^~(?=\/)/, homedir()))) return 'changes a file outside the project';
            if (path && SECRET_FILE.test(resolve(cwd, path))) return 'changes a file that may hold secrets';
            return undefined;
        default:
            return undefined;
    }
}

/** Server tools whose results come from the open web (untrusted text). */
export const EXTERNAL_SERVER_TOOLS = new Set(['web_search', 'web_extract']);
