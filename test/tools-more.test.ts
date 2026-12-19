import { createServer } from 'node:http';
import { mkdtemp, readFile, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import { Document, Packer, Paragraph, Table, TableCell, TableRow, TextRun } from 'docx';
import JSZip from 'jszip';
import { beforeEach, describe, expect, it } from 'vitest';

import { officeText } from '../src/documents/read-office.js';
import { privateAddress, riskyCall } from '../src/agent/guard.js';
import { fetchUrlTool, htmlToText } from '../src/agent/tools/fetch.js';
import { applyReplacement, editFileTool, readFileTool } from '../src/agent/tools/files.js';

let cwd: string;
beforeEach(async () => {
    cwd = await mkdtemp(join(tmpdir(), 'lumo-tools-'));
});
const ctx = () => ({ cwd });

describe('edit', () => {
    it('applies several replacements in order, all or none', async () => {
        await writeFile(join(cwd, 'a.ts'), 'const a = 1;\nconst b = 2;\n');
        const ok = await editFileTool.run({ file_path: 'a.ts', edits: [{ old_string: 'a = 1', new_string: 'a = 10' }, { old_string: 'b = 2', new_string: 'b = a' }] }, ctx());
        expect(ok.content).toBe('Edited a.ts (2 replacements)');
        expect(await readFile(join(cwd, 'a.ts'), 'utf8')).toBe('const a = 10;\nconst b = a;\n');
        const bad = await editFileTool.run({ file_path: 'a.ts', edits: [{ old_string: 'a = 10', new_string: 'a = 0' }, { old_string: 'zzz', new_string: 'y' }] }, ctx());
        expect(bad.isError).toBe(true);
        expect(bad.content).toContain('edits[1] failed: old_string not found. NONE of the 2 edits was applied: the file is unchanged.');
        expect(await readFile(join(cwd, 'a.ts'), 'utf8')).toBe('const a = 10;\nconst b = a;\n');
        const plan = await editFileTool.plan!({ file_path: 'a.ts', edits: [{ old_string: 'b = a', new_string: 'b = 3' }] }, ctx());
        expect(plan?.after).toBe('const a = 10;\nconst b = 3;\n');
    });

    it('when the text is not there, shows the closest lines of the file to copy from', async () => {
        await writeFile(join(cwd, 'r.html'), '<h1>Report</h1>\n<p>La barra tratteggiata indica la media mensile.</p>\n<p>Fine</p>\n');
        const bad = await editFileTool.run({ file_path: 'r.html', old_string: '<p>La linea tratteggiata indica la media.</p>', new_string: 'x' }, ctx());
        expect(bad.isError).toBe(true);
        expect(bad.content).toMatch(/old_string not found: the file is unchanged/);
        expect(bad.content).toContain('2\t<p>La barra tratteggiata indica la media mensile.</p>');
    });

    it('matches ignoring indentation when the exact text is not there, and keeps the file indentation', () => {
        const file = 'function f() {\n    if (x) {\n        return 1;\n    }\n}\n';
        const r = applyReplacement(file, { old_string: 'if (x) {\n    return 1;\n}', new_string: 'if (x) {\n    return 2;\n}' });
        expect(r).toMatchObject({ loose: true, count: 1 });
        expect('text' in r && r.text).toBe('function f() {\n    if (x) {\n        return 2;\n    }\n}\n');
        expect(applyReplacement('a\n  b\na\n  b\n', { old_string: 'a\nb', new_string: 'c' })).toEqual({
            error: 'old_string matches 2 places when indentation is ignored; add context',
        });
    });
});

async function docx(): Promise<Buffer> {
    const doc = new Document({
        sections: [
            {
                children: [
                    new Paragraph({ children: [new TextRun('Relazione '), new TextRun({ text: 'trimestrale', bold: true })] }),
                    new Table({ rows: [new TableRow({ children: [new TableCell({ children: [new Paragraph('Ricavi')] }), new TableCell({ children: [new Paragraph('1.200 €')] })] })] }),
                ],
            },
        ],
    });
    return Packer.toBuffer(doc);
}

describe('office documents', () => {
    it('reads docx paragraphs and table cells', async () => {
        const text = await officeText(await docx(), '.docx');
        expect(text).toContain('Relazione trimestrale');
        expect(text).toContain('Ricavi | 1.200 €');
    });

    it('reads xlsx sheets as CSV, with shared and inline strings', async () => {
        const zip = new JSZip();
        zip.file('xl/workbook.xml', '<workbook><sheets><sheet name="Vendite" sheetId="1"/></sheets></workbook>');
        zip.file('xl/sharedStrings.xml', '<sst><si><t>Prodotto</t></si><si><t>Mele, rosse</t></si></sst>');
        zip.file(
            'xl/worksheets/sheet1.xml',
            '<worksheet><sheetData><row r="1"><c r="A1" t="s"><v>0</v></c><c r="B1" t="inlineStr"><is><t>Qtà</t></is></c></row>' +
                '<row r="2"><c r="A2" t="s"><v>1</v></c><c r="C2"><v>42</v></c></row></sheetData></worksheet>'
        );
        const text = await officeText(await zip.generateAsync({ type: 'uint8array' }), '.xlsx');
        expect(text).toBe('## Sheet: Vendite\nProdotto,Qtà\n"Mele, rosse",,42');
    });

    it('reads odt and rtf; read_file and file_paths use them', async () => {
        const zip = new JSZip();
        zip.file('content.xml', '<office:document-content><text:h>Titolo</text:h><text:p>Uno<text:tab/>due &amp; tre</text:p></office:document-content>');
        await writeFile(join(cwd, 'n.odt'), await zip.generateAsync({ type: 'uint8array' }));
        await writeFile(join(cwd, 'r.rtf'), '{\\rtf1\\ansi{\\fonttbl{\\f0 Arial;}}\\f0 Ciao \\b mondo\\b0\\par Riga due}');
        await writeFile(join(cwd, 'w.docx'), await docx());
        const odt = await readFileTool.run({ file_path: 'n.odt' }, ctx());
        expect(odt.content).toContain('1\tTitolo');
        expect(odt.content).toContain('Uno\tdue & tre');
        const many = await readFileTool.run({ file_paths: ['r.rtf', 'w.docx', 'manca.txt'] }, ctx());
        expect(many.content).toContain('==> r.rtf <==\n1\tCiao mondo\n2\tRiga due');
        expect(many.content).toContain('Relazione trimestrale');
        expect(many.content).toContain('==> manca.txt <==\nError:');
        await writeFile(join(cwd, 'old.doc'), 'x');
        await expect(readFileTool.run({ file_path: 'old.doc' }, ctx())).rejects.toThrow(/old binary format/);
    });
});

describe('fetch_url', () => {
    it('turns HTML into text with headings, lists and links', () => {
        const t = htmlToText('<html><head><style>x{}</style><script>evil()</script></head><body><h1>Titolo</h1><p>Testo &amp; <a href="https://a.b/c">link</a></p><ul><li>uno</li><li>due</li></ul></body></html>');
        expect(t).toBe('# Titolo\n\nTesto & [link](https://a.b/c)\n\n- uno\n- due');
    });

    it('fetches from a local server; private addresses are always confirmed', async () => {
        const server = createServer((_req, res) => {
            res.setHeader('content-type', 'text/html; charset=utf-8');
            res.end('<h2>Stato</h2><p>tutto ok</p>');
        });
        await new Promise<void>((r) => server.listen(0, '127.0.0.1', r));
        const url = `http://127.0.0.1:${(server.address() as { port: number }).port}/`;
        try {
            const res = await fetchUrlTool.run({ url }, ctx());
            expect(res.content).toMatch(/^HTTP 200 text\/html; charset=utf-8\n\n## Stato\n\ntutto ok$/);
        } finally {
            server.close();
        }
        expect(fetchUrlTool.external && fetchUrlTool.exec && !fetchUrlTool.readOnly).toBe(true);
        expect(riskyCall('fetch_url', { url }, cwd)).toBe('reaches a local or private network address');
        expect(riskyCall('fetch_url', { url: 'https://example.org/' }, cwd)).toBeUndefined();
        for (const u of ['http://localhost:3000', 'http://192.168.1.5', 'http://169.254.169.254/latest', 'http://[::1]/', 'http://nas.local', 'http://intranet/'])
            expect(privateAddress(u)).toBe(true);
        expect(privateAddress('https://lumo.proton.me')).toBe(false);
        expect((await fetchUrlTool.run({ url: 'file:///etc/passwd' }, ctx())).isError).toBe(true);
    });
});
