import { existsSync } from 'node:fs';
import { join } from 'node:path';

import { clamp, pageProblems, renderPage } from '../../aiuti.mjs';

/** Only that the page is there and opens: this task is for the blind judges (a confirmation task, not used to develop the instructions). */
export default async ({ dir }) => {
    if (!existsSync(join(dir, 'quanto-pago.html'))) return { score: 0, notes: ['quanto-pago.html missing'] };
    const { minus, notes } = pageProblems(await renderPage(dir, 'quanto-pago.html'));
    return { score: clamp(1 - minus), notes };
};
