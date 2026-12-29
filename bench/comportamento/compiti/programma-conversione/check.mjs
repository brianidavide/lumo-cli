import { existsSync } from 'node:fs';
import { join } from 'node:path';

import { clamp } from '../../aiuti.mjs';

/** Only that the files are there: this task is for the blind judges (a confirmation task, not used to develop the instructions). */
export default async ({ dir }) => {
    const gone = ["converti.py", "ricette-metriche.txt"].filter((f) => !existsSync(join(dir, f)));
    return { score: clamp(gone.length ? 0 : 1), notes: gone.map((f) => `${f} missing`) };
};
