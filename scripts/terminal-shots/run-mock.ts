/**
 * Starts the real interactive CLI (src/cli/main.ts) against a fake Lumo: `globalThis.fetch` is replaced,
 * so nothing leaves the machine and no quota is used. The fake answers with the rounds of a scenario,
 * paced like a real stream.
 *
 *   tsx scripts/terminal-shots/run-mock.ts <scenario>            run the CLI (config in $XDG_CONFIG_HOME, folder $LUMO_SHOTS_CWD)
 *   tsx scripts/terminal-shots/run-mock.ts --describe <scenario> print {title, steps} as JSON, for the pilot
 *
 * The caller (make-shots.mjs) sets XDG_CONFIG_HOME and HOME to throwaway folders: the user's own session is never read.
 */
import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';

import { SCENARIOS, type Round } from './scenarios.js';

const args = process.argv.slice(2);
const describe = args[0] === '--describe';
const name = describe ? args[1] : args[0];
const scenario = name ? SCENARIOS[name] : undefined;
if (!scenario) {
    process.stderr.write(`unknown scenario "${name ?? ''}"; known: ${Object.keys(SCENARIOS).join(', ')}\n`);
    process.exit(2);
}
const cwd = process.env.LUMO_SHOTS_CWD ?? process.cwd();

if (describe) {
    process.stdout.write(JSON.stringify({ title: scenario.title, steps: scenario.steps(cwd), env: scenario.env ?? {} }));
    process.exit(0);
}

const sleep = (ms: number, signal?: AbortSignal) =>
    new Promise<void>((resolve) => {
        const t = setTimeout(resolve, ms);
        signal?.addEventListener('abort', () => (clearTimeout(t), resolve()), { once: true });
    });

function installFakeLumo(rounds: Round[]): void {
    let next = 0;
    const encoder = new TextEncoder();
    globalThis.fetch = (async (input: unknown, init: { signal?: AbortSignal } = {}) => {
        const url = String(input);
        if (/\/v1\/chat\/completions$/.test(url)) {
            const round = rounds[next++] ?? [{ sse: { choices: [{ delta: { content: '(fine degli scenari)' }, finish_reason: 'stop' }] } }];
            const signal = init.signal;
            const stream = new ReadableStream<Uint8Array>({
                async start(controller) {
                    for (const piece of round) {
                        if (piece.wait) await sleep(piece.wait, signal);
                        if (signal?.aborted) break;
                        controller.enqueue(encoder.encode(`data: ${JSON.stringify(piece.sse)}\n\n`));
                    }
                    controller.close();
                },
            });
            return new Response(stream, { status: 200, headers: { 'content-type': 'text/event-stream' } });
        }
        if (/\/ai\/v1\/limits$/.test(url)) return Response.json({ limits: { lite: 94, max: 37, images: 10 } });
        if (/\/models$/.test(url) || url.includes('/ai/v1/models')) {
            return Response.json({ data: ['lumo-lite', 'lumo-max', 'auto'].map((id) => ({ id, max_context_length: 128_000 })) });
        }
        return new Response('not found', { status: 404 });
    }) as typeof fetch;
}

// The project the scenario works in.
for (const [file, text] of Object.entries(scenario.files)) {
    const path = join(cwd, file);
    await mkdir(dirname(path), { recursive: true });
    await writeFile(path, text);
}

for (const [file, text] of Object.entries(scenario.config ?? {})) {
    const path = join(process.env.XDG_CONFIG_HOME ?? '', 'lumo-cli', file);
    await mkdir(dirname(path), { recursive: true });
    await writeFile(path, text());
}

// A signed-in session for the fake (config folder is the throwaway one).
const { saveSession } = await import('../../src/auth/session.js');
await saveSession({
    uid: 'uid-shots',
    accessToken: 'at',
    refreshToken: 'rt',
    expiresAt: new Date(Date.now() + 3600_000).toISOString(),
    createdAt: new Date().toISOString(),
});

installFakeLumo(scenario.rounds(cwd));
process.argv = [process.argv[0]!, 'lumo-cli', ...scenario.args(cwd)];
await import('../../src/cli/main.js');
