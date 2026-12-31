/**
 * A video for `preview`: sheets of frames, and what a still picture cannot show, measured from the
 * frames (how long nothing moves, how many hard cuts), with ffmpeg when it is installed.
 *
 * Seen in the benchmark (23/12/2026, a motion-graphics video): lumo-cli opened frames one at a time,
 * 25-130 s each, took half of its 24-33 minutes that way, and delivered well-made slides: nothing told
 * it that the picture stood still 38% of the time.
 */
import { execFile } from 'node:child_process';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

export const VIDEO_EXTENSIONS = new Set(['.mp4', '.webm', '.mov', '.mkv', '.m4v']);
/** Only this much of a long video is measured frame by frame. */
const MEASURED_SECONDS = 180;
const STEPS_PER_SECOND = 10;
/** A grey level change below this is compression noise. */
const NOISE = 12;
/** Below this share of changed pixels nothing visible moves; above CUT the picture is replaced at once. */
const STILL = 0.0005;
const CUT = 0.6;

export function run(bin: string, args: string[]): Promise<Buffer> {
    return new Promise((ok, fail) =>
        execFile(bin, args, { encoding: 'buffer', maxBuffer: 512 * 1024 * 1024, windowsHide: true }, (err, stdout, stderr) =>
            err ? fail((err as NodeJS.ErrnoException).code === 'ENOENT' ? new Error(`${bin} is not installed, so the video could not be looked at: say so in your answer`) : new Error(String(stderr).trim().split('\n').pop() || err.message)) : ok(stdout)
        )
    );
}

/** The share of pixels that change from each small grey frame to the next. */
export function changes(raw: Uint8Array, frame: number): number[] {
    const out: number[] = [];
    for (let f = 1; (f + 1) * frame <= raw.length; f++) {
        let changed = 0;
        for (let i = 0; i < frame; i++) if (Math.abs(raw[f * frame + i]! - raw[(f - 1) * frame + i]!) > NOISE) changed++;
        out.push(changed / frame);
    }
    return out;
}

/** What the changes say: share of time still, the still stretches of a second or more, hard cuts, the busiest second. */
export function motion(moved: number[]): { still: number; pauses: { from: number; to: number }[]; cuts: number[]; busiest: number } {
    const pauses: { from: number; to: number }[] = [];
    let start = -1;
    for (let i = 0; i <= moved.length; i++) {
        if (i < moved.length && moved[i]! < STILL) {
            if (start < 0) start = i;
        } else if (start >= 0) {
            if (i - start >= STEPS_PER_SECOND) pauses.push({ from: start / STEPS_PER_SECOND, to: i / STEPS_PER_SECOND });
            start = -1;
        }
    }
    let busiest = 0;
    let most = -1;
    for (let i = 0; i + STEPS_PER_SECOND <= moved.length; i++) {
        const sum = moved.slice(i, i + STEPS_PER_SECOND).reduce((a, b) => a + b, 0);
        if (sum > most) [most, busiest] = [sum, i / STEPS_PER_SECOND];
    }
    return {
        still: moved.length ? moved.filter((m) => m < STILL).length / moved.length : 1,
        pauses,
        cuts: moved.flatMap((m, i) => (m > CUT ? [(i + 1) / STEPS_PER_SECOND] : [])),
        busiest,
    };
}

export async function previewVideo(file: string): Promise<{ text: string; images: { data: string; mimeType: string }[] }> {
    const info = JSON.parse(
        String(await run('ffprobe', ['-v', 'error', '-show_entries', 'stream=codec_type,codec_name,width,height,pix_fmt,avg_frame_rate:format=duration', '-of', 'json', file]))
    ) as { streams?: Record<string, string | number>[]; format?: { duration?: string } };
    const v = info.streams?.find((s) => s.codec_type === 'video');
    const seconds = Number(info.format?.duration);
    if (!v || !(seconds > 0)) throw new Error('no video in this file');
    const [num, den] = String(v.avg_frame_rate).split('/').map(Number) as [number, number];
    const audio = info.streams!.some((s) => s.codec_type === 'audio');
    const [w, h] = [Number(v.width), Number(v.height)];

    const gw = 108;
    const gh = Math.max(2, Math.round((gw * h) / w));
    const raw = await run('ffmpeg', ['-v', 'error', '-t', String(MEASURED_SECONDS), '-i', file, '-vf', `fps=${STEPS_PER_SECOND},scale=${gw}:${gh},format=gray`, '-f', 'rawvideo', '-']);
    const m = motion(changes(raw, gw * gh));

    // Few frames, large enough for their text to be read; upright videos fit more side by side.
    const [cols, rows, cell] = h > w ? [4, 2, 400] : [2, 4, 760];
    const n = cols * rows;
    const dir = await mkdtemp(join(tmpdir(), 'lumo-video-'));
    try {
        const sheet = async (name: string, from: number, length: number, count: number, tile: string, width: number) => {
            const out = join(dir, name);
            await run('ffmpeg', ['-v', 'error', '-y', '-ss', String(from), '-t', String(length), '-i', file, '-vf', `fps=${count / length},scale=${width}:-2,tile=${tile}:padding=8:color=gray`, '-frames:v', '1', out]);
            return { data: (await readFile(out)).toString('base64'), mimeType: 'image/png' };
        };
        const images = [await sheet('all.png', 0, seconds, n, `${cols}x${rows}`, cell)];
        const near = Math.min(1, seconds);
        images.push(await sheet('busiest.png', m.busiest, near, 6, h > w ? '6x1' : '3x2', h > w ? 270 : 500));
        const s = (x: number) => `${x.toFixed(1)}s`;
        const text = [
            `video ${w}×${h}, ${seconds.toFixed(1)}s, ${den ? Math.round((num / den) * 100) / 100 : '?'} fps, ${v.codec_name} ${v.pix_fmt}, ${audio ? 'with' : 'no'} audio track`,
            `movement (measured${seconds > MEASURED_SECONDS ? ` on the first ${MEASURED_SECONDS}s` : ''}): nothing moves for ${Math.round(m.still * 100)}% of the time` +
                (m.pauses.length ? `; still for a second or more at ${m.pauses.slice(0, 8).map((p) => `${s(p.from)}-${s(p.to)}`).join(', ')}` : '; no still stretch of a second or more') +
                (m.cuts.length ? `; the whole picture is replaced at once at ${m.cuts.slice(0, 8).map(s).join(', ')}` : '; no hard cuts'),
            `image 1: ${n} moments of the whole video, in rows, one every ${s(seconds / n)}. image 2: the second with most movement, from ${s(m.busiest)}, six moments in order, to see how things move from one scene to the next.`,
            'To look closer at some moments, put their frames in one sheet and open that, instead of one frame at a time.',
        ].join('\n');
        return { text, images };
    } finally {
        await rm(dir, { recursive: true, force: true }).catch(() => undefined);
    }
}
