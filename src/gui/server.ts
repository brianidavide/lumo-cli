/**
 * The window's server: this machine only, on a port that changes each time (a known one could be taken
 * beforehand by another program, to leave its own page in the browser). The address opened in the browser carries a code
 * that works once; the page trades it for the key every other request must show. A page of another site
 * cannot use it: Host and Origin are checked, and the key never travels as a cookie.
 */
import { randomBytes } from 'node:crypto';
import { createServer, type IncomingMessage, type ServerResponse } from 'node:http';

import { asset } from './assets.js';
import { sameUser } from './peer.js';
import { HEADER_BYTES, listenLocal, ownHost, sameSecret } from './preview.js';
import type { GuiCommand } from './protocol.js';
import { ATTACHMENT_BYTES, type GuiSession } from './session.js';

/** Room for a few attached files, as base64. */
const MAX_BODY = ATTACHMENT_BYTES * 4;
/** A silent connection is kept open with an empty line. */
const KEEP_ALIVE_MS = 15_000;

export class GuiServer {
    private port = 0;
    /** Which conversation the events are of: a page that followed another one starts again. */
    private epoch = 1;
    private readonly key = randomBytes(32).toString('base64url');
    private codes: string[] = [];
    private readonly streams = new Set<ServerResponse>();
    private readonly server = createServer({ maxHeaderSize: HEADER_BYTES }, (req, res) => void this.handle(req, res).catch((e) => this.json(res, 500, { ok: false, error: (e as Error).message })));
    /** Told how many pages are connected, at each change. */
    onPages: (count: number) => void = () => {};

    constructor(
        private session: GuiSession,
        private previewOrigin: string
    ) {}

    async start(): Promise<void> {
        this.port = await listenLocal(this.server);
    }

    /** Another conversation at the same address: the pages connected are let go, and ask again. */
    show(session: GuiSession, previewOrigin: string): void {
        this.epoch++;
        this.session = session;
        this.previewOrigin = previewOrigin;
        for (const s of [...this.streams]) s.end();
    }

    stop(): void {
        this.server.close();
        this.server.closeAllConnections();
    }

    get origin(): string {
        return `http://127.0.0.1:${this.port}`;
    }

    /** An address that opens the window once. */
    link(): string {
        const code = randomBytes(24).toString('base64url');
        this.codes = [...this.codes.slice(-4), code];
        return `${this.origin}/#${code}`;
    }

    private json(res: ServerResponse, status: number, body: unknown): void {
        if (res.headersSent) return void res.destroy();
        res.writeHead(status, { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', 'x-content-type-options': 'nosniff' }).end(JSON.stringify(body));
    }

    private async body(req: IncomingMessage): Promise<Record<string, unknown> | undefined> {
        const parts: Buffer[] = [];
        let size = 0;
        for await (const p of req) {
            size += (p as Buffer).length;
            if (size > MAX_BODY) return undefined;
            parts.push(p as Buffer);
        }
        try {
            const v = JSON.parse(Buffer.concat(parts).toString('utf8')) as unknown;
            return v && typeof v === 'object' && !Array.isArray(v) ? (v as Record<string, unknown>) : undefined;
        } catch {
            return undefined;
        }
    }

    private async handle(req: IncomingMessage, res: ServerResponse): Promise<void> {
        if (!ownHost(req, this.port)) return this.json(res, 403, { ok: false, error: 'wrong host' });
        const path = new URL(req.url ?? '/', this.origin).pathname;
        if (path.startsWith('/api/')) return this.api(req, res, path.slice(5));
        if (req.method !== 'GET' && req.method !== 'HEAD') return this.json(res, 405, { ok: false, error: 'not allowed' });
        // The choices of View, before the first paint: a script, because the policy below allows no inline one.
        const file = path === '/view.js' ? { type: 'text/javascript; charset=utf-8', body: `window.lumoVista = ${JSON.stringify(this.session.view)};` } : await asset(path === '/' ? 'index.html' : path.slice(1));
        if (!file) return this.json(res, 404, { ok: false, error: 'not found' });
        res.writeHead(200, {
            'content-type': file.type,
            'cache-control': 'no-store',
            'x-content-type-options': 'nosniff',
            'referrer-policy': 'no-referrer',
            'cross-origin-opener-policy': 'same-origin',
            'cross-origin-resource-policy': 'same-origin',
            'content-security-policy':
                `default-src 'none'; script-src 'self'; style-src 'self'; font-src 'self'; connect-src 'self'; img-src 'self' blob: ${this.previewOrigin}; ` +
                `frame-src ${this.previewOrigin}; frame-ancestors 'none'; base-uri 'none'; form-action 'none'`,
        });
        res.end(req.method === 'HEAD' ? undefined : file.body);
    }

    private async api(req: IncomingMessage, res: ServerResponse, what: string): Promise<void> {
        // Browsers send Origin with every POST: anything but this page is another site (or a preview).
        if (req.headers.origin !== undefined && req.headers.origin !== this.origin) return this.json(res, 403, { ok: false, error: 'wrong origin' });
        if (req.method !== 'POST') return this.json(res, 405, { ok: false, error: 'not allowed' });
        if (what === 'open') {
            if (!(await sameUser(req.socket.remotePort, this.port))) return this.json(res, 403, { ok: false, error: 'another user' });
            const code = String((await this.body(req))?.code ?? '');
            const i = this.codes.findIndex((c) => sameSecret(c, code));
            if (i < 0) return this.json(res, 401, { ok: false, error: 'this link was already used' });
            this.codes.splice(i, 1);
            return this.json(res, 200, { ok: true, key: this.key });
        }
        if (!sameSecret(req.headers.authorization ?? '', `Bearer ${this.key}`)) return this.json(res, 401, { ok: false, error: 'not allowed' });
        const body = await this.body(req);
        if (!body) return this.json(res, 413, { ok: false, error: 'not a readable request, or too large' });
        if (what === 'events') return this.events(res, Number(body.after ?? 0) || 0);
        if (what === 'do') return this.json(res, 200, await this.session.command(body as unknown as GuiCommand));
        return this.json(res, 404, { ok: false, error: 'not found' });
    }

    /** The events after a number, one JSON per line (`{n, e}`), and then the new ones as they come. */
    private events(res: ServerResponse, after: number): void {
        res.writeHead(200, { 'x-lumo-conversation': String(this.epoch), 'content-type': 'application/x-ndjson; charset=utf-8', 'cache-control': 'no-store', 'x-content-type-options': 'nosniff' });
        let sent = Math.max(0, after);
        let live = false;
        const flush = () => {
            const log = this.session.log;
            let out = '';
            for (; sent < log.length; sent++) out += `${JSON.stringify({ n: sent + 1, t: this.session.times[sent], e: log[sent] })}\n`;
            if (!live && this.session.ready) {
                live = true;
                out += '{"live":true}\n';
            }
            if (out) res.write(out);
        };
        res.write('\n');
        flush();
        const off = this.session.subscribe(flush);
        const beat = setInterval(() => res.write('\n'), KEEP_ALIVE_MS);
        this.streams.add(res);
        this.onPages(this.streams.size);
        res.on('close', () => {
            off();
            clearInterval(beat);
            this.streams.delete(res);
            this.onPages(this.streams.size);
        });
    }
}
