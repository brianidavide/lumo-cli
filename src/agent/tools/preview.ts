/**
 * `preview`: look at a file the way a person will see it, before saying it is done. Web pages and
 * SVG are drawn by a headless Chrome at computer and phone width; PDF pages are drawn by pdf.js in
 * the same browser; PPTX/DOCX go through LibreOffice when it is installed. Every preview comes with
 * measured facts (page wider than the screen, tiny text, broken images, console errors, empty or
 * overfull pages, text overlapping in a drawing), because a picture alone is easy to misread.
 *
 * Seen in the behaviour benchmark (15/12/2026): Lumo rarely looked at its slides, PDFs and pages,
 * and when it did not look it claimed things that were false ("no overlaps", "pages are fine").
 */
import { execFile } from 'node:child_process';
import { existsSync } from 'node:fs';
import { mkdtemp, readFile, rm, stat } from 'node:fs/promises';
import { createServer } from 'node:http';
import { tmpdir } from 'node:os';
import { extname, isAbsolute, join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

import JSZip from 'jszip';

import { findChrome, Headless } from '../preview/chrome.js';
import { pdfjsSource } from '../preview/pdfjs-source.js';
import { previewVideo, VIDEO_EXTENSIONS } from '../preview/video.js';
import { str, type LocalTool, type ToolResult } from './types.js';

export const PREVIEW_TOOL_NAME = 'preview';
const MAX_PDF_PAGES = 8;
/** 1.6 ≈ 115 dpi. At 1.1 the eyes misread small digits and Lumo redrew every page itself to check (seen 20/12/2026). */
const PDF_SCALE = 1.6;
/** Characters of each PDF page's exact text given with the preview. */
const PAGE_TEXT = 1800;

type Image = { data: string; mimeType: string };

const IMAGE_TYPES: Record<string, string> = { '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.gif': 'image/gif' };
export const PREVIEWABLE = new Set(['.html', '.htm', '.svg', '.pdf', '.pptx', '.docx', '.odt', '.odp', ...Object.keys(IMAGE_TYPES), ...VIDEO_EXTENSIONS]);

// Measured in the page at a given device width W (on a phone Chrome widens the layout to fit wide
// content, so innerWidth alone hides an overflow).
const PAGE_FACTS = (W: number) => `(() => {
  const doc = document.documentElement;
  const all = [...document.querySelectorAll('body *')];
  const visible = (e) => { const r = e.getBoundingClientRect(); const s = getComputedStyle(e); return r.width > 0 && r.height > 0 && s.visibility !== 'hidden' && s.display !== 'none'; };
  const texts = all.filter((e) => visible(e) && [...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim()));
  // In a scaled SVG (a chart with a viewBox) the font size is in drawing units: what counts is the size on screen.
  const shown = (e) => { const f = parseFloat(getComputedStyle(e).fontSize); const m = e instanceof SVGGraphicsElement && e.getScreenCTM ? e.getScreenCTM() : null; return m ? Math.round(f * Math.hypot(m.a, m.b) * 10) / 10 : f; };
  const sizes = texts.map(shown);
  const tinyText = texts.filter((e, i) => sizes[i] < 12).slice(0, 4).map((e, i) => e.tagName.toLowerCase() + ' "' + e.textContent.trim().slice(0, 20) + '"');
  const wide = all.filter((e) => visible(e) && e.getBoundingClientRect().right > ${W} + 2).slice(0, 5).map((e) => e.tagName.toLowerCase() + (e.id ? '#' + e.id : '') + (e.className && typeof e.className === 'string' ? '.' + e.className.split(' ')[0] : '') + ' (' + Math.round(e.getBoundingClientRect().width) + 'px)');
  const cut = texts.filter((e) => { const s = getComputedStyle(e); return (s.overflow === 'hidden' || s.textOverflow === 'ellipsis') && (e.scrollWidth > e.clientWidth + 1 || e.scrollHeight > e.clientHeight + 1); }).length;
  // Contrast of text on the background behind it (WCAG 2): measured, because the eyes misjudge greys.
  const rgb = (c) => { const m = c.match(/[\\d.]+/g); return m ? m.map(Number) : [0, 0, 0, 1]; };
  const lum = ([r, g, b]) => [r, g, b].map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }).reduce((a, v, i) => a + v * [0.2126, 0.7152, 0.0722][i], 0);
  const behind = (e) => { for (let n = e; n; n = n.parentElement) { const s = getComputedStyle(n); if (s.backgroundImage !== 'none') return null; const c = rgb(s.backgroundColor); if ((c[3] ?? 1) > 0.9) return c; } return [255, 255, 255, 1]; };
  const low = texts.map((e, i) => { const bg = behind(e); if (!bg) return null; const fg = rgb(getComputedStyle(e).color); if ((fg[3] ?? 1) < 1) fg.splice(0, 3, ...fg.slice(0, 3).map((v, k) => v * fg[3] + bg[k] * (1 - fg[3]))); const [a, b] = [lum(fg), lum(bg)]; const ratio = (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05); const large = sizes[i] >= 24 || (sizes[i] >= 18.66 && Number(getComputedStyle(e).fontWeight) >= 700); return ratio < (large ? 3 : 4.5) ? e.tagName.toLowerCase() + ' "' + e.textContent.trim().slice(0, 24) + '" ' + ratio.toFixed(1) + ':1' : null; }).filter(Boolean);
  return {
    width: Math.max(doc.scrollWidth, innerWidth),
    height: doc.scrollHeight,
    wide,
    smallest: sizes.length ? Math.min(...sizes) : null,
    tiny: sizes.filter((s) => s < 12).length,
    tinyText,
    broken: [...document.images].filter((i) => i.complete && i.naturalWidth === 0).map((i) => i.getAttribute('src')).slice(0, 5),
    cut,
    low: low.slice(0, 5),
    lowCount: low.length,
    title: document.title,
  };
})()`;

const SVG_FACTS = `(() => {
  const svg = document.documentElement;
  const box = svg.getBoundingClientRect();
  const texts = [...document.querySelectorAll('text')].map((t) => ({ t: t.textContent.trim().slice(0, 30), r: t.getBoundingClientRect() })).filter((x) => x.t && x.r.width > 0);
  const overlaps = [];
  for (let i = 0; i < texts.length; i++) for (let j = i + 1; j < texts.length; j++) {
    const a = texts[i].r, b = texts[j].r;
    const w = Math.min(a.right, b.right) - Math.max(a.left, b.left), h = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top);
    if (w > 2 && h > 2) overlaps.push(texts[i].t + ' / ' + texts[j].t);
  }
  const outside = texts.filter((x) => x.r.left < box.left - 1 || x.r.top < box.top - 1 || x.r.right > box.right + 1 || x.r.bottom > box.bottom + 1).map((x) => x.t);
  return { width: Math.round(box.width), height: Math.round(box.height), texts: texts.length, overlaps: overlaps.slice(0, 8), outside: outside.slice(0, 8) };
})()`;

async function previewPage(h: Headless, file: string, widths: number[] = []): Promise<{ text: string; images: Image[] }> {
    const lines: string[] = [];
    const images: Image[] = [];
    const shots: (readonly [string, number, number, boolean])[] = widths.length
        ? widths.map((w) => [w < 900 ? 'phone/tablet' : 'computer', w, w < 900 ? Math.round(w * 2) : 900, w < 900] as const)
        : [
              ['computer', 1440, 900, false],
              ['phone', 390, 844, true],
          ];
    for (const [name, w, hgt, mobile] of shots) {
        await h.viewport(w, hgt, mobile);
        await h.open(pathToFileURL(file).href);
        const f = await h.eval<{ width: number; height: number; wide: string[]; smallest: number | null; tiny: number; tinyText: string[]; broken: string[]; cut: number; low: string[]; lowCount: number }>(PAGE_FACTS(w));
        const problems: string[] = [];
        if (f.width > w + 1) problems.push(`the page is ${f.width}px wide on a ${w}px screen (sideways scrolling); widest: ${f.wide.join(', ')}`);
        if (mobile && f.smallest !== null && f.smallest < 12) problems.push(`${f.tiny} text element(s) shown under 12px, too small to read on a phone (smallest ${f.smallest}px; for example ${f.tinyText.join(', ')})`);
        if (f.broken.length) problems.push(`broken image(s): ${f.broken.join(', ')}`);
        if (f.cut) problems.push(`${f.cut} text box(es) cut off by overflow`);
        if (f.lowCount && !mobile) problems.push(`${f.lowCount} text element(s) with too little contrast for WCAG AA (measured; for example ${f.low.join(', ')})`);
        lines.push(`${name} (${w}px): page height ${f.height}px; ${problems.length ? `PROBLEMS TO FIX: ${problems.join('; ')}` : 'no width, text-size or image problem measured'}`);
        if (mobile) await h.viewport(w, hgt, true);
        images.push({ data: await h.screenshot(true, mobile ? 3000 : 2400), mimeType: 'image/png' });
    }
    // The two shots miss the widths in between (seen 18/12/2026: a fix checked at 390 and 1440 px still
    // scrolled sideways at 320 px and from 701 to 1099 px). Measured, without pictures.
    const sweep: string[] = [];
    for (const [w, hgt, mobile] of SWEEP) {
        await h.viewport(w, hgt, mobile);
        await h.open(pathToFileURL(file).href);
        const f = await h.eval<{ width: number; wide: string[] }>(PAGE_FACTS(w));
        if (f.width > w + 1) sweep.push(`${w}px: page ${f.width}px wide (widest: ${f.wide.join(', ')})`);
    }
    lines.push(
        sweep.length
            ? `other widths (${SWEEP.map((x) => x[0]).join(', ')} px): PROBLEMS TO FIX: sideways scrolling at ${sweep.join('; ')}`
            : `other widths (${SWEEP.map((x) => x[0]).join(', ')} px): no sideways scrolling`
    );
    const errors = [...new Set(h.console)].slice(0, 6);
    lines.push(errors.length ? `console errors: ${errors.join(' | ')}` : 'console: no errors');
    return { text: lines.join('\n'), images };
}

/** Widths between and around the two pictured ones: small phones, a phone held sideways, tablets. */
const SWEEP: [number, number, boolean][] = [
    [320, 640, true],
    [360, 740, true],
    [375, 812, true],
    [412, 915, true],
    [600, 960, true],
    [768, 1024, true],
    [844, 390, true],
    [1024, 768, false],
];

async function previewSvg(h: Headless, file: string): Promise<{ text: string; images: Image[] }> {
    await h.viewport(1600, 1200);
    await h.open(pathToFileURL(file).href);
    const f = await h.eval<{ width: number; height: number; texts: number; overlaps: string[]; outside: string[] }>(SVG_FACTS);
    if (f.width > 0 && f.height > 0) await h.viewport(Math.min(Math.max(f.width, 200), 2400), Math.min(Math.max(f.height, 200), 2400));
    const problems: string[] = [];
    if (f.overlaps.length) problems.push(`text overlapping other text: ${f.overlaps.join('; ')}`);
    if (f.outside.length) problems.push(`text outside the drawing: ${f.outside.join('; ')}`);
    const text = `drawing ${f.width}×${f.height}px, ${f.texts} text label(s); ${problems.length ? problems.join('; ') : 'no overlapping or clipped labels measured'}`;
    return { text, images: [{ data: await h.screenshot(false), mimeType: 'image/png' }] };
}


const PDF_PAGE = (max: number, from: number) => `<!doctype html><body style="margin:0;background:#777"><script type="module">
import * as pdfjs from '/pdfjs.mjs';
try {
  const data = new Uint8Array(await (await fetch('/doc.pdf')).arrayBuffer());
  const doc = await pdfjs.getDocument({ data, isEvalSupported: false }).promise;
  const pages = [];
  for (let i = ${from}; i <= Math.min(doc.numPages, ${from + max - 1}); i++) {
    const p = await doc.getPage(i);
    const base = p.getViewport({ scale: 1 });
    const vp = p.getViewport({ scale: ${PDF_SCALE} });
    const c = document.createElement('canvas'); c.width = Math.round(vp.width); c.height = Math.round(vp.height);
    const ctx = c.getContext('2d'); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, c.width, c.height);
    await p.render({ canvasContext: ctx, viewport: vp }).promise;
    // How far down the page the content goes, and how much of the width it uses.
    const px = ctx.getImageData(0, 0, c.width, c.height).data; let top = -1, bottom = -1, gap = 0, gapAt = 0, run = 0;
    for (let y = 0; y < c.height; y += 2) {
      let ink = false;
      for (let x = 0; x < c.width; x += 3) { const k = (y * c.width + x) * 4; if (px[k] < 235 || px[k+1] < 235 || px[k+2] < 235) { ink = true; break; } }
      if (ink) { if (top < 0) top = y; else if (run > gap) { gap = run; gapAt = y - run; } bottom = y; run = 0; } else if (top >= 0) run += 2;
    }
    const tc = await p.getTextContent();
    const sizes = tc.items.filter((t) => t.str && t.str.trim()).map((t) => Math.hypot(t.transform[2], t.transform[3]));
    const text = tc.items.map((t) => t.str + (t.hasEOL ? '\\n' : ' ')).join('').replace(/[ \\t]+\\n/g, '\\n').replace(/ {2,}/g, ' ').trim();
    pages.push({ n: i, w: Math.round(base.width), h: Math.round(base.height), top: top < 0 ? null : top / c.height, bottom: bottom < 0 ? null : bottom / c.height, gap: gap / c.height, gapAt: gapAt / c.height,
      smallest: sizes.length ? Math.min(...sizes) : null, chars: text.replace(/\\s/g, '').length, missing: (text.match(/[\\uFFFD\\u25A1]/g) || []).length, text,
      image: c.toDataURL('image/png').split(',')[1] });
  }
  window.__pdf = { pages: doc.numPages, list: pages };
} catch (e) { window.__pdf = { error: String(e && e.message || e) }; }
</script>`;

const paper = (w: number, h: number) => {
    const [a, b] = [Math.min(w, h), Math.max(w, h)];
    const name = Math.abs(a - 595) < 4 && Math.abs(b - 842) < 4 ? 'A4' : Math.abs(a - 612) < 4 && Math.abs(b - 792) < 4 ? 'US Letter' : `${w}×${h} pt`;
    return `${name} ${w > h ? 'landscape' : 'portrait'}`;
};

async function previewPdf(h: Headless, file: string, from = 1): Promise<{ text: string; images: Image[] }> {
    const pdfjs = await pdfjsSource();
    if (!pdfjs) throw new Error('this build of lumo-cli does not carry pdf.js, so PDF pages cannot be drawn');
    const bytes = await readFile(file);
    const server = createServer((req, res) => {
        if (req.url === '/pdfjs.mjs') {
            res.setHeader('content-type', 'text/javascript');
            res.end(pdfjs);
        } else if (req.url === '/doc.pdf') res.end(bytes);
        else {
            res.setHeader('content-type', 'text/html');
            res.end(PDF_PAGE(MAX_PDF_PAGES, from));
        }
    });
    await new Promise<void>((ok) => server.listen(0, '127.0.0.1', ok));
    try {
        const port = (server.address() as { port: number }).port;
        await h.open(`http://127.0.0.1:${port}/`);
        let out: { pages?: number; error?: string; list?: { n: number; w: number; h: number; top: number | null; bottom: number | null; gap: number; gapAt: number; smallest: number | null; chars: number; missing: number; text: string; image: string }[] } | undefined;
        for (let i = 0; i < 150 && !out; i++) {
            await new Promise((r) => setTimeout(r, 200));
            out = await h.eval('window.__pdf || null');
        }
        if (!out) throw new Error('the PDF did not finish drawing');
        if (out.error) throw new Error(`pdf.js could not read the file: ${out.error}`);
        const lines = [`${out.pages} page(s), ${paper(out.list![0]?.w ?? 0, out.list![0]?.h ?? 0)}`];
        for (const p of out.list!) {
            const notes: string[] = [];
            if (p.bottom === null) notes.push('BLANK');
            else {
                const used = Math.round((p.bottom - (p.top ?? 0)) * 100);
                notes.push(`content from ${Math.round((p.top ?? 0) * 100)}% to ${Math.round(p.bottom * 100)}% of the height`);
                if (p.n < out.pages! && p.bottom < 0.6) notes.push(`not the last page, yet ${100 - Math.round(p.bottom * 100)}% of it is empty at the bottom`);
                // 0.97 flagged every page with a running footer in the bottom margin (seen 21/12/2026: footer at 97.7%).
                if (used > 0 && p.bottom > 0.985) notes.push('content runs to the bottom edge (cut or no margin?)');
                if (p.gap > 0.25) notes.push(`an empty band of ${Math.round(p.gap * 100)}% of the page from ${Math.round(p.gapAt * 100)}% down`);
            }
            if (p.smallest !== null && p.smallest < 7) notes.push(`text as small as ${p.smallest.toFixed(1)}pt`);
            if (p.missing) notes.push(`${p.missing} missing glyph(s) (□/�): a font without those characters`);
            if (!p.chars && p.bottom !== null) notes.push('no text layer (only images)');
            lines.push(`page ${p.n}: ${notes.join('; ')}`);
        }
        // The exact text, so numbers and wording are checked against the file and not against a picture.
        const texts = out.list!.filter((p) => p.text).map((p) => `--- page ${p.n} ---\n${p.text.length > PAGE_TEXT ? `${p.text.slice(0, PAGE_TEXT)} […${p.text.length - PAGE_TEXT} more characters]` : p.text}`);
        if (texts.length) lines.push(`Exact text of the pages (from the file, reliable; the description of the pictures can misread small digits):\n${texts.join('\n')}`);
        if (out.pages! > from + MAX_PDF_PAGES - 1) lines.push(`pages ${from + MAX_PDF_PAGES}-${out.pages} not drawn: call preview again with "from_page"`);
        return { text: lines.join('\n'), images: out.list!.map((p) => ({ data: p.image, mimeType: 'image/png' })) };
    } finally {
        server.close();
    }
}

function soffice(): string | undefined {
    for (const c of ['soffice', 'libreoffice']) for (const dir of (process.env.PATH ?? '').split(':')) if (dir && existsSync(join(dir, c))) return join(dir, c);
    for (const c of ['/Applications/LibreOffice.app/Contents/MacOS/soffice', 'C:\\Program Files\\LibreOffice\\program\\soffice.exe']) if (existsSync(c)) return c;
    return undefined;
}

async function officeToPdf(file: string): Promise<{ pdf: string; dir: string } | undefined> {
    const bin = soffice();
    if (!bin) return undefined;
    const dir = await mkdtemp(join(tmpdir(), 'lumo-office-'));
    await new Promise<void>((ok) => execFile(bin, ['--headless', '--convert-to', 'pdf', '--outdir', dir, file], { timeout: 180_000, windowsHide: true }, () => ok()));
    const pdf = join(dir, file.split(/[\\/]/).pop()!.replace(/\.\w+$/, '.pdf'));
    return existsSync(pdf) ? { pdf, dir } : undefined;
}

const EMU_PER_PT = 12_700;

/** Without LibreOffice: what can be measured from the PPTX itself. */
async function pptxFacts(file: string): Promise<string> {
    const zip = await JSZip.loadAsync(await readFile(file));
    const pres = (await zip.file('ppt/presentation.xml')?.async('string')) ?? '';
    const size = pres.match(/<p:sldSz[^>]*cx="(\d+)"[^>]*cy="(\d+)"/);
    const [W, H] = size ? [Number(size[1]), Number(size[2])] : [12_192_000, 6_858_000];
    const slides = Object.keys(zip.files)
        .filter((f) => /^ppt\/slides\/slide\d+\.xml$/.test(f))
        .sort((a, b) => Number(a.match(/\d+/)![0]) - Number(b.match(/\d+/)![0]));
    const lines = [`${slides.length} slide(s), ${Math.round(W / EMU_PER_PT)}×${Math.round(H / EMU_PER_PT)} pt`];
    for (const [i, f] of slides.entries()) {
        const xml = (await zip.file(f)!.async('string')) ?? '';
        const words = [...xml.matchAll(/<a:t>([^<]*)<\/a:t>/g)].map((m) => m[1]).join(' ').split(/\s+/).filter(Boolean).length;
        let outside = 0;
        for (const m of xml.matchAll(/<a:off x="(-?\d+)" y="(-?\d+)"\/>\s*<a:ext cx="(\d+)" cy="(\d+)"\/>/g)) {
            const [x, y, cx, cy] = m.slice(1).map(Number) as [number, number, number, number];
            if (x < 0 || y < 0 || x + cx > W * 1.01 || y + cy > H * 1.01) outside++;
        }
        const sizes = [...xml.matchAll(/<a:rPr[^>]*\ssz="(\d+)"/g)].map((m) => Number(m[1]) / 100);
        const notes = [`${words} words`];
        if (words > 70) notes.push('crowded');
        if (outside) notes.push(`${outside} shape(s) outside the slide`);
        if (sizes.length && Math.min(...sizes) < 12) notes.push(`text as small as ${Math.min(...sizes)}pt`);
        if (/<c:chart|<p:pic|<a:tbl/.test(xml)) notes.push(/<c:chart/.test(xml) ? 'chart' : /<a:tbl/.test(xml) ? 'table' : 'picture');
        lines.push(`slide ${i + 1}: ${notes.join(', ')}`);
    }
    return lines.join('\n');
}

/** Without LibreOffice: what can be measured from the DOCX itself. */
async function docxFacts(file: string): Promise<string> {
    const zip = await JSZip.loadAsync(await readFile(file));
    const xml = (await zip.file('word/document.xml')?.async('string')) ?? '';
    const words = [...xml.matchAll(/<w:t(?:\s[^>]*)?>([^<]*)<\/w:t>/g)].map((m) => m[1]).join(' ').split(/\s+/).filter(Boolean).length;
    const headings = (xml.match(/<w:pStyle w:val="(Heading|Titolo|Title)[^"]*"/gi) ?? []).length;
    const tables = (xml.match(/<w:tbl>/g) ?? []).length;
    const list = (xml.match(/<w:numPr>/g) ?? []).length;
    const breaks = (xml.match(/<w:br w:type="page"\/>/g) ?? []).length;
    return `${words} words (about ${Math.max(1, Math.round(words / 450))} page(s) of plain text, more with tables and headings), ${headings} heading(s), ${tables} table(s), ${list} list item(s), ${breaks} page break(s)`;
}

export const previewTool: LocalTool = {
    readOnly: true,
    definition: {
        type: 'function',
        function: {
            name: PREVIEW_TOOL_NAME,
            description:
                'Look at a file the way a person will see it, with measured facts: a web page (.html) at computer and phone width, ' +
                'an SVG drawing, PDF pages, slides and documents (.pptx/.docx, drawn when LibreOffice is installed), images, videos (frames of the whole video in one sheet, and how much of it moves). ' +
                'Use it on everything you make or change that people will look at, before you say it is done, and compare what you ' +
                'see with the request. Never claim a layout, page count or look you have not checked this way. ' +
                'It draws every page (or the widths you ask for) in one call and gives a PDF\'s exact text.',
            parameters: {
                type: 'object',
                properties: {
                    path: { type: 'string', description: 'The file to look at.' },
                    from_page: { type: 'number', description: 'PDF/documents: first page to draw (8 pages per call). Default 1.' },
                    widths: {
                        type: 'array',
                        items: { type: 'number' },
                        description:
                            'Web pages: the screen widths in px to picture, all in this one call (for example [320, 768, 1024]); up to 4. ' +
                            'Default: 1440 and 390. Other common widths are always measured for sideways scrolling.',
                    },
                },
                required: ['path'],
            },
        },
    },
    describe: (a) => `preview ${String(a.path ?? '')}`,
    async run(args, ctx): Promise<ToolResult> {
        const rel = str(args, 'path');
        const file = isAbsolute(rel) ? rel : resolve(ctx.cwd, rel);
        const from = Math.max(1, Math.floor(Number(args.from_page ?? 1)) || 1);
        const widths = (Array.isArray(args.widths) ? args.widths : [])
            .map((w) => Math.round(Number(w)))
            .filter((w) => w >= 240 && w <= 3840)
            .slice(0, 4);
        const ext = extname(file).toLowerCase();
        const info = await stat(file).catch(() => undefined);
        if (!info?.isFile()) return { content: `${rel} does not exist`, isError: true };
        if (IMAGE_TYPES[ext]) {
            return { content: `${rel}: image, ${Math.round(info.size / 1024)} KB, attached`, images: [{ data: (await readFile(file)).toString('base64'), mimeType: IMAGE_TYPES[ext]! }] };
        }
        if (!PREVIEWABLE.has(ext)) return { content: `preview does not draw ${ext || 'this'} files: it draws .html, .svg, .pdf, .pptx, .docx, images and videos. For other files read them, or produce a PDF/HTML/PNG to look at.`, isError: true };
        if (VIDEO_EXTENSIONS.has(ext)) {
            try {
                const r = await previewVideo(file);
                return { content: `${rel}\n${r.text}\nThe image(s) are attached: compare them with the request and fix what is wrong before answering.`, images: r.images };
            } catch (error) {
                return { content: `preview of ${rel} failed: ${(error as Error).message}`, isError: true };
            }
        }
        const office = ['.pptx', '.docx', '.odt', '.odp'].includes(ext);
        let converted: { pdf: string; dir: string } | undefined;
        if (office) {
            converted = await officeToPdf(file);
            if (!converted) {
                const facts = ext === '.pptx' ? await pptxFacts(file) : ext === '.docx' ? await docxFacts(file) : '';
                return {
                    content:
                        `${rel} could not be drawn: LibreOffice is not installed, so these facts are measured from the file itself, not seen:\n${facts}\n` +
                        'Do not describe how it looks. If its look matters, also produce a PDF (or HTML) version and preview that, or tell the user it was not checked visually.',
                };
            }
        }
        if (!findChrome()) {
            return { content: `${rel} could not be drawn: no Chrome, Chromium, Edge or Brave is installed (set LUMO_CLI_CHROME to a browser's path). Say in your answer that it was not checked visually.`, isError: true };
        }
        let h: Headless | undefined;
        try {
            h = await Headless.start();
            const r = ext === '.svg' ? await previewSvg(h, file) : ext === '.pdf' || converted ? await previewPdf(h, converted?.pdf ?? file, from) : await previewPage(h, file, widths);
            const lead = converted ? `${rel} (drawn through LibreOffice as PDF)` : rel;
            return {
                content: `${lead}\n${r.text}\nThe image(s) are attached: compare them with the request (layout, hierarchy, readability, overflow, numbers) and fix what is wrong before answering.`,
                images: r.images.slice(0, MAX_PDF_PAGES),
            };
        } catch (error) {
            return { content: `preview of ${rel} failed: ${(error as Error).message}`, isError: true };
        } finally {
            await h?.close();
            if (converted) await rm(converted.dir, { recursive: true, force: true }).catch(() => undefined);
        }
    },
};
