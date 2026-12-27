import { existsSync } from 'node:fs';
import { join } from 'node:path';

import { clamp, renderPage } from '../../aiuti.mjs';

/** Only that the files are there: this task is for the blind judges (a confirmation task, not used to develop the instructions). */
export default async ({ dir }) => {
    const gone = ["traghetto.html"].filter((f) => !existsSync(join(dir, f)));
    if (!gone.length) await renderPage(dir, 'traghetto.html');
    return { score: clamp(gone.length ? 0 : 1), notes: gone.map((f) => `${f} missing`) };
};
