#!/usr/bin/env node
// Serve una cartella su una porta fissa, finché il processo vive (per Chrome MCP). Uso: node servi.mjs <cartella> <porta>
import {pathToFileURL} from 'node:url';
const {servi} = await import(pathToFileURL('/home/dev/.claude/plugins/cache/swissknife/swissknife/0.56.2/skills/design-system-generator/scripts/lib/servi.mjs').href);
const s = await servi(process.argv[2], {porta: +process.argv[3] || 0, fresco: true});
console.log(`servo ${process.argv[2]} su http://127.0.0.1:${s.address().port}/`);
