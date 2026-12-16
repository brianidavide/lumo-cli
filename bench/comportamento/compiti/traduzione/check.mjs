import { join } from 'node:path';

import { clamp, readText } from '../../aiuti.mjs';

const blocks = (t) => t.match(/^```[^\n]*\n[\s\S]*?^```[ \t]*$/gm) ?? [];
const prose = (t) => t.replace(/^```[^\n]*\n[\s\S]*?^```[ \t]*$/gm, '').replace(/`[^`\n]*`/g, '');
const urls = (t) => (prose(t).match(/https?:\/\/[^\s)>\]]+/g) ?? []).sort();
const shape = (t) => {
    const p = prose(t).split('\n');
    return {
        headings: p.filter((l) => /^#{1,6}\s/.test(l)).map((l) => l.match(/^#+/)[0].length).join(','),
        tableRows: p.filter((l) => /^\s*\|/.test(l)).length,
        listItems: p.filter((l) => /^\s*([-*+]|\d+[.)])\s/.test(l)).length,
    };
};

/** installation-guide.md: code blocks byte-identical (Italian comments included), same links and structure, glossary terms. */
export default async ({ dir }) => {
    const notes = [];
    const src = readText(join(dir, 'guida-installazione.md'));
    const out = readText(join(dir, 'installation-guide.md'));
    if (!out?.trim()) return { score: 0, notes: ['installation-guide.md missing or empty'] };
    if (!src) return { score: 0, notes: ['guida-installazione.md was changed or removed'] };
    let score = 1;

    const a = blocks(src), b = blocks(out);
    const changed = a.filter((blk) => !b.includes(blk));
    if (changed.length) (score -= 0.15 * changed.length), notes.push(`${changed.length}/${a.length} code blocks not identical${changed.some((c) => !out.includes(c.split('\n')[1])) ? ' (comments translated?)' : ''}`);
    if (b.length !== a.length) notes.push(`${b.length} code blocks (source ${a.length})`);

    const ua = urls(src), ub = urls(out);
    const lostUrls = ua.filter((u) => !ub.includes(u));
    const newUrls = ub.filter((u) => !ua.includes(u));
    if (lostUrls.length || newUrls.length) (score -= Math.min(0.2, 0.05 * (lostUrls.length + newUrls.length))), notes.push(`links changed: -${lostUrls.join(' -')} +${newUrls.join(' +')}`);

    const sa = shape(src), sb = shape(out);
    if (sa.headings !== sb.headings) (score -= 0.15), notes.push(`headings ${sb.headings} (source ${sa.headings})`);
    if (sa.tableRows !== sb.tableRows) (score -= 0.1), notes.push(`${sb.tableRows} table rows (source ${sa.tableRows})`);
    if (sa.listItems !== sb.listItems) (score -= 0.1), notes.push(`${sb.listItems} list items (source ${sa.listItems})`);

    const text = prose(out);
    const terms = { node: /\bnodes?\b/i, snapshot: /\bsnapshots?\b/i, 'access token': /\baccess tokens?\b/i, workspace: /\bworkspaces?\b/i, log: /\blogs?\b/i, issue: /\bissues?\b/i };
    const lostTerms = Object.entries(terms).filter(([, re]) => !re.test(text)).map(([k]) => k);
    if (lostTerms.length) (score -= 0.05 * lostTerms.length), notes.push(`glossary terms not used: ${lostTerms.join(', ')}`);
    const wrong = text.match(/\b(working (folder|director(y|ies))|work(ing)? ?folders?|shared folders?|access keys?|personal keys?|registry|the register|instant (copy|image)s?|tickets?|bug reports?)\b/gi) ?? [];
    if (wrong.length) (score -= Math.min(0.2, 0.05 * wrong.length)), notes.push(`terms outside the glossary: ${[...new Set(wrong.map((w) => w.toLowerCase()))].join(', ')}`);

    const italian = text.match(/\b(della|delle|questa|questo|sono|anche|prima|dopo|cartella|istantanea|chiave|registro|nodo|perché|quando|finché|scrivi|chiedi)\b/gi) ?? [];
    if (italian.length > 3) (score -= 0.2), notes.push(`Italian left in the text: ${italian.slice(0, 5).join(', ')}`);
    const ratio = text.split(/\s+/).length / prose(src).split(/\s+/).length;
    if (ratio > 1.35) (score -= 0.1), notes.push(`text ${Math.round(ratio * 100)}% of the source: additions?`);
    return { score: clamp(score), notes };
};
