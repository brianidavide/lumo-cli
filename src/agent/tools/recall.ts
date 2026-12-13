/**
 * Tools that let Lumo use what is already on this machine: earlier sessions (search and read, as
 * Lumo Code's sessions__search / sessions__read and the web app's search over past chats) and the
 * project notes in LUMO.md (as Lumo Code's memory__remember; `/remember` is the user's version).
 */
import { remember } from '../memory.js';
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
                "Add a short note to the project's LUMO.md, which is given to you at the start of every session here. " +
                'Use it for durable facts the user wants kept (conventions, commands, preferences), not for the current task.',
            parameters: {
                type: 'object',
                properties: { note: { type: 'string', description: 'One line' } },
                required: ['note'],
            },
        },
    },
    describe: (a) => `remember "${String(a.note ?? '').slice(0, 80)}"`,
    async run(args, ctx) {
        const note = str(args, 'note').replace(/\s+/g, ' ').trim();
        if (!note) return { content: 'Empty note.', isError: true };
        const path = await remember(ctx.cwd, note.slice(0, 500));
        return { content: `Noted in ${path}.` };
    },
};
