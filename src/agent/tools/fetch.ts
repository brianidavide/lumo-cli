/**
 * `fetch_url`: download a page from this machine, as the Lumo desktop app's browser connector and
 * Lumo Code's web__fetch do. Unlike Lumo's own web_extract (run by Proton's servers) it reaches
 * localhost and the local network. HTML becomes plain text with headings, lists and links kept.
 * It is a network request: it asks like a command, its result counts as outside content, and a
 * local or private address is always confirmed (guard.ts).
 */
import { num, str, truncate, type LocalTool } from './types.js';

const MAX_BYTES = 3_000_000;
const PAGE = 30_000;

export function htmlToText(html: string): string {
    const decode = (s: string) =>
        s
            .replace(/&nbsp;/g, ' ')
            .replace(/&amp;/g, '&')
            .replace(/&lt;/g, '<')
            .replace(/&gt;/g, '>')
            .replace(/&quot;/g, '"')
            .replace(/&#39;|&apos;/g, "'")
            .replace(/&#(\d+);/g, (_m, n: string) => String.fromCodePoint(Number(n)));
    let t = html
        .replace(/<!--[\s\S]*?-->/g, '')
        .replace(/<(script|style|noscript|svg|template)[\s\S]*?<\/\1>/gi, '')
        .replace(/<h([1-6])[^>]*>([\s\S]*?)<\/h\1>/gi, (_m, n: string, x: string) => `\n\n${'#'.repeat(Number(n))} ${x}\n\n`)
        .replace(/<a\s[^>]*href="([^"]*)"[^>]*>([\s\S]*?)<\/a>/gi, (_m, href: string, x: string) => {
            const label = x.replace(/<[^>]+>/g, '').trim();
            return label && !href.startsWith('#') && !href.startsWith('javascript:') ? `[${label}](${href})` : label;
        })
        .replace(/<li[^>]*>/gi, '\n- ')
        .replace(/<(br|hr)\s*\/?>/gi, '\n')
        .replace(/<\/(p|div|section|article|header|footer|tr|ul|ol|table|blockquote|pre)>/gi, '\n\n')
        .replace(/<\/t[dh]>/gi, ' | ')
        .replace(/<[^>]+>/g, '');
    t = decode(t);
    return t
        .split('\n')
        .map((l) => l.replace(/[ \t]+/g, ' ').trim())
        .join('\n')
        .replace(/\n{3,}/g, '\n\n')
        .trim();
}

export const fetchUrlTool: LocalTool = {
    readOnly: false,
    exec: true,
    external: true,
    definition: {
        type: 'function',
        function: {
            name: 'fetch_url',
            description:
                'Download a URL from this machine (GET) and return its text: HTML as readable text with links, JSON and text as they are. ' +
                'Use it for local servers (localhost, the local network) and pages web_extract cannot reach. offset pages through long content.',
            parameters: {
                type: 'object',
                properties: {
                    url: { type: 'string', description: 'http or https URL' },
                    raw: { type: 'boolean', description: 'Return HTML as it is instead of as text' },
                    offset: { type: 'number', description: 'Start at this character (default 0)' },
                },
                required: ['url'],
            },
        },
    },
    describe: (a) => `fetch ${String(a.url ?? '')}`,
    async run(args, ctx) {
        let url: URL;
        try {
            url = new URL(str(args, 'url'));
        } catch {
            return { content: 'Not a valid URL.', isError: true };
        }
        if (url.protocol !== 'http:' && url.protocol !== 'https:') return { content: 'Only http and https URLs.', isError: true };
        const signal = AbortSignal.any([AbortSignal.timeout(20_000), ...(ctx.signal ? [ctx.signal] : [])]);
        const res = await fetch(url, { signal, redirect: 'follow', headers: { 'User-Agent': 'lumo-cli', Accept: 'text/html,application/json,text/plain;q=0.9,*/*;q=0.5' } });
        const type = res.headers.get('content-type') ?? '';
        const buf = new Uint8Array(await res.arrayBuffer()).slice(0, MAX_BYTES);
        if (!/text|json|xml|javascript|html/i.test(type) && buf.includes(0)) {
            return { content: `HTTP ${res.status}, ${type || 'unknown type'}, ${buf.length} bytes: not text.`, isError: !res.ok };
        }
        const body = new TextDecoder().decode(buf);
        const text = /html/i.test(type) && args.raw !== true ? htmlToText(body) : body;
        const offset = Math.max(0, Math.floor(num(args, 'offset') ?? 0));
        const page = text.slice(offset, offset + PAGE);
        const end = offset + page.length;
        const head = `HTTP ${res.status} ${res.url !== url.href ? `(${res.url}) ` : ''}${type}`;
        const more = end < text.length ? `\n\n[characters ${offset}-${end} of ${text.length}; next: offset ${end}]` : '';
        return { content: truncate(`${head}\n\n${page}${more}`, PAGE + 2000), ...(res.ok ? {} : { isError: true }) };
    },
};
