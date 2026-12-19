/**
 * The task list (as Claude Code's TodoWrite): for work of several steps Lumo writes the whole list
 * each time it changes, with one item in progress; the terminal shows it whole. Stateless: the list
 * lives in the conversation.
 */
import type { LocalTool } from './types.js';

const MARK: Record<string, string> = { pending: '☐', in_progress: '◐', completed: '☑' };

export const todoTool: LocalTool = {
    readOnly: true,
    definition: {
        type: 'function',
        function: {
            name: 'todo_write',
            description:
                'Keep a task list for work of three or more steps, or when the user gives several things to do. Send the whole ' +
                'list every time: when you plan, when you start an item (exactly one in_progress), and as soon as one is done ' +
                '(completed only when it is really done and checked, not when tried). Add the items you discover along the way. ' +
                'Not for a single quick action or a question.',
            parameters: {
                type: 'object',
                properties: {
                    todos: {
                        type: 'array',
                        items: {
                            type: 'object',
                            properties: {
                                content: { type: 'string', description: 'What to do, in the imperative' },
                                status: { type: 'string', enum: ['pending', 'in_progress', 'completed'] },
                            },
                            required: ['content', 'status'],
                        },
                    },
                },
                required: ['todos'],
            },
        },
    },
    describe: (a) => {
        const list = Array.isArray(a.todos) ? (a.todos as { status?: string }[]) : [];
        return `tasks: ${list.filter((t) => t.status === 'completed').length}/${list.length} done`;
    },
    async run(args) {
        if (!Array.isArray(args.todos)) return { content: 'todos must be a list of {content, status}.', isError: true };
        const items = (args.todos as { content?: unknown; status?: unknown }[])
            .filter((t) => t && typeof t.content === 'string' && t.content.trim())
            .map((t) => ({ content: String(t.content).trim(), status: MARK[String(t.status)] ? String(t.status) : 'pending' }));
        if (!items.length) return { content: 'The task list is empty.' };
        const doing = items.filter((t) => t.status === 'in_progress').length;
        const note = doing > 1 ? '\n(more than one item is in progress: keep exactly one)' : '';
        return { content: items.map((t) => `${MARK[t.status]} ${t.content}`).join('\n') + note };
    },
};
