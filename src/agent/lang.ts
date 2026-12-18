/**
 * The language of a text, roughly, to catch a final answer written in another language than the
 * request. Seen in the behaviour benchmark (17/12/2026): an Italian request answered with an English
 * line that read like a tool message, and messages in Chinese in an Italian session.
 */
export const WORDS: Record<string, string[]> = {
    it: ['il', 'lo', 'la', 'gli', 'che', 'di', 'per', 'con', 'non', 'una', 'sono', 'è', 'del', 'della', 'nel', 'anche', 'come', 'ho', 'questo', 'questa', 'alla', 'e', 'cosa', 'perché', 'sul', 'dei', 'le', 'mi', 'si', 'ma', 'se', 'più', 'dimmi', 'fai', 'hai', 'quando', 'delle', 'dagli', 'chi', 'ai', 'un', 'al'],
    en: ['the', 'and', 'is', 'are', 'of', 'to', 'with', 'not', 'this', 'that', 'for', 'it', 'was', 'have', 'in', 'on', 'as', 'be', 'by', 'you', 'please', 'what', 'why', 'how', 'can', 'my', 'me', 'i', 'an', 'from'],
    fr: ['le', 'les', 'des', 'est', 'et', 'pour', 'avec', 'pas', 'une', 'que', 'dans', 'sur', 'ce', 'je', 'vous', 'du', 'au', 'sont', 'qui', 'mais'],
    de: ['der', 'die', 'das', 'und', 'ist', 'nicht', 'mit', 'ein', 'eine', 'für', 'auf', 'den', 'dem', 'ich', 'sie', 'wir', 'zu', 'von', 'auch', 'es'],
    es: ['el', 'los', 'las', 'que', 'de', 'para', 'con', 'no', 'una', 'es', 'del', 'por', 'como', 'pero', 'está', 'son', 'y', 'en', 'lo', 'al'],
    pt: ['o', 'os', 'as', 'que', 'de', 'para', 'com', 'não', 'uma', 'é', 'do', 'da', 'por', 'como', 'mas', 'está', 'são', 'em', 'no', 'na'],
};
/** In how many languages' lists each word appears. */
const OWNERS = new Map<string, number>();
for (const list of Object.values(WORDS)) for (const w of new Set(list)) OWNERS.set(w, (OWNERS.get(w) ?? 0) + 1);

/** A request that names a language may want the answer in it: then the check stays out. */
const NAMES_A_LANGUAGE =
    /\b(english|inglese|anglais|englisch|inglés|inglês|italian[oa]?|italien|italienisch|french|francese|français|französisch|francés|german|tedesco|allemand|deutsch|alemán|spanish|spagnolo|espagnol|spanisch|español|portugu\w*|chinese|cinese|chinois|chinesisch|japanese|giapponese|translat\w*|tradu\w*|übersetz\w*)\b/i;

export function languageOf(text: string, least = 4): string | undefined {
    const clean = text
        .replace(/```[\s\S]*?```/g, ' ')
        .replace(/`[^`\n]*`/g, ' ')
        .replace(/https?:\/\/\S+/g, ' ');
    const letters = clean.match(/\p{L}/gu)?.length ?? 0;
    const cjk = clean.match(/[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}]/gu)?.length ?? 0;
    if (letters >= 20 && cjk / letters > 0.3) return 'cjk';
    const words = clean.toLowerCase().match(/\p{L}+/gu) ?? [];
    // Only words of one language count: "con", "una", "de" belong to several, and Italian and Spanish
    // sharing them left an Italian request without a language (seen 18/12/2026: an English answer passed).
    const scores = Object.entries(WORDS)
        .map(([lang, list]) => [lang, words.filter((w) => list.includes(w) && OWNERS.get(w) === 1).length] as const)
        .sort((a, b) => b[1] - a[1]);
    const [first, second] = scores;
    return first![1] >= least && first![1] >= 2 * second![1] ? first![0] : undefined;
}

/** The answer is clearly in another language than the request (and the request names none). */
export function wrongLanguage(request: string, answer: string): { want: string; got: string } | undefined {
    if (NAMES_A_LANGUAGE.test(request)) return undefined;
    const want = languageOf(request, 3);
    const got = languageOf(answer);
    return want && got && want !== got ? { want, got } : undefined;
}
