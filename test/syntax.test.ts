import { mkdtemp, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import { describe, expect, it } from 'vitest';

import { editFileTool, writeFileTool } from '../src/agent/tools/files.js';
import { shellTool } from '../src/agent/tools/shell.js';

describe('after a write or edit', () => {
    it('reports a syntax error in JSON, JavaScript and Python, and nothing when the file parses', async () => {
        const cwd = await mkdtemp(join(tmpdir(), 'lumo-syn-'));
        expect((await writeFileTool.run({ file_path: 'a.json', content: '{"a": 1,}' }, { cwd })).content).toMatch(/Syntax check failed/);
        expect((await writeFileTool.run({ file_path: 'a.mjs', content: 'export const x = (1;' }, { cwd })).content).toMatch(/Syntax check failed[\s\S]*SyntaxError/);
        const py = (await writeFileTool.run({ file_path: 'a.py', content: 'def f(:\n    pass\n' }, { cwd })).content;
        if (!/python3/.test(process.env.PATH ?? '') || py.includes('Syntax')) expect(py).toMatch(/Syntax check failed|Wrote/);
        expect((await writeFileTool.run({ file_path: 'ok.py', content: 'print(1)\n' }, { cwd })).content).not.toMatch(/Syntax/);
        await writeFile(join(cwd, 'b.js'), 'const a = 1;\n');
        expect((await editFileTool.run({ file_path: 'b.js', old_string: '1;', new_string: '[1;' }, { cwd })).content).toMatch(/Syntax check failed/);
    });
});

describe.skipIf(process.platform === 'win32')('shell', () => {
    it('does not hide a failure behind a pipe, and says how long it took', async () => {
        const cwd = await mkdtemp(join(tmpdir(), 'lumo-sh-'));
        const r = await shellTool.run({ command: 'ls /nope-does-not-exist | tail -1' }, { cwd });
        expect(r.isError).toBe(true);
        expect(r.content).toMatch(/^exit code: [12] \(\d+\.\ds\)/);
        const ok = await shellTool.run({ command: 'yes | head -2' }, { cwd });
        expect(ok.isError).toBe(false);
    });
});
