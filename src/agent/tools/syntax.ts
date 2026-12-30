/**
 * A quick syntax check after a file is written or edited, so that a broken script, module or JSON is
 * seen at once instead of three steps later (seen in the benchmark: an unclosed bracket found only when
 * the user ran the script). Only checkers that are already on the machine: JSON in process, JavaScript
 * with this Node, Python with python3 when present. Never runs the file.
 */
import { execFile } from 'node:child_process';
import { extname } from 'node:path';

function check(bin: string, args: string[]): Promise<string | undefined> {
    return new Promise((resolve) => {
        execFile(bin, args, { timeout: 10_000, windowsHide: true }, (err, _out, stderr) => {
            if (!err) return resolve(undefined);
            // The checker itself is missing or timed out: say nothing.
            if ((err as NodeJS.ErrnoException).code === 'ENOENT' || err.killed) return resolve(undefined);
            resolve(String(stderr || err.message).trim().split('\n').slice(-6).join('\n'));
        });
    });
}

/** The syntax error in the file just written, or undefined when it parses (or cannot be checked). */
export async function syntaxProblem(file: string, content: string): Promise<string | undefined> {
    const ext = extname(file).toLowerCase();
    if (ext === '.json') {
        try {
            JSON.parse(content);
            return undefined;
        } catch (e) {
            return (e as Error).message;
        }
    }
    // In the standalone executable process.execPath is lumo-cli itself: use the node on PATH, if any.
    const node = process.env.LUMO_CLI_BUNDLED === '1' ? 'node' : process.execPath;
    if (ext === '.js' || ext === '.mjs' || ext === '.cjs') return check(node, ['--check', file]);
    if (ext === '.py') return check('python3', ['-c', 'import ast,sys; ast.parse(open(sys.argv[1], encoding="utf-8").read(), sys.argv[1])', file]);
    return undefined;
}

export function syntaxNote(problem: string | undefined): string {
    return problem ? `\nSyntax check failed (the file was saved anyway; fix it before going on):\n${problem}` : '';
}
