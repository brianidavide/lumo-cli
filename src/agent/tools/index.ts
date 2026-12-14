import { createArtifactTool } from './artifact.js';
import { editFileTool, listDirTool, readFileTool, writeFileTool } from './files.js';
import { fetchUrlTool } from './fetch.js';
import { readOutputTool } from './read-output.js';
import { forgetTool, readSessionTool, rememberTool, searchSessionsTool } from './recall.js';
import { globTool, grepTool } from './search.js';
import { shellTool } from './shell.js';
import type { LocalTool } from './types.js';

export const ALL_TOOLS: LocalTool[] = [
    readFileTool,
    writeFileTool,
    editFileTool,
    listDirTool,
    globTool,
    grepTool,
    shellTool,
    fetchUrlTool,
    readOutputTool,
    searchSessionsTool,
    readSessionTool,
    rememberTool,
    forgetTool,
    createArtifactTool(),
];

export function toolByName(name: string): LocalTool | undefined {
    return ALL_TOOLS.find((t) => t.definition.function.name === name);
}

export type { LocalTool, ToolContext, ToolResult } from './types.js';
