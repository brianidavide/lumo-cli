import { mkdtemp, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import PDFDocument from 'pdfkit';
import { beforeAll, describe, expect, it } from 'vitest';

import { attachBlocks, attachMentions, pdfText } from '../src/agent/attachments.js';
import { readFileTool } from '../src/agent/tools/files.js';

let cwd: string;
let pdf: Buffer;
const PNG = Buffer.from('89504e470d0a1a0a0000000d49484452000000010000000108020000009077053e0000000c4944415408d763f8cfc000000301010018dd8db00000000049454e44ae426082', 'hex');

function makePdf(): Promise<Buffer> {
    return new Promise((done) => {
        const doc = new PDFDocument();
        const chunks: Buffer[] = [];
        doc.on('data', (c: Buffer) => chunks.push(c));
        doc.on('end', () => done(Buffer.concat(chunks)));
        doc.text('Fattura numero 42');
        doc.addPage().text('Totale 1525 euro');
        doc.end();
    });
}

beforeAll(async () => {
    cwd = await mkdtemp(join(tmpdir(), 'lumo-att-'));
    pdf = await makePdf();
    await writeFile(join(cwd, 'fattura.pdf'), pdf);
    await writeFile(join(cwd, 'note.txt'), 'riga uno\n');
    await writeFile(join(cwd, 'foto.png'), PNG);
    await writeFile(join(cwd, 'nome con spazi.txt'), 'ok spazi\n');
});

describe('attachments', () => {
    it('extracts PDF text page by page', async () => {
        const r = await pdfText(pdf);
        expect(r.pages).toBe(2);
        expect(r.text).toMatch(/page 1 ---\nFattura numero 42[\s\S]*page 2 ---\nTotale 1525 euro/);
    });

    it('resolves @mentions: text inline, PDF as text, images attached, others untouched', async () => {
        const r = await attachMentions('Confronta @note.txt con @fattura.pdf, guarda @foto.png e @"nome con spazi.txt". Scrivi a mario@example.com o @nessuno', cwd);
        expect(r.text).toContain('Confronta note.txt con fattura.pdf, guarda [image foto.png, attached]');
        expect(r.text).toContain('note.txt:\n```\nriga uno');
        expect(r.text).toContain('fattura.pdf (PDF, 2 pages, extracted text)');
        expect(r.text).toContain('Totale 1525 euro');
        expect(r.text).toContain('ok spazi');
        expect(r.text).toContain('mario@example.com o @nessuno');
        expect(r.images).toHaveLength(1);
        expect(r.notes).toHaveLength(4);
    });

    it('reads stream-json image and PDF blocks', async () => {
        const r = await attachBlocks([
            { type: 'text', text: 'cosa vedi?' },
            { type: 'image', source: { type: 'base64', media_type: 'image/png', data: PNG.toString('base64') } },
            { type: 'document', title: 'fattura.pdf', source: { type: 'base64', media_type: 'application/pdf', data: pdf.toString('base64') } },
        ]);
        expect(r.images).toHaveLength(1);
        expect(r.text).toContain('cosa vedi?');
        expect(r.text).toContain('fattura.pdf (PDF, 2 pages');
        expect((await attachBlocks('solo testo')).text).toBe('solo testo');
    });

    it('read_file reads a PDF as text', async () => {
        const r = await readFileTool.run({ file_path: 'fattura.pdf' }, { cwd });
        expect(r.content).toContain('Fattura numero 42');
    });
});
