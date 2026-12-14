import { PassThrough } from 'node:stream';

import { afterEach, describe, expect, it } from 'vitest';

import type { ApprovalRequest } from '../src/agent/agent.js';
import { approvalDetail, approvalQuestion, splitLabel } from '../src/cli/approval.js';
import { displayWidth, PromptFrame, stripAnsi } from '../src/cli/screen.js';
import { TextRenderer } from '../src/output/text.js';
import { wrapText } from '../src/output/wrap.js';

const LONG =
    'cd "/workspace/sito demo" && for h in cms.example.test qr.example.test sync.example.test feed.example.test; do echo "=== $h CORS/methods ==="; ' +
    'curl -sk -o /dev/null -D- -X OPTIONS -H "Origin: https://evil.example" "https://$h/" --max-time 10 | head -20; echo "--- GET with Origin:"; ' +
    'curl -sk -o /dev/null -D- -H "Origin: https://evil.example" "https://$h/" --max-time 10 | grep -i -E "access-control|HTTP/"; done';

const shell = (command: string, extra: Partial<ApprovalRequest> = {}): ApprovalRequest => ({ name: 'run_shell_command', summary: `$ ${command}`, input: { command }, ...extra });
const text = (lines: string[]) => lines.map(stripAnsi);
const flat = (s: string) => s.replace(/\s+/g, ' ').trim();

describe('approval question', () => {
    it('is one short line that does not repeat the command, and keeps the reason', () => {
        const q = stripAnsi(approvalQuestion(shell(LONG, { reason: 'sends data to the network' }), false, { cols: 80, pretty: true }));
        expect(q).toBe('? Allow this command (sends data to the network)? [y/N]: ');
        expect(q).not.toContain('curl');
        expect(q).not.toContain('\n');
    });

    it('offers the same choices as before, on one line when they fit', () => {
        const wide = stripAnsi(approvalQuestion(shell('npm test'), true, { cols: 100, pretty: true }));
        expect(wide).toBe('? Allow this command? [y]es / [n]o / [a]lways for commands / [s]ave as rule: ');
        const edit: ApprovalRequest = { name: 'edit', summary: 'edit src/config.ts', input: { file_path: 'src/config.ts' }, change: { path: 'src/config.ts', before: 'a', after: 'b' } };
        const q = stripAnsi(approvalQuestion(edit, true, { cols: 140, pretty: true }));
        expect(q).toBe('? Allow edit src/config.ts? [y]es / [n]o / [a]lways for edits / [f] always this file / [s]ave as rule: ');
        for (const letter of ['[y]', '[n]', '[a]', '[f]', '[s]']) expect(q).toContain(letter);
    });

    it('moves the choices to their own line when the terminal is narrow, never past the width', () => {
        const edit: ApprovalRequest = { name: 'edit', summary: 'edit src/config.ts', input: { file_path: 'src/config.ts' }, change: { path: 'src/config.ts', before: 'a', after: 'b' } };
        for (const cols of [80, 60]) {
            const lines = stripAnsi(approvalQuestion(edit, true, { cols, pretty: true })).split('\n');
            expect(lines.length).toBeGreaterThanOrEqual(2);
            expect(lines[1]).toMatch(/^ {2}\[y\]es/);
            for (const l of lines) expect(displayWidth(l)).toBeLessThanOrEqual(cols - 2);
            // All five choices are still there, each one whole.
            const all = lines.join(' ');
            for (const item of ['[y]es', '[n]o', '[a]lways for edits', '[f] always this file', '[s]ave as rule']) expect(all).toContain(item);
        }
        expect(stripAnsi(approvalQuestion(edit, true, { cols: 80, pretty: true })).split('\n')).toHaveLength(2);
    });

    it('names the sub-agent without repeating the command', () => {
        const req = shell(LONG);
        const sub = { ...req, summary: `[revisore#2] ${req.summary}` };
        const q = stripAnsi(approvalQuestion(sub, true, { cols: 80, pretty: true }));
        expect(q.split('\n')[0]).toBe('? Allow this command from revisore#2?');
        expect(q).not.toContain('curl');
        expect(splitLabel(sub.summary)).toEqual({ label: 'revisore#2', summary: req.summary });
        expect(splitLabel('$ echo [a] b')).toEqual({ summary: '$ echo [a] b' });
    });
});

