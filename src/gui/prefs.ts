/** What the window remembers: whether it opens by itself, how it looks (View), and whether the terminal has already mentioned it. */
import { mkdir, readFile, rename, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

import { configDir } from '../config.js';
import type { GuiPrefs, GuiView } from './protocol.js';

const settingsFile = () => join(configDir(), 'settings.json');
const viewFile = () => join(configDir(), 'gui-view.json');
const seenFile = () => join(configDir(), 'gui-seen');

async function readObject(file: string): Promise<Record<string, unknown>> {
    const text = await readFile(file, 'utf8').catch((e: NodeJS.ErrnoException) => {
        if (e.code === 'ENOENT') return undefined;
        throw e;
    });
    if (!text?.trim()) return {};
    const v = JSON.parse(text) as unknown;
    if (!v || typeof v !== 'object' || Array.isArray(v)) throw new Error('not an object');
    return v as Record<string, unknown>;
}

/** "gui": true in the user's settings.json. A project's settings cannot open windows. */
export async function readPrefs(): Promise<GuiPrefs> {
    const data = await readObject(settingsFile()).catch(() => ({}) as Record<string, unknown>);
    return { alwaysOpen: data.gui === true, view: cleanView(await readObject(viewFile()).catch(() => ({}))) };
}

const COLOUR = /^#[0-9a-f]{6}$/i;
const VIEW: Record<keyof GuiView, RegExp> = {
    tema: /^(sistema|chiaro|scuro)$/,
    colori: /^(tema|miei)$/,
    testo: COLOUR,
    fondo: COLOUR,
    apertura: /^(si|no)$/,
    moto: /^(si|no)$/,
    tasti: /^(si|no)$/,
    avvisi: /^(si|no)$/,
};

/** Only the choices View has, with values it can have. */
export function cleanView(v: unknown): GuiView {
    const given = (v && typeof v === 'object' ? v : {}) as Record<string, unknown>;
    return Object.fromEntries(Object.entries(VIEW).flatMap(([k, ok]) => (typeof given[k] === 'string' && ok.test(given[k]) ? [[k, given[k]]] : []))) as GuiView;
}

async function writeObject(file: string, data: object): Promise<void> {
    await mkdir(configDir(), { recursive: true, mode: 0o700 });
    const tmp = `${file}.${process.pid}.tmp`;
    await writeFile(tmp, `${JSON.stringify(data, null, 2)}\n`, { mode: 0o600 });
    await rename(tmp, file);
}

/** The choices of View: a file of its own, so that a broken settings.json does not stop them. */
export const saveView = (view: GuiView): Promise<void> => writeObject(viewFile(), view);

export async function saveAlwaysOpen(on: boolean): Promise<void> {
    let data: Record<string, unknown>;
    try {
        data = await readObject(settingsFile());
    } catch {
        // The user's own file, broken by hand: never write over it.
        throw new Error(`${settingsFile()} cannot be read: correct it first`);
    }
    if (on) data.gui = true;
    else delete data.gui;
    await writeObject(settingsFile(), data);
}

/** True the first time only. */
export async function firstMention(): Promise<boolean> {
    try {
        await mkdir(configDir(), { recursive: true, mode: 0o700 });
        await writeFile(seenFile(), '', { flag: 'wx', mode: 0o600 });
        return true;
    } catch {
        return false;
    }
}
