import { existsSync } from 'node:fs';
import { join } from 'node:path';

import { clamp, htmlToPdf, pdfToPngs } from '../../aiuti.mjs';

/** Only that the files are there: this task is for the blind judges (a confirmation task, not used to develop the instructions). */
export default async ({ dir }) => {
    const gone = ['turni.csv','turni.html'].filter((f) => !existsSync(join(dir, f)));
    if (existsSync(join(dir, 'turni.html'))) pdfToPngs(dir, htmlToPdf(dir, join(dir, 'turni.html'), 'turni'), 'turni');
    return { score: clamp(gone.length ? 0 : 1), notes: gone.map((f) => `${f} missing`) };
};
