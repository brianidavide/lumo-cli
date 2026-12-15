/**
 * Child process for session-save.test.ts, killed with SIGKILL by the test.
 * `request <id> <cwd>`: one request with a finished tool step, then a step that never ends.
 * `write <id> <cwd>`: rewrites a large session again and again, without pause.
 */
import { Agent } from '../../src/agent/agent.js';
import { saveTurns, withProgressSaves } from '../../src/agent/sessions.js';
import { LumoApi } from '../../src/auth/api.js';
import { saveSession } from '../../src/auth/session.js';
import type { Turn } from '../../src/lumo/types.js';
import { installMockLumo, sse } from '../helpers/mock-lumo.js';

const [mode, id, cwd] = process.argv.slice(2) as [string, string, string];
process.env.LUMO_CLI_SESSION_STORE = 'file';

const call = (callId: string, command: string) =>
    sse([
        { choices: [{ delta: { tool_calls: [{ index: 0, id: callId, function: { name: 'run_shell_command', arguments: JSON.stringify({ command }) } }] }, finish_reason: 'tool_calls' }] },
        '[DONE]',
    ]);

if (mode === 'request') {
    await saveSession({ uid: 'u', accessToken: 'at', refreshToken: 'rt', expiresAt: new Date(Date.now() + 3600_000).toISOString(), createdAt: new Date().toISOString() });
    installMockLumo([call('c1', 'echo primo-passo-fatto'), call('c2', 'sleep 600')]);
    const agent = new Agent({ api: await LumoApi.fromStoredSession(), cwd, model: 'lumo-max', reasoning: false, mode: 'yolo', webSearch: false, images: false, clientType: 'frontend' });
    await withProgressSaves(agent, () => saveTurns(id, cwd, agent.turns), () => agent.run('un compito lungo', () => undefined), undefined, 0);
} else {
    const turns: Turn[] = Array.from({ length: 400 }, (_, i) => ({ role: i % 2 ? 'assistant' : 'user', content: `${i} ${'x'.repeat(20_000)}` }));
    // The first save is complete before the test may kill: on a slow machine it can take a while.
    turns[0] = { role: 'user', content: 'giro 0' };
    await saveTurns(id, cwd, turns);
    process.stdout.write('ready\n');
    for (let n = 0; ; n++) {
        turns[0] = { role: 'user', content: `giro ${n}` };
        await saveTurns(id, cwd, turns);
    }
}
