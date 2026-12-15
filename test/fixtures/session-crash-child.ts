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
// If the test goes away without killing this process (its stdin closes), stop: never run on alone.
process.stdin.on('end', () => process.exit(0)).on('error', () => process.exit(0)).resume();
setTimeout(() => process.exit(0), 120_000).unref();
process.env.LUMO_CLI_SESSION_STORE = 'file';

const call = (callId: string, command: string) =>
    sse([
        { choices: [{ delta: { tool_calls: [{ index: 0, id: callId, function: { name: 'run_shell_command', arguments: JSON.stringify({ command }) } }] }, finish_reason: 'tool_calls' }] },
        '[DONE]',
    ]);

if (mode === 'commands') {
    // A command in the background, then one in the foreground that does not end: the test then ends this process.
    const marker = id;
    await saveSession({ uid: 'u', accessToken: 'at', refreshToken: 'rt', expiresAt: new Date(Date.now() + 3600_000).toISOString(), createdAt: new Date().toISOString() });
    const bg = sse([
        { choices: [{ delta: { tool_calls: [{ index: 0, id: 'b1', function: { name: 'run_shell_command', arguments: JSON.stringify({ command: `sleep ${marker}`, run_in_background: true }) } }] }, finish_reason: 'tool_calls' }] },
        '[DONE]',
    ]);
    installMockLumo([bg, call('f1', `sleep ${marker}`)]);
    const agent = new Agent({ api: await LumoApi.fromStoredSession(), cwd, model: 'lumo-max', reasoning: false, mode: 'yolo', webSearch: false, images: false, clientType: 'frontend' });
    await agent.run('due comandi', () => undefined);
} else if (mode === 'request') {
    await saveSession({ uid: 'u', accessToken: 'at', refreshToken: 'rt', expiresAt: new Date(Date.now() + 3600_000).toISOString(), createdAt: new Date().toISOString() });
    installMockLumo([call('c1', 'echo primo-passo-fatto'), call('c2', 'while kill -0 $PPID 2>/dev/null; do sleep 0.2; done')]);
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
