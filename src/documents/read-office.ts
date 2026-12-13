/**
 * Text out of office documents, for `read_file` and `@file`: Word (.docx), OpenDocument text (.odt),
 * spreadsheets (.xlsx, .ods: one CSV-like block per sheet) and RTF. Formatting is dropped; headings,
 * paragraphs, table cells and sheet rows are kept. The old binary .doc and .xls are not read.
 */
import JSZip from 'jszip';

export const OFFICE_EXTENSIONS = new Set(['.docx', '.odt', '.xlsx', '.ods', '.rtf']);

const ENTITIES: Record<string, string> = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'" };
function decode(s: string): string {
    return s.replace(/&(#x[0-9a-f]+|#\d+|\w+);/gi, (m, e: string) =>
        e[0] === '#' ? String.fromCodePoint(e[1] === 'x' || e[1] === 'X' ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10)) : (ENTITIES[e] ?? m)
    );
}

function docxText(xml: string): string {
    // Markers: \u0003 row start, \u0001 cell end, \u0002 row end; paragraphs end with \n.
    const flat = decode(
        xml
            .replace(/<w:tab\/>/g, '\t')
            .replace(/<w:br[^>]*\/>/g, '\n')
            .replace(/<w:tr[ >][^>]*>|<w:tr>/g, '\u0003')
            .replace(/<\/w:tc>/g, '\u0001')
            .replace(/<\/w:tr>/g, '\u0002')
            .replace(/<\/w:p>/g, '\n')
            .replace(/<w:t(?:\s[^>]*)?>([^<]*)<\/w:t>/g, '$1')
            .replace(/<[^>]+>/g, '')
    );
    const out: string[] = [];
    for (const [i, part] of flat.split('\u0003').entries()) {
        let rest = part;
        if (i > 0) {
            const end = part.indexOf('\u0002');
            const row = end >= 0 ? part.slice(0, end) : part;
            rest = end >= 0 ? part.slice(end + 1) : '';
            out.push(
                row
                    .split('\u0001')
                    .map((c) => c.replace(/\s*\n\s*/g, ' ').trim())
                    .filter((c, j, all) => c !== '' || j < all.length - 1)
                    .join(' | ')
            );
        }
        out.push(rest);
    }
    return out.join('\n').replace(/[ \t]+\n/g, '\n').replace(/\n{3,}/g, '\n\n').trim();
}

function odfText(xml: string): string {
    const body = xml
        .replace(/<text:tab\/>/g, '\t')
        .replace(/<text:line-break\/>/g, '\n')
        .replace(/<text:s(?: text:c="(\d+)")?\/>/g, (_m, n: string | undefined) => ' '.repeat(Number(n ?? 1)))
        .replace(/<\/text:(p|h)>/g, '\n')
        .replace(/<\/table:table-cell>/g, ' | ')
        .replace(/<\/table:table-row>/g, '\n')
        .replace(/<[^>]+>/g, '');
    return decode(body).replace(/ \| \n/g, '\n').replace(/\n{3,}/g, '\n\n').trim();
}

function csvCell(v: string): string {
    return /[",\n]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v;
}

function columnIndex(ref: string): number {
    const letters = /^[A-Z]+/.exec(ref)?.[0] ?? 'A';
    return [...letters].reduce((n, c) => n * 26 + c.charCodeAt(0) - 64, 0) - 1;
}

async function xlsxText(zip: JSZip): Promise<string> {
    const shared = [...((await zip.file('xl/sharedStrings.xml')?.async('string')) ?? '').matchAll(/<si>([\s\S]*?)<\/si>/g)].map((m) =>
        decode([...m[1]!.matchAll(/<t(?:\s[^>]*)?>([^<]*)<\/t>/g)].map((t) => t[1]).join(''))
    );
    const workbook = (await zip.file('xl/workbook.xml')?.async('string')) ?? '';
    const names = [...workbook.matchAll(/<sheet [^>]*name="([^"]*)"/g)].map((m) => decode(m[1]!));
    const sheets = Object.keys(zip.files)
        .filter((f) => /^xl\/worksheets\/sheet\d+\.xml$/.test(f))
        .sort((a, b) => Number(/(\d+)\.xml$/.exec(a)![1]) - Number(/(\d+)\.xml$/.exec(b)![1]));
    const out: string[] = [];
    for (const [i, f] of sheets.entries()) {
        const xml = await zip.file(f)!.async('string');
        const rows: string[] = [];
        for (const r of xml.matchAll(/<row[^>]*>([\s\S]*?)<\/row>/g)) {
            const cells: string[] = [];
            for (const c of r[1]!.matchAll(/<c ([^>]*?)(?:\/>|>([\s\S]*?)<\/c>)/g)) {
                const attrs = c[1]!;
                const inner = c[2] ?? '';
                const col = columnIndex(/r="([A-Z]+)\d+"/.exec(attrs)?.[1] ?? String.fromCharCode(65 + cells.length));
                const type = /t="(\w+)"/.exec(attrs)?.[1];
                const v = /<v>([^<]*)<\/v>/.exec(inner)?.[1];
                let value = '';
                if (type === 's' && v !== undefined) value = shared[Number(v)] ?? '';
                else if (type === 'inlineStr') value = decode([...inner.matchAll(/<t(?:\s[^>]*)?>([^<]*)<\/t>/g)].map((t) => t[1]).join(''));
                else if (v !== undefined) value = decode(v);
                while (cells.length < col) cells.push('');
                cells[col] = csvCell(value);
            }
            rows.push(cells.join(','));
        }
        out.push(`## Sheet: ${names[i] ?? `Sheet${i + 1}`}\n${rows.join('\n')}`);
    }
    return out.join('\n\n');
}

function rtfText(rtf: string): string {
    return rtf
        .replace(/\\par[d]? ?/g, '\n')
        .replace(/\\'([0-9a-f]{2})/gi, (_m, h: string) => String.fromCharCode(parseInt(h, 16)))
        .replace(/\\u(-?\d+)\??/g, (_m, n: string) => String.fromCharCode((Number(n) + 65536) % 65536))
        .replace(/\{\\\*[^{}]*\}/g, '')
        .replace(/\{\\(fonttbl|colortbl|stylesheet|info)[\s\S]*?\}\s*\}/g, '')
        .replace(/\\[a-z]+-?\d* ?/gi, '')
        .replace(/[{}]/g, '')
        .replace(/\n{3,}/g, '\n\n')
        .trim();
}

/** The text of an office document, or throws with a reason. */
export async function officeText(bytes: Uint8Array, ext: string): Promise<string> {
    if (ext === '.rtf') return rtfText(Buffer.from(bytes).toString('latin1'));
    const zip = await JSZip.loadAsync(bytes);
    if (ext === '.docx') {
        const xml = await zip.file('word/document.xml')?.async('string');
        if (!xml) throw new Error('not a Word document (word/document.xml missing)');
        return docxText(xml);
    }
    if (ext === '.xlsx') return xlsxText(zip);
    const content = await zip.file('content.xml')?.async('string');
    if (!content) throw new Error('not an OpenDocument file (content.xml missing)');
    return odfText(content);
}
