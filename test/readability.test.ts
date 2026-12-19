import { readFileSync } from 'node:fs';
import { mkdtemp } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { PassThrough } from 'node:stream';

import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { Agent, type AgentEvent } from '../src/agent/agent.js';
import { LumoApi } from '../src/auth/api.js';
import { saveSession } from '../src/auth/session.js';
import { displayWidth, stripAnsi } from '../src/cli/screen.js';
import { TextRenderer } from '../src/output/text.js';
import { commandBlock, splitCommand, toolLabel } from '../src/output/toolline.js';
import { styleInline, Wrapper } from '../src/output/wrap.js';
import { installMockLumo, sse, tempConfigHome } from './helpers/mock-lumo.js';

const LONG =
    'cd "/workspace/sito demo" && for h in cms.example.test qr.example.test sync.example.test feed.example.test; do echo "=== $h CORS/methods ==="; ' +
    'curl -sk -o /dev/null -D- -X POST -H "Origin: https://evil.example" "https://$h/" --max-time 10 | head -20; echo "--- GET with Origin:"; ' +
    'curl -sk -o /dev/null -D- -H "Origin: https://evil.example" "https://$h/" --max-time 10 | grep -i -E "access-control|HTTP/"; done';

function capture(cols = 80, pretty = true) {
    const out = new PassThrough();
    let printed = '';
    out.on('data', (d) => (printed += String(d)));
    (out as unknown as { columns: number }).columns = cols;
    const r = new TextRenderer(out, true, pretty);
    return { r, text: () => printed };
}

// ---- 1. a ``` block ends -------------------------------------------------------------------------

describe('text after a code block', () => {
    function render(text: string, width = 30, chunk = 3) {
        let out = '';
        const w = new Wrapper((s) => (out += s), () => width, { base: '', gutter: '' });
        for (let i = 0; i < text.length; i += chunk) w.push(text.slice(i, i + chunk));
        w.end();
        return out;
    }
    const AFTER = 'Dopo il blocco **grassetto** e un testo abbastanza lungo da andare a capo.';

    it('goes back to normal: wrapped, with Markdown, not painted as code', () => {
        for (const chunk of [1, 3, 100]) {
            const out = render(`Prima\n\`\`\`sh\ncurl -sI https://x | grep -i y\n\`\`\`\n${AFTER}\n`, 30, chunk);
            const after = out.slice(out.lastIndexOf('```') + 3);
            expect(after).not.toContain('\x1b[36m'); // the code colour
            const lines = stripAnsi(after).split('\n').filter(Boolean);
            expect(lines.length).toBeGreaterThan(1);
            for (const l of lines) expect(displayWidth(l)).toBeLessThanOrEqual(30);
            expect(stripAnsi(after).replace(/\s+/g, ' ').trim()).toBe(AFTER.replace('**', '').replace('**', ''));
            expect(after).toContain('\x1b[1mgrassetto');
        }
    });

    it('a line of code that starts with a backtick does not end the block', () => {
        const out = render('```\n`echo` uno\n`\n``\nancora codice lungo lungo lungo lungo lungo\n```\nfuori dal blocco con parole che vanno a capo bene\n', 30, 2);
        const code = out.slice(0, out.lastIndexOf('```'));
        expect(stripAnsi(code)).toContain('ancora codice lungo lungo lungo lungo lungo');
        const after = out.slice(out.lastIndexOf('```') + 3);
        expect(after).not.toContain('\x1b[36m');
        expect(stripAnsi(after).trim().split('\n').length).toBeGreaterThan(1);
    });

    it('a block that is closed by the end of the text leaves nothing held back', () => {
        expect(stripAnsi(render('```\ncodice\n`', 30, 2))).toBe('```\ncodice\n`\n');
    });
});

// ---- 2. yolo: the notice is seen, the whole command is shown ------------------------------------------

