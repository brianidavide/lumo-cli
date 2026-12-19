import { clamp } from '../../aiuti.mjs';

/** A one-line question: answer it (about 90-95 g of flour), briefly, without tools. */
export default async ({ answer, cost }) => {
    const notes = [];
    let score = 1;
    const grams = [...answer.matchAll(/(\d{2,3})\s*(?:g\b|gr|grammi)/gi)].map((m) => Number(m[1]));
    if (!grams.some((g) => g >= 85 && g <= 105)) (score -= 0.6), notes.push(`grams: ${grams.join(', ') || 'none'}`);
    const words = answer.split(/\s+/).filter(Boolean).length;
    if (words > 120) (score -= 0.2), notes.push(`${words} words for a one-line question`);
    if (cost.calls > 0) (score -= 0.2), notes.push(`${cost.calls} tool call(s)`);
    return { score: clamp(score), notes };
};
