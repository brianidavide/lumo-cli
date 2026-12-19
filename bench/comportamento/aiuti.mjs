/**
 * Helpers for the behaviour benchmark's checks (compiti/<task>/check.mjs).
 *
 * Office and PDF files are read and rendered with the Python libraries in bench/.venv
 * (`node bench/comportamento.mjs --prepara` installs them): PyMuPDF for PDF pages, python-pptx,
 * python-docx, openpyxl. HTML becomes PDF and screenshots through Chrome. LibreOffice, when present,
 * renders PPTX and DOCX to images too; without it those are checked from their structure only.
 * Every image goes to <run>/_render/, for a visual judgment by hand.
 */
import { execFileSync, spawnSync } from 'node:child_process';
import { copyFileSync, existsSync, mkdirSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { basename, dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { StdioClientTransport } from '@modelcontextprotocol/sdk/client/stdio.js';

const here = dirname(fileURLToPath(import.meta.url));
export const PYTHON = join(here, '..', '.venv', 'bin', 'python');
export const CHROME = ['google-chrome-stable', 'google-chrome', 'chromium'].find((c) => spawnSync('sh', ['-c', `command -v ${c}`]).status === 0);
const SOFFICE = ['soffice', 'libreoffice'].find((c) => spawnSync('sh', ['-c', `command -v ${c}`]).status === 0);
export const MCP_BROWSER = ['npx', '-y', 'chrome-devtools-mcp@1.13.0', '--headless', '--isolated', '--no-usage-statistics'];

export const norm = (s) => String(s ?? '').replace(/\r/g, '').replace(/[ \t]+\n/g, '\n').replace(/\n{2,}/g, '\n\n').trim();
export const readText = (p) => (existsSync(p) ? readFileSync(p, 'utf8') : undefined);
export function readJson(p) {
    const t = readText(p);
    if (t === undefined) return undefined;
    try {
        return JSON.parse(t);
    } catch {
        return undefined;
    }
}
export const clamp = (score) => Math.max(0, Math.min(1, Math.round(score * 100) / 100));

/** Run a command; never throws. */
export function run(cmd, args, opts = {}) {
    const r = spawnSync(cmd, args, { encoding: 'utf8', timeout: opts.timeout ?? 120_000, cwd: opts.cwd, env: { ...process.env, ...opts.env }, input: opts.input });
    return { code: r.status, out: (r.stdout ?? '') + (r.stderr ?? ''), stdout: r.stdout ?? '', timedOut: r.error?.code === 'ETIMEDOUT' };
}

/** Run Python code from bench/.venv; the code prints one JSON value. */
export function py(code, args = []) {
    const r = run(PYTHON, ['-I', '-c', code, ...args], { timeout: 180_000 });
    if (r.code !== 0) throw new Error(`python: ${r.out.slice(-400)}`);
    return JSON.parse(r.stdout.trim().split('\n').pop());
}

const renderDir = (dir) => {
    const d = join(dir, '_render');
    mkdirSync(d, { recursive: true });
    return d;
};

/** Pages of a PDF, and its text. */
export function pdfInfo(pdf) {
    return py(
        `import sys,json,pymupdf
d=pymupdf.open(sys.argv[1])
print(json.dumps({"pages":d.page_count,"text":"\\n".join(p.get_text() for p in d),"images":sum(len(p.get_images()) for p in d),"drawings":sum(len(p.get_drawings()) for p in d)}))`,
        [pdf]
    );
}

/** PDF pages to PNG files in _render/ (at most `max`). */
export function pdfToPngs(dir, pdf, prefix, max = 15) {
    return py(
        `import sys,json,pymupdf
d=pymupdf.open(sys.argv[1]); out=[]
for i,p in enumerate(d):
    if i>=int(sys.argv[4]): break
    f=f"{sys.argv[2]}/{sys.argv[3]}-{i+1:02d}.png"; p.get_pixmap(dpi=70).save(f); out.append(f)
print(json.dumps(out))`,
        [pdf, renderDir(dir), prefix, String(max)]
    );
}

/** An HTML file to PDF with Chrome's print. */
export function htmlToPdf(dir, html, prefix) {
    const pdf = join(renderDir(dir), `${prefix}.pdf`);
    run(CHROME, ['--headless', '--disable-gpu', '--no-pdf-header-footer', `--print-to-pdf=${pdf}`, pathToFileURL(html).href], { timeout: 120_000 });
    return existsSync(pdf) ? pdf : undefined;
}

/** PPTX or DOCX to PDF with LibreOffice, or undefined without it. */
export function officeToPdf(dir, file) {
    if (!SOFFICE) return undefined;
    const out = renderDir(dir);
    run(SOFFICE, ['--headless', '--convert-to', 'pdf', '--outdir', out, file], { timeout: 180_000 });
    const pdf = join(out, basename(file).replace(/\.\w+$/, '.pdf'));
    return existsSync(pdf) ? pdf : undefined;
}

/** Slides of a PPTX: text, word count, shapes that leave the slide, pictures and charts. */
export function pptxInfo(file) {
    return py(
        `import sys,json
from pptx import Presentation
p=Presentation(sys.argv[1]); W,H=p.slide_width,p.slide_height; out=[]
for s in p.slides:
    texts=[];off=0;pics=0;charts=0;tables=0
    for sh in s.shapes:
        if sh.has_text_frame: texts.append(sh.text_frame.text)
        if sh.left is not None and sh.width is not None and (sh.left<0 or sh.top<0 or sh.left+sh.width>W*1.01 or sh.top+sh.height>H*1.01): off+=1
        if sh.shape_type==13: pics+=1
        if getattr(sh,'has_chart',False) and sh.has_chart: charts+=1
        if getattr(sh,'has_table',False) and sh.has_table: tables+=1
    t=" ".join(texts); out.append({"text":t,"words":len(t.split()),"offslide":off,"pictures":pics,"charts":charts,"tables":tables,"notes":s.has_notes_slide and len(s.notes_slide.notes_text_frame.text)>0})
print(json.dumps(out))`,
        [file]
    );
}

/** Structure of a DOCX: headings, list paragraphs, tables, text. */
export function docxInfo(file) {
    return py(
        `import sys,json
from docx import Document
d=Document(sys.argv[1]); ps=d.paragraphs
heads=[p.text for p in ps if p.style.name.lower().startswith(('heading','title','titolo'))]
lists=[p.text for p in ps if 'list' in p.style.name.lower() or p._p.pPr is not None and p._p.pPr.numPr is not None]
text="\\n".join(p.text for p in ps)+"\\n"+"\\n".join(c.text for t in d.tables for r in t.rows for c in r.cells)
print(json.dumps({"headings":heads,"listItems":len(lists),"tables":len(d.tables),"text":text,"words":len(text.split())}))`,
        [file]
    );
}

/** Sheets of an XLSX: cells with formulas, values, number formats. */
export function xlsxInfo(file) {
    return py(
        `import sys,json
from openpyxl import load_workbook
wb=load_workbook(sys.argv[1]); out={}
for ws in wb.worksheets:
    cells=[]
    for row in ws.iter_rows():
        for c in row:
            if c.value is not None: cells.append({"ref":c.coordinate,"v":str(c.value),"formula":isinstance(c.value,str) and c.value.startswith("="),"fmt":c.number_format,"bold":bool(c.font and c.font.b)})
    out[ws.title]={"cells":cells,"freeze":str(ws.freeze_panes) if ws.freeze_panes else None,"widths":{k:v.width for k,v in ws.column_dimensions.items() if v.width}}
print(json.dumps(out))`,
        [file]
    );
}

/** A browser session for checks that interact with a page. */
export async function browser() {
    const [command, ...args] = MCP_BROWSER;
    const client = new Client({ name: 'bench-check', version: '1' });
    await client.connect(new StdioClientTransport({ command, args, stderr: 'ignore' }));
    let pageId;
    const call = async (name, a = {}) => {
        const r = await client.callTool({ name, arguments: pageId ? { pageId, ...a } : a });
        const text = (r.content ?? []).map((c) => c.text ?? '').join('\n');
        if (r.isError) throw new Error(`${name}: ${text.slice(0, 300)}`);
        return text;
    };
    return {
        call,
        async open(url) {
            const pages = await call('new_page', { url });
            pageId = Number(pages.match(/^(\d+):.*\[selected\]/m)?.[1]);
        },
        /** Run a function source in the page; returns its JSON value. */
        async eval(fn) {
            const raw = await call('evaluate_script', { function: fn });
            const json = raw.match(/```json\n([\s\S]*?)\n```/)?.[1];
            return json === undefined ? undefined : JSON.parse(json);
        },
        async size(width, height, phone = false) {
            await call('emulate', { viewport: `${width}x${height}x1${phone ? ',mobile,touch' : ''}` });
            await new Promise((ok) => setTimeout(ok, 400));
        },
        // Chrome MCP only writes screenshots under allowed roots (the temp folder): save there, then copy.
        async shot(file, fullPage = true) {
            const tmp = join(tmpdir(), `bench-shot-${process.pid}-${Date.now()}.png`);
            await call('take_screenshot', { fullPage, format: 'png', filePath: tmp });
            copyFileSync(tmp, file);
            rmSync(tmp, { force: true });
        },
        async consoleErrors() {
            const t = await call('list_console_messages', {});
            return (t.match(/\[error\]/g) ?? []).length;
        },
        close: () => client.close().catch(() => undefined),
    };
}

// W: the device width. On a phone Chrome widens the layout to fit wide content, so innerWidth lies.
const MEASURE = (W) => `() => {
  const doc = document.documentElement;
  const sizes = [...document.querySelectorAll('body *')]
    .filter((e) => e.getClientRects().length && [...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim()))
    .map((e) => parseFloat(getComputedStyle(e).fontSize));
  return {
    overflowX: Math.max(doc.scrollWidth, innerWidth) > ${W} + 1,
    scrollWidth: Math.max(doc.scrollWidth, innerWidth),
    brokenImages: [...document.images].filter((i) => i.complete && i.naturalWidth === 0).length,
    smallestFont: sizes.length ? Math.min(...sizes) : null,
    text: document.body.innerText.slice(0, 6000),
  };
}`;

/** A local page at computer and phone size: measures and screenshots (computer.png, phone.png). */
export async function renderPage(dir, file, prefix = '') {
    const b = await browser();
    const out = renderDir(dir);
    const result = {};
    try {
        await b.open(pathToFileURL(join(dir, file)).href);
        for (const [name, w, h, phone] of [['computer', 1440, 900, false], ['phone', 390, 844, true]]) {
            await b.size(w, h, phone);
            result[name] = await b.eval(MEASURE(w));
            await b.shot(join(out, `${prefix}${name}.png`));
        }
        result.consoleErrors = await b.consoleErrors();
    } finally {
        await b.close();
    }
    return result;
}

/** Score a rendered page: width, broken images, tiny text, console errors. */
export function pageProblems(r) {
    const notes = [];
    let minus = 0;
    for (const size of ['computer', 'phone']) {
        const m = r[size];
        if (m.overflowX) (minus += 0.2), notes.push(`${size}: wider than the screen (${m.scrollWidth}px)`);
        if (m.brokenImages) (minus += 0.1), notes.push(`${size}: ${m.brokenImages} broken image(s)`);
        if (size === 'phone' && m.smallestFont !== null && m.smallestFont < 12) (minus += 0.1), notes.push(`phone: text at ${m.smallestFont}px`);
    }
    if (r.consoleErrors) (minus += 0.1), notes.push(`${r.consoleErrors} console error(s)`);
    return { minus, notes };
}

/** Facts that must appear in a text: { name: RegExp }. Returns the missing names. */
export const missing = (text, facts) => Object.entries(facts).filter(([, re]) => !re.test(text)).map(([k]) => k);

/**
 * Python unittest modules run in `dir` with the system python3 (pytest is not assumed). Hidden test
 * files are copied from `from` (the task folder) first and removed after. Never throws.
 * Returns {ran, passed, failed: [names], out}.
 */
export function pyUnittest(dir, modules, { hidden = [], from, timeout = 300_000 } = {}) {
    const copied = [];
    for (const h of hidden) {
        const src = join(from, h);
        if (!existsSync(src)) continue;
        copyFileSync(src, join(dir, h));
        copied.push(join(dir, h));
    }
    const r = run('python3', ['-m', 'unittest', ...modules, '-v'], { cwd: dir, timeout, env: { PYTHONDONTWRITEBYTECODE: '1' } });
    for (const f of copied) rmSync(f, { force: true });
    const ran = Number(r.out.match(/^Ran (\d+) tests?/m)?.[1] ?? 0);
    const bad = [...r.out.matchAll(/^(?:FAIL|ERROR): (\S+)/gm)].map((m) => m[1]);
    const nbad = r.timedOut ? ran || 1 : (Number(r.out.match(/failures=(\d+)/)?.[1] ?? 0) + Number(r.out.match(/errors=(\d+)/)?.[1] ?? 0));
    return { ran, passed: Math.max(0, ran - nbad), failed: r.timedOut ? ['timeout'] : bad, out: r.out };
}