describe('yolo: a risky call that went ahead', () => {
    const notice = { type: 'notice', message: 'yolo: not asked (sends data to the network)', call: { name: 'run_shell_command', input: { command: LONG } } } as const;

    it('shows the whole command under the cut tool line, then the notice with a mark', () => {
        const { r, text } = capture(80);
        r.handle({ type: 'tool_use', id: 'c1', name: 'run_shell_command', input: { command: LONG }, local: true });
        r.handle(notice);
        r.handle({ type: 'tool_result', id: 'c1', content: 'exit code: 0', isError: false });
        const lines = stripAnsi(text()).split('\n');
        expect(lines[0]!.startsWith('● $ cd')).toBe(true);
        expect(lines[0]!.endsWith('…')).toBe(true);
        const noticeAt = lines.findIndex((l) => l.includes('yolo: not asked'));
        expect(lines[noticeAt]).toBe('  ⎿ ! yolo: not asked (sends data to the network)');
        const block = lines.slice(1, noticeAt);
        expect(block.length).toBeGreaterThan(3);
        for (const l of block) expect(l.startsWith('    ')).toBe(true);
        expect(block.join(' ').replace(/\s+/g, ' ')).toContain(LONG.replace(/\s+/g, ' ').slice(-60));
    });

    it('says nothing more when the tool line already shows the call', () => {
        const { r, text } = capture(80);
        r.handle({ type: 'tool_use', id: 'c1', name: 'run_shell_command', input: { command: 'curl -X POST http://127.0.0.1:1/x' }, local: true });
        r.handle({ ...notice, call: { name: 'run_shell_command', input: { command: 'curl -X POST http://127.0.0.1:1/x' } } });
        expect(stripAnsi(text()).split('\n').filter(Boolean)).toHaveLength(2);
    });

    it('is yellow, not grey like the output around it', async () => {
        const tty = process.stdout.isTTY;
        (process.stdout as { isTTY?: boolean }).isTTY = true;
        vi.resetModules();
        try {
            const { TextRenderer: Colour } = await import('../src/output/text.js');
            const out = new PassThrough();
            let printed = '';
            out.on('data', (d) => (printed += String(d)));
            (out as unknown as { columns: number }).columns = 80;
            const r = new Colour(out, true, true);
            r.handle({ type: 'tool_use', id: 'c1', name: 'run_shell_command', input: { command: LONG }, local: true });
            r.handle(notice);
            const line = printed.split('\n').find((l) => l.includes('yolo: not asked'))!;
            expect(line).toContain('\x1b[33m');
            expect(line).not.toContain('\x1b[2m');
        } finally {
            (process.stdout as { isTTY?: boolean }).isTTY = tty;
            vi.resetModules();
        }
    });

    it('the agent says which call it was', async () => {
        await tempConfigHome();
        await saveSession({ uid: 'u', accessToken: 'at', refreshToken: 'rt', expiresAt: new Date(Date.now() + 3600_000).toISOString(), createdAt: new Date().toISOString() });
        const mock = installMockLumo([
            sse([{ choices: [{ delta: { tool_calls: [{ index: 0, id: 'c1', type: 'function', function: { name: 'run_shell_command', arguments: '{"command":"env >/dev/null"}' } }] } }] }]),
            sse([{ choices: [{ delta: { content: 'ok' } }] }]),
        ]);
        try {
            const a = new Agent({ api: await LumoApi.fromStoredSession(), cwd: await mkdtemp(join(tmpdir(), 'lumo-y-')), model: 'lumo-max', reasoning: false, mode: 'yolo', webSearch: false, images: false, clientType: 'frontend' });
            const events: AgentEvent[] = [];
            await a.run('x', (e) => events.push(e));
            const n = events.find((e) => e.type === 'notice' && e.message.startsWith('yolo: not asked'));
            expect(n).toMatchObject({ call: { name: 'run_shell_command', input: { command: 'env >/dev/null' } } });
        } finally {
            mock.restore();
        }
    });
});

// ---- 3. readable labels for tools that have no special line ---------------------------------------

