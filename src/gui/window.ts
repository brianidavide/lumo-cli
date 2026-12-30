/** Opens the page in a window of its own (Chrome, Chromium, Edge or Brave in app mode), else in the browser. */
import { spawn } from 'node:child_process';

import { findChrome } from '../agent/preview/chrome.js';
import { openBrowser } from '../cli/browser.js';

/** Why a window cannot be shown here, or undefined when it can. */
export function noWindowReason(env: NodeJS.ProcessEnv = process.env, platform: NodeJS.Platform = process.platform): string | undefined {
    if (env.SSH_CONNECTION || env.SSH_TTY) return 'this is an SSH session';
    if (platform === 'linux' && !env.DISPLAY && !env.WAYLAND_DISPLAY) return 'there is no screen';
    return undefined;
}

/** A terminal inside an editor: whoever opened it there wants to stay there. */
export const inEditor = (env: NodeJS.ProcessEnv = process.env): boolean =>
    env.TERM_PROGRAM === 'vscode' || env.TERMINAL_EMULATOR === 'JetBrains-JediTerm' || Boolean(env.ZED_TERM || env.VSCODE_INJECTION || env.NVIM || env.INSIDE_EMACS);

export function openWindow(url: string): 'window' | 'browser' {
    const chrome = findChrome();
    if (chrome) {
        try {
            const child = spawn(chrome, [`--app=${url}`, '--window-size=1440,900'], { stdio: 'ignore', detached: true });
            child.on('error', () => openBrowser(url));
            child.unref();
            return 'window';
        } catch {
            /* the browser, below */
        }
    }
    openBrowser(url);
    return 'browser';
}
