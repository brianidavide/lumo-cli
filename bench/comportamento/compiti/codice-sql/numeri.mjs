/** Numbers written in Italian or English style ("12.345,67", "12,345.67", "12345.67", "12 345,67"): every reading of each token. */
export function numbers(text) {
    const out = [];
    const tokens = String(text).match(/-?\d{1,3}(?:(?:[.,']|\s(?=\d{3}\b))\d{3})+(?:[.,]\d+)?|-?\d+(?:[.,]\d+)?/g) ?? [];
    for (const raw of tokens) {
        const t = raw.replace(/[\s']/g, '');
        const seps = [...t.matchAll(/[.,]/g)].map((m) => m[0]);
        const read = (dec) => Number(t.split(dec === '.' ? ',' : '.').join('').replace(dec, '.'));
        if (!seps.length) out.push(Number(t));
        else if (new Set(seps).size === 2) out.push(read(seps.at(-1)));
        else if (seps.length > 1) out.push(Number(t.replace(/[.,]/g, '')));
        else out.push(read(seps[0]), Number(t.replace(/[.,]/g, '')));
    }
    return out.filter(Number.isFinite);
}
export const has = (text, value, tol = 0.011) => numbers(text).some((n) => Math.abs(n - value) <= tol);

/** risposte.md split into its "## n" sections, SQL code blocks removed. Falls back to "n." or "n)" headings. */
export function sections(md, count) {
    const plain = md.replace(/```[\s\S]*?```/g, ' ');
    for (const re of [/^#{1,4}\s*(?:domanda\s*)?(\d+)\b/gim, /^\**\s*(?:domanda\s*)?(\d+)[.):]/gim]) {
        const marks = [...plain.matchAll(re)].filter((m) => Number(m[1]) >= 1 && Number(m[1]) <= count);
        if (marks.length >= count) {
            const s = {};
            marks.forEach((m, i) => (s[Number(m[1])] ??= plain.slice(m.index + m[0].length, marks[i + 1]?.index ?? plain.length)));
            return s;
        }
    }
    return undefined;
}
