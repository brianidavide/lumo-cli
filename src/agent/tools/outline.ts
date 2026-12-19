/**
 * What a file defines, line by line: functions, classes, types, headings. Shown after a read that
 * stops before the end of the file, so the model knows what is further on and where, and reads the
 * part it needs instead of everything or guessing. An idea from Lumo Code (`fs.rs`: a cut-off read
 * lists the definitions further on, with tree-sitter); here with light patterns per language, so
 * the binary needs no parsers.
 */
import { extname } from 'node:path';

const JS = [
    /^\s*(export\s+)?(default\s+)?(async\s+)?function\*?\s+[\w$]+/,
    /^\s*(export\s+)?(default\s+)?(abstract\s+)?class\s+[\w$]+/,
    /^\s*(export\s+)?(interface|type|enum)\s+[\w$]+/,
    /^\s*(export\s+)?(const|let|var)\s+[\w$]+\s*(:[^=]+)?=\s*(async\s+)?(\([^)]*\)|[\w$]+)\s*(:[^=]+)?=>/,
    /^\s*(export\s+)?(const|let|var)\s+[\w$]+\s*=\s*(async\s+)?function\b/,
    /^\s+(public\s+|private\s+|protected\s+|static\s+|async\s+|readonly\s+|get\s+|set\s+)*(?!if\b|for\b|while\b|switch\b|catch\b|return\b|function\b)[\w$]+\s*\([^)]*\)\s*(:\s*[^{]+)?\{\s*$/,
];

const PATTERNS: Record<string, RegExp[]> = {
    js: JS,
    py: [/^\s*(async\s+)?def\s+\w+/, /^\s*class\s+\w+/],
    go: [/^func\s+/, /^type\s+\w+/],
    rs: [/^\s*(pub(\([^)]*\))?\s+)?(async\s+)?(unsafe\s+)?fn\s+\w+/, /^\s*(pub(\([^)]*\))?\s+)?(struct|enum|trait|mod|type)\s+\w+/, /^\s*impl\b/],
    rb: [/^\s*(def|class|module)\s+/],
    php: [/^\s*((public|private|protected|static|abstract|final)\s+)*function\s+\w+/, /^\s*((abstract|final)\s+)?(class|interface|trait)\s+\w+/],
    java: [
        /^\s*((public|private|protected|static|abstract|final|sealed|internal|open|override|data)\s+)*(class|interface|enum|record|object)\s+\w+/,
        /^\s*((public|private|protected|static|final|abstract|synchronized|override|suspend|internal)\s+)+[\w<>\[\],.?\s]*\s*\w+\s*\([^;]*$/,
        /^\s*fun\s+[\w.<>]+\s*\(/,
    ],
    c: [/^[A-Za-z_][\w\s\*&:<>,]*\s[\*&]?[A-Za-z_][\w:~]*\s*\([^;]*\)\s*(const\s*)?\{?\s*$/, /^\s*(typedef\s+)?(struct|class|enum|union|namespace)\s+\w+/],
    sh: [/^\s*(function\s+)?[\w-]+\s*\(\)\s*\{?/],
    md: [/^#{1,4}\s+\S/],
};

const LANG: Record<string, string> = {
    '.js': 'js', '.mjs': 'js', '.cjs': 'js', '.jsx': 'js', '.ts': 'js', '.tsx': 'js', '.mts': 'js', '.cts': 'js', '.vue': 'js', '.svelte': 'js',
    '.py': 'py', '.pyi': 'py', '.go': 'go', '.rs': 'rs', '.rb': 'rb', '.php': 'php',
    '.java': 'java', '.kt': 'java', '.kts': 'java', '.scala': 'java', '.cs': 'java', '.swift': 'java',
    '.c': 'c', '.h': 'c', '.cc': 'c', '.cpp': 'c', '.cxx': 'c', '.hpp': 'c', '.hh': 'c',
    '.sh': 'sh', '.bash': 'sh', '.zsh': 'sh', '.md': 'md', '.markdown': 'md',
};

/** The definitions in `lines` (0-based slice from `from`), as "line: text", at most `max`. */
export function outline(path: string, lines: string[], from = 0, max = 60): string[] {
    const patterns = PATTERNS[LANG[extname(path).toLowerCase()] ?? ''];
    if (!patterns) return [];
    const out: string[] = [];
    let fence = false;
    for (let i = from; i < lines.length && out.length < max; i++) {
        const line = lines[i]!;
        if (/^\s*(```|~~~)/.test(line)) fence = !fence;
        if (fence || line.length > 400 || !line.trim()) continue;
        if (patterns.some((p) => p.test(line))) {
            const text = line.trim().replace(/\s*\{\s*$/, '');
            out.push(`${i + 1}: ${text.length > 120 ? `${text.slice(0, 120)}…` : text}`);
        }
    }
    return out;
}

/** The note after a read that stops at line `end` (1-based, inclusive) of `lines`. */
export function furtherOn(path: string, lines: string[], end: number): string {
    const defs = outline(path, lines, end);
    const head = `[file has ${lines.length} lines; this read stops at line ${end}`;
    if (!defs.length) return `${head}: read on with offset=${end + 1}]`;
    return `${head}. Further on it defines (line: text):\n${defs.join('\n')}${defs.length >= 60 ? '\n…' : ''}\nRead the part you need with offset and limit.]`;
}
