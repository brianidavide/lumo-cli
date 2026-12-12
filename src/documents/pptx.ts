/**
 * Lumo's slide-deck JSON (the `presentation` artifact format of the web app, D18) → PPTX.
 * Layouts: title, bullets, chart, section, two-column, quote.
 */
import PptxGenJSModule from 'pptxgenjs';

type Bullet = string | { text: string; level?: number };
interface ChartSpec {
    kind?: 'bar' | 'line' | 'pie';
    categories?: string[];
    series?: { name: string; values: number[] }[];
    unit?: string;
    source?: string;
    missing?: string;
}
interface Slide {
    layout: string;
    title?: string;
    subtitle?: string;
    bullets?: Bullet[];
    left?: Bullet[];
    right?: Bullet[];
    chart?: ChartSpec;
    takeaway?: string;
    quote?: string;
    attribution?: string;
    notes?: string;
}
export interface Deck {
    title?: string;
    slides: Slide[];
    gaps?: string[];
}

const ACCENT = '6D4AFF'; // Lumo/Proton purple
const DARK = '1B1340';
const FONT = 'Calibri';

export function parseDeck(content: string): Deck {
    const deck = JSON.parse(content) as Deck;
    if (!deck || !Array.isArray(deck.slides) || deck.slides.length === 0) {
        throw new Error('a presentation needs {"slides": [...]} with at least one slide');
    }
    return deck;
}

function bulletRuns(items: Bullet[] = []) {
    return items.map((b) => {
        const text = typeof b === 'string' ? b : b.text;
        const level = typeof b === 'string' ? 1 : (b.level ?? 1);
        return { text, options: { bullet: true, indentLevel: Math.max(0, level - 1), breakLine: true } };
    });
}

export async function deckToPptx(deck: Deck): Promise<Buffer> {
    const Ctor = ((PptxGenJSModule as unknown as { default?: unknown }).default ?? PptxGenJSModule) as new () => any;
    const pptx = new Ctor();
    pptx.layout = 'LAYOUT_WIDE'; // 13.33 x 7.5 in
    if (deck.title) pptx.title = deck.title;
    pptx.author = 'lumo-cli';

    const titleText = (s: any, text: string) =>
        s.addText(text, { x: 0.6, y: 0.4, w: 12.1, h: 0.9, fontFace: FONT, fontSize: 30, bold: true, color: DARK });

    for (const sl of deck.slides) {
        const s = pptx.addSlide();
        switch (sl.layout) {
            case 'title':
            case 'section': {
                const isSection = sl.layout === 'section';
                s.background = { color: isSection ? 'F3F0FF' : 'FFFFFF' };
                s.addShape('rect', { x: 0.6, y: 3.05, w: 1.2, h: 0.08, fill: { color: ACCENT }, line: { color: ACCENT } });
                s.addText(sl.title ?? '', {
                    x: 0.6, y: 1.6, w: 12.1, h: 1.4, fontFace: FONT, fontSize: isSection ? 36 : 44, bold: true, color: DARK, valign: 'bottom',
                });
                if (sl.subtitle) s.addText(sl.subtitle, { x: 0.6, y: 3.3, w: 12.1, h: 1, fontFace: FONT, fontSize: 20, color: '555555' });
                break;
            }
            case 'two-column':
                titleText(s, sl.title ?? '');
                s.addText(bulletRuns(sl.left), { x: 0.6, y: 1.5, w: 5.9, h: 5.4, fontFace: FONT, fontSize: 18, valign: 'top', color: '222222' });
                s.addText(bulletRuns(sl.right), { x: 6.8, y: 1.5, w: 5.9, h: 5.4, fontFace: FONT, fontSize: 18, valign: 'top', color: '222222' });
                break;
            case 'quote':
                s.addText(`“${sl.quote ?? ''}”`, {
                    x: 1.2, y: 1.5, w: 10.9, h: 3.6, fontFace: FONT, fontSize: 32, italic: true, color: DARK, valign: 'middle',
                });
                if (sl.attribution) s.addText(`— ${sl.attribution}`, { x: 1.2, y: 5.2, w: 10.9, h: 0.6, fontFace: FONT, fontSize: 18, color: '555555' });
                break;
            case 'chart': {
                titleText(s, sl.title ?? '');
                const c = sl.chart ?? {};
                if (c.missing || !c.series?.length) {
                    s.addText(`Dati mancanti: ${c.missing ?? 'serie non fornite'}`, {
                        x: 0.6, y: 2.5, w: 12.1, h: 1.5, fontFace: FONT, fontSize: 20, color: 'AA3333', align: 'center',
                    });
                } else {
                    const type = c.kind === 'line' ? pptx.ChartType.line : c.kind === 'pie' ? pptx.ChartType.pie : pptx.ChartType.bar;
                    const data = c.series.map((se) => ({ name: se.name, labels: c.categories ?? [], values: se.values }));
                    s.addChart(type, data, {
                        x: 0.6, y: 1.4, w: 12.1, h: sl.takeaway ? 4.6 : 5.4,
                        showLegend: c.series.length > 1 || c.kind === 'pie',
                        legendPos: 'b',
                        chartColors: [ACCENT, '00B39F', 'F5A623', 'E0457B'],
                        ...(c.unit ? { valAxisTitle: c.unit, showValAxisTitle: true } : {}),
                        ...(c.kind === 'pie' ? { showPercent: true } : {}),
                    });
                    if (c.source) s.addText(`Fonte: ${c.source}`, { x: 0.6, y: 6.95, w: 12.1, h: 0.35, fontFace: FONT, fontSize: 10, color: '777777' });
                }
                if (sl.takeaway) s.addText(sl.takeaway, { x: 0.6, y: 6.1, w: 12.1, h: 0.8, fontFace: FONT, fontSize: 18, bold: true, color: ACCENT });
                break;
            }
            case 'bullets':
            default:
                titleText(s, sl.title ?? '');
                s.addText(bulletRuns(sl.bullets), { x: 0.6, y: 1.5, w: 12.1, h: 5.5, fontFace: FONT, fontSize: 20, valign: 'top', color: '222222', paraSpaceAfter: 6 });
                break;
        }
        if (sl.notes) s.addNotes(sl.notes);
    }

    return (await pptx.write({ outputType: 'nodebuffer' })) as Buffer;
}

/** Plain outline of a deck, for the Markdown copy. */
export function deckToMarkdown(deck: Deck): string {
    const lines: string[] = [];
    if (deck.title) lines.push(`# ${deck.title}`, '');
    const bl = (items: Bullet[] = []) =>
        items.map((b) => (typeof b === 'string' ? `- ${b}` : `${'  '.repeat(Math.max(0, (b.level ?? 1) - 1))}- ${b.text}`));
    deck.slides.forEach((s, i) => {
        lines.push(`## ${i + 1}. ${s.title ?? s.quote ?? s.layout}`);
        if (s.subtitle) lines.push(s.subtitle);
        lines.push(...bl(s.bullets), ...bl(s.left), ...bl(s.right));
        if (s.quote) lines.push(`> ${s.quote}${s.attribution ? ` — ${s.attribution}` : ''}`);
        if (s.takeaway) lines.push(`**${s.takeaway}**`);
        if (s.notes) lines.push('', `_Note: ${s.notes}_`);
        lines.push('');
    });
    if (deck.gaps?.length) lines.push('## Dati mancanti', ...deck.gaps.map((g) => `- ${g}`));
    return lines.join('\n');
}
