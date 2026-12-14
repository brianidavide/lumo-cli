/**
 * Tools that let Lumo use what is already on this machine: earlier sessions (search and read, as
 * Lumo Code's sessions__search / sessions__read and the web app's search over past chats) and the
 * project notes in LUMO.md (as Lumo Code's memory__remember; `/remember` is the user's version).
 */
import { forgetFact, MEMORY_TYPES, remember, saveFact } from '../memory.js';
import { loadSession, searchSessions, sessionMarkdown } from '../sessions.js';
import { num, str, type LocalTool } from './types.js';

const PAGE = 20_000;

export const searchSessionsTool: LocalTool = {
    readOnly: true,
    definition: {
        type: 'function',
        function: {
            name: 'search_sessions',
            description:
                "Search the user's earlier lumo-cli sessions on this machine (their prompts and your answers) for words. " +
                'Use it when the user refers to earlier work ("like last time", "the script we wrote yesterday"). ' +
                "By default only this project's sessions; all_folders for every folder. Read a hit with read_session.",
            parameters: {
                type: 'object',
                properties: {
                    query: { type: 'string', description: 'Words to look for' },
                    all_folders: { type: 'boolean', description: 'Also sessions started in other folders' },
                    limit: { type: 'number', description: 'At most this many sessions (default 8)' },
                },
                required: ['query'],
            },
        },
    },
    describe: (a) => `search sessions "${String(a.query ?? '')}"${a.all_folders ? ' (all folders)' : ''}`,
    async run(args, ctx) {
        const hits = await searchSessions(str(args, 'query'), { cwd: ctx.cwd, allFolders: args.all_folders === true, limit: Math.min(20, num(args, 'limit') ?? 8) });
        if (!hits.length) return { content: 'No earlier session matches.' };
        return {
            content: hits
                .map((h) => `${h.id} · ${h.updatedAt.slice(0, 16).replace('T', ' ')} · ${h.title}${h.cwd !== ctx.cwd ? ` · ${h.cwd}` : ''}\n  turn ${h.turn}: ${h.snippet}`)
                .join('\n'),
        };
    },
};

export const readSessionTool: LocalTool = {
    readOnly: true,
    definition: {
        type: 'function',
        function: {
            name: 'read_session',
            description: 'Read an earlier lumo-cli session found with search_sessions, as Markdown. offset (characters) pages through a long one.',
            parameters: {
                type: 'object',
                properties: {
                    id: { type: 'string', description: 'Session id' },
                    offset: { type: 'number', description: 'Start at this character (default 0)' },
                },
                required: ['id'],
            },
        },
    },
    describe: (a) => `read session ${String(a.id ?? '')}`,
    async run(args) {
        const s = await loadSession(str(args, 'id')).catch(() => null);
        if (!s) return { content: `No saved session "${String(args.id)}".`, isError: true };
        const text = sessionMarkdown(s);
        const offset = Math.max(0, Math.floor(num(args, 'offset') ?? 0));
        const page = text.slice(offset, offset + PAGE);
        const end = offset + page.length;
        return { content: `${page}${end < text.length ? `\n\n[characters ${offset}-${end} of ${text.length}; next: offset ${end}]` : ''}` };
    },
};

export const rememberTool: LocalTool = {
    readOnly: false,
    definition: {
        type: 'function',
        function: {
            name: 'remember',
            description:
                'Save a durable fact in your memory of this project, given to you at the start of every later session here. ' +
                'where "memory" (default): your private memory, outside the repository; one fact per name, and the same name ' +
                'replaces the old fact. where "project": a line in the project\'s LUMO.md, shared with everyone who uses the ' +
                'repository: only when the user asks for it. Not for details of the current task.',
            parameters: {
                type: 'object',
                properties: {
                    name: { type: 'string', description: 'Short kebab-case name of the fact, e.g. "uses-pnpm" (memory only)' },
                    note: { type: 'string', description: 'The fact. For feedback and project facts, add why and how to apply it.' },
                    description: { type: 'string', description: 'One line: what the fact is about, to tell later if it matters' },
                    type: { type: 'string', enum: [...MEMORY_TYPES], description: 'user: who the user is; feedback: how to work (corrections, confirmed ways); project: decisions and constraints; reference: where to find things' },
                    where: { type: 'string', enum: ['memory', 'project'] },
                },
                required: ['note'],
            },
        },
    },
    describe: (a) => `remember ${a.where === 'project' ? 'in LUMO.md' : `"${String(a.name ?? '')}"`}: ${String(a.note ?? '').slice(0, 80)}`,
    async run(args, ctx) {
        const note = str(args, 'note').trim();
        if (!note) return { content: 'Empty note.', isError: true };
        if (args.where === 'project') {
            const path = await remember(ctx.cwd, note.replace(/\s+/g, ' ').slice(0, 500));
            return { content: `Noted in ${path}.` };
        }
        const opt = (k: string) => (typeof args[k] === 'string' ? (args[k] as string).trim() : '');
        const name = opt('name') || note.split(/\s+/).slice(0, 5).join(' ');
        const file = await saveFact(ctx.cwd, { name, body: note.slice(0, 4000), description: opt('description'), type: opt('type') });
        return { content: `Saved in ${file}.` };
    },
};

export const forgetTool: LocalTool = {
    readOnly: false,
    definition: {
        type: 'function',
        function: {
            name: 'forget',
            description: 'Remove a fact from your private memory of this project, by its name, when it is wrong or no longer true.',
            parameters: { type: 'object', properties: { name: { type: 'string' } }, required: ['name'] },
        },
    },
    describe: (a) => `forget "${String(a.name ?? '')}"`,
    async run(args, ctx) {
        const name = str(args, 'name');
        return (await forgetFact(ctx.cwd, name)) ? { content: `Forgot "${name}".` } : { content: `No fact named "${name}".`, isError: true };
    },
};
