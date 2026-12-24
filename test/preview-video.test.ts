import { spawnSync } from 'node:child_process';
import { mkdtemp, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import { describe, expect, it } from 'vitest';

import { changes, motion } from '../src/agent/preview/video.js';
import { previewTool } from '../src/agent/tools/preview.js';

const ffmpeg = spawnSync('ffmpeg', ['-version']).status === 0;

describe('preview of a video', () => {
    it('counts the pixels that change, without compression noise', () => {
        expect(changes(Uint8Array.from([0, 0, 0, 0, 5, 0, 0, 0, 5, 200, 0, 0]), 4)).toEqual([0, 0.25]);
    });

    it('finds still stretches, hard cuts and the busiest second', () => {
        const m = motion([...Array(10).fill(0.1), ...Array(15).fill(0), 0.9, ...Array(4).fill(0)]);
        expect(m.pauses).toEqual([{ from: 1, to: 2.5 }]);
        expect(m.cuts).toEqual([2.6]);
        expect(m.still).toBeCloseTo(19 / 30);
    });

    it.skipIf(!ffmpeg)('gives the format, the movement and two sheets', async () => {
        const cwd = await mkdtemp(join(tmpdir(), 'lumo-vid-'));
        // Two seconds of a moving test picture, then two seconds of plain black.
        spawnSync('ffmpeg', ['-v', 'error', '-f', 'lavfi', '-i', 'testsrc=s=180x320:r=30:d=2', '-f', 'lavfi', '-i', 'color=black:s=180x320:r=30:d=2', '-filter_complex', '[0][1]concat=n=2', '-pix_fmt', 'yuv420p', join(cwd, 'a.mp4')]);
        const r = await previewTool.run({ path: 'a.mp4' }, { cwd });
        expect(r.isError).toBeFalsy();
        expect(r.content).toContain('video 180×320, 4.0s, 30 fps, h264 yuv420p, no audio track');
        expect(r.content).toMatch(/still for a second or more at 2\.\ds-3\.9s/);
        expect(r.images).toHaveLength(2);
    }, 60_000);

    it('says so when the file is not a video', async () => {
        const cwd = await mkdtemp(join(tmpdir(), 'lumo-vid-'));
        await writeFile(join(cwd, 'a.mp4'), 'no');
        const r = await previewTool.run({ path: 'a.mp4' }, { cwd });
        expect(r.isError).toBe(true);
    });
});
