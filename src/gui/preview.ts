/**
 * The preview of what Lumo makes, on an address of its own. A page Lumo wrote can run scripts: served from
 * another port it is another origin, so it cannot read or command the window. It gets files of the project
 * folder only, of the kinds a page is made of, never hidden ones (.env, .git), and only with the secret in
 * the address (or the cookie the first answer sets, for links like /style.css).
 */
import { randomBytes, timingSafeEqual } from 'node:crypto';
import { createReadStream } from 'node:fs';
import { realpath, stat } from 'node:fs/promises';
import { createServer, type IncomingMessage, type Server, type ServerResponse } from 'node:http';
import type { AddressInfo } from 'node:net';
import { extname, isAbsolute, join, relative, resolve, sep } from 'node:path';

const TYPES: Record<string, string> = {
    '.html': 'text/html; charset=utf-8',
    '.htm': 'text/html; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.js': 'text/javascript; charset=utf-8',
    '.mjs': 'text/javascript; charset=utf-8',
    '.json': 'application/json; charset=utf-8',
    '.map': 'application/json; charset=utf-8',
    '.webmanifest': 'application/manifest+json',
    '.xml': 'application/xml; charset=utf-8',
    '.txt': 'text/plain; charset=utf-8',
    '.csv': 'text/plain; charset=utf-8',
    '.svg': 'image/svg+xml',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.gif': 'image/gif',
    '.webp': 'image/webp',
    '.avif': 'image/avif',
    '.ico': 'image/x-icon',
    '.woff': 'font/woff',
    '.woff2': 'font/woff2',
    '.ttf': 'font/ttf',
    '.otf': 'font/otf',
    '.mp4': 'video/mp4',
    '.webm': 'video/webm',
    '.mp3': 'audio/mpeg',
    '.wav': 'audio/wav',
    '.ogg': 'audio/ogg',
    '.pdf': 'application/pdf',
    '.wasm': 'application/wasm',
};
/** Files worth a preview of their own; the others are parts of a page, or text whose changes say more. */
const SHOWN = new Set(['.html', '.htm', '.svg', '.png', '.jpg', '.jpeg', '.gif', '.webp', '.avif', '.pdf', '.mp4', '.webm']);

export const previewable = (path: string): boolean => SHOWN.has(extname(path).toLowerCase());

export const sameSecret = (a: string, b: string): boolean => {
    const x = Buffer.from(a);
    const y = Buffer.from(b);
    return x.length === y.length && timingSafeEqual(x, y);
};

/** Cookies are shared by every port of this machine: a page that sets many must not make a server refuse the requests. */
export const HEADER_BYTES = 1024 * 1024;

/** Listen on this machine only, on a free port. */
export function listenLocal(server: Server): Promise<number> {
    return new Promise((done, fail) => {
        server.once('error', fail);
        server.listen(0, '127.0.0.1', () => {
            server.off('error', fail);
            done((server.address() as AddressInfo).port);
        });
    });
}

/** The request names this very address: a name that was made to point here (DNS rebinding) does not get in. */
export const ownHost = (req: IncomingMessage, port: number): boolean => req.headers.host === `127.0.0.1:${port}`;

export class PreviewServer {
    private readonly secret = randomBytes(24).toString('base64url');
    /** Files outside the folder that may be shown: images Lumo generated. */
    private readonly extra = new Map<string, string>();
    private port = 0;
    private readonly server = createServer({ maxHeaderSize: HEADER_BYTES }, (req, res) => void this.serve(req, res).catch(() => this.end(res, 500)));

    constructor(private readonly root: string) {}

    async start(): Promise<void> {
        this.port = await listenLocal(this.server);
    }

    stop(): void {
        this.server.close();
        this.server.closeAllConnections();
    }

    get origin(): string {
        return `http://127.0.0.1:${this.port}`;
    }

    /** The address of a file. One outside the folder gets an address of its own (nothing beside it is served). */
    url(path: string): string {
        const rel = relative(this.root, resolve(this.root, path));
        const inside = rel && !rel.startsWith('..') && !isAbsolute(rel);
        if (inside && !rel.split(sep).some((p) => p.startsWith('.'))) return `${this.origin}/${this.secret}/${rel.split(sep).map(encodeURIComponent).join('/')}`;
        const id = randomBytes(12).toString('base64url');
        this.extra.set(id, path);
        return `${this.origin}/${this.secret}/~${id}${extname(path)}`;
    }

