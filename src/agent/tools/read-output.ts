/**
 * Long tool output kept whole on this machine. A tool result over the size limit reaches Lumo cut in
 * the middle, with an id; `read_output` then reads the full text in pages or greps it, instead of the
 * omitted part being lost (as the Lumo desktop app's `tool_results__read` and Lumo Code's
 * `bash__output` do). Only the last MAX_KEPT outputs are kept, in memory, for this process.
 */
import { MAX_KEPT, storedOutput } from './output-store.js';
import { num, str, type LocalTool } from './types.js';

const PAGE = 20_000;

export const readOutputTool: LocalTool = {
    definition: {
        type: 'function',
        function: {
            name: 'read_output',
            description:
                'Read the full text of a tool output that was shortened (it says "full output: out-N") or cleared from the conversation to save room ("read it back with read_output id out-N"). ' +
                'Give `offset` (character) to page through it, or `grep` (a regular expression) to get only the matching lines with their line numbers.',
            parameters: {
                type: 'object',
                properties: {
                    id: { type: 'string', description: 'The id from the shortened output, e.g. out-3' },
                    offset: { type: 'number', description: 'Start at this character (default 0)' },
                    grep: { type: 'string', description: 'Only lines matching this regular expression' },
                },
                required: ['id'],
            },
        },
    },
    readOnly: true,
    describe: (a) => `read ${String(a.id ?? '')}${a.grep ? ` grep ${String(a.grep)}` : a.offset ? ` from ${String(a.offset)}` : ''}`,
    async run(args) {
        const id = str(args, 'id');
        const text = storedOutput(id);
        if (text === undefined) return { content: `No stored output "${id}" (only the last ${MAX_KEPT} are kept, in this session).`, isError: true };
        const grep = typeof args.grep === 'string' && args.grep ? args.grep : undefined;
        if (grep) {
            let re: RegExp;
            try {
                re = new RegExp(grep, 'i');
            } catch (error) {
                return { content: `Invalid regular expression: ${(error as Error).message}`, isError: true };
            }
            const hits = text
                .split('\n')
                .map((line, i) => ({ line, n: i + 1 }))
                .filter(({ line }) => re.test(line))
                .map(({ line, n }) => `${n}: ${line}`);
            const out = hits.join('\n');
            return { content: hits.length ? (out.length > PAGE ? `${out.slice(0, PAGE)}\n[... more matches; narrow the pattern]` : out) : 'No matching lines' };
        }
        const offset = Math.max(0, Math.floor(num(args, 'offset') ?? 0));
        const page = text.slice(offset, offset + PAGE);
        const end = offset + page.length;
        return {
            content: `${page}${end < text.length ? `\n\n[characters ${offset}-${end} of ${text.length}; next: offset ${end}]` : `\n\n[end, ${text.length} characters]`}`,
        };
    },
};
