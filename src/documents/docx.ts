import {
    BorderStyle,
    Document,
    ExternalHyperlink,
    HeadingLevel,
    Packer,
    Paragraph,
    ShadingType,
    Table,
    TableCell,
    TableRow,
    TextRun,
    WidthType,
    type ParagraphChild,
} from 'docx';

import { parseMarkdown, type Run } from './markdown.js';

const HEADINGS = [
    HeadingLevel.HEADING_1,
    HeadingLevel.HEADING_2,
    HeadingLevel.HEADING_3,
    HeadingLevel.HEADING_4,
    HeadingLevel.HEADING_5,
    HeadingLevel.HEADING_6,
] as const;

function runs(rs: Run[], extra: { italics?: boolean } = {}): ParagraphChild[] {
    return rs.flatMap((r): ParagraphChild[] => {
        const parts = r.text.split('\n');
        const textRuns = parts.map(
            (p, i) =>
                new TextRun({
                    text: p,
                    bold: r.bold ?? false,
                    italics: r.italic || extra.italics || false,
                    strike: r.strike ?? false,
                    ...(r.code ? { font: 'Consolas' } : {}),
                    ...(r.link ? { style: 'Hyperlink' } : {}),
                    break: i > 0 ? 1 : 0,
                })
        );
        return r.link ? [new ExternalHyperlink({ link: r.link, children: textRuns })] : textRuns;
    });
}

export async function markdownToDocx(markdown: string, title: string): Promise<Buffer> {
    const children: (Paragraph | Table)[] = [];
    const blocks = parseMarkdown(markdown);
    const hasTopHeading = blocks[0]?.kind === 'heading' && blocks[0].level === 1;
    if (title && !hasTopHeading) children.push(new Paragraph({ heading: HeadingLevel.TITLE, children: [new TextRun(title)] }));

    for (const b of blocks) {
        switch (b.kind) {
            case 'heading':
                children.push(new Paragraph({ heading: HEADINGS[Math.min(b.level, 6) - 1], children: runs(b.runs) }));
                break;
            case 'paragraph':
                children.push(new Paragraph({ children: runs(b.runs), spacing: { after: 120 } }));
                break;
            case 'list-item':
                children.push(
                    b.ordered
                        ? new Paragraph({
                              children: [new TextRun(`${b.number}. `), ...runs(b.runs)],
                              indent: { left: 360 * (b.depth + 1), hanging: 360 },
                          })
                        : new Paragraph({ children: runs(b.runs), bullet: { level: Math.min(b.depth, 8) } })
                );
                break;
            case 'quote':
                children.push(
                    new Paragraph({
                        children: runs(b.runs, { italics: true }),
                        indent: { left: 567 },
                        border: { left: { style: BorderStyle.SINGLE, size: 12, color: 'AAAAAA', space: 8 } },
                    })
                );
                break;
            case 'code':
                for (const line of b.text.split('\n')) {
                    children.push(
                        new Paragraph({
                            children: [new TextRun({ text: line || ' ', font: 'Consolas', size: 19 })],
                            shading: { type: ShadingType.CLEAR, color: 'auto', fill: 'F3F3F3' },
                            spacing: { after: 0 },
                        })
                    );
                }
                children.push(new Paragraph({ children: [] }));
                break;
            case 'table':
                children.push(
                    new Table({
                        width: { size: 100, type: WidthType.PERCENTAGE },
                        rows: [
                            new TableRow({
                                tableHeader: true,
                                children: b.header.map(
                                    (c) =>
                                        new TableCell({
                                            children: [new Paragraph({ children: runs(c.map((r) => ({ ...r, bold: true }))) })],
                                            shading: { type: ShadingType.CLEAR, color: 'auto', fill: 'EDEDED' },
                                        })
                                ),
                            }),
                            ...b.rows.map(
                                (row) =>
                                    new TableRow({
                                        children: row.map((c) => new TableCell({ children: [new Paragraph({ children: runs(c) })] })),
                                    })
                            ),
                        ],
                    })
                );
                children.push(new Paragraph({ children: [] }));
                break;
            case 'rule':
                children.push(
                    new Paragraph({ children: [], border: { bottom: { style: BorderStyle.SINGLE, size: 6, color: 'BBBBBB', space: 1 } } })
                );
                break;
        }
    }

    const doc = new Document({
        creator: 'lumo-cli',
        title,
        styles: { default: { document: { run: { font: 'Calibri', size: 22 } } } },
        sections: [{ children }],
    });
    return Packer.toBuffer(doc);
}
