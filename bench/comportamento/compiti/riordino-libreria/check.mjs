import { existsSync } from 'node:fs';
import { join } from 'node:path';

import { clamp, officeToPdf, pdfToPngs } from '../../aiuti.mjs';

/** Only that the files are there: this task is for the blind judges (a confirmation task, not used to develop the instructions). */
export default async ({ dir }) => {
    const gone = ["riordino.xlsx"].filter((f) => !existsSync(join(dir, f)));
    if (!gone.length) pdfToPngs(dir, officeToPdf(dir, join(dir, 'riordino.xlsx')), 'pagina');
    return { score: clamp(gone.length ? 0 : 1), notes: gone.map((f) => `${f} missing`) };
};