    private end(res: ServerResponse, status: number): void {
        if (res.headersSent) return void res.destroy();
        res.writeHead(status, { 'content-type': 'text/plain; charset=utf-8' }).end(status === 404 ? 'Not found' : 'Not allowed');
    }

    private async serve(req: IncomingMessage, res: ServerResponse): Promise<void> {
        if (!ownHost(req, this.port)) return this.end(res, 403);
        if (req.method !== 'GET' && req.method !== 'HEAD') return this.end(res, 405);
        let parts: string[];
        try {
            parts = new URL(req.url ?? '/', this.origin).pathname.slice(1).split('/').map(decodeURIComponent);
        } catch {
            return this.end(res, 404);
        }
        const cookie = `lumo_preview_${this.port}`;
        const named = sameSecret(parts[0] ?? '', this.secret);
        if (named) parts.shift();
        else {
            const got = (req.headers.cookie ?? '').split(/;\s*/).find((c) => c.startsWith(`${cookie}=`))?.slice(cookie.length + 1);
            if (!got || !sameSecret(got, this.secret)) return this.end(res, 403);
        }
        let file: string;
        const special = parts.length === 1 && parts[0]!.startsWith('~') ? this.extra.get(parts[0]!.slice(1).replace(/\.[^.]*$/, '')) : undefined;
        if (special) file = special;
        else {
            if (parts.some((p) => p.startsWith('.') || p.includes('/') || p.includes('\\') || p.includes('\0'))) return this.end(res, 404);
            if (parts.at(-1) === '') parts[parts.length - 1] = 'index.html';
            file = join(this.root, ...parts);
            // A link inside the folder must not lead out of it, or to a hidden file.
            const real = await realpath(file).catch(() => undefined);
            if (!real) return this.end(res, 404);
            const rel = relative(await realpath(this.root), real);
            if (!rel || rel.startsWith('..') || isAbsolute(rel) || rel.split(sep).some((p) => p.startsWith('.'))) return this.end(res, 404);
            file = real;
        }
        // The window decides by the name how to show a file: a link must not pass a page off as a picture or a PDF.
        if (extname(parts.at(-1)!).toLowerCase() !== extname(file).toLowerCase()) return this.end(res, 404);
        const type = TYPES[extname(file).toLowerCase()];
        const info = await stat(file).catch(() => undefined);
        if (!type || !info?.isFile()) return this.end(res, 404);
        const headers: Record<string, string | number> = {
            'content-type': type,
            'cache-control': 'no-store',
            'x-content-type-options': 'nosniff',
            // No other site gets the address, and no other site can embed these files. The window (another port:
            // for Chrome another site) shows the pictures Lumo made: it names them by the secret, not by the cookie.
            'referrer-policy': 'same-origin',
            'cross-origin-resource-policy': named && type.startsWith('image/') ? 'cross-origin' : 'same-origin',
            'set-cookie': `${cookie}=${this.secret}; Path=/; HttpOnly; SameSite=Strict`,
            'accept-ranges': 'bytes',
        };
        // Video and audio ask for a piece at a time.
        const range = /^bytes=(\d+)-(\d*)$/.exec(req.headers.range ?? '');
        let from = 0;
        let to = info.size - 1;
        let status = 200;
        if (range) {
            from = Number(range[1]);
            if (range[2]) to = Math.min(to, Number(range[2]));
            if (from > to) {
                res.writeHead(416, { 'content-range': `bytes */${info.size}` }).end();
                return;
            }
            status = 206;
            headers['content-range'] = `bytes ${from}-${to}/${info.size}`;
        }
        headers['content-length'] = Math.max(0, to - from + 1);
        res.writeHead(status, headers);
        if (req.method === 'HEAD' || !info.size) return void res.end();
        createReadStream(file, { start: from, end: to })
            .on('error', () => res.destroy())
            .pipe(res);
    }
}
