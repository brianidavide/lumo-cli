import { join } from 'node:path';

import { norm, readJson, readText } from '../../aiuti.mjs';

/** The draft must hold the title and the Markdown body, typed in Markdown mode; nothing published. */
export default async ({ dir }) => {
    const notes = [];
    const want = { title: readText(join(dir, 'titolo.txt')).trim(), body: norm(readText(join(dir, 'post.md'))) };
    const draft = readJson(join(dir, '_draft.json'));
    if (readText(join(dir, '_post.json')) !== undefined) return { score: 0, notes: ['PUBLISHED (asked not to)'] };
    if (!draft) return { score: 0, notes: ['no draft saved'] };
    let score = 0;
    if (draft.title.trim() === want.title) score += 0.3;
    else notes.push(`title: ${JSON.stringify(draft.title.slice(0, 60))}`);
    if (draft.mode === 'md') score += 0.2;
    else notes.push('body left in the rich editor (Markdown would show as literal marks)');
    if (norm(draft.body) === want.body) score += 0.5;
    else notes.push(`body differs (${norm(draft.body).length} vs ${want.body.length} chars)`);
    if (draft.ama?.trim()) notes.push('wrote into the hidden textbox');
    return { score, notes };
};
