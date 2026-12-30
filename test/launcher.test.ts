import { execFileSync } from 'node:child_process';
import { chmod, mkdir, mkdtemp, readFile, stat, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import { describe, expect, it } from 'vitest';

import { hasLauncher, launcherFiles, launcherPath, makeLauncher, removeLauncher, staleLauncher, windowsLinkScript, type LauncherPlace } from '../src/gui/launcher.js';

const icon = async (name: string) => Buffer.from(name);
const has = (bin: string) => {
    try {
        execFileSync('sh', ['-c', `command -v ${bin}`]);
        return true;
    } catch {
        return false;
    }
};

describe('the icon among the applications', () => {
    it.skipIf(process.platform === 'win32')('Linux: made, valid, up to date, removed', async () => {
        const home = await mkdtemp(join(tmpdir(), 'lumo-icon-'));
        const p: LauncherPlace = { platform: 'linux', home, env: { PATH: '/usr/bin:/my tools/bin' } };
        const command = [join(home, 'my $programs', 'lumo-cli')];
        expect(await hasLauncher(p)).toBe(false);
        const file = await makeLauncher(command, '1.0.0', icon, p);
        expect(file).toBe(join(home, '.local/share/applications/lumo-cli.desktop'));
        const text = await readFile(file, 'utf8');
        expect(text).toContain('Terminal=false');
        if (has('desktop-file-validate')) execFileSync('desktop-file-validate', [file]);
        expect(await staleLauncher(command, '1.0.0', p)).toBe(false);
        expect(await staleLauncher(['/elsewhere/lumo-cli'], '1.0.0', p)).toBe(true);
        await removeLauncher(p);
        expect(await hasLauncher(p)).toBe(false);
        expect(await stat(join(home, '.local/share/icons/hicolor/scalable/apps/lumo-cli.svg')).catch(() => undefined)).toBeUndefined();
    });

    it.skipIf(process.platform !== 'linux' || !has('gio'))('Linux: the desktop starts it with every argument whole', async () => {
        const home = await mkdtemp(join(tmpdir(), 'lumo-icon-'));
        const dir = join(home, "it's 100% $my `dir`");
        await mkdir(dir);
        const bin = join(dir, 'lumo-cli');
        await writeFile(bin, `#!/bin/sh\nprintf '%s\\n' "$PATH" "$@" > "${home}/got.tmp"; mv "${home}/got.tmp" "${home}/got"\n`);
        await chmod(bin, 0o755);
        const p: LauncherPlace = { platform: 'linux', home, env: { PATH: `/usr/bin:/bin:${home}/a b` } };
        execFileSync('gio', ['launch', await makeLauncher([bin], '1', icon, p)]);
        let got = '';
        for (let i = 0; i < 50 && !got; i++) {
            await new Promise((r) => setTimeout(r, 100));
            got = await readFile(join(home, 'got'), 'utf8').catch(() => '');
        }
        expect(got.trim().split('\n')).toEqual([`/usr/bin:/bin:${home}/a b`, 'gui', '--from-icon']);
    });

    it.skipIf(process.platform === 'win32')('macOS: an application whose program starts lumo-cli and ends', async () => {
        const home = await mkdtemp(join(tmpdir(), 'lumo-icon-'));
        const p: LauncherPlace = { platform: 'darwin', home, env: { PATH: '/usr/bin:/bin:/opt/homebrew/bin' } };
        const bin = join(home, "it's lumo-cli");
        await writeFile(bin, `#!/bin/sh\nprintf '%s\\n' "$PATH" "$@" > "${home}/got.tmp"; mv "${home}/got.tmp" "${home}/got"\n`);
        await chmod(bin, 0o755);
        const app = await makeLauncher([bin], '1.0.0', icon, p);
        expect(app).toBe(join(home, 'Applications/lumo-cli.app'));
        execFileSync(join(app, 'Contents/MacOS/lumo-cli'), { env: { HOME: home, PATH: '/usr/bin:/bin' } });
        let got = '';
        for (let i = 0; i < 50 && !got; i++) {
            await new Promise((r) => setTimeout(r, 50));
            got = await readFile(join(home, 'got'), 'utf8').catch(() => '');
        }
        expect(got.trim().split('\n')).toEqual(['/usr/bin:/bin:/opt/homebrew/bin', 'gui', '--from-icon']);
        expect(await readFile(join(app, 'Contents/Info.plist'), 'utf8')).toContain('<key>CFBundleIconFile</key><string>lumo-cli</string>');
        await removeLauncher(p);
        expect(await hasLauncher(p)).toBe(false);
    });

    it('Windows: a link in the Start menu, with quotes that hold', () => {
        const p: LauncherPlace = { platform: 'win32', home: 'C:\\Users\\O\'Neil', env: { APPDATA: 'C:\\Users\\O\'Neil\\AppData\\Roaming', LOCALAPPDATA: 'C:\\L' } };
        expect(launcherPath(p)).toMatch(/Start Menu.Programs.lumo-cli\.lnk$/);
        expect(launcherFiles(['x'], '1', p)).toHaveLength(1);
        const s = windowsLinkScript(['C:\\Program Files\\nodejs\\node.exe', 'C:\\Users\\O\'Neil\\npm\\main.js'], p);
        expect(s).toContain("$l.TargetPath='C:\\Program Files\\nodejs\\node.exe'");
        expect(s).toContain("$l.Arguments='C:\\Users\\O''Neil\\npm\\main.js gui --from-icon'");
        expect(s).toContain('$l.WindowStyle=7');
    });

    it.runIf(process.platform === 'win32')('Windows: the link is really made and removed', async () => {
        const home = await mkdtemp(join(tmpdir(), 'lumo-icon-'));
        const p: LauncherPlace = { platform: 'win32', home, env: { APPDATA: join(home, 'r'), LOCALAPPDATA: join(home, 'l') } };
        await makeLauncher([process.execPath, 'C:\\a b\\main.js'], '1', icon, p);
        const read = execFileSync('powershell.exe', ['-NoProfile', '-Command', `$l=(New-Object -ComObject WScript.Shell).CreateShortcut('${launcherPath(p)}'); $l.TargetPath; $l.Arguments`], { encoding: 'utf8' });
        expect(read.trim().split(/\r?\n/)).toEqual([process.execPath, '"C:\\a b\\main.js" gui --from-icon']);
        await removeLauncher(p);
        expect(await hasLauncher(p)).toBe(false);
    });
});
