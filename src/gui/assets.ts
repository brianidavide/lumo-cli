/**
 * The files of the page. From the npm package they are read beside this module (the build copies them);
 * the standalone executable replaces this module with their bytes (scripts/build-binary.mjs).
 */
import { readFile } from 'node:fs/promises';

const TYPES: Record<string, string> = { html: 'text/html; charset=utf-8', css: 'text/css; charset=utf-8', js: 'text/javascript; charset=utf-8', svg: 'image/svg+xml', ico: 'image/x-icon', icns: 'image/icns', woff2: 'font/woff2' };

async function read(name: string): Promise<Buffer | undefined> {
    return readFile(new URL(`./page/${name}`, import.meta.url)).catch(() => undefined);
}

/** A file of the page by its name ("index.html", "font/inter.woff2"), or undefined. */
export async function asset(name: string): Promise<{ body: Buffer; type: string } | undefined> {
    const type = TYPES[name.split('.').pop() ?? ''];
    if (!type || !/^((?:font|icon)\/)?[\w-]+(\.[\w-]+)*$/.test(name)) return undefined;
    const body = await read(name);
    return body && { body, type };
}