describe('approval detail', () => {
    const pretty = { cols: 80, pretty: true };

    it('is empty when the tool line shows the whole command', () => {
        expect(approvalDetail(shell('npm test'), pretty)).toEqual([]);
        expect(approvalDetail(shell('npm test'), { cols: 80, pretty: false })).toEqual([]);
        expect(approvalDetail({ name: 'edit', summary: 'edit a.ts', input: { file_path: 'a.ts' } }, pretty)).toEqual([]);
    });

    it('shows the whole long command once, indented, between words, within the width', () => {
        const lines = text(approvalDetail(shell(LONG), pretty));
        expect(lines.length).toBeGreaterThan(3);
        for (const l of lines) {
            expect(l.startsWith('    ')).toBe(true);
            expect(displayWidth(l)).toBeLessThan(80);
        }
        expect(flat(lines.join(' '))).toBe(flat(LONG));
        // Broken between words: no line starts or ends in the middle of one of the command's words.
        const words = new Set(LONG.split(/\s+/));
        for (const l of lines) for (const w of l.trim().split(' ')) expect(words.has(w)).toBe(true);
    });

    it('depends on the width: a command that fits at 120 columns is cut at 80', () => {
        const cmd = 'grep -rn "timeout" src test docs --include="*.ts" --include="*.md" | sort | uniq -c | sort -rn';
        expect(approvalDetail(shell(cmd), { cols: 120, pretty: true })).toEqual([]);
        expect(approvalDetail(shell(cmd), { cols: 60, pretty: true }).length).toBeGreaterThan(0);
    });

    it('shows a script with several lines whole, keeping its lines and indentation', () => {
        const script = 'cat > a.txt <<EOF\n  one\n  two\nEOF\nnpm test';
        const lines = text(approvalDetail(shell(script), pretty));
        expect(lines).toEqual(['    cat > a.txt <<EOF', '      one', '      two', '    EOF', '    npm test']);
    });

    it('in plain output (not cut to a line) only a command over 200 characters needs it', () => {
        expect(approvalDetail(shell('x'.repeat(150)), { cols: 80, pretty: false })).toEqual([]);
        expect(approvalDetail(shell(`echo ${'word '.repeat(60)}`), { cols: 80, pretty: false }).length).toBeGreaterThan(0);
    });

    it('counts the sub-agent label in the width of its line', () => {
        const cmd = 'x'.repeat(66);
        expect(approvalDetail(shell(cmd), pretty)).toEqual([]);
        expect(approvalDetail({ ...shell(cmd), summary: `[revisore] $ ${cmd}` }, pretty).length).toBeGreaterThan(0);
    });
});

describe('the shown command is the one the tool line cut', () => {
    it('the tool line is cut to one line, the detail has everything (main agent and sub-agent)', () => {
        const out = new PassThrough();
        let printed = '';
        out.on('data', (d) => (printed += String(d)));
        (out as unknown as { columns: number }).columns = 80;
        const r = new TextRenderer(out, true, true);
        r.handle({ type: 'tool_use', id: '1', name: 'run_shell_command', input: { command: LONG }, local: true });
        r.handle({ type: 'subagent', name: 'revisore', event: { type: 'tool_use', id: '2', name: 'run_shell_command', input: { command: LONG }, local: true } });
        const lines = stripAnsi(printed).split('\n').filter(Boolean);
        expect(lines).toHaveLength(2);
        for (const l of lines) {
            expect(displayWidth(l)).toBeLessThan(80);
            expect(l.endsWith('…')).toBe(true);
        }
        expect(approvalDetail(shell(LONG), { cols: 80, pretty: true }).length).toBeGreaterThan(0);
        expect(approvalDetail({ ...shell(LONG), summary: `[revisore] $ ${LONG}` }, { cols: 80, pretty: true }).length).toBeGreaterThan(0);
    });
});

describe('wrapText', () => {
    it('breaks between words and keeps spacing, line breaks and indentation', () => {
        expect(wrapText('uno due  tre quattro', 9)).toEqual(['uno due', 'tre', 'quattro']);
        expect(wrapText('a\n  indentata qui\n\nfine', 12)).toEqual(['a', '  indentata', '  qui', '', 'fine']);
    });

    it('cuts a word that is wider than the line', () => {
        expect(wrapText('x'.repeat(25), 10)).toEqual(['x'.repeat(10), 'x'.repeat(10), 'x'.repeat(5)]);
        for (const l of wrapText(`cd "${'a/'.repeat(60)}" && ls`, 30)) expect(displayWidth(l)).toBeLessThanOrEqual(30);
    });
});

describe('the prompt after a question that wrapped', () => {
    afterEach(() => {
        process.stdin.removeAllListeners('keypress');
    });

    it('does not move up over the output above it: Enter resets the rows readline counts', async () => {
        // A fake readline: the question took 5 rows (prevRows 4) and the cursor is still counted from the prompt.
        const rl = { terminal: true, prevRows: 4, line: '', getCursorPos: () => ({ rows: 4, cols: 3 }), getPrompt: () => 'a long question' };
        new PromptFrame(rl as never, () => ({ model: 'm', thinking: false, mode: 'ask' }), new PassThrough() as never);
        process.stdin.emit('keypress', '\r', { name: 'return' });
        await new Promise((r) => setImmediate(r));
        await new Promise((r) => setImmediate(r));
        expect(rl.prevRows).toBe(0);
        // Any other key keeps the count in step with the wrapped line, as before.
        rl.line = 'y';
        process.stdin.emit('keypress', 'y', { name: 'y' });
        await new Promise((r) => setImmediate(r));
        await new Promise((r) => setImmediate(r));
        expect(rl.prevRows).toBe(4);
    });
});
