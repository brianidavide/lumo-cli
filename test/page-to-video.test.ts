import { execFileSync, spawnSync } from 'node:child_process';
import { mkdtemp, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import { beforeAll, describe, expect, it, vi } from 'vitest';

import { findChrome, Headless } from '../src/agent/preview/chrome.js';
import { pageToVideoTool, parts } from '../src/agent/tools/page-to-video.js';

const ready = Boolean(findChrome()) && spawnSync('ffmpeg', ['-version']).status === 0;

/** Seven squares that cross 200 px in 2 s, each moved in another way, on its own 20 px row. */
const PAGE = `<!doctype html><style>
body{margin:0;background:#000;overflow:hidden}
i{position:absolute;left:0;width:20px;height:20px;background:#fff}
@keyframes go{to{transform:translateX(200px)}}
#css{top:0;animation:go 2s linear forwards}
#late{top:120px;transition:transform 1s linear}
</style><i id=css></i><i id=waapi style="top:20px"></i><i id=raf style="top:40px"></i><i id=timer style="top:60px"></i>
<svg style="position:absolute;top:80px;left:0" width=300 height=20><rect width=20 height=20 fill=#fff><animate attributeName=x from=0 to=200 dur=2s fill=freeze /></rect></svg>
<canvas id=c width=300 height=20 style="position:absolute;top:100px;left:0"></canvas><i id=late></i>
<script>
const $ = (id) => document.getElementById(id);
$('waapi').animate([{ transform: 'none' }, { transform: 'translateX(200px)' }], { duration: 2000, fill: 'forwards' });
const t0 = performance.now(); const g = $('c').getContext('2d');
(function loop(t) { const x = ((t ?? t0) - t0) / 10; $('raf').style.left = Math.min(200, x) + 'px'; g.clearRect(0, 0, 300, 20); g.fillStyle = '#fff'; g.fillRect(Math.min(200, x), 0, 20, 20); requestAnimationFrame(loop); })();
let n = 0; setInterval(() => { n = Math.min(200, n + 10); $('timer').style.left = n + 'px'; }, 100);
setTimeout(() => { $('late').style.transform = 'translateX(200px)'; }, 1000);
</script>`;

/** Where the white square starts in each of the 7 rows, at a moment of the video. */
function positions(video: string, seconds: number): number[] {
    const raw = execFileSync('ffmpeg', ['-v', 'error', '-i', video, '-vf', `select=eq(n\\,${Math.round(seconds * 20)}),format=gray`, '-frames:v', '1', '-f', 'rawvideo', '-']);
    return Array.from({ length: 7 }, (_, row) => raw.subarray((row * 20 + 10) * 300, (row * 20 + 11) * 300).findIndex((v) => v > 128));
}

it('shares the frames between browsers without gaps', () => {
    expect(parts(100, 3)).toEqual([[0, 33], [33, 66], [66, 100]]);
    expect(parts(2, 4)).toEqual([[0, 1], [1, 2]]);
});

describe.skipIf(!ready)('page_to_video', () => {
    let cwd = '';
    beforeAll(async () => {
        cwd = await mkdtemp(join(tmpdir(), 'lumo-ptv-'));
        await writeFile(join(cwd, 'p.html'), PAGE);
    });

    it('records every kind of animation at the right moment, whichever browser draws it', async () => {
        const r = await pageToVideoTool.run({ path: 'p.html', output: 'out/v.mp4', seconds: 3, fps: 20, width: 300, height: 140 }, { cwd });
        expect(r.content).toMatch(/60 frames drawn/);
        expect(r.content).toMatch(/video 300×140, 3\.0s, 20 fps, h264 yuv420p, no audio/);
        expect(r.content).toMatch(/fits the video, no console errors/);
        expect(r.images?.length).toBe(2);
        const v = join(cwd, 'out/v.mp4');
        for (const [t, x, late] of [[0, 0, 0], [0.5, 50, 0], [1, 100, 0], [1.5, 150, 100], [2.5, 200, 200]] as const) {
            const got = positions(v, t);
            for (const p of got.slice(0, 6)) expect(Math.abs(p - x), `${t}s: ${got}`).toBeLessThanOrEqual(2);
            expect(Math.abs(got[6]! - late), `${t}s: ${got}`).toBeLessThanOrEqual(12);
        }
    }, 90_000);

    it('draws a few moments without writing a video, and reports the errors of the page', async () => {
        await writeFile(join(cwd, 'bad.html'), '<body><script>window.renderAt = (t) => { document.body.style.background = t < 1 ? "red" : "blue"; }; setTimeout(() => { missing(); }, 500);</script>');
        const r = await pageToVideoTool.run({ path: 'bad.html', seconds: 3, at: [0, 2], width: 200, height: 100 }, { cwd });
        expect(r.content).toMatch(/2 moments of the page in one sheet, in rows: 0\.00s, 2\.00s\. No video was written/);
        expect(r.content).toMatch(/PROBLEMS TO FIX: .*missing is not defined/);
        expect(r.images?.length).toBe(1);
    }, 60_000);

    it('goes on with another browser when one stops answering, and says when the page does not fit', async () => {
        await writeFile(join(cwd, 'tall.html'), '<body style="margin:0"><div style="height:400px;background:linear-gradient(red,blue)"></div>');
        const send = Headless.prototype.send;
        let shots = 0;
        const start = vi.spyOn(Headless, 'start');
        const spy = vi.spyOn(Headless.prototype, 'send').mockImplementation(function (this: Headless, method, ...rest) {
            if (method === 'Page.captureScreenshot' && ++shots === 5) return Promise.reject(new Error(`${method}: no answer from the browser`));
            return send.call(this, method, ...rest);
        });
        try {
            const r = await pageToVideoTool.run({ path: 'tall.html', output: 'tall.mp4', seconds: 1, fps: 10, width: 200, height: 100 }, { cwd });
            expect(r.content).toMatch(/10 frames drawn/);
            expect(r.content).toMatch(/video 200×100, 1\.0s/);
            expect(r.content).toMatch(/PROBLEMS TO FIX: the page is 200×400px, larger than the 200×100px video/);
            expect(start).toHaveBeenCalledTimes(2);
            expect(shots).toBe(11);
        } finally {
            spy.mockRestore();
            start.mockRestore();
        }
    }, 60_000);

    it('says what is wrong with a call', async () => {
        for (const [args, why] of [
            [{ path: 'p.html', output: 'v.mp4', seconds: 3, width: 301, height: 140 }, /even/],
            [{ path: 'no.html', output: 'v.mp4', seconds: 3, width: 300, height: 140 }, /does not exist/],
            [{ path: 'p.html', output: 'v.mov', seconds: 3, width: 300, height: 140 }, /\.mp4/],
        ] as const) expect((await pageToVideoTool.run(args, { cwd })).content).toMatch(why);
    });
});
