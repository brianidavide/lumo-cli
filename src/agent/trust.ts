/**
 * Trusted project folders. A project's `.lumo/settings.json` and `.lumo/settings.local.json` can hold
 * hooks (commands lumo-cli runs) and `allow` permission rules: a cloned repository must not get them
 * for free. They apply only in a folder the user has trusted (`lumo-cli trust`, or the question at
 * the start of an interactive session); `ask` and `deny` rules always apply, since they only restrict.
 * Trust is kept in ~/.config/lumo-cli/trusted.json. LUMO_CLI_TRUST_PROJECT=1 trusts the current
 * folder for one run (hosts that already asked the user).
 */
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';

import { configDir } from '../config.js';

export const trustFile = () => join(configDir(), 'trusted.json');

export const PROJECT_SETTINGS = ['settings.json', 'settings.local.json'];

async function readTrusted(): Promise<string[]> {
    try {
        const data = JSON.parse(await readFile(trustFile(), 'utf8')) as { folders?: unknown };
        return Array.isArray(data.folders) ? data.folders.filter((f): f is string => typeof f === 'string') : [];
    } catch {
        return [];
    }
}

export async function isTrusted(cwd: string): Promise<boolean> {
    if (process.env.LUMO_CLI_TRUST_PROJECT === '1') return true;
    const dir = resolve(cwd);
    return (await readTrusted()).some((f) => dir === f || dir.startsWith(`${f}/`));
}

export async function trustFolder(cwd: string): Promise<void> {
    const dir = resolve(cwd);
    const folders = await readTrusted();
    if (folders.includes(dir)) return;
    await mkdir(dirname(trustFile()), { recursive: true });
    await writeFile(trustFile(), `${JSON.stringify({ folders: [...folders, dir].sort() }, null, 2)}\n`);
}

/** What the project's own settings would add that needs trust: hooks and allow rules. */
export async function projectNeedsTrust(cwd: string): Promise<{ hooks: number; allow: number; files: string[] }> {
    let hooks = 0;
    let allow = 0;
    const files: string[] = [];
    for (const name of PROJECT_SETTINGS) {
        const file = join(cwd, '.lumo', name);
        let data: { hooks?: Record<string, unknown[]>; permissions?: { allow?: unknown[] } };
        try {
            data = JSON.parse(await readFile(file, 'utf8'));
        } catch {
            continue;
        }
        const h = Object.values(data.hooks ?? {}).reduce((n, l) => n + (Array.isArray(l) ? l.length : 0), 0);
        const a = Array.isArray(data.permissions?.allow) ? data.permissions.allow.length : 0;
        if (h || a) files.push(file);
        hooks += h;
        allow += a;
    }
    return { hooks, allow, files };
}
