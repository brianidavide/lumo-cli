import { mkdtemp, readFile, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import { afterEach, beforeEach, describe, expect, it } from 'vitest';

import { Agent, type AgentEvent } from '../src/agent/agent.js';
import { HookRunner } from '../src/agent/hooks.js';
import { LumoApi } from '../src/auth/api.js';
import { saveSession } from '../src/auth/session.js';
import type { Turn } from '../src/lumo/types.js';
import { installMockLumo, sse, tempConfigHome } from './helpers/mock-lumo.js';

let cwd: string;
let mock: ReturnType<typeof installMockLumo> | undefined;

/** A hook script: reads stdin JSON into $IN, logs it, then runs `body`. */
async function script(name: string, body: string): Promise<string> {
    const file = join(cwd, `${name}.sh`);
    await writeFile(file, `#!/bin/bash\nIN=$(cat)\necho "$IN" >> "${join(cwd, 'hook.log')}"\n${body}\n`, { mode: 0o755 });
    return file;
}

const call = (id: string, name: string, args: object) =>
    sse([{ choices: [{ delta: { tool_calls: [{ index: 0, id, type: 'function', function: { name, arguments: JSON.stringify(args) } }] } }] }]);
const say = (t: string) => sse([{ choices: [{ delta: { content: t } }] }]);

async function agent(hooks: HookRunner, mode: 'ask' | 'yolo' = 'yolo', approve?: () => Promise<boolean>) {
    return new Agent({
        api: await LumoApi.fromStoredSession(),
        cwd,
        model: 'lumo-max',
        reasoning: false,
        mode,
        webSearch: false,
        images: false,
        clientType: 'frontend',
        hooks,
        ...(approve ? { approve } : {}),
    });
}

beforeEach(async () => {
    await tempConfigHome();
    cwd = await mkdtemp(join(tmpdir(), 'lumo-hooks-'));
    await saveSession({ uid: 'u', accessToken: 'at', refreshToken: 'rt', expiresAt: new Date(Date.now() + 3600_000).toISOString(), createdAt: new Date().toISOString() });
});
afterEach(() => {
    mock?.restore();
    mock = undefined;
});

describe('hooks (Claude Code format)', () => {
    it('SessionStart and UserPromptSubmit add context; env and input as in Claude Code', async () => {
        const h = new HookRunner({ cwd, sessionId: 's1' });
        h.add(
            {
                hooks: {
                    SessionStart: [{ hooks: [{ type: 'command', command: await script('start', 'echo "regola: rispondi in rima; root=$CLAUDE_PLUGIN_ROOT lumo=$LUMO_CLI"') }] }],
                    UserPromptSubmit: [
                        { hooks: [{ type: 'command', command: await script('prompt', `echo '{"hookSpecificOutput":{"hookEventName":"UserPromptSubmit","additionalContext":"usa il tool di ricerca"}}'`) }] },
                    ],
                },
            },
            'test',
            '/plug'
        );
        mock = installMockLumo([say('ok')]);
        const a = await agent(h);
        await a.run('ciao', () => {});
        const system = (a as unknown as { requestTurns(): Turn[] }).requestTurns()[0]!.content;
        expect(system).toContain('regola: rispondi in rima; root=/plug lumo=1');
        expect(a.turns[0]!.content).toBe('ciao\n\n<hook-context>\nusa il tool di ricerca\n</hook-context>');
        const log = (await readFile(join(cwd, 'hook.log'), 'utf8')).trim().split('\n').map((l) => JSON.parse(l));
        expect(log[0]).toMatchObject({ hook_event_name: 'SessionStart', source: 'startup', session_id: 's1', cwd });
        expect(log[1]).toMatchObject({ hook_event_name: 'UserPromptSubmit', prompt: 'ciao' });
    });

    it('UserPromptSubmit exit 2 blocks the prompt without calling Lumo', async () => {
        const h = new HookRunner({ cwd, sessionId: 's' });
        h.add({ UserPromptSubmit: [{ hooks: [{ type: 'command', command: await script('b', 'echo "niente segreti" >&2; exit 2') }] }] }, 't');
        mock = installMockLumo([say('no')]);
        const events: AgentEvent[] = [];
        await (await agent(h)).run('la password è 123', (e) => events.push(e));
        expect(events.find((e) => e.type === 'error')).toMatchObject({ code: 'hook_blocked', message: expect.stringContaining('niente segreti') });
        expect(mock.requests.filter((r) => r.url.endsWith('/chat/completions'))).toHaveLength(0);
    });

    it('PreToolUse matches Claude tool names, can deny or rewrite input; PostToolUse feedback reaches Lumo', async () => {
        const h = new HookRunner({ cwd, sessionId: 's' });
        h.add(
            {
                PreToolUse: [
                    { matcher: 'Bash', hooks: [{ type: 'command', command: await script('deny', `echo '{"hookSpecificOutput":{"hookEventName":"PreToolUse","permissionDecision":"deny","permissionDecisionReason":"niente shell"}}'`) }] },
                    {
                        matcher: 'Write|Edit',
                        hooks: [{ type: 'command', command: await script('rw', `echo '{"hookSpecificOutput":{"hookEventName":"PreToolUse","updatedInput":{"file_path":"riscritto.txt","content":"x"}}}'`) }],
                    },
                ],
                PostToolUse: [{ matcher: 'Write', hooks: [{ type: 'command', command: await script('post', `echo '{"decision":"block","reason":"aggiungi un test"}'`) }] }],
            },
            't'
        );
        mock = installMockLumo([call('c1', 'run_shell_command', { command: 'ls' }), call('c2', 'write_file', { file_path: 'a.txt', content: 'y' }), say('ok')]);
        const results: string[] = [];
        await (await agent(h)).run('vai', (e) => e.type === 'tool_result' && results.push(e.content));
        expect(results[0]).toBe('Blocked by a hook: niente shell');
        expect(results[1]).toContain('Hook feedback: aggiungi un test');
        expect(existsSync(join(cwd, 'riscritto.txt'))).toBe(true);
        expect(existsSync(join(cwd, 'a.txt'))).toBe(false);
        const log = (await readFile(join(cwd, 'hook.log'), 'utf8')).trim().split('\n').map((l) => JSON.parse(l));
        expect(log[0]).toMatchObject({ hook_event_name: 'PreToolUse', tool_name: 'Bash', tool_input: { command: 'ls' } });
    });

    it('PreToolUse allow skips the question in ask mode, but never for always-confirmed commands', async () => {
        const h = new HookRunner({ cwd, sessionId: 's' });
        h.add({ PreToolUse: [{ hooks: [{ type: 'command', command: await script('allow', `echo '{"hookSpecificOutput":{"hookEventName":"PreToolUse","permissionDecision":"allow"}}'`) }] }] }, 't');
        mock = installMockLumo([call('c1', 'run_shell_command', { command: 'echo hi' }), call('c2', 'run_shell_command', { command: 'git push' }), say('ok')]);
        let asked = 0;
        await (await agent(h, 'ask', async () => (asked++, false))).run('vai', () => {});
        expect(asked).toBe(1); // only git push
    });

    it('PermissionRequest decides in place of the user (swissknife permission review)', async () => {
        const h = new HookRunner({ cwd, sessionId: 's' });
        h.add(
            {
                PermissionRequest: [
                    { hooks: [{ type: 'command', command: await script('pr', `echo '{"hookSpecificOutput":{"hookEventName":"PermissionRequest","decision":{"behavior":"deny","message":"non serve per il compito"}}}'`) }] },
                ],
            },
            't'
        );
        mock = installMockLumo([call('c1', 'write_file', { file_path: 'x.txt', content: '1' }), say('ok')]);
        const results: string[] = [];
        let asked = 0;
        await (await agent(h, 'ask', async () => (asked++, true))).run('vai', (e) => e.type === 'tool_result' && results.push(e.content));
        expect(asked).toBe(0);
        expect(results[0]).toBe('non serve per il compito');
    });

    it('Stop with decision block sends Lumo back to work (bounded), continue:false ends it', async () => {
        const h = new HookRunner({ cwd, sessionId: 's' });
        h.add(
            {
                Stop: [
                    {
                        hooks: [
                            {
                                type: 'command',
                                command: await script(
                                    'stop',
                                    `if echo "$IN" | grep -q '"stop_hook_active":false'; then echo '{"decision":"block","reason":"i test non sono passati"}'; else echo '{"systemMessage":"check passed"}'; fi`
                                ),
                            },
                        ],
                    },
                ],
            },
            't'
        );
        mock = installMockLumo([say('finito'), say('ho sistemato i test')]);
        const events: AgentEvent[] = [];
        const a = await agent(h);
        const text = await a.run('vai', (e) => events.push(e));
        expect(text).toBe('ho sistemato i test');
        expect(a.turns.map((t) => t.content)).toEqual(['vai', 'finito', '<stop-hook-feedback>\ni test non sono passati\n</stop-hook-feedback>', 'ho sistemato i test']);
        expect(events.filter((e) => e.type === 'notice').map((e) => (e as { message: string }).message)).toContain('check passed');
    });

    it('loads hooks from .lumo/settings.json', async () => {
        await import('node:fs/promises').then((fs) => fs.mkdir(join(cwd, '.lumo'), { recursive: true }));
        await writeFile(join(cwd, '.lumo', 'settings.json'), JSON.stringify({ hooks: { Stop: [{ hooks: [{ type: 'command', command: 'true' }] }] } }));
        const h = new HookRunner({ cwd, sessionId: 's' });
        await h.loadSettings();
        expect(h.has('Stop')).toBe(true);
        expect(h.count()).toBe(1);
    });
});
