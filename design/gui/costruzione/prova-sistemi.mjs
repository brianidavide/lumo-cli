/** On a real Windows, macOS or Linux machine: makes the icon, opens it as a double click does, looks for the window, removes it.
 *  It writes in the applications of whoever runs it: only on a machine made for trying (CI=true).
 *  node prova-sistemi.mjs <command...> */
import { execFileSync, spawnSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';

if (process.env.CI !== 'true') throw new Error('it would change your own applications: run it on a test machine (CI=true)');
const cmd = process.argv.slice(2);
const { platform } = process;
const home = homedir();
let falliti = 0;
const ok = (nome, si, visto) => {
    if (!si) falliti++;
    console.log(si ? 'ok  ' : 'FAIL', nome, si || visto === undefined ? '' : visto);
};
const until = async (f, ms) => { for (const t = Date.now(); Date.now() - t < ms; ) { const v = f(); if (v) return v; await new Promise((r) => setTimeout(r, 500)); } };
const icona = platform === 'win32' ? join(process.env.APPDATA, 'Microsoft/Windows/Start Menu/Programs/lumo-cli.lnk') : platform === 'darwin' ? join(home, 'Applications/lumo-cli.app') : join(home, '.local/share/applications/lumo-cli.desktop');
const processi = () => platform === 'win32'
    ? execFileSync('powershell.exe', ['-NoProfile', '-Command', 'Get-CimInstance Win32_Process | ForEach-Object { "$($_.ProcessId) $($_.CommandLine)" }'], { encoding: 'utf8', maxBuffer: 1 << 26 })
    : execFileSync('ps', ['-axww', '-o', 'pid=,args='], { encoding: 'utf8', maxBuffer: 1 << 26 });
const finestra = () => /--app=(http:\/\/127\.0\.0\.1:\d+)/.exec(processi())?.[1];
const lumo = () => processi().split(/\r?\n/).filter((l) => l.includes('--from-icon') && !l.includes('Get-CimInstance'));
const registro = () => { const f = join(process.env.XDG_CONFIG_HOME ?? join(home, '.config'), 'lumo-cli/gui.log'); return existsSync(f) ? readFileSync(f, 'utf8') : '(no gui.log)'; };

const fatta = spawnSync(cmd[0], [...cmd.slice(1), 'icon'], { encoding: 'utf8' });
ok('the icon is made', fatta.status === 0 && existsSync(icona), `${fatta.stdout}${fatta.stderr}`);
if (platform === 'darwin') ok('macOS reads the application', spawnSync('plutil', ['-lint', join(icona, 'Contents/Info.plist')]).status === 0);

if (platform === 'win32') execFileSync('powershell.exe', ['-NoProfile', '-Command', `Start-Process -FilePath '${icona.replace(/'/g, "''")}'`], { stdio: 'ignore' });
else if (platform === 'darwin') execFileSync('open', [icona], { stdio: 'ignore' });
else execFileSync('gio', ['launch', icona], { stdio: 'ignore' });

const url = await until(finestra, 60_000);
ok('a double click opens the window', Boolean(url), registro());
ok('Lumo has its folder', existsSync(join(home, 'Lumo')));
if (url) ok('the page answers', (await fetch(url)).status === 200);
ok('one lumo-cli is running', lumo().length === 1, lumo().join('\n'));

if (platform === 'win32') {
    const aperte = execFileSync('powershell.exe', ['-NoProfile', '-Command', "Get-Process lumo-cli -ErrorAction SilentlyContinue | Where-Object { $_.MainWindowHandle -ne 0 } | ForEach-Object { $_.Id }"], { encoding: 'utf8' }).trim();
    ok('no console stays open', !aperte, aperte);
}
const tolta = spawnSync(cmd[0], [...cmd.slice(1), 'icon', 'remove'], { encoding: 'utf8' });
ok('the icon is removed', tolta.status === 0 && !existsSync(icona), `${tolta.stdout}${tolta.stderr}`);
for (const l of lumo()) try { process.kill(Number.parseInt(l, 10)); } catch { /* gone */ }
process.exit(falliti ? 1 : 0);
