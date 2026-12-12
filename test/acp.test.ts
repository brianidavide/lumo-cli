import { describe, expect, it } from 'vitest';

import { eventToUpdates, mcpServersFromAcp, permissionRequest, promptFromBlocks } from '../src/acp/translate.js';

describe('ACP translation', () => {
    it('maps agent events to session updates', () => {
        expect(eventToUpdates({ type: 'text', text: 'ciao' }, '/p')).toEqual([{ sessionUpdate: 'agent_message_chunk', content: { type: 'text', text: 'ciao' } }]);
        expect(eventToUpdates({ type: 'reasoning', text: 'hm' }, '/p')[0]).toMatchObject({ sessionUpdate: 'agent_thought_chunk' });
        const [call] = eventToUpdates({ type: 'tool_use', id: 't1', name: 'read_file', input: { file_path: 'a.txt' }, local: true }, '/p');
        expect(call).toMatchObject({ sessionUpdate: 'tool_call', toolCallId: 't1', kind: 'read', status: 'in_progress', title: 'read a.txt', locations: [{ path: '/p/a.txt' }] });
        expect(eventToUpdates({ type: 'tool_result', id: 't1', content: 'x', isError: true }, '/p')[0]).toMatchObject({ sessionUpdate: 'tool_call_update', status: 'failed' });
        expect(eventToUpdates({ type: 'round_start', round: 1 }, '/p')).toEqual([]);
    });

    it('turns prompt blocks into a prompt: text, images, embedded files, file links as @mentions', () => {
        const r = promptFromBlocks(
            [
                { type: 'text', text: 'guarda' },
                { type: 'image', mimeType: 'image/png', data: 'AAAA' },
                { type: 'resource', resource: { uri: 'file:///p/src/a.ts', text: 'let a = 1;' } },
                { type: 'resource_link', uri: 'file:///p/b%20c.md', name: 'b c.md' },
            ],
            '/p'
        );
        expect(r.images).toHaveLength(1);
        expect(r.text).toBe('guarda\nsrc/a.ts:\n```\nlet a = 1;\n```\n@"/p/b c.md"');
    });

    it('converts the editor MCP servers', () => {
        expect(
            mcpServersFromAcp([
                { name: 'fs', command: 'node', args: ['s.js'], env: [{ name: 'K', value: 'v' }] },
                { type: 'http', name: 'web', url: 'https://x/mcp', headers: [{ name: 'Authorization', value: 'Bearer t' }] },
            ])
        ).toEqual({
            fs: { type: 'stdio', command: 'node', args: ['s.js'], env: { K: 'v' } },
            web: { type: 'http', url: 'https://x/mcp', headers: { Authorization: 'Bearer t' } },
        });
    });

    it('offers "always" only for calls that may skip the question, with a diff for edits', () => {
        const edit = permissionRequest({ name: 'edit', summary: 'edit a.txt', input: { file_path: 'a.txt' }, change: { path: '/p/a.txt', before: 'x', after: 'y' } }, 'p1', '/p');
        expect(edit.options.map((o) => o.optionId)).toEqual(['allow_once', 'allow_always', 'reject_once']);
        expect(edit.toolCall.content).toEqual([{ type: 'diff', path: '/p/a.txt', oldText: 'x', newText: 'y' }]);
        const risky = permissionRequest({ name: 'run_shell_command', summary: '$ git push', input: {}, reason: 'pushes to a remote' }, 'p2', '/p');
        expect(risky.options.map((o) => o.optionId)).toEqual(['allow_once', 'reject_once']);
    });
});
