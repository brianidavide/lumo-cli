import { describe, expect, it } from 'vitest';

// @ts-expect-error plain JS script
import { bumpFor, classify, nextVersion, notes } from '../scripts/release.mjs';

const c = (subject: string, body = '') => ({ subject, body });

describe('release versioning', () => {
    it('classifies Conventional Commits', () => {
        expect(classify('feat(acp): editor mode (#52)')).toMatchObject({ type: 'feat', breaking: false, releases: true, text: 'editor mode (#52)' });
        expect(classify('fix!: drop node 20')).toMatchObject({ breaking: true });
        expect(classify('chore: deps', 'BREAKING CHANGE: config moved')).toMatchObject({ breaking: true, releases: true });
        expect(classify('docs: readme').releases).toBe(false);
        expect(classify('Something without prefix').releases).toBe(true);
    });

    it('picks the bump', () => {
        expect(bumpFor([c('docs: a'), c('chore: b')])).toBeNull();
        expect(bumpFor([c('docs: a'), c('fix: b')])).toBe('patch');
        expect(bumpFor([c('fix: a'), c('feat: b')])).toBe('minor');
        expect(bumpFor([c('feat!: a')])).toBe('major');
    });

    it('computes the next version (0.x: breaking bumps the minor)', () => {
        expect(nextVersion('0.3.0', 'patch')).toBe('0.3.1');
        expect(nextVersion('0.3.1', 'minor')).toBe('0.4.0');
        expect(nextVersion('0.3.1', 'major')).toBe('0.4.0');
        expect(nextVersion('1.2.3', 'major')).toBe('2.0.0');
    });

    it('writes grouped notes with PR links', () => {
        const n = notes([c('feat: images (#46)'), c('fix: epipe (#53)'), c('docs: x')], 'o/r');
        expect(n).toBe('### New\n\n- images ([#46](https://github.com/o/r/pull/46))\n\n### Fixes\n\n- epipe ([#53](https://github.com/o/r/pull/53))');
    });
});
