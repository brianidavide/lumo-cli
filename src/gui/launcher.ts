/**
 * The lumo-cli icon among the person's applications: it starts the window without a terminal.
 *
 * Linux: a .desktop file. macOS: a small .app in ~/Applications (made here, so nothing has to be signed or
 * allowed). Windows: a link in the Start menu. Only for this user: no administrator rights.
 */
import { execFile } from 'node:child_process';
import { access, chmod, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { homedir } from 'node:os';
import { dirname, join } from 'node:path';

/** Started from the icon: no terminal is there to read what is printed. */
export const FROM_ICON = '--from-icon';

export interface LauncherPlace {
    platform: NodeJS.Platform;
    home: string;
    env: NodeJS.ProcessEnv;
}
const here = (): LauncherPlace => ({ platform: process.platform, home: homedir(), env: process.env });

export interface LauncherFile {
    path: string;
    /** Text, or the name of the drawing to copy. */
    text?: string;
    icon?: string;
    run?: boolean;
}

const sh = (s: string) => `'${s.replace(/'/g, `'\\''`)}'`;
/** An argument of `Exec=`: quoted as the desktop entry rules say, then escaped as every value of the file. */
const desktopArg = (s: string) => `"${s.replace(/[\\"`$]/g, '\\$&').replace(/%/g, '%%')}"`.replace(/\\/g, '\\\\');
const xml = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const ps = (s: string) => `'${s.replace(/'/g, "''")}'`;

const dataHome = (p: LauncherPlace) => (p.env.XDG_DATA_HOME?.startsWith('/') ? p.env.XDG_DATA_HOME : join(p.home, '.local', 'share'));

/** Where the icon is: the thing whose presence says that it was made, and the one to remove. */
export function launcherPath(p: LauncherPlace = here()): string {
    if (p.platform === 'darwin') return join(p.home, 'Applications', 'lumo-cli.app');
    if (p.platform === 'win32') return join(p.env.APPDATA ?? join(p.home, 'AppData', 'Roaming'), 'Microsoft', 'Windows', 'Start Menu', 'Programs', 'lumo-cli.lnk');
    return join(dataHome(p), 'applications', 'lumo-cli.desktop');
}

const winIcon = (p: LauncherPlace) => join(p.env.LOCALAPPDATA ?? join(p.home, 'AppData', 'Local'), 'lumo-cli', 'lumo-cli.ico');

/** The files to write. `command`: the program and the arguments that start lumo-cli. */
export function launcherFiles(command: string[], version: string, p: LauncherPlace = here()): LauncherFile[] {
    const full = [...command, 'gui', FROM_ICON];
    // An application started from an icon does not get the PATH of the terminal: without it Lumo would not find
    // node, git or what Homebrew installed. The one in use when the icon is made goes with it.
    const path = p.env.PATH ?? '';
    if (p.platform === 'darwin') {
        const app = launcherPath(p);
        return [
            {
                path: join(app, 'Contents', 'Info.plist'),
                text:
                    '<?xml version="1.0" encoding="UTF-8"?>\n<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">\n<plist version="1.0"><dict>\n' +
                    Object.entries({ CFBundleName: 'lumo-cli', CFBundleDisplayName: 'lumo-cli', CFBundleIdentifier: 'io.github.brianidavide.lumo-cli', CFBundleExecutable: 'lumo-cli', CFBundleIconFile: 'lumo-cli', CFBundlePackageType: 'APPL', CFBundleShortVersionString: version })
                        .map(([k, v]) => `<key>${k}</key><string>${xml(v)}</string>\n`)
                        .join('') +
                    '<key>LSUIElement</key><true/>\n</dict></plist>\n',
            },
            // It starts lumo-cli and ends at once: macOS does nothing at a second double click while an application is open.
            { path: join(app, 'Contents', 'MacOS', 'lumo-cli'), text: `#!/bin/sh\nexport PATH=${sh(path)}\ncd "$HOME"\nnohup ${full.map(sh).join(' ')} >/dev/null 2>&1 &\n`, run: true },
            { path: join(app, 'Contents', 'Resources', 'lumo-cli.icns'), icon: 'lumo-cli.icns' },
        ];
    }
    if (p.platform === 'win32') return [{ path: winIcon(p), icon: 'lumo-cli.ico' }];
    return [
        { path: join(dataHome(p), 'icons', 'hicolor', 'scalable', 'apps', 'lumo-cli.svg'), icon: 'lumo-cli.svg' },
        {
            path: launcherPath(p),
            text: `[Desktop Entry]\nType=Application\nVersion=1.5\nName=lumo-cli\nComment=Work with Lumo in a window\nExec=env ${[`PATH=${path}`, ...full].map(desktopArg).join(' ')}\nIcon=lumo-cli\nTerminal=false\nCategories=Development;Utility;\nStartupNotify=false\n`,
        },
    ];
}

/** Windows makes a link only through its own objects. Minimised: lumo-cli starts itself again without a console and that one closes. */
export function windowsLinkScript(command: string[], p: LauncherPlace = here()): string {
    const args = [...command.slice(1), 'gui', FROM_ICON].map((a) => (/[\s"]/.test(a) ? `"${a.replace(/"/g, '\\"')}"` : a)).join(' ');
    return [
        "$ErrorActionPreference='Stop'",
        `$l=(New-Object -ComObject WScript.Shell).CreateShortcut(${ps(launcherPath(p))})`,
        `$l.TargetPath=${ps(command[0]!)}`,
        `$l.Arguments=${ps(args)}`,
        `$l.WorkingDirectory=${ps(p.home)}`,
        `$l.IconLocation=${ps(`${winIcon(p)},0`)}`,
        "$l.Description='Work with Lumo in a window'",
        '$l.WindowStyle=7',
        '$l.Save()',
    ].join('; ');
}

const runs = (cmd: string, args: string[]) => new Promise<void>((ok, no) => execFile(cmd, args, { windowsHide: true, timeout: 30_000 }, (e, _out, err) => (e ? no(new Error(err.trim() || e.message)) : ok())));

export async function hasLauncher(p: LauncherPlace = here()): Promise<boolean> {
    return access(launcherPath(p)).then(
        () => true,
        () => false
    );
}

/** Makes the icon, or brings it up to date (lumo-cli or Node.js moved). `icon` gives the bytes of a drawing. */
export async function makeLauncher(command: string[], version: string, icon: (name: string) => Promise<Buffer | undefined>, p: LauncherPlace = here()): Promise<string> {
    for (const f of launcherFiles(command, version, p)) {
        const data = f.icon ? await icon(f.icon) : f.text!;
        if (data === undefined) throw new Error(`the drawing ${f.icon} is missing`);
        await mkdir(dirname(f.path), { recursive: true });
        await writeFile(f.path, data);
        if (f.run) await chmod(f.path, 0o755);
    }
    if (p.platform === 'win32') {
        await mkdir(dirname(launcherPath(p)), { recursive: true });
        await runs('powershell.exe', ['-NoProfile', '-NonInteractive', '-Command', windowsLinkScript(command, p)]);
    }
    if (p.platform === 'linux') await runs('update-desktop-database', [join(dataHome(p), 'applications')]).catch(() => undefined);
    return launcherPath(p);
}

/** True when the icon would start another lumo-cli than this one. On Windows a link cannot be read simply: it is made again. */
export async function staleLauncher(command: string[], version: string, p: LauncherPlace = here()): Promise<boolean> {
    if (!(await hasLauncher(p))) return false;
    if (p.platform === 'win32') return true;
    const start = launcherFiles(command, version, p).find((f) => f.run || f.path.endsWith('.desktop'))!;
    const line = (t: string) => t.split('\n').find((l) => /^(Exec=|nohup )/.test(l))?.replace(/^Exec=env "PATH=[^ ]*" /, '');
    return line(await readFile(start.path, 'utf8').catch(() => '')) !== line(start.text!);
}

export async function removeLauncher(p: LauncherPlace = here()): Promise<void> {
    await rm(launcherPath(p), { recursive: true, force: true });
    for (const f of launcherFiles([''], '', p)) await rm(f.path, { force: true });
}
