/**
 * The pdf.js build (from unpdf, already a dependency), served to the headless browser that draws PDF
 * pages. The standalone executable replaces this module with the file's bytes (scripts/build-binary.mjs).
 */
import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';

export async function pdfjsSource(): Promise<Buffer | undefined> {
    try {
        return await readFile(createRequire(import.meta.url).resolve('unpdf/pdfjs'));
    } catch {
        return undefined;
    }
}
