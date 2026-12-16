// MCP server over stdio that dies on request, for the restart tests. With DIE_MARK set, dying
// leaves that file behind and a server that finds it refuses to start (a restart that fails).
import { existsSync, writeFileSync } from 'node:fs';

import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';

if (process.env.DIE_MARK && existsSync(process.env.DIE_MARK)) process.exit(1);
const server = new McpServer({ name: 'dies', version: '1.0.0' });
server.registerTool('ping', { description: 'Answer pong' }, async () => ({ content: [{ type: 'text', text: `pong ${process.pid}` }] }));
server.registerTool('die', { description: 'Exit the process' }, async () => {
    if (process.env.DIE_MARK) writeFileSync(process.env.DIE_MARK, 'dead');
    setTimeout(() => process.exit(0), 20);
    return { content: [{ type: 'text', text: 'bye' }] };
});
await server.connect(new StdioServerTransport());
