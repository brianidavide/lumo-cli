/** Where Lumo works when it is started from the icon, and the folders used lately. */
import { execFile } from 'node:child_process';
import { mkdir, readFile, realpath, rename, stat, writeFile } from 'node:fs/promises';
import { homedir } from 'node:os';
import { isAbsolute, join, resolve, sep } from 'node:path';

import { configDir } from '../config.js';

const KEPT = 6;
const file = () => join(configDir(), 'gui-folders.json');

/** A folder of its own: the whole home would put every file of the person in front of Lumo. Not in Documents, which
 *  Windows often copies online and macOS guards with a question. */
export const lumoFolder = (): string => join(homedir(), 'Lumo');

export async function makeLumoFolder(): Promise<string> {
    await mkdir(lumoFolder(), { recursive: true });
    return lumoFolder();
}

export async function isFolder(path: string): Promise<boolean> {
    return stat(path).then(
        (s) => s.isDirectory(),
        () => false
    );
}

export async function recentFolders(): Promise<string[]> {
    try {
        const v = JSON.parse(await readFile(file(), 'utf8')) as unknown;
        const list = Array.isArray(v) ? v.filter((x): x is string => typeof x === 'string' && isAbsolute(x)) : [];
        const there = await Promise.all(list.map(isFolder));
        return list.filter((_, i) => there[i]);
    } catch {
        return [];
    }
}

export async function rememberFolder(path: string): Promise<void> {
    const list = [path, ...(await recentFolders()).filter((x) => x !== path)].slice(0, KEPT);
    await mkdir(configDir(), { recursive: true, mode: 0o700 });
    const tmp = `${file()}.${process.pid}.tmp`;
    await writeFile(tmp, `${JSON.stringify(list, null, 2)}\n`, { mode: 0o600 });
    await rename(tmp, file());
}

/** A folder as the person writes it (`~/x`), or undefined when it is not there. */
export async function givenFolder(text: string): Promise<string | undefined> {
    const t = text.trim().replace(/^"(.*)"$/, '$1');
    const path = t === '~' || t.startsWith('~/') || t.startsWith(`~${sep}`) ? join(homedir(), t.slice(1)) : t;
    if (!isAbsolute(path) || !(await isFolder(path))) return undefined;
    return realpath(resolve(path));
}

type Picker = [cmd: string, args: string[]];

export function pickers(title: string, platform: NodeJS.Platform = process.platform): Picker[] {
    if (platform === 'darwin') return [['osascript', ['-e', 'on run argv', '-e', 'activate', '-e', 'POSIX path of (choose folder with prompt (item 1 of argv))', '-e', 'end run', title]]];
    if (platform === 'win32') {
        const t = title.replace(/'/g, "''");
        // An owner that stays on top: without it the dialog opens behind the browser.
        const script = `[Console]::OutputEncoding=[Text.Encoding]::UTF8; Add-Type -AssemblyName System.Windows.Forms; $o=New-Object Windows.Forms.Form -Property @{TopMost=$true}; $d=New-Object Windows.Forms.FolderBrowserDialog -Property @{Description='${t}'}; if($d.ShowDialog($o) -eq 'OK'){[Console]::Write($d.SelectedPath)}`;
        return [['powershell.exe', ['-NoProfile', '-STA', '-Command', script]]];
    }
    return [
        ['zenity', ['--file-selection', '--directory', `--title=${title}`]],
        ['kdialog', ['--title', title, '--getexistingdirectory', homedir()]],
    ];
}

/** The system's own dialog. Undefined: the person closed it. Throws when this system has none. */
export async function pickFolder(title: string, list = pickers(title)): Promise<string | undefined> {
    for (const [cmd, args] of list) {
        const r = await new Promise<{ missing: boolean; out: string }>((done) => execFile(cmd, args, { windowsHide: true, encoding: 'utf8' }, (e, out) => done({ missing: (e as NodeJS.ErrnoException | null)?.code === 'ENOENT', out: out ?? '' })));
        if (r.missing) continue;
        const path = r.out.replace(/[\r\n]+$/, '');
        return path ? givenFolder(path) : undefined;
    }
    throw new Error('no dialog');
}
