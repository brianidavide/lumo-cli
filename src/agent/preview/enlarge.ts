/**
 * Images are enlarged before lumo-lite describes them for a model that cannot see.
 *
 * Measured on bench/vista (22/12/2026, 34 generated images × 2, lumo-max answering from lumo-lite's
 * description): screenshots at 1 device pixel per CSS pixel gave 59/68 right answers, the same images
 * enlarged 2× gave 66/68, like drawing them at 2× (66/68). A dashed line crossing a chart label was
 * seen in 6/12 cases before and 11/12 after; defects reported on clean images went from 5 to 1.
 * Below about 8-9 pixels of text height lumo-lite guesses digits instead of saying it cannot read them.
 * What counts is the pixels per letter, not the size of the picture: a full-page screenshot is large
 * but its text is as small as in a small one.
 *
 * Lumo scales images above about 6 million pixels down (a 10 Mpx image cost the tokens of a 6 Mpx one,
 * measured 22/12/2026), so an image that cannot double within that is cut into horizontal strips, top
 * to bottom, each enlarged 2×.
 *
 * Each pixel is repeated, not blended: smoothing mixed the thin strokes of dark text with the white
 * around them and lumo-lite then called #333 text "very light grey" (3 of 8 clean images, 22/12/2026).
 *
 * Done in the headless Chrome lumo-cli already uses for previews (any format the browser decodes);
 * without a browser, or on any error, the images go as they are.
 */
import { findChrome, Headless } from './chrome.js';

/** Pixels Lumo keeps of one image. */
export const MAX_PIXELS = 6_000_000;
/** The enlargement wanted (measured: 2× as good as drawing at 2×). */
export const FACTOR = 2;
/** At most this many strips from one image. */
export const MAX_STRIPS = 4;

/** How to enlarge an image of this size: the factor and how many horizontal strips. */
export function enlargePlan(width: number, height: number): { factor: number; strips: number } {
    if (!width || !height) return { factor: 1, strips: 1 };
    const px = width * height;
    if (px * FACTOR * FACTOR <= MAX_PIXELS) return { factor: FACTOR, strips: 1 };
    // Too big to double whole: strips, if each doubled strip fits and there are not too many of them.
    const strips = Math.ceil((px * FACTOR * FACTOR) / MAX_PIXELS);
    if (height >= width && strips <= MAX_STRIPS) return { factor: FACTOR, strips };
    // A factor that is not whole would have to blend pixels (see enlargeForEyes): leave it as it is.
    return { factor: 1, strips: 1 };
}

export interface EyesImage {
    data: string;
    /** For the describer: what this picture is (enlarged, a strip of image N). */
    note?: string;
}

const ENLARGE = (data: string) => `(async () => {
  const img = new Image();
  img.src = 'data:image/*;base64,${data}';
  await img.decode();
  const w = img.naturalWidth, h = img.naturalHeight;
  const plan = (${enlargePlan.toString().replace(/\b(MAX_PIXELS|FACTOR|MAX_STRIPS)\b/g, (m) => String({ MAX_PIXELS, FACTOR, MAX_STRIPS }[m as 'FACTOR']))})(w, h);
  if (plan.factor <= 1) return null;
  const out = [];
  const step = Math.ceil(h / plan.strips);
  for (let i = 0; i < plan.strips; i++) {
    const y = i * step, sh = Math.min(step, h - y);
    const c = document.createElement('canvas'); c.width = Math.round(w * plan.factor); c.height = Math.round(sh * plan.factor);
    const x = c.getContext('2d'); x.imageSmoothingEnabled = false;
    x.drawImage(img, 0, y, w, sh, 0, 0, c.width, c.height);
    out.push({ data: c.toDataURL('image/png').split(',')[1], from: Math.round(y / h * 100), to: Math.round((y + sh) / h * 100) });
  }
  return { factor: plan.factor, w, h, out };
})()`;

/** The images enlarged (some cut into strips), each with a note for the describer; unchanged on failure. */
export async function enlargeForEyes(images: string[]): Promise<EyesImage[]> {
    const same = images.map((data) => ({ data }));
    if (!images.length || !findChrome()) return same;
    let h: Headless | undefined;
    try {
        h = await Headless.start();
        const result: EyesImage[] = [];
        for (const [n, data] of images.entries()) {
            type Done = { factor: number; w: number; h: number; out: { data: string; from: number; to: number }[] };
            const r = await h.eval<Done | null>(ENLARGE(data.replace(/[^A-Za-z0-9+/=]/g, '')), true).catch(() => null);
            if (!r) {
                result.push({ data });
                continue;
            }
            const size = `${r.w}×${r.h} px, shown enlarged ${r.factor}× by repeating pixels: colours unchanged`;
            if (r.out.length === 1) result.push({ data: r.out[0]!.data, note: `image ${n + 1}: ${size}` });
            else
                for (const [k, s] of r.out.entries())
                    result.push({ data: s.data, note: `image ${n + 1}, strip ${k + 1} of ${r.out.length} (from ${s.from}% to ${s.to}% of its height, top to bottom; ${size})` });
        }
        return result;
    } catch {
        return same;
    } finally {
        await h?.close().catch(() => undefined);
    }
}
