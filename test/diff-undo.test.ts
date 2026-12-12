import { mkdtemp, readFile, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import { afterEach, beforeEach, describe, expect, it } from 'vitest';

import { Agent, type ApprovalRequest } from '../src/agent/agent.js';
import { LumoApi } from '../src/auth/api.js';
import { saveSession } from '../src/auth/session.js';
import { unifiedDiff } from '../src/output/diff.js';
import { installMockLumo, sse, tempConfigHome } from './helpers/mock-lumo.js';

describe('unifiedDiff', () => {
    it('shows a hunk with context around a change', () => {
        const before = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'].join('\n') + '\n';
        const after = before.replace('e\n', 'E\nE2\n');
        expect(unifiedDiff(before, after)).toEqual(['@@ -2,7 +2,8 @@', ' b', ' c', ' d', '-e', '+E', '+E2', ' f', ' g', ' h']);
    });
    it('marks new files and identical content', () => {
        expect(unifiedDiff(null, 'x\ny\n')).toEqual(['+x', '+y']);
        expect(unifiedDiff('same\n', 'same\n')).toEqual(['(no changes)']);
    });
    it('splits distant changes into hunks', () => {
        const lines = Array.from({ length: 30 }, (_, i) => `l${i}`);
        const after = [...lines];
        after[2] = 'X';
        after[25] = 'Y';
        const out = unifiedDiff(lines.join('\n'), after.join('\n'));
        expect(out.filter((l) => l.startsWith('@@'))).toHaveLength(2);
    });
});

describe('approval preview and undo', () => {
    let mock: ReturnType<typeof installMockLumo> | undefined;
    let cwd: string;
    beforeEach(async () => {
        await tempConfigHome();
        cwd = await mkdtemp(join(tmpdir(), 'lumo-undo-'));
        await saveSession({ uid: 'u', accessToken: 'at', refreshToken: 'rt', expiresAt: new Date(Date.now() + 3600_000).toISOString(), createdAt: new Date().toISOString() });
    });
    afterEach(() => mock?.restore());

    const call = (id: string, name: string, args: object) =>
        sse([{ choices: [{ delta: { tool_calls: [{ index: 0, id, type: 'function', function: { name, arguments: JSON.stringify(args) } }] } }] }]);

    it('sends the before/after to the approver, then undoes edits and new files in reverse order', async () => {
        await writeFile(join(cwd, 'a.txt'), 'uno\ndue\n');
        mock = installMockLumo([
            call('c1', 'edit', { file_path: 'a.txt', old_string: 'due', new_string: 'DUE' }),
            call('c2', 'write_file', { file_path: 'b.txt', content: 'nuovo\n' }),
            sse([{ choices: [{ delta: { content: 'fatto' } }] }]),
        ]);
        const reqs: ApprovalRequest[] = [];
        const agent = new Agent({
            api: await LumoApi.fromStoredSession(),
            cwd,
            model: 'lumo-max',
            reasoning: false,
            mode: 'ask',
            webSearch: false,
            images: false,
            clientType: 'frontend',
            approve: async (r) => {
                reqs.push(r);
                return true;
            },
        });
        await agent.run('cambia', () => {});
        expect(reqs[0]!.change).toEqual({ path: join(cwd, 'a.txt'), before: 'uno\ndue\n', after: 'uno\nDUE\n' });
        expect(reqs[1]!.change).toMatchObject({ before: null, after: 'nuovo\n' });
        expect(await readFile(join(cwd, 'a.txt'), 'utf8')).toBe('uno\nDUE\n');

        expect(await agent.undo()).toEqual({ path: join(cwd, 'b.txt'), removed: true });
        expect(existsSync(join(cwd, 'b.txt'))).toBe(false);
        expect(await agent.undo()).toEqual({ path: join(cwd, 'a.txt'), removed: false });
        expect(await readFile(join(cwd, 'a.txt'), 'utf8')).toBe('uno\ndue\n');
        expect(await agent.undo()).toBeUndefined();
    });
});
