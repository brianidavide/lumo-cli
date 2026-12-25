import { describe, expect, it } from 'vitest';

import { buildLoginUrl } from '../src/auth/fork.js';
import { browserCommand } from '../src/cli/browser.js';

describe('opening the browser', () => {
    const url = buildLoginUrl('ABCD1234', new Uint8Array(32).fill(7));

    it('hands over the whole sign-in address, without a shell, on every system', () => {
        expect(url).toContain('&pv=');
        expect(url).toContain('#payload=');
        for (const platform of ['win32', 'darwin', 'linux'] as const) {
            const command = browserCommand(url, platform)!;
            expect(command.args.at(-1)).toBe(url);
            expect(command.cmd).not.toMatch(/cmd|powershell|sh$/i);
        }
    });

    it('opens web pages only', () => {
        expect(browserCommand('file:///C:/Windows/System32/calc.exe', 'win32')).toBeUndefined();
        expect(browserCommand('ms-settings:about', 'win32')).toBeUndefined();
        expect(browserCommand('not an address', 'linux')).toBeUndefined();
    });
});
