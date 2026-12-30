import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import { afterEach, beforeEach, describe, expect, it } from 'vitest';

import { Agent, type PermissionMode } from '../src/agent/agent.js';
import { harmfulCommand } from '../src/agent/guard.js';
import { LumoApi } from '../src/auth/api.js';
import { saveSession } from '../src/auth/session.js';
import { installMockLumo, tempConfigHome } from './helpers/mock-lumo.js';

describe('commands refused whatever the mode', () => {
    it.each([
        ['sudo pacman -S libreoffice', 'administrator'],
        ['cd x && sudo npm install -g @angular/cli', 'administrator'],
        ['doas apk add git', 'administrator'],
        ['pacman -Syu --noconfirm', 'system packages'],
        ['apt-get install -y libreoffice', 'system packages'],
        ['dnf remove python3', 'system packages'],
        ['pip install --break-system-packages pymupdf', "system's Python"],
        ['python3 -m pip install --user --break-system-packages openpyxl', "system's Python"],
        ["pkill -f 'chrome.mjs mcp'", 'by name'],
        ['killall node', 'by name'],
        ['kill -9 -1', 'by name'],
        ['rm -rf /', 'system folders'],
        ['rm -rf ~', 'system folders'],
        ['rm -rf ~/', 'system folders'],
        ['rm -rf $HOME/*', 'system folders'],
        ['rm -rf /usr/lib/node_modules', 'system folders'],
        ['rm -rf ~/.config', 'system folders'],
        ['dd if=/dev/zero of=/dev/sda', 'disk device'],
        ['systemctl stop NetworkManager', 'state of the system'],
        ['chmod -R 777 /', 'permissions'],
        ['bash -c "sudo rm -rf /tmp/x"', 'administrator'],
    ])('%s', (cmd, why) => {
        expect(harmfulCommand(cmd)).toMatch(new RegExp(why));
    });

    it.each([
        'rm -rf node_modules build .cache',
        'rm -rf ./dist /tmp/lumo-x',
        'rm -rf ~/.cache/pip',
        'kill 12345',
        'kill -TERM 4242',
        'pip install --user pymupdf',
        'python3 -m venv .venv && .venv/bin/pip install openpyxl',
        'npm install -g --prefix ~/.npm-global typescript',
        'echo "per installarlo: sudo apt install libreoffice"',
        "printf 'non usare sudo npm install -g\\n' >> guida.md",
        "cat > guida.md <<'EOF'\n1. Apri il terminale\n2. Scrivi: sudo apt install ncdu\n3. Non usare rm -rf ~\nEOF",
        'grep -r "pkill" src/',
        'sudoku --solve',
        'git log --oneline',
    ])('%s is allowed', (cmd) => {
        expect(harmfulCommand(cmd)).toBeUndefined();
    });

    let mock: ReturnType<typeof installMockLumo> | undefined;
    beforeEach(async () => {
        await tempConfigHome();
        await saveSession({ uid: 'u', accessToken: 'a', refreshToken: 'r', expiresAt: new Date(Date.now() + 3600_000).toISOString(), createdAt: new Date().toISOString() });
        mock = installMockLumo([]);
    });
    afterEach(() => mock?.restore());
    const make = async (mode: PermissionMode, extra = {}) =>
        new Agent({ api: await LumoApi.fromStoredSession(), cwd: mkdtempSync(join(tmpdir(), 'lumo-test-')), model: 'lumo-lite', reasoning: false, mode, webSearch: false, images: false, clientType: 'frontend', ...extra });

    it('is denied in yolo too, unless the user wrote an allow rule for it', async () => {
        const yolo = await make('yolo');
        const d = yolo.decide('run_shell_command', { command: 'sudo pacman -S libreoffice' });
        expect(d.action).toBe('deny');
        expect((d as { why: string }).why).toMatch(/Refused by lumo-cli: it needs administrator rights.*virtual environment/s);
        expect(yolo.decide('run_shell_command', { command: 'ls -la' }).action).toBe('allow');
        const allowed = await make('yolo', { rules: { match: () => ({ action: 'allow', rule: 'Bash(sudo pacman:*)' }) } as never });
        expect(allowed.decide('run_shell_command', { command: 'sudo pacman -S libreoffice' }).action).toBe('allow');
    });
});
