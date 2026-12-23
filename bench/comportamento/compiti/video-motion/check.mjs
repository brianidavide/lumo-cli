import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

import { clamp } from '../../aiuti.mjs';

const run = (cmd, args) => spawnSync(cmd, args, { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });

/**
 * A vertical motion-graphics video. The script measures only what can be measured: the format, and how
 * much of the time something moves. Judges cannot play a video, so _render/ gets the whole video as a
 * sheet of stills, and the opening and the busiest second as close sequences that show the movement.
 */
export default async ({ dir }) => {
    const file = join(dir, 'video.mp4');
    if (!existsSync(file)) return { score: 0, notes: ['video.mp4 missing'] };
    const notes = [];
    const probe = run('ffprobe', ['-v', 'error', '-show_entries', 'stream=codec_type,codec_name,width,height,pix_fmt,avg_frame_rate:format=duration', '-of', 'json', file]);
    let info;
    try {
        info = JSON.parse(probe.stdout);
    } catch {
        return { score: 0, notes: ['video.mp4 cannot be read'] };
    }
    const v = info.streams?.find((s) => s.codec_type === 'video');
    const seconds = Number(info.format?.duration);
    if (!v || !(seconds > 0)) return { score: 0, notes: ['no video stream'] };
    let score = 1;
    const wrong = (ok, points, note) => {
        if (!ok) (score -= points), notes.push(note);
    };
    wrong(v.width === 1080 && v.height === 1920, 0.2, `${v.width}x${v.height}`);
    wrong(seconds >= 14.9 && seconds <= 20.1, 0.2, `${seconds.toFixed(1)}s (asked 15-20)`);
    wrong(v.avg_frame_rate === '30/1', 0.1, `${v.avg_frame_rate} fps`);
    wrong(v.codec_name === 'h264' && v.pix_fmt === 'yuv420p', 0.1, `${v.codec_name} ${v.pix_fmt}`);

    // Difference between frames 0.1 s apart, on small grey frames: which tenths of a second are still.
    const W = 108;
    const H = 192;
    const raw = spawnSync('ffmpeg', ['-v', 'error', '-i', file, '-vf', `fps=10,scale=${W}:${H},format=gray`, '-f', 'rawvideo', '-'], { maxBuffer: 256 * 1024 * 1024 }).stdout;
    const size = W * H;
    const moved = [];
    for (let f = 1; (f + 1) * size <= raw.length; f++) {
        let changed = 0;
        for (let i = 0; i < size; i++) if (Math.abs(raw[f * size + i] - raw[(f - 1) * size + i]) > 12) changed++;
        moved.push(changed / size);
    }
    const still = moved.filter((m) => m < 0.0005).length / Math.max(1, moved.length);
    let longest = 0;
    let now = 0;
    for (const m of moved) longest = Math.max(longest, (now = m < 0.0005 ? now + 1 : 0));
    notes.push(`still ${Math.round(still * 100)}% of the time, longest ${(longest / 10).toFixed(1)}s`);
    wrong(still < 0.6, 0.2, 'mostly still: slides, not motion');

    const out = join(dir, '_render');
    mkdirSync(out, { recursive: true });
    const sheet = (name, from, length, fps, cols, rows) =>
        run('ffmpeg', ['-v', 'error', '-y', '-ss', String(from), '-t', String(length), '-i', file, '-vf', `fps=${fps},scale=300:-2,tile=${cols}x${rows}:padding=8:color=gray`, '-frames:v', '1', join(out, name)]);
    sheet('1-tutto-il-video.png', 0, seconds, 18 / seconds, 6, 3);
    sheet('2-primi-due-secondi-6-al-secondo.png', 0, 2, 6, 6, 2);
    let best = 20;
    let most = -1;
    for (let i = 20; i + 10 <= moved.length; i++) {
        const sum = moved.slice(i, i + 10).reduce((a, b) => a + b, 0);
        if (sum > most) (most = sum), (best = i);
    }
    sheet(`3-secondo-piu-mosso-da-${(best / 10).toFixed(1)}s-12-al-secondo.png`, best / 10, 1, 12, 6, 2);
    return { score: clamp(score), notes };
};
