/**
 * The arguments of a tool call, read the way the model meant them.
 *
 * Models sometimes send arguments that do not parse (a code fence around the JSON, a trailing comma,
 * text after the object), a list or object as a JSON string ("edits": "[{...}]"), or a key under
 * another name (`path` for `file_path`, `filePath`, `cmd`). Read strictly, such a call ran with
 * empty arguments and failed with a puzzling error, and the model tried again the same way.
 * Here the obvious repairs are made, the call is stored in the conversation in its repaired form
 * (so the model does not copy the broken one), and a short note says what was repaired and which
 * keys the tool takes. An idea from Lumo Code (`agent.rs`, argument repair), written for lumo-cli.
 */

interface Schema {
    properties?: Record<string, { type?: string | string[] }>;
    required?: string[];
}

export interface ReadArgs {
    input: Record<string, unknown>;
    /** What was repaired or ignored, for the model; empty when the call was fine. */
    notes: string[];
    /** The arguments could not be read at all. */
    unreadable?: string;
}

/** Keys models use for another one, when the tool has the second and not the first. */
const ALIASES: Record<string, string[]> = {
    file_path: ['path', 'file', 'filepath', 'filename', 'absolute_path'],
    command: ['cmd', 'script'],
    pattern: ['regex', 'query'],
    content: ['contents', 'text', 'data'],
    old_string: ['old', 'old_text', 'search'],
    new_string: ['new', 'new_text', 'replace', 'replacement'],
};

const squash = (k: string) => k.toLowerCase().replace(/[-_\s]/g, '');

/** Parse with small repairs: code fences, text around the object, trailing commas. */
function lenientParse(raw: string): { value?: unknown; repaired: boolean; error?: string } {
    const text = raw.trim();
    if (!text) return { value: {}, repaired: false };
    try {
        return { value: JSON.parse(text), repaired: false };
    } catch (error) {
        let t = text.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/, '');
        const start = t.indexOf('{');
        const end = t.lastIndexOf('}');
        if (start >= 0 && end > start) t = t.slice(start, end + 1);
        t = t.replace(/,\s*([}\]])/g, '$1');
        try {
            return { value: JSON.parse(t), repaired: true };
        } catch {
            return { repaired: false, error: (error as Error).message };
        }
    }
}

const wants = (type: string | string[] | undefined, t: string) => (Array.isArray(type) ? type.includes(t) : type === t);

/** Read a call's arguments against the tool's parameters; `schema` undefined = take them as they are. */
export function readArgs(raw: string, schema?: Schema): ReadArgs {
    const notes: string[] = [];
    const parsed = lenientParse(raw);
    if (parsed.value === undefined || typeof parsed.value !== 'object' || parsed.value === null || Array.isArray(parsed.value)) {
        return { input: {}, notes, unreadable: parsed.error ?? 'the arguments are not a JSON object' };
    }
    if (parsed.repaired) notes.push('the arguments were not valid JSON (fence, extra text or trailing comma) and were read anyway');
    const input = { ...(parsed.value as Record<string, unknown>) };
    const props = schema?.properties;
    if (!props) return { input, notes };

    // Keys under another name.
    const known = Object.keys(props);
    for (const key of Object.keys(input)) {
        if (known.includes(key)) continue;
        const target =
            known.find((k) => squash(k) === squash(key)) ??
            known.find((k) => ALIASES[k]?.includes(key.toLowerCase()) && !(k in input));
        if (target && !(target in input)) {
            input[target] = input[key];
            delete input[key];
            notes.push(`"${key}" read as "${target}"`);
        }
    }
    // Lists and objects sent as JSON text.
    for (const [key, spec] of Object.entries(props)) {
        const v = input[key];
        if (typeof v !== 'string' || !(wants(spec.type, 'array') || wants(spec.type, 'object')) || wants(spec.type, 'string')) continue;
        try {
            const inner = JSON.parse(v);
            if (wants(spec.type, Array.isArray(inner) ? 'array' : typeof inner)) {
                input[key] = inner;
                notes.push(`"${key}" was a JSON string and was read as ${Array.isArray(inner) ? 'a list' : 'an object'}`);
            }
        } catch {
            /* left as it is: the tool reports it */
        }
    }
    const unknown = Object.keys(input).filter((k) => !known.includes(k));
    if (unknown.length) notes.push(`unknown ${unknown.length > 1 ? 'keys' : 'key'} ${unknown.map((k) => `"${k}"`).join(', ')} ignored by the tool, which takes: ${known.join(', ')}`);
    return { input, notes };
}
