/**
 * The pdf.js build (from unpdf, already a dependency), served to the headless browser that draws PDF
 * pages. The standalone executable replaces this module with the file's bytes (scripts/build-binary.mjs).
 */
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

export async function pdfjsSource(): Promise<Buffer | undefined> {
    try {
        return await readFile(fileURLToPath(import.meta.resolve('unpdf/pdfjs')));
    } catch {
        return undefined;
    }
}
