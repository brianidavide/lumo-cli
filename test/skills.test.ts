import { mkdir, mkdtemp, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import { afterEach, beforeEach, describe, expect, it } from 'vitest';

import { Agent, type AgentEvent } from '../src/agent/agent.js';
import { loadSkills, parseSkillMarkdown, skillCatalogue, skillDirs, skillTools } from '../src/agent/skills.js';
import { LumoApi } from '../src/auth/api.js';
import { saveSession } from '../src/auth/session.js';
import type { Turn } from '../src/lumo/types.js';
import { installMockLumo, sse, tempConfigHome } from './helpers/mock-lumo.js';

let cwd: string;

async function makeSkill(root: string, folder: string, md: string, files: Record<string, string> = {}) {
    const dir = join(root, folder);
    await mkdir(dir, { recursive: true });
    await writeFile(join(dir, 'SKILL.md'), md);
    for (const [p, c] of Object.entries(files)) {
        await mkdir(join(dir, p, '..'), { recursive: true });
        await writeFile(join(dir, p), c);
    }
}

beforeEach(async () => {
    await tempConfigHome();
    cwd = await mkdtemp(join(tmpdir(), 'lumo-skill-'));
    await saveSession({ uid: 'u', accessToken: 'at', refreshToken: 'rt', expiresAt: new Date(Date.now() + 3600_000).toISOString(), createdAt: new Date().toISOString() });
    await makeSkill(
        join(cwd, '.lumo', 'skills'),
        'fatture',
        '---\nname: Fatture\ndescription: |\n  Crea fatture italiane\n  con IVA.\n---\n# Fatture\nUsa sempre il 22%.\n',
        { 'templates/fattura.md': '# FATTURA {{n}}', 'scripts/totale.py': 'import sys\nprint(round(float(sys.argv[1]) * 1.22, 2))\n' }
    );
    await makeSkill(join(cwd, '.lumo', 'skills'), 'vuota', '---\nname: vuota\n---\n');
});

describe('skills', () => {
    it('parses SKILL.md frontmatter, including block scalars', () => {
        expect(parseSkillMarkdown('---\nname: "A b"\ndescription: >\n  uno\n  due\n---\nCorpo')).toEqual({
            frontmatter: { name: 'A b', description: 'uno due' },
            body: 'Corpo',
        });
    });

    it('discovers skills and builds the catalogue', async () => {
        const skills = await loadSkills(skillDirs(cwd));
        expect(skills.map((s) => [s.handle, s.description])).toEqual([
            ['fatture', 'Crea fatture italiane\ncon IVA.'],
            ['vuota', ''],
        ]);
        expect(skillCatalogue(skills)).toContain('- fatture: Crea fatture italiane con IVA.');
    });

    it('loads instructions with the file list, reads files, refuses escapes, runs scripts', async () => {
        const [use, read, exec] = skillTools(await loadSkills(skillDirs(cwd)));
        const loaded = JSON.parse((await use!.run({ name: '/Fatture' }, { cwd })).content);
        expect(loaded).toMatchObject({ ok: true, skill: 'fatture', instructions: '# Fatture\nUsa sempre il 22%.' });
        expect(loaded.files).toEqual(['scripts/totale.py', 'templates/fattura.md']);
        expect((await use!.run({ name: 'vuota' }, { cwd })).isError).toBe(true);
        expect((await use!.run({ name: 'nope' }, { cwd })).content).toContain('Use one of: fatture, vuota');

        expect(JSON.parse((await read!.run({ skill: 'fatture', path: 'templates/fattura.md' }, { cwd })).content).content).toBe('# FATTURA {{n}}');
        expect((await read!.run({ skill: 'fatture', path: '../../../etc/passwd' }, { cwd })).isError).toBe(true);
        expect((await read!.run({ skill: 'fatture', path: '/etc/passwd' }, { cwd })).isError).toBe(true);

        const out = await exec!.run({ skill: 'fatture', path: 'scripts/totale.py', args: ['100'] }, { cwd });
        expect(out.content).toContain('122.0');
        expect(exec!.exec).toBe(true);
    });

    it('agent: catalogue in the system prompt, script runs need approval in ask mode', async () => {
        const mock = installMockLumo([
            sse([{ choices: [{ delta: { tool_calls: [{ index: 0, id: 'c1', type: 'function', function: { name: 'execute_skill_script', arguments: '{"skill":"fatture","path":"scripts/totale.py","args":["10"]}' } }] } }] }]),
            sse([{ choices: [{ delta: { content: 'ok' } }] }]),
        ]);
        try {
            const asked: string[] = [];
            const agent = new Agent({
                api: await LumoApi.fromStoredSession(),
                cwd,
                model: 'lumo-max',
                reasoning: false,
                mode: 'ask',
                webSearch: false,
                images: false,
                clientType: 'frontend',
                skills: await loadSkills(skillDirs(cwd)),
                approve: async (r) => {
                    asked.push(r.summary);
                    return true;
                },
            });
            const system = (agent as unknown as { requestTurns(): Turn[] }).requestTurns()[0]!.content;
            expect(system).toContain('[Available skills');
            const events: AgentEvent[] = [];
            await agent.run('totale di 10', (e) => events.push(e));
            expect(asked).toEqual(['run skill script fatture/scripts/totale.py 10']);
            expect(events.find((e) => e.type === 'tool_result')).toMatchObject({ isError: false });
            const names = mock.requests[0]!.body.tools.map((t: any) => t.function?.name ?? t.name);
            expect(names).toEqual(expect.arrayContaining(['use_skill', 'read_skill_file', 'execute_skill_script']));
        } finally {
            mock.restore();
        }
    });
});
