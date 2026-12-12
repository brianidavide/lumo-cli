// Minimal MCP server over stdio, for tests.
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { z } from 'zod';

const server = new McpServer({ name: 'echo', version: '1.0.0' });
server.registerTool('echo', { description: 'Echo a message', inputSchema: { msg: z.string() }, annotations: { readOnlyHint: true } }, async ({ msg }) => ({
    content: [{ type: 'text', text: `echo: ${msg}` }],
}));
server.registerTool('add', { description: 'Add two numbers', inputSchema: { a: z.number(), b: z.number() } }, async ({ a, b }) => ({
    content: [{ type: 'text', text: String(a + b) }],
}));
server.registerTool('pixel', { description: 'Return a 1x1 PNG' }, async () => ({
    content: [
        { type: 'text', text: 'here' },
        { type: 'image', mimeType: 'image/png', data: 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==' },
    ],
}));
server.registerTool('fail', { description: 'Always fails' }, async () => ({ content: [{ type: 'text', text: 'nope' }], isError: true }));
await server.connect(new StdioServerTransport());
