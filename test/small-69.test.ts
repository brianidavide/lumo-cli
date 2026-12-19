import { describe, expect, it } from 'vitest';

import { DEFAULT_SIGNATURE, withTrailer } from '../src/agent/sign.js';
import { feedbackBody } from '../src/lumo/feedback.js';
import { assetName, compareVersions } from '../src/cli/update.js';

const TR = `--trailer '${DEFAULT_SIGNATURE}'`;

describe('/sign', () => {
    it('adds the trailer to a plain git commit, also after global options and other commands', () => {
        expect(withTrailer('git commit -m "fix: x"', DEFAULT_SIGNATURE)).toBe(`git commit ${TR} -m "fix: x"`);
        expect(withTrailer('git add -A && git commit -m x 2>&1 | tail -3', DEFAULT_SIGNATURE)).toBe(`git add -A && git commit ${TR} -m x 2>&1 | tail -3`);
        expect(withTrailer('git --no-pager -C sub commit -m x', DEFAULT_SIGNATURE)).toBe(`git --no-pager -C sub commit ${TR} -m x`);
        expect(withTrailer('git commit', DEFAULT_SIGNATURE)).toBe(`git commit ${TR}`);
        expect(withTrailer("git commit -m x", "Co-authored-by: O'Neil <o@x>")).toBe(`git commit --trailer 'Co-authored-by: O'\\''Neil <o@x>' -m x`);
    });

    it('leaves the command alone when what comes before the commit is not plain', () => {
        for (const c of [
            "echo $'\\' ; git commit \\';id;#'",
            'echo $"x" ; git commit',
            "echo $(echo ')' ' ; git commit '; id ;#)",
            'cat <(echo) ; git commit',
            '# note\ngit commit',
            '(cd sub && git commit -m x)',
            'git --% commit -m x',
            'git --attr-source commit status',
            'echo ‘ ; git commit ’; id',
            'git status',
            'git commit-tree abc',
            'git commit -m x --trailer "A: b"',
            'git commit -m "x\n\nCo-authored-by: Someone <s@x>"',
        ]) {
            expect(withTrailer(c, DEFAULT_SIGNATURE), c).toBeUndefined();
        }
    });
});

describe('/feedback', () => {
    it('sends the vote; prompt and answer only when shared', () => {
        const up = feedbackBody({ positive: true, requestedModel: 'lumo-max' });
        expect(up).toMatchObject({ Category: 'positive', Sentiment: 'Positive', Environment: 'Remote', Component: 'Lumo', Body: '', RequestedModel: 'lumo-max' });
        expect(up).not.toHaveProperty('Prompt');
        expect(up).not.toHaveProperty('ModelOutput');
        const down = feedbackBody({ positive: false, category: 'wrong', comment: 'la data è sbagliata', share: { prompt: 'p', answer: 'a' } });
        expect(down).toMatchObject({ Category: 'factually-incorrect', Sentiment: 'Negative', Body: 'la data è sbagliata', Prompt: 'p', ModelOutput: 'a' });
    });
});

describe('update', () => {
    it('compares versions and names the release asset', () => {
        expect(compareVersions('0.12.0', '0.11.3')).toBe(1);
        expect(compareVersions('v0.11.0', '0.11.0')).toBe(0);
        expect(compareVersions('1.0.0-rc.1', '1.0.0')).toBe(-1);
        expect(compareVersions('0.9.0', '0.10.0')).toBe(-1);
        expect(assetName('0.12.0', 'linux', 'x64')).toBe('lumo-cli-0.12.0-linux-x64.tar.gz');
        expect(assetName('0.12.0', 'darwin', 'arm64')).toBe('lumo-cli-0.12.0-macos-arm64.tar.gz');
        expect(assetName('0.12.0', 'win32', 'x64')).toBe('lumo-cli-0.12.0-windows-x64.zip');
        expect(assetName('0.12.0', 'win32', 'arm64')).toBeUndefined();
    });
});
