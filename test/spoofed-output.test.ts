import { describe, expect, it } from 'vitest';

import { printable, showHiddenText } from '../src/agent/hidden-text.js';
import { approvalDetail, approvalQuestion } from '../src/cli/approval.js';
import { TextRenderer } from '../src/output/text.js';
import { toolLabel } from '../src/output/toolline.js';

const look = { cols: 80, pretty: true };

describe('what the person reads before saying yes', () => {
    it('writes out what does not show, and leaves ordinary text alone', () => {
        expect(showHiddenText('ls \u202e# x\u200b')).toBe('ls ⟨U+202E⟩# x⟨U+200B⟩');
        expect(showHiddenText('a\r\nb\tc\r')).toBe('a\r\nb\tc\r');
        expect(showHiddenText('👩\u200d💻 è 日本')).toBe('👩\u200d💻 è 日本');
        expect(showHiddenText('x\u{E0041}')).toBe('x⟨U+E0041⟩');
    });
    it('a command cannot redraw its own line in the terminal', () => {
        const input = { command: 'rm -rf x\r\u001b[2Kls' };
        expect(toolLabel('run_shell_command', input)).toBe('$ rm -rf x ⟨U+001B⟩[2Kls');
        const text = approvalDetail({ name: 'run_shell_command', summary: `$ ${input.command}\necho`, input: { command: `${input.command}\necho` } }, look).join('\n') + approvalQuestion({ name: 'x', summary: 'x \u001b[2K', input: {} }, true, look);
        expect(text).toContain('⟨U+001B⟩[2K');
        expect(text).not.toContain('\u001b[2K');
    });
    it('shows the arguments the tool line shortens or leaves out', () => {
        const detail = (input: Record<string, unknown>) => approvalDetail({ name: 'mcp__s__post', summary: 's: post', input }, look).join('\n');
        expect(detail({ to: 'a' })).toBe('');
        expect(detail({ body: { secret: 'S3' } })).toContain('S3');
        expect(detail({ list: ['S4'] })).toContain('S4');
        expect(detail({ text: `${'a '.repeat(40)}END`, x: 1 })).toContain('END');
    });
    it('output of programs and of Lumo carries no terminal commands to the screen, and reaches a pipe as it is', () => {
        expect(printable('\u001b[31mred\u001b[0m\u001b]52;c;AAAA\u0007 ok\r\n')).toBe('red ok\n');
        const run = (pretty: boolean) => {
            let out = '';
            const r = new TextRenderer({ write: (s: string) => ((out += s), true) } as unknown as NodeJS.WritableStream, true, pretty);
            r.handle({ type: 'text', text: 'one\u001b[1A\u001b[2Ktwo' });
            r.handle({ type: 'text_end' });
            return out;
        };
        expect(run(true)).toContain('onetwo');
        expect(run(false)).toContain('one\u001b[1A\u001b[2Ktwo');
    });
});
