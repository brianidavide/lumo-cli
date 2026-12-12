import { existsSync } from 'node:fs';

import PDFDocument, * as pdfkit from 'pdfkit';
import Courier from 'pdfkit/standard-fonts/Courier';
import Helvetica from 'pdfkit/standard-fonts/Helvetica';
import HelveticaBold from 'pdfkit/standard-fonts/HelveticaBold';
import HelveticaOblique from 'pdfkit/standard-fonts/HelveticaOblique';

import { parseMarkdown, runsText, type Run } from './markdown.js';

// The core fonts this module can use, registered from pdfkit's modules: in a single-file build pdfkit
// cannot read them from its package folder.
(pdfkit as unknown as { registerStdFonts(...f: unknown[]): void }).registerStdFonts(Helvetica, HelveticaBold, HelveticaOblique, Courier);

/** Unicode fonts when the system has them (accents, symbols); PDF core fonts otherwise. */
const FONT_CANDIDATES = {
    regular: [
        '/usr/share/fonts/TTF/DejaVuSans.ttf',
        '/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',
        '/usr/share/fonts/noto/NotoSans-Regular.ttf',
        '/Library/Fonts/Arial Unicode.ttf',
        'C:\\Windows\\Fonts\\arial.ttf',
    ],
    bold: [
        '/usr/share/fonts/TTF/DejaVuSans-Bold.ttf',
        '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',
        '/usr/share/fonts/noto/NotoSans-Bold.ttf',
        'C:\\Windows\\Fonts\\arialbd.ttf',
    ],
    italic: [
        '/usr/share/fonts/TTF/DejaVuSans-Oblique.ttf',
        '/usr/share/fonts/truetype/dejavu/DejaVuSans-Oblique.ttf',
        '/usr/share/fonts/noto/NotoSans-Italic.ttf',
        'C:\\Windows\\Fonts\\ariali.ttf',
    ],
    mono: [
        '/usr/share/fonts/TTF/DejaVuSansMono.ttf',
        '/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf',
        'C:\\Windows\\Fonts\\consola.ttf',
    ],
};

function pick(list: string[], fallback: string): string {
    return list.find((p) => existsSync(p)) ?? fallback;
}

export async function markdownToPdf(markdown: string, title: string): Promise<Buffer> {
    const doc = new PDFDocument({ margin: 56, size: 'A4', info: { Title: title, Creator: 'lumo-cli' } });
    const chunks: Buffer[] = [];
    doc.on('data', (c: Buffer) => chunks.push(c));
    const done = new Promise<Buffer>((resolve) => doc.on('end', () => resolve(Buffer.concat(chunks))));

    const F = {
        regular: pick(FONT_CANDIDATES.regular, 'Helvetica'),
        bold: pick(FONT_CANDIDATES.bold, 'Helvetica-Bold'),
        italic: pick(FONT_CANDIDATES.italic, 'Helvetica-Oblique'),
        mono: pick(FONT_CANDIDATES.mono, 'Courier'),
    };
    const fontFor = (r: Run) => (r.code ? F.mono : r.bold ? F.bold : r.italic ? F.italic : F.regular);

    const writeRuns = (rs: Run[], opts: PDFKit.Mixins.TextOptions = {}, size = 11) => {
        const list = rs.length ? rs : [{ text: '' }];
        list.forEach((r, i) => {
            doc.font(fontFor(r)).fontSize(size).fillColor(r.link ? '#1a56db' : 'black');
            doc.text(r.text, { ...opts, continued: i < list.length - 1, ...(r.link ? { link: r.link, underline: true } : { underline: false }), strike: Boolean(r.strike) });
        });
        doc.fillColor('black');
    };

    const blocks = parseMarkdown(markdown);
    if (title && !(blocks[0]?.kind === 'heading' && blocks[0].level === 1)) {
        doc.font(F.bold).fontSize(22).text(title);
        doc.moveDown(0.6);
    }

    let prev: string | undefined;
    for (const b of blocks) {
        if (prev === 'list-item' && b.kind !== 'list-item') doc.moveDown(0.5);
        prev = b.kind;
        switch (b.kind) {
            case 'heading': {
                const size = [22, 17, 14, 12.5, 11.5, 11][Math.min(b.level, 6) - 1] ?? 11;
                doc.moveDown(0.4);
                writeRuns(b.runs.map((r) => ({ ...r, bold: true })), {}, size);
                doc.moveDown(0.3);
                break;
            }
            case 'paragraph':
                writeRuns(b.runs);
                doc.moveDown(0.5);
                break;
            case 'list-item': {
                // Hanging indent: the marker sits in its own column, wrapped lines align with the text.
                const x0 = doc.page.margins.left;
                const markerX = x0 + 12 + b.depth * 16;
                const textX = markerX + (b.ordered ? 18 : 12);
                const width = doc.page.width - doc.page.margins.right - textX;
                const y = doc.y;
                doc.font(F.regular).fontSize(11).text(b.ordered ? `${b.number}.` : '•', markerX, y, { lineBreak: false });
                doc.x = textX;
                doc.y = y;
                writeRuns(b.runs, { width });
                doc.x = x0;
                doc.moveDown(0.15);
                break;
            }
            case 'quote':
                writeRuns(b.runs.map((r) => ({ ...r, italic: true })), { indent: 20 });
                doc.moveDown(0.5);
                break;
            case 'code': {
                doc.moveDown(0.2);
                const x = doc.page.margins.left;
                const width = doc.page.width - doc.page.margins.left - doc.page.margins.right;
                doc.font(F.mono).fontSize(9);
                const h = doc.heightOfString(b.text, { width: width - 16 }) + 12;
                if (doc.y + h > doc.page.height - doc.page.margins.bottom) doc.addPage();
                doc.rect(x, doc.y, width, h).fill('#f3f3f3').fillColor('black');
                doc.text(b.text, x + 8, doc.y + 6, { width: width - 16 });
                doc.x = x;
                doc.moveDown(0.8);
                break;
            }
            case 'table': {
                const width = doc.page.width - doc.page.margins.left - doc.page.margins.right;
                const cols = Math.max(b.header.length, 1);
                const colW = width / cols;
                const drawRow = (cells: Run[][], bold: boolean) => {
                    const x0 = doc.page.margins.left;
                    doc.font(bold ? F.bold : F.regular).fontSize(9.5);
                    const heights = cells.map((c) => doc.heightOfString(runsText(c) || ' ', { width: colW - 8 }));
                    const h = Math.max(...heights, 10) + 8;
                    if (doc.y + h > doc.page.height - doc.page.margins.bottom) doc.addPage();
                    const y = doc.y;
                    if (bold) doc.rect(x0, y, width, h).fill('#ededed').fillColor('black');
                    cells.forEach((c, i) => {
                        doc.font(bold ? F.bold : F.regular).fontSize(9.5).text(runsText(c), x0 + i * colW + 4, y + 4, { width: colW - 8 });
                    });
                    doc.moveTo(x0, y + h).lineTo(x0 + width, y + h).strokeColor('#cccccc').stroke();
                    doc.x = x0;
                    doc.y = y + h;
                };
                drawRow(b.header, true);
                for (const row of b.rows) drawRow(row, false);
                doc.moveDown(0.8);
                break;
            }
            case 'rule': {
                const x0 = doc.page.margins.left;
                doc.moveDown(0.3);
                doc.moveTo(x0, doc.y).lineTo(doc.page.width - doc.page.margins.right, doc.y).strokeColor('#bbbbbb').stroke();
                doc.moveDown(0.6);
                break;
            }
        }
    }
    doc.end();
    return done;
}