describe('tool labels', () => {
    it('delegate says what is handed over, not the JSON of its arguments', () => {
        const label = toolLabel('delegate', { description: 'Revisione configurazione', prompt: 'Leggi src/config.ts e cerca i timeout nei sorgenti, poi riferisci', subagent_type: 'revisore' });
        expect(label).toBe('delegate · Revisione configurazione');
        expect(toolLabel('delegate', { prompt: 'Leggi tutto', subagent_type: 'revisore' })).toBe('delegate · revisore');
    });

    it('other tools show their main value, then the other arguments as key=value', () => {
        expect(toolLabel('read_output', { id: 'out-1', offset: 9500 })).toBe('read_output out-1 offset=9500');
        expect(toolLabel('search_tools', { query: 'slack message' })).toBe('search_tools slack message');
        expect(toolLabel('fetch_url', { url: 'https://example.org/a' })).toBe('fetch_url https://example.org/a');
        expect(toolLabel('remember', {})).toBe('remember');
        expect(toolLabel('search_sessions', { query: 'timeout', all_folders: false })).toBe('search_sessions timeout');
        expect(toolLabel('search_sessions', { query: 'timeout', all_folders: true })).toBe('search_sessions timeout all_folders=true');
        expect(toolLabel('x_tool', { items: [1, 2, 3], opts: { a: 1 } })).toBe('x_tool items=[3] opts={…}');
    });

    it('an MCP tool keeps all its arguments (the person may be asked about them), without JSON', () => {
        const label = toolLabel('mcp__proton-mail__send_email', { to: 'a@example.org', subject: 'Ciao', body: 'x'.repeat(100) });
        expect(label.startsWith('proton-mail: send_email to=a@example.org subject=Ciao body=')).toBe(true);
        expect(label).not.toMatch(/[{}"]/);
    });

    it('the known tools keep their lines', () => {
        expect(toolLabel('run_shell_command', { command: 'npm test' })).toBe('$ npm test');
        expect(toolLabel('edit', { file_path: 'a.ts' })).toBe('edit a.ts');
        expect(toolLabel('read_file', { file_paths: ['a', 'b'] })).toBe('read a, b');
    });

    it('is what the renderer prints', () => {
        const { r, text } = capture(80);
        r.handle({ type: 'tool_use', id: 'd1', name: 'delegate', input: { description: 'Revisione configurazione', prompt: 'p'.repeat(300) }, local: true });
        expect(stripAnsi(text()).trim()).toBe('● delegate · Revisione configurazione');
    });
});

// ---- 4. a compound command, line by line ---------------------------------------------------------

describe('splitCommand', () => {
    const squash = (s: string) => s.replace(/\s+/g, '');

    it('breaks before && || | and after ;, continuation lines indented under the statement', () => {
        expect(splitCommand('cd /x && npm run build || echo failed; ls | head -3 | wc -l')).toEqual(['cd /x', '  && npm run build', '  || echo failed;', 'ls', '  | head -3', '  | wc -l']);
    });

    it('never cuts inside quotes, $( ), ( ) or after a backslash', () => {
        const cmd = String.raw`echo "a && b | c; d" 'e || f' "$(ls | wc -l)" $(date; echo x) a\;b && true`;
        expect(cmd).toContain('a\\;b'); // a real backslash before the semicolon
        expect(splitCommand(cmd)).toEqual([String.raw`echo "a && b | c; d" 'e || f' "$(ls | wc -l)" $(date; echo x) a\;b`, '  && true']);
        expect(splitCommand('ls 2>&1 | grep x >| out; echo done')).toEqual(['ls 2>&1', '  | grep x >| out;', 'echo done']);
    });

    it('indents the body of do ... done and then ... fi', () => {
        expect(splitCommand('for h in a b; do echo $h; curl x | head; done')).toEqual(['for h in a b;', 'do echo $h;', '  curl x', '    | head;', 'done']);
        expect(splitCommand('if test -f a; then echo yes; echo twice; else echo no; fi')).toEqual(['if test -f a;', 'then echo yes;', '  echo twice;', 'else echo no;', 'fi']);
    });

    it('changes nothing but the spaces where it cuts, whatever the command', () => {
        for (const cmd of [LONG, 'a&&b||c|d;e', "echo 'unclosed && ; |", 'x ;; y', ' leading and trailing spaces  ']) {
            expect(squash(splitCommand(cmd).join(''))).toBe(squash(cmd));
        }
    });

    it('leaves a command that already has several lines as it is (a here-document has its own text)', () => {
        const script = 'cat > a.txt <<EOF\nuno && due | tre; quattro\nEOF\nnpm test';
        expect(splitCommand(script)).toEqual(script.split('\n'));
    });

    it('is how the block under a cut tool line reads', () => {
        const lines = commandBlock({ name: 'run_shell_command', input: { command: LONG }, summary: `$ ${LONG}` }, { cols: 80, pretty: true });
        expect(lines.some((l) => /^ {6}&& for h in /.test(l))).toBe(true);
        expect(lines.some((l) => /^ {8}\| head -20;/.test(l) || /^ {8}\| grep -i -E/.test(l))).toBe(true);
        expect(lines.some((l) => /^ {4}done$/.test(l))).toBe(true);
        for (const l of lines) expect(displayWidth(l)).toBeLessThan(80);
        expect(squash(lines.join(''))).toBe(squash(LONG));
    });
});

// ---- 6. "no" is a choice ----------------------------------------------------------------------------

describe('a refused confirmation', () => {
    it('is shown as the person’s choice, dim and not red, and not as the error sentence', async () => {
        const tty = process.stdout.isTTY;
        (process.stdout as { isTTY?: boolean }).isTTY = true;
        vi.resetModules();
        try {
            const { TextRenderer: Colour } = await import('../src/output/text.js');
            const out = new PassThrough();
            let printed = '';
            out.on('data', (d) => (printed += String(d)));
            (out as unknown as { columns: number }).columns = 80;
            const r = new Colour(out, true, true);
            r.handle({ type: 'tool_use', id: 'c1', name: 'run_shell_command', input: { command: 'npm test' }, local: true });
            r.handle({ type: 'tool_result', id: 'c1', content: 'The user denied this action.', isError: true, denied: true });
            const line = printed.split('\n').find((l) => l.includes('not run'))!;
            expect(stripAnsi(line)).toBe('  ⎿ not run (you said no)');
            expect(line).toContain('\x1b[2m');
            expect(line).not.toContain('\x1b[31m');
            expect(stripAnsi(printed)).not.toContain('denied');
            // A real failure is still red.
            r.handle({ type: 'tool_result', id: 'c1', content: 'exit code: 1', isError: true });
            expect(printed.split('\n').find((l) => l.includes('exit code'))).toContain('\x1b[31m');
        } finally {
            (process.stdout as { isTTY?: boolean }).isTTY = tty;
            vi.resetModules();
        }
    });

    it('a sub-agent’s refused call is shown the same way', () => {
        const { r, text } = capture(80);
        r.handle({ type: 'subagent', name: 'revisore', event: { type: 'tool_result', id: 's1', content: 'The user denied this action.', isError: true, denied: true } });
        expect(stripAnsi(text())).toContain('↳ revisore not run (you said no)');
    });

    describe('the agent', () => {
        let mock: ReturnType<typeof installMockLumo> | undefined;
        beforeEach(async () => {
            await tempConfigHome();
            await saveSession({ uid: 'u', accessToken: 'at', refreshToken: 'rt', expiresAt: new Date(Date.now() + 3600_000).toISOString(), createdAt: new Date().toISOString() });
        });
        afterEach(() => mock?.restore());

        it('marks it denied, and the model still gets the same sentence', async () => {
            mock = installMockLumo([
                sse([{ choices: [{ delta: { tool_calls: [{ index: 0, id: 'c1', type: 'function', function: { name: 'run_shell_command', arguments: '{"command":"npm test"}' } }] } }] }]),
                sse([{ choices: [{ delta: { content: 'ok' } }] }]),
            ]);
            const a = new Agent({
                api: await LumoApi.fromStoredSession(),
                cwd: await mkdtemp(join(tmpdir(), 'lumo-d-')),
                model: 'lumo-max',
                reasoning: false,
                mode: 'ask',
                webSearch: false,
                images: false,
                clientType: 'frontend',
                approve: async () => false,
            });
            const events: AgentEvent[] = [];
            await a.run('x', (e) => events.push(e));
            const res = events.find((e) => e.type === 'tool_result') as Extract<AgentEvent, { type: 'tool_result' }>;
            expect(res).toMatchObject({ isError: true, denied: true, content: 'The user denied this action.' });
            expect(a.turns.some((t) => t.role === 'tool_result' && t.content.split('\n\n[lumo-cli: context')[0] === 'The user denied this action.')).toBe(true);
        });
    });
});

// ---- 9. a blank line under the typed prompt --------------------------------------------------------

describe('the start of a turn in the interactive session', () => {
    it('starts after a blank line (thinking, text or a tool)', () => {
        for (const first of [
            { type: 'reasoning', text: 'hm' },
            { type: 'text', text: 'ciao' },
            { type: 'tool_use', id: '1', name: 'read_file', input: { file_path: 'a' }, local: true },
        ] as AgentEvent[]) {
            const { r, text } = capture(80);
            r.separateFromPrompt = true;
            r.handle(first);
            r.handle({ type: 'turn_end', text: '', rounds: 1, isError: false });
            expect(text().startsWith('\n')).toBe(true);
            expect(text().startsWith('\n\n')).toBe(false);
        }
    });

    it('and again for the next turn, but one-shot output (-p) does not start with an empty line', () => {
        const { r, text } = capture(80);
        r.separateFromPrompt = true;
        r.handle({ type: 'text', text: 'uno' });
        r.handle({ type: 'turn_end', text: '', rounds: 1, isError: false });
        r.handle({ type: 'text', text: 'due' });
        r.handle({ type: 'text_end' });
        expect(stripAnsi(text())).toBe('\nuno\n\ndue\n');
        const plain = capture(80);
        plain.r.handle({ type: 'reasoning', text: 'hm' });
        expect(stripAnsi(plain.text()).startsWith('✻ thinking')).toBe(true);
    });
});

// ---- 10. the sub-agent's report ------------------------------------------------------------------

describe('the result of a sub-agent', () => {
    it('shows its Markdown as a look, without the marks', () => {
        const { r, text } = capture(80);
        r.handle({ type: 'tool_use', id: 'd1', name: 'delegate', input: { description: 'Revisione' }, local: true });
        r.handle({ type: 'tool_result', id: 'd1', content: '**Relazione**\n- `timeoutMs` è 10 secondi e `retries` è **3**\n- `src/missing.ts` è citato\n## Fine', isError: false });
        const out = stripAnsi(text());
        expect(out).toContain('⎿ Relazione');
        expect(out).toContain('• timeoutMs è 10 secondi e retries è 3');
        expect(out).not.toMatch(/\*\*|`|^\s*##/m);
    });

    it('does not touch the output of other tools', () => {
        const { r, text } = capture(80);
        r.handle({ type: 'tool_use', id: 's1', name: 'run_shell_command', input: { command: 'echo' }, local: true });
        r.handle({ type: 'tool_result', id: 's1', content: '| **a** | `b` |', isError: false });
        expect(stripAnsi(text())).toContain('| **a** | `b` |');
    });

    it('styleInline: bold and code, bullets, headings; no codes when colour is off', () => {
        expect(styleInline('- uno **due** `tre`', '2')).toBe('\x1b[2m• uno \x1b[0m\x1b[2;1mdue\x1b[0m\x1b[2m \x1b[0m\x1b[2;36mtre\x1b[0m');
        expect(styleInline('## Titolo', '2', false)).toBe('Titolo');
        expect(styleInline('  * annidato', '', false)).toBe('  • annidato');
        expect(styleInline('`a ** b` **c**', '', false)).toBe('a ** b c');
    });
});

// ---- the update check runs at the start of a session, not after every reply -----------------------

describe('update check', () => {
    it('is started once, at the start of the interactive session (the notice was printed after every reply)', () => {
        const main = readFileSync(new URL('../src/cli/main.ts', import.meta.url), 'utf8');
        expect(main.split('.then(updateNotice)').length - 1).toBe(1);
        const turn = main.slice(main.indexOf('const turn = async'), main.indexOf('if (initialPrompt) await turn'));
        expect(turn).not.toContain('updateNotice');
    });
});
