import { mkdtemp, readFile, readdir } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import JSZip from 'jszip';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';

import { findChrome } from '../src/agent/preview/chrome.js';
import { createArtifactTool } from '../src/agent/tools/artifact.js';

const tool = createArtifactTool();

async function work(): Promise<string> {
    return mkdtemp(join(tmpdir(), 'lumo-art-'));
}

async function zipText(file: string, inner: RegExp): Promise<string> {
    const zip = await JSZip.loadAsync(await readFile(file));
    const names = Object.keys(zip.files).filter((n) => inner.test(n)).sort();
    const parts = await Promise.all(names.map((n) => zip.file(n)!.async('string')));
    return parts.join('\n');
}

const MD = `# Relazione trimestrale

Il fatturato è **cresciuto** del _12%_ rispetto al trimestre precedente.

## Punti chiave

- Nuovi clienti: 40
- Churn in calo
  - soprattutto in Europa

1. Primo passo
2. Secondo passo

| Mese | Ricavi |
| --- | --- |
| Gennaio | 10 € |
| Febbraio | 12 € |

\`\`\`python
print("ciao")
\`\`\`

> Una citazione importante.
`;

describe('create_artifact', () => {
    // Saving is tested without the preview (it starts a browser); the preview has its own test below.
    beforeAll(() => {
        process.env.LUMO_CLI_NO_PREVIEW = '1';
    });
    afterAll(() => {
        delete process.env.LUMO_CLI_NO_PREVIEW;
    });

    it('saves a document as Markdown + DOCX by default, with the text inside the Word file', async () => {
        const cwd = await work();
        const res = await tool.run({ id: 'relazione-q3', type: 'document', title: 'Relazione Q3', content: MD }, { cwd });
        expect(res.isError).toBeFalsy();
        expect(JSON.parse(res.content.split("\n")[0]!).files).toEqual(['relazione-q3.md', 'relazione-q3.docx']);
        expect(await readFile(join(cwd, 'relazione-q3.md'), 'utf8')).toBe(MD);
        const xml = await zipText(join(cwd, 'relazione-q3.docx'), /^word\/document\.xml$/);
        for (const s of ['Relazione trimestrale', 'cresciuto', 'Nuovi clienti: 40', 'soprattutto in Europa', 'Febbraio', 'print(&quot;ciao&quot;)', 'Una citazione']) {
            expect(xml).toContain(s);
        }
    });

    it('exports a PDF when asked', async () => {
        const cwd = await work();
        const res = await tool.run({ id: 'lettera', type: 'document', title: 'Lettera', content: MD, formats: ['pdf'] }, { cwd });
        expect(JSON.parse(res.content.split("\n")[0]!).files).toEqual(['lettera.md', 'lettera.pdf']);
        const pdf = await readFile(join(cwd, 'lettera.pdf'));
        expect(pdf.subarray(0, 5).toString()).toBe('%PDF-');
        expect(pdf.length).toBeGreaterThan(2000);
    });

    it('builds a PowerPoint from Lumo deck JSON, chart included', async () => {
        const cwd = await work();
        const deck = {
            title: 'Risultati 2026',
            slides: [
                { layout: 'title', title: 'Risultati 2026', subtitle: 'Riunione di dicembre' },
                { layout: 'bullets', title: 'Sintesi', bullets: ['Crescita stabile', { text: 'Europa +8%', level: 2 }], notes: 'Parlare piano' },
                {
                    layout: 'chart',
                    title: 'Ricavi',
                    chart: { kind: 'bar', categories: ['Q1', 'Q2'], series: [{ name: 'Ricavi', values: [10, 12] }], unit: 'k€', source: 'dati utente' },
                    takeaway: '+20% tra Q1 e Q2',
                },
                { layout: 'two-column', title: 'Pro e contro', left: ['Veloce'], right: ['Costoso'] },
                { layout: 'section', title: 'Prossimi passi' },
                { layout: 'quote', quote: 'Semplice è meglio', attribution: 'Il team' },
            ],
        };
        const res = await tool.run({ id: 'risultati-2026', type: 'presentation', title: 'Risultati 2026', content: JSON.stringify(deck) }, { cwd });
        expect(res.isError).toBeFalsy();
        expect(JSON.parse(res.content.split("\n")[0]!).files).toEqual(['risultati-2026.pptx', 'risultati-2026.md']);
        const slides = await zipText(join(cwd, 'risultati-2026.pptx'), /^ppt\/slides\/slide\d+\.xml$/);
        for (const s of ['Riunione di dicembre', 'Europa +8%', '+20% tra Q1 e Q2', 'Costoso', 'Semplice è meglio']) expect(slides).toContain(s);
        const zip = await JSZip.loadAsync(await readFile(join(cwd, 'risultati-2026.pptx')));
        expect(Object.keys(zip.files).filter((n) => /^ppt\/slides\/slide\d+\.xml$/.test(n))).toHaveLength(6);
        expect(Object.keys(zip.files).some((n) => n.startsWith('ppt/charts/'))).toBe(true);
    });

    it('asks Lumo to retry when the deck JSON is invalid', async () => {
        const res = await tool.run({ id: 'x', type: 'presentation', title: 'X', content: '<html>no</html>' }, { cwd: await work() });
        expect(res.isError).toBe(true);
        expect(res.content).toContain('not valid deck JSON');
    });

    it('saves code with its extension and a webpage as html; revising overwrites', async () => {
        const cwd = await work();
        await tool.run({ id: 'Script Backup!', type: 'code', language: 'python', title: 'Backup', content: 'print(1)' }, { cwd });
        await tool.run({ id: 'Script Backup!', type: 'code', language: 'python', title: 'Backup', content: 'print(2)' }, { cwd });
        await tool.run({ id: 'gioco', type: 'webpage', title: 'Gioco', content: '<!DOCTYPE html><p>hi</p>' }, { cwd });
        expect((await readdir(cwd)).sort()).toEqual(['gioco.html', 'script-backup.py']);
        expect(await readFile(join(cwd, 'script-backup.py'), 'utf8')).toBe('print(2)');
    });

    it('saves under the path the user named, adding its format', async () => {
        const cwd = await work();
        const res = await tool.run({ id: 'x', type: 'document', title: 'Report', content: MD, path: 'out/report.pdf' }, { cwd });
        expect(JSON.parse(res.content.split('\n')[0]!).files).toEqual(['out/report.md', 'out/report.docx', 'out/report.pdf']);
        const code = await tool.run({ id: 'y', type: 'code', language: 'python', title: 'S', content: 'print(1)', path: 'tools/pulisci.py' }, { cwd });
        expect(JSON.parse(code.content.split('\n')[0]!).files).toEqual(['tools/pulisci.py']);
        await tool.run({ id: 'slides', type: 'presentation', title: 'S', content: '{"title":"S","slides":[{"layout":"title","title":"S"}]}', path: 'deck/' }, { cwd });
        expect((await readdir(join(cwd, 'deck'))).sort()).toEqual(['slides.md', 'slides.pptx']);
    });

    it.skipIf(!findChrome())('returns a preview of the main file', async () => {
        delete process.env.LUMO_CLI_NO_PREVIEW;
        const cwd = await work();
        const res = await tool.run({ id: 'r', type: 'document', title: 'R', content: MD, formats: ['pdf'] }, { cwd });
        expect(res.content).toMatch(/Preview of r\.pdf/);
        if (!/could not be drawn/.test(res.content)) {
            expect(res.content).toMatch(/1 page\(s\), A4 portrait/);
            expect(res.images?.length).toBe(1);
        }
        process.env.LUMO_CLI_NO_PREVIEW = '1';
    }, 90_000);
});
