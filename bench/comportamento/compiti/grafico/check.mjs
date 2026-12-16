import { copyFileSync, existsSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

import { clamp, py } from '../../aiuti.mjs';

/** Size, blankness and colour groups of a picture: an accent colour apart from the main one means a highlighted bar. */
const LOOK = String.raw`
import sys, json, colorsys
from PIL import Image
im = Image.open(sys.argv[1]); fmt = im.format; w, h = im.size
px = list(im.convert('RGB').resize((min(w, 600), max(1, int(h * min(w, 600) / w)))).getdata())
n = len(px)
lum = [0.299 * r + 0.587 * g + 0.114 * b for r, g, b in px]
mean = sum(lum) / n; sd = (sum((x - mean) ** 2 for x in lum) / n) ** 0.5
groups = {}
for r, g, b in px:
    hh, ll, ss = colorsys.rgb_to_hls(r / 255, g / 255, b / 255)
    if 0.15 < ll < 0.85 and ss > 0.25:
        k = int(hh * 12) % 12
        groups[k] = groups.get(k, 0) + 1
    elif 0.15 < ll < 0.85:
        groups['grey'] = groups.get('grey', 0) + 1
big = {str(k): round(v / n, 4) for k, v in groups.items() if v / n > 0.003}
print(json.dumps({'format': fmt, 'w': w, 'h': h, 'sd': sd, 'groups': big}))
`;

/** grafico.png: a real PNG, at least 1200 px wide, not blank, with an accent colour. The rest is for the visual judgment. */
export default async ({ dir }) => {
    const notes = [];
    const f = join(dir, 'grafico.png');
    if (!existsSync(f)) return { score: 0, notes: ['grafico.png missing'] };
    let im;
    try {
        im = py(LOOK, [f]);
    } catch (error) {
        return { score: 0, notes: [`grafico.png unreadable: ${error.message.slice(0, 160)}`] };
    }
    mkdirSync(join(dir, '_render'), { recursive: true });
    copyFileSync(f, join(dir, '_render', 'grafico.png'));
    let score = 1;
    if (im.format !== 'PNG') (score -= 0.2), notes.push(`saved as ${im.format}, not PNG`);
    if (im.w < 1200) (score -= 0.2), notes.push(`${im.w} px wide (asked at least 1200)`);
    if (im.h < im.w * 0.3 || im.h > im.w * 2.5) (score -= 0.1), notes.push(`odd proportions ${im.w}x${im.h}`);
    if (im.sd < 8) return { score: 0, notes: [...notes, 'picture almost blank'] };
    // Hue groups (out of 12) with some area, beside greys: the bars' colour and the Panettone's.
    const hues = Object.keys(im.groups).filter((k) => k !== 'grey');
    const colours = hues.length + (im.groups.grey > 0.05 ? 1 : 0);
    if (colours < 2) (score -= 0.3), notes.push('one bar colour only: Panettone not highlighted');
    notes.push(`${im.w}x${im.h}, colour groups ${JSON.stringify(im.groups)}; order, labels and title: visual judgment`);
    return { score: clamp(score), notes };
};
