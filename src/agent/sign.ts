/**
 * `/sign`: Lumo's commits end with a Co-authored-by trailer, as in Lumo Code (off by default).
 * The trailer is added to a `git commit` only when everything before it in the command is plain
 * text that this scan reads the way the shell does: any quote, `$`, backtick, backslash, comment,
 * subshell or redirection before it and the command is left as it is. Better unsigned than a
 * trailer spliced into the wrong place.
 */
export const DEFAULT_SIGNATURE = 'Co-authored-by: Lumo <lumo@proton.me>';

const GLOBAL_OPTION = String.raw`(?:--no-pager|-P|--no-optional-locks|--no-replace-objects|--git-dir=[\w./~-]+|--work-tree=[\w./~-]+|-C\s+[\w./~-]+|-c\s+[\w.-]+=[\w./:,-]*)`;
const GIT_COMMIT = new RegExp(String.raw`(^|[;&|\n]\s*)git((?:[ \t]+${GLOBAL_OPTION})*)[ \t]+commit(?=[ \t\n;&|]|$)`);

export function withTrailer(command: string, signature: string): string | undefined {
    if (/co-authored-by/i.test(command) || /--trailer\b/.test(command)) return undefined;
    const m = GIT_COMMIT.exec(command);
    if (!m) return undefined;
    const end = m.index + m[0].length;
    const before = command.slice(0, end);
    if (/['"`$\\#()<>{}\r@%‘’“”]/.test(before)) return undefined;
    return `${before} --trailer '${signature.replace(/'/g, `'\\''`)}'${command.slice(end)}`;
}
