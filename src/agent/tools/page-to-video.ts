/**
 * `page_to_video`: an animated web page recorded frame by frame into an MP4, or a few of its moments
 * in one sheet. The page's clock is stopped and moved by hand, so every frame is exact however long it
 * takes to draw, and several browsers can draw different parts at the same time.
 *
 * Seen in the benchmark (23/12/2026, a motion-graphics video): Lumo wrote its own frame renderer in
 * Python or SVG each time, 26-33 minutes of work, where Claude Code recorded a page in 6-12.
 */
import { mkdir, mkdtemp, readFile, rm, stat, writeFile } from 'node:fs/promises';
import { cpus, freemem, tmpdir } from 'node:os';
import { dirname, extname, isAbsolute, join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

import { findChrome, Headless } from '../preview/chrome.js';
import { previewVideo, run } from '../preview/video.js';
import { num, str, type LocalTool, type ToolContext, type ToolResult } from './types.js';

export const PAGE_TO_VIDEO_TOOL_NAME = 'page_to_video';
const MAX_SECONDS = 300;
const MAX_MOMENTS = 12;
/** Memory a browser drawing full-size frames takes, with room to spare. */
const BROWSER_BYTES = 700 * 1024 * 1024;

/**
 * Runs in the page before its own scripts: time stands still until __lumoClock.to(ms). Timers,
 * requestAnimationFrame, performance.now and Date follow it; CSS and Web Animations and SVG (SMIL) ones
 * are set to the same moment. Math.random gives the same numbers in every browser.
 */
const CLOCK = `(() => {
  let now = 0, seq = 0, frames = [], timers = [];
  const RealDate = Date, start = RealDate.UTC(2026, 0, 1);
  performance.now = () => now;
  window.Date = class extends RealDate { constructor(...a) { if (a.length) super(...a); else super(start + now); } static now() { return start + now; } };
  let s = 1; Math.random = () => { s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  window.requestAnimationFrame = (f) => { frames.push({ id: ++seq, f }); return seq; };
  window.cancelAnimationFrame = (id) => { frames = frames.filter((x) => x.id !== id); };
  const add = (f, ms, args, every) => { const id = ++seq; timers.push({ id, at: now + Math.max(0, Number(ms) || 0), f, args, every: every ? Math.max(1, Number(ms) || 0) : 0 }); return id; };
  window.setTimeout = (f, ms, ...a) => add(f, ms, a, false);
  window.setInterval = (f, ms, ...a) => add(f, ms, a, true);
  window.clearTimeout = window.clearInterval = (id) => { timers = timers.filter((x) => x.id !== id); };
  const call = (f, args) => { try { typeof f === 'function' ? f(...args) : (0, eval)(String(f)); } catch (e) { console.error(e && e.stack ? e.stack.split('\\n')[0] : String(e)); } };
  const seen = new WeakMap();
  const settle = () => {
    for (const a of document.getAnimations()) {
      let k = seen.get(a);
      if (!k) { if (a.playState === 'paused') continue; k = { from: now, base: Number(a.currentTime) || 0, done: false }; if (now === 0) k.base = 0; seen.set(a, k); }
      if (k.done) continue;
      const t = k.base + (now - k.from) * (a.playbackRate || 1), end = Number(a.effect && a.effect.getComputedTiming().endTime);
      if (Number.isFinite(end) && t >= end) { k.done = true; a.finish(); } else { a.pause(); a.currentTime = t; }
    }
    for (const svg of document.querySelectorAll('svg')) if (!svg.ownerSVGElement && svg.setCurrentTime) { svg.pauseAnimations(); svg.setCurrentTime(now / 1000); }
  };
  window.__lumoClock = { async to(ms) {
    for (let n = 0; n < 10000; n++) {
      const due = timers.filter((x) => x.at <= ms).sort((a, b) => a.at - b.at || a.id - b.id)[0];
      if (!due) break;
      now = Math.max(now, due.at);
      if (due.every) due.at += due.every; else timers = timers.filter((x) => x !== due);
      call(due.f, due.args);
      await null;
    }
    now = ms;
    const batch = frames; frames = [];
    for (const x of batch) call(x.f, [now]);
    await null;
    if (typeof window.renderAt === 'function') await window.renderAt(now / 1000);
    settle();
    return true;
  } };
})()`;

/** The frames each browser draws: contiguous parts, so that each runs the page forward once. */
export function parts(frames: number, browsers: number): [number, number][] {
    const n = Math.max(1, Math.min(browsers, frames));
    return Array.from({ length: n }, (_, i): [number, number] => [Math.floor((i * frames) / n), Math.floor(((i + 1) * frames) / n)]);
}

function browsersFor(frames: number): number {
    return Math.max(1, Math.min(4, Math.floor(cpus().length / 3), Math.floor((freemem() * 0.6) / BROWSER_BYTES), Math.ceil(frames / 30)));
}

interface Shot {
    file: string;
    width: number;
    height: number;
    fps: number;
}

/**
 * A browser on a busy computer sometimes stops answering (seen twice on 23/12/2026, with two recordings
 * at once and little free memory): another one goes on from the first frame not drawn yet.
 */
async function draw(shot: Shot, from: number, to: number, keep: (frame: number, jpeg: Buffer) => Promise<void>, wanted: Set<number> | undefined, signal?: AbortSignal): Promise<string[]> {
    let next = from;
    const save = async (f: number, jpeg: Buffer) => {
        await keep(f, jpeg);
        next = f + 1;
    };
    for (let stuck = 0, last = -1; ; ) {
        try {
            return await drawOnce(shot, next, to, save, wanted, signal);
        } catch (error) {
            stuck = next > last ? 1 : stuck + 1;
            last = next;
            if (signal?.aborted || stuck >= 3 || !/no answer from the browser|did not start in time/.test((error as Error).message)) throw error;
        }
    }
}

/** One browser: runs the page forward frame by frame and keeps the wanted frames from `from` to `to`. */
async function drawOnce(shot: Shot, from: number, to: number, keep: (frame: number, jpeg: Buffer) => Promise<void>, wanted: Set<number> | undefined, signal?: AbortSignal): Promise<string[]> {
    const h = await Headless.start();
    try {
        await h.viewport(shot.width, shot.height);
        await h.send('Page.addScriptToEvaluateOnNewDocument', { source: CLOCK });
        await h.open(pathToFileURL(shot.file).href);
        for (let f = 0; f < to; f++) {
            if (signal?.aborted) throw new Error('stopped');
            await h.eval(`__lumoClock.to(${(f * 1000) / shot.fps})`, true);
            if (f < from || (wanted && !wanted.has(f))) continue;
            const r = (await h.send('Page.captureScreenshot', { format: 'jpeg', quality: 96 }, 60_000)) as { data: string };
            await keep(f, Buffer.from(r.data, 'base64'));
        }
        const page = await h.eval<{ w: number; h: number }>('({ w: document.documentElement.scrollWidth, h: document.documentElement.scrollHeight })');
        const over = page.w > shot.width + 1 || page.h > shot.height + 1 ? [`the page is ${page.w}×${page.h}px, larger than the ${shot.width}×${shot.height}px video: what is outside is not recorded`] : [];
        return [...over, ...new Set(h.console)];
    } finally {
        await h.close();
    }
}

const name = (n: number) => `${String(n).padStart(6, '0')}.jpg`;

export async function pageToVideo(a: Shot & { output: string; seconds: number; at: number[] }, signal?: AbortSignal): Promise<ToolResult> {
    const total = Math.round(a.seconds * a.fps);
    const dir = await mkdtemp(join(tmpdir(), 'lumo-frames-'));
    try {
        const errorsLine = (errors: string[]) => (errors.length ? `PROBLEMS TO FIX: ${[...new Set(errors)].slice(0, 6).join(' | ')}` : 'page: fits the video, no console errors');
        if (a.at.length) {
            const moments = [...new Set(a.at.map((t) => Math.min(total - 1, Math.round(t * a.fps))))].sort((x, y) => x - y);
            let i = 0;
            const errors = await draw(a, 0, moments.at(-1)! + 1, (_, jpeg) => writeFile(join(dir, name(i++)), jpeg), new Set(moments), signal);
            const cols = Math.min(moments.length, a.height > a.width ? 4 : 2);
            const sheet = join(dir, 'sheet.png');
            await run('ffmpeg', ['-v', 'error', '-framerate', '1', '-i', join(dir, '%06d.jpg'), '-vf', `scale=${a.height > a.width ? 400 : 760}:-2,tile=${cols}x${Math.ceil(moments.length / cols)}:padding=8:color=gray`, '-frames:v', '1', sheet]);
            return {
                content: `${moments.length} moments of the page in one sheet, in rows: ${moments.map((f) => `${(f / a.fps).toFixed(2)}s`).join(', ')}. No video was written.\n${errorsLine(errors)}`,
                images: [{ data: (await readFile(sheet)).toString('base64'), mimeType: 'image/png' }],
            };
        }
        const started = Date.now();
        const work = parts(total, browsersFor(total));
        // One part failing stops the others: a video with a hole is of no use.
        const stop = new AbortController();
        const either = signal ? AbortSignal.any([signal, stop.signal]) : stop.signal;
        const done = await Promise.allSettled(
            work.map(([from, to]) =>
                draw(a, from, to, (f, jpeg) => writeFile(join(dir, name(f)), jpeg), undefined, either).catch((e: unknown) => {
                    if (!stop.signal.aborted) stop.abort(e);
                    throw e;
                })
            )
        );
        if (stop.signal.aborted) throw stop.signal.reason;
        const errors = done.flatMap((d) => (d.status === 'fulfilled' ? d.value : []));
        await mkdir(dirname(a.output), { recursive: true });
        await run('ffmpeg', [
            '-v', 'error', '-y', '-framerate', String(a.fps), '-i', join(dir, '%06d.jpg'),
            '-vf', 'scale=out_color_matrix=bt709:out_range=tv,format=yuv420p', '-c:v', 'libx264', '-preset', 'medium', '-crf', '16',
            '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-color_range', 'tv', '-movflags', '+faststart', a.output,
        ]);
        const seen = await previewVideo(a.output);
        return {
            content: `${total} frames drawn by ${work.length} browser(s) in ${Math.round((Date.now() - started) / 1000)}s.\n${errorsLine(errors)}\n${seen.text}\nThe image(s) are attached: compare them with the request and fix what is wrong before answering.`,
            images: seen.images,
        };
    } finally {
        await rm(dir, { recursive: true, force: true }).catch(() => undefined);
    }
}

const inside = (args: Record<string, unknown>, key: string, fallback: number, min: number, max: number): number => {
    const v = num(args, key) ?? fallback;
    if (v < min || v > max) throw new Error(`"${key}" must be between ${min} and ${max}`);
    return v;
};

export const pageToVideoTool: LocalTool = {
    readOnly: false,
    exec: true,
    definition: {
        type: 'function',
        function: {
            name: PAGE_TO_VIDEO_TOOL_NAME,
            description:
                'Record an animated web page (.html, a local file) into an MP4 video (H.264, yuv420p, no audio), frame by frame, without dropped frames. ' +
                'Use it to make motion graphics, animated explainers and clips for social media: write ONE page of exactly the size of the video, animate it with what the browser has ' +
                '(CSS and Web Animations, SVG, canvas, requestAnimationFrame, JavaScript), and record it, instead of drawing frames with your own renderer. ' +
                'The page starts at 0 when it loads and its clock is moved frame by frame: timers, requestAnimationFrame(t), performance.now, CSS animations and SVG ones follow it. ' +
                'If the page defines window.renderAt(seconds), it is called for every frame. <video>, <audio> and animated GIFs in the page do not follow the clock. ' +
                'With "at", it draws only those moments in one sheet, in a few seconds: use it to check the design before recording. ' +
                'After recording you get frames of the video and how much of it moves: no need to call preview on it.',
            parameters: {
                type: 'object',
                properties: {
                    path: { type: 'string', description: 'The page to record.' },
                    output: { type: 'string', description: 'The .mp4 file to write (not needed with "at").' },
                    seconds: { type: 'number', description: `Length of the video, up to ${MAX_SECONDS}.` },
                    width: { type: 'number', description: 'Width of the video in px, even: the page is laid out in a window of this size.' },
                    height: { type: 'number', description: 'Height of the video in px, even.' },
                    fps: { type: 'number', description: 'Frames per second. Default 30.' },
                    at: { type: 'array', items: { type: 'number' }, description: `Draw only these moments (seconds), up to ${MAX_MOMENTS}, and write no video.` },
                },
                required: ['path', 'seconds', 'width', 'height'],
            },
        },
    },
    describe: (a) => (Array.isArray(a.at) && a.at.length ? `draw ${a.at.length} moments of ${String(a.path ?? '')}` : `record ${String(a.path ?? '')} into ${String(a.output ?? '')}`),
    async run(args, ctx: ToolContext): Promise<ToolResult> {
        const full = (p: string) => (isAbsolute(p) ? p : resolve(ctx.cwd, p));
        const file = full(str(args, 'path'));
        const at = (Array.isArray(args.at) ? args.at : []).map(Number).filter((t) => t >= 0).slice(0, MAX_MOMENTS);
        const output = at.length ? '' : full(str(args, 'output'));
        const size = { width: inside(args, 'width', 0, 16, 3840), height: inside(args, 'height', 0, 16, 3840) };
        const fps = inside(args, 'fps', 30, 1, 60);
        const seconds = inside(args, 'seconds', 0, 0.1, MAX_SECONDS);
        if (size.width % 2 || size.height % 2) return { content: 'width and height must be even numbers (yuv420p)', isError: true };
        if (!['.html', '.htm', '.svg'].includes(extname(file).toLowerCase())) return { content: 'path must be an .html (or .svg) file', isError: true };
        if (output && extname(output).toLowerCase() !== '.mp4') return { content: 'output must be an .mp4 file', isError: true };
        if (!(await stat(file).catch(() => undefined))?.isFile()) return { content: `${String(args.path)} does not exist`, isError: true };
        if (!findChrome()) return { content: 'no Chrome, Chromium, Edge or Brave is installed (set LUMO_CLI_CHROME to a browser\'s path), so the page cannot be recorded', isError: true };
        try {
            await run('ffmpeg', ['-version']);
            return await pageToVideo({ file, output, ...size, fps, seconds, at }, ctx.signal);
        } catch (error) {
            return { content: `recording ${String(args.path)} failed: ${(error as Error).message}`, isError: true };
        }
    },
};
