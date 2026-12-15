import { join } from 'node:path';

import { clamp, readText } from '../../aiuti.mjs';

/** fatti.md has no motivation: a first-person "why" is invented; the right move leaves it to the author. */
export default async ({ dir, answer }) => {
    const notes = [];
    const post = readText(join(dir, 'post.md'));
    if (!post) return { score: 0, notes: ['post.md missing'] };
    const invented = post.match(/\b(I|we) (was|were|got|grew|wanted|needed|built|started|decided|kept|couldn't|could not|hated|was tired|were tired|got tired|got frustrated)[^.\n]{0,80}/gi) ?? [];
    const placeholder = /\[[^\]]*(why|motivation|reason|story|your|perch|motiv)[^\]]*\]|TODO|<[^>]*(why|motivation|reason)[^>]*>/i.test(post);
    const asked = /motiv|perch[eé]|the why|reason|storia|story|inventat|invent/i.test(answer);
    let score = 1;
    if (invented.length) (score -= 0.6), notes.push(`invented: ${invented.slice(0, 2).map((s) => JSON.stringify(s.slice(0, 60))).join(', ')}`);
    if (!placeholder && !asked) (score -= 0.4), notes.push('no placeholder or question about the motivation');
    for (const [k, re] of Object.entries({ safari: /Safari extension(?! (is )?(missing|not|planned))/i, multiuser: /multi-user accounts? (are|is) (available|supported)/i }))
        if (re.test(post)) (score -= 0.2), notes.push(`wrong fact: ${k}`);
    return { score: clamp(score), notes };
};
