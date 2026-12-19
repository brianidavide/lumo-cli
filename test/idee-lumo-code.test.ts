import { describe, expect, it } from 'vitest';

import { readArgs } from '../src/agent/args.js';
import { CircleWatch, likeness } from '../src/agent/circles.js';
import { meterLine } from '../src/agent/agent.js';
import { compressOutput, shortenOutput } from '../src/agent/tools/compress.js';
import { furtherOn, outline } from '../src/agent/tools/outline.js';
import { storedOutput } from '../src/agent/tools/output-store.js';

const EDIT = {
    properties: { file_path: { type: 'string' }, old_string: { type: 'string' }, new_string: { type: 'string' }, edits: { type: 'array' } },
};

describe('readArgs', () => {
    it('takes valid arguments as they are, without notes', () => {
        expect(readArgs('{"file_path":"a.py","old_string":"x","new_string":"y"}', EDIT)).toEqual({ input: { file_path: 'a.py', old_string: 'x', new_string: 'y' }, notes: [] });
    });

    it('reads JSON in a fence, with text around it and a trailing comma', () => {
        const r = readArgs('```json\n{"file_path": "a.py", "old_string": "x", "new_string": "y",}\n```', EDIT);
        expect(r.input).toEqual({ file_path: 'a.py', old_string: 'x', new_string: 'y' });
        expect(r.notes[0]).toMatch(/not valid JSON/);
    });

    it('reads a key under another name and a list sent as text', () => {
        const r = readArgs(JSON.stringify({ path: 'a.py', edits: '[{"old_string":"x","new_string":"y"}]' }), EDIT);
        expect(r.input).toEqual({ file_path: 'a.py', edits: [{ old_string: 'x', new_string: 'y' }] });
        expect(r.notes.join(' ')).toMatch(/"path" read as "file_path".*"edits" was a JSON string/);
    });

    it('matches keys written in another case or style', () => {
        expect(readArgs('{"filePath":"a.py"}', EDIT).input).toEqual({ file_path: 'a.py' });
    });

    it('names unknown keys and the keys the tool takes', () => {
        const r = readArgs('{"file_path":"a.py","colour":"red"}', EDIT);
        expect(r.notes.at(-1)).toMatch(/unknown key "colour" ignored by the tool, which takes: file_path, old_string, new_string, edits/);
    });

    it('says when the arguments cannot be read at all', () => {
        expect(readArgs('{"file_path": "a.py', EDIT).unreadable).toBeTruthy();
        expect(readArgs('[1,2]', EDIT).unreadable).toBeTruthy();
    });

    it('does not touch the key of a tool that has both names', () => {
        const both = { properties: { path: { type: 'string' }, file_path: { type: 'string' } } };
        expect(readArgs('{"path":"x"}', both).input).toEqual({ path: 'x' });
    });
});

describe('CircleWatch', () => {
    it('notices calls that are nearly the same, once, then stays quiet for a while', () => {
        const w = new CircleWatch();
        const notes = [10, 20, 30, 40, 50, 60].map((n) => w.add('run_shell_command', { command: `tail -n ${n} build.log | grep -i error` }));
        expect(notes.slice(0, 3)).toEqual([undefined, undefined, undefined]);
        expect(notes[3]).toBe(4);
        expect(notes[4]).toBeUndefined();
    });

    it('does not count different work as a circle', () => {
        const w = new CircleWatch();
        const notes = ['src/a.ts', 'README.md', 'package.json', 'test/b.test.ts', 'docs/guide.md'].map((f) => w.add('read_file', { file_path: f }));
        expect(notes.every((n) => n === undefined)).toBe(true);
    });

    it('leaves out tools that are used again and again while fixing a page', () => {
        const w = new CircleWatch();
        const notes = [1, 2, 3, 4, 5].map((n) => w.add('preview', { path: 'index.html', width: 390 + n }));
        expect(notes.every((n) => n === undefined)).toBe(true);
        expect([1, 2, 3, 4, 5].map((n) => w.add('mcp__browser__click', { uid: `1_${n}` })).every((n) => n === undefined)).toBe(true);
    });

    it('measures likeness on words', () => {
        expect(likeness(['a', 'b'], ['a', 'b'])).toBe(1);
        expect(likeness(['a', 'b'], ['c', 'd'])).toBe(0);
    });
});

describe('meterLine', () => {
    it('shows context, step and time', () => {
        expect(meterLine(41_000, 256_000, 12, 190_000)).toBe('[lumo-cli: context about 41k of 256k tokens (16%) · step 12 of this request · 3m 10s]');
        expect(meterLine(5_000, undefined, 1, 4_000)).toBe('[lumo-cli: context about 5k tokens · step 1 of this request · 4s]');
    });
});

describe('compressOutput', () => {
    it('keeps the last state of a progress bar redrawn with \\r', () => {
        expect(compressOutput('downloading 10%\rdownloading 50%\rdownloading 100%\ndone')).toBe('downloading 100%\ndone');
    });

    it('turns a run of the same line into one with a count', () => {
        expect(compressOutput('a\nwaiting\nwaiting\nwaiting\nwaiting\nb')).toBe('a\nwaiting   [same line ×4]\nb');
    });

    it('keeps the first and last of a long run of progress lines, not the problems in it', () => {
        const run = Array.from({ length: 20 }, (_, i) => `[${i + 1}/20] compiling module${i}`);
        const out = compressOutput(['start', ...run, 'end'].join('\n'));
        expect(out).toBe(`start\n[1/20] compiling module0\n[… 18 progress lines …]\n[20/20] compiling module19\nend`);
        const withError = compressOutput(['[1/9] a', '[2/9] b', '[3/9] error: x', '[4/9] c'].join('\n'));
        expect(withError).toContain('[3/9] error: x');
    });

    it('lists the error lines of the part that is cut, and keeps the original for read_output', () => {
        const middle = Array.from({ length: 3000 }, (_, i) => (i === 1500 ? 'ERROR: disk full at step 1500' : `line ${i} of the log with some padding text`));
        const out = shortenOutput(middle.join('\n'), 20_000);
        expect(out).toMatch(/lines with errors or warnings in the omitted part:\]\nERROR: disk full at step 1500/);
        const id = /full output: (out-\d+)/.exec(out)![1]!;
        expect(storedOutput(id)).toContain('line 2999');
    });
});

describe('outline', () => {
    it('lists the definitions further on in a Python file', () => {
        const lines = ['import os', '', 'def a():', '    pass', '', 'class B:', '    def c(self):', '        if x:', '            pass'];
        expect(outline('m.py', lines, 2)).toEqual(['3: def a():', '6: class B:', '7: def c(self):']);
    });

    it('lists functions, classes and types in TypeScript, not if/for', () => {
        const lines = ['export function f(a: number) {', '  if (a) {', '  }', '}', 'export class K {', '  async run(x: string): Promise<void> {', '  }', '}', 'const g = (x) => x;', 'export type T = string;'];
        expect(outline('a.ts', lines)).toEqual(['1: export function f(a: number)', '5: export class K', '6: async run(x: string): Promise<void>', '9: const g = (x) => x;', '10: export type T = string;']);
    });

    it('says where to read on when nothing is recognised', () => {
        expect(furtherOn('data.csv', ['a', 'b', 'c'], 1)).toBe('[file has 3 lines; this read stops at line 1: read on with offset=2]');
    });
});
