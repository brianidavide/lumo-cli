import { mkdir, mkdtemp, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import { beforeEach, describe, expect, it } from 'vitest';

import { commandDirs, expandCommand, loadCommands, splitArgs } from '../src/agent/commands.js';
import { tempConfigHome } from './helpers/mock-lumo.js';

let cwd: string;

beforeEach(async () => {
    await tempConfigHome();
    cwd = await mkdtemp(join(tmpdir(), 'lumo-cmd-'));
    const dir = join(cwd, '.lumo', 'commands');
    await mkdir(join(dir, 'git'), { recursive: true });
    await writeFile(join(dir, 'review.md'), '---\ndescription: Review a file\nargument-hint: <file> [focus]\n---\nReview @$1 focusing on $2. All: $ARGUMENTS\n');
    await writeFile(
        join(dir, 'git', 'stato.md'),
        '---\ndescription: Git status summary\nallowed-tools: Bash(git status:*), Read\n---\nRiassumi: !`echo branch-main`\n'
    );
    await writeFile(join(dir, 'nobash.md'), 'Output: !`echo segreto`\n');
    await writeFile(join(cwd, 'a.py'), 'print(1)\n');
});

describe('custom commands (Claude Code format)', () => {
    it('loads commands with namespaces from subfolders and plugin prefixes', async () => {
        const cmds = await loadCommands(commandDirs(cwd));
        expect(cmds.map((c) => c.name).sort()).toEqual(['git:stato', 'nobash', 'review']);
        const review = cmds.find((c) => c.name === 'review')!;
        expect(review).toMatchObject({ description: 'Review a file', argumentHint: '<file> [focus]' });
        expect(cmds.find((c) => c.name === 'git:stato')!.allowedTools).toEqual(['Bash(git status:*)', 'Read']);
        expect((await loadCommands([join(cwd, '.lumo', 'commands')], 'kit')).map((c) => c.name)).toContain('kit:git:stato');
    });

    it('expands $ARGUMENTS, $1..$9 and @file', async () => {
        const [review] = (await loadCommands(commandDirs(cwd))).filter((c) => c.name === 'review');
        const text = await expandCommand(review!, 'a.py "error handling"', cwd);
        expect(text).toContain('a.py:\n```\nprint(1)\n\n```');
        expect(text).toContain('focusing on error handling.');
        expect(text).toContain('All: a.py "error handling"');
        expect(splitArgs(`x 'a b' "c d"`)).toEqual(['x', 'a b', 'c d']);
    });

    it('runs !`cmd` only when allowed-tools lists Bash', async () => {
        const cmds = await loadCommands(commandDirs(cwd));
        expect(await expandCommand(cmds.find((c) => c.name === 'git:stato')!, '', cwd)).toBe('Riassumi: branch-main');
        expect(await expandCommand(cmds.find((c) => c.name === 'nobash')!, '', cwd)).toContain('[not run: echo segreto');
    });

    it('leaves an @handle that is not a file as written', async () => {
        const [review] = (await loadCommands(commandDirs(cwd))).filter((c) => c.name === 'review');
        expect(await expandCommand(review!, 'nonexistent.txt x', cwd)).toContain('Review @nonexistent.txt');
    });
});
