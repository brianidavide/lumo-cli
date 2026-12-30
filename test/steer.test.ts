import { mkdtempSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';

import { beforeEach, describe, expect, it } from 'vitest';

import { Agent, STEER_PREFIX } from '../src/agent/agent.js';
import type { LocalTool } from '../src/agent/tools/types.js';
import { LumoApi } from '../src/auth/api.js';
import { saveSession } from '../src/auth/session.js';
import { clipboardImage, Pastes } from '../src/cli/clipboard.js';
import { installMockLumo, sse, tempConfigHome } from './helpers/mock-lumo.js';

beforeEach(async () => {
    await tempConfigHome();
    process.env.LUMO_CLI_SESSION_STORE = 'file';
    await saveSession({ uid: 'u', accessToken: 'a', refreshToken: 'r', expiresAt: new Date(Date.now() + 3600e3).toISOString(), createdAt: 'x' });
});

describe('steer', () => {
    it('a message given during a turn is read at the next step; one given too late is handed back', async () => {
        let agent!: Agent;
        const slow: LocalTool = {
            readOnly: true,
            definition: { type: 'function', function: { name: 'slow', description: 'x', parameters: { type: 'object', properties: {} } } },
            describe: () => 'slow',
            run: async () => {
                agent.steer('usa Python, non Bash'); // typed while the tool runs
                return { content: 'done' };
            },
        };
        const mock = installMockLumo([
            sse([{ choices: [{ delta: { tool_calls: [{ index: 0, id: 'c1', type: 'function', function: { name: 'slow', arguments: '{}' } }] } }] }]),
            sse([{ choices: [{ delta: { content: 'ok, Python' } }] }]),
        ]);
        try {
            agent = new Agent({
                api: await LumoApi.fromStoredSession(),
                cwd: mkdtempSync(join(tmpdir(), 'lumo-test-')), // an empty folder: lumo-cli looks through it before working
                model: 'lumo-lite',
                reasoning: false,
                mode: 'yolo',
                webSearch: false,
                images: false,
                clientType: 'frontend',
                extraTools: [slow],
            });
            const notices: string[] = [];
            await agent.run('fai uno script', (e) => {
                if (e.type === 'notice') notices.push(e.message);
            });
            const steerTurn = agent.turns.find((t) => t.role === 'user' && t.content.startsWith(STEER_PREFIX));
            expect(steerTurn?.content).toBe(`${STEER_PREFIX}\nusa Python, non Bash`);
            // It comes after the tool result, before Lumo's next answer.
            const roles = agent.turns.map((t) => t.role);
            expect(roles.indexOf('user', 1)).toBeGreaterThan(roles.indexOf('tool_result'));
            expect(notices).toContain('Lumo reads your message now');
            expect(agent.takeSteering()).toEqual([]);
            agent.steer('troppo tardi');
            expect(agent.takeSteering()).toEqual(['troppo tardi']);
        } finally {
            mock.restore();
        }
    });
});

describe('pasted text', () => {
    it('long or multi-line pastes are folded and expanded marked as pasted', () => {
        const p = new Pastes();
        expect(p.fold('breve')).toBeUndefined();
        expect(p.fold('a\nb\nc')).toBe('[Pasted text #1 +3 lines]');
        expect(p.fold('x'.repeat(900))).toBe('[Pasted text #2 900 chars]');
        expect(p.expand('guarda [Pasted text #1 +3 lines] e dimmi')).toBe('guarda \n<pasted_text n="1">\na\nb\nc\n</pasted_text>\n e dimmi');
        expect(p.expand('[Pasted text #9 +2 lines]')).toBe('[Pasted text #9 +2 lines]');
    });

    it('no clipboard tool means no image, without errors', async () => {
        expect(await clipboardImage('linux', { PATH: '/nonexistent' })).toBeUndefined();
    });
});
