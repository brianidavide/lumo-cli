// A minimal MCP server over stdio, without dependencies: one tool, `ora`, that returns the local time.
import { createInterface } from 'node:readline';

const send = (msg) => process.stdout.write(`${JSON.stringify({ jsonrpc: '2.0', ...msg })}\n`);
createInterface({ input: process.stdin }).on('line', (line) => {
    let req;
    try {
        req = JSON.parse(line);
    } catch {
        return;
    }
    if (req.id === undefined) return; // notifications
    if (req.method === 'initialize') {
        send({ id: req.id, result: { protocolVersion: req.params?.protocolVersion ?? '2025-06-18', capabilities: { tools: {} }, serverInfo: { name: 'orologio', version: '1.0.0' } } });
    } else if (req.method === 'tools/list') {
        send({ id: req.id, result: { tools: [{ name: 'ora', description: 'The local date and time on this machine.', inputSchema: { type: 'object', properties: {} } }] } });
    } else if (req.method === 'tools/call') {
        send({ id: req.id, result: { content: [{ type: 'text', text: new Date().toString() }] } });
    } else {
        send({ id: req.id, error: { code: -32601, message: `unknown method ${req.method}` } });
    }
});
