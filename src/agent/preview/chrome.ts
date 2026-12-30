/**
 * A headless Chrome (or Chromium, Edge, Brave) driven through the DevTools protocol with Node's own
 * WebSocket: no extra dependency. Used by the `preview` tool so that Lumo can look at what it made
 * (pages, SVG, PDF pages drawn by pdf.js) instead of guessing. Each preview starts its own browser
 * with a throwaway profile and closes it.
 */
import { spawn, type ChildProcess } from 'node:child_process';
import { existsSync } from 'node:fs';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { homedir, platform, tmpdir } from 'node:os';
import { delimiter, join } from 'node:path';
import type { Readable } from 'node:stream';

const CANDIDATES: Record<string, string[]> = {
    linux: ['google-chrome-stable', 'google-chrome', 'chromium', 'chromium-browser', 'microsoft-edge', 'brave-browser', 'brave'],
    darwin: [
        '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
        '/Applications/Chromium.app/Contents/MacOS/Chromium',
        '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
        '/Applications/Brave Browser.app/Contents/MacOS/Brave Browser',
    ],
    win32: [
        join(process.env.PROGRAMFILES ?? 'C:\\Program Files', 'Google', 'Chrome', 'Application', 'chrome.exe'),
        join(process.env['PROGRAMFILES(X86)'] ?? 'C:\\Program Files (x86)', 'Google', 'Chrome', 'Application', 'chrome.exe'),
        join(process.env.LOCALAPPDATA ?? join(homedir(), 'AppData', 'Local'), 'Google', 'Chrome', 'Application', 'chrome.exe'),
        join(process.env['PROGRAMFILES(X86)'] ?? 'C:\\Program Files (x86)', 'Microsoft', 'Edge', 'Application', 'msedge.exe'),
        join(process.env.PROGRAMFILES ?? 'C:\\Program Files', 'Microsoft', 'Edge', 'Application', 'msedge.exe'),
        join(process.env.PROGRAMFILES ?? 'C:\\Program Files', 'BraveSoftware', 'Brave-Browser', 'Application', 'brave.exe'),
    ],
};

/** The browser to use: LUMO_CLI_CHROME, else the first one installed. */
export function findChrome(): string | undefined {
    if (process.env.LUMO_CLI_CHROME) return process.env.LUMO_CLI_CHROME;
    for (const c of CANDIDATES[platform()] ?? CANDIDATES.linux!) {
        if (c.includes('/') || c.includes('\\')) {
            if (existsSync(c)) return c;
            continue;
        }
        for (const dir of (process.env.PATH ?? '').split(delimiter)) if (dir && existsSync(join(dir, c))) return join(dir, c);
    }
    return undefined;
}

interface Pending {
    resolve: (v: Record<string, unknown>) => void;
    reject: (e: Error) => void;
}

export class Headless {
    private seq = 0;
    private pending = new Map<number, Pending>();
    readonly console: string[] = [];

    private constructor(
        private readonly proc: ChildProcess,
        private readonly profile: string,
        private readonly ws: WebSocket
    ) {
        ws.onmessage = (e) => {
            const m = JSON.parse(String(e.data)) as { id?: number; result?: Record<string, unknown>; error?: { message: string }; method?: string; params?: Record<string, unknown> };
            if (m.id !== undefined) {
                const p = this.pending.get(m.id);
                this.pending.delete(m.id);
                if (m.error) p?.reject(new Error(m.error.message));
                else p?.resolve(m.result ?? {});
            } else if (m.method === 'Runtime.exceptionThrown') {
                const d = m.params?.exceptionDetails as { exception?: { description?: string }; text?: string } | undefined;
                this.console.push(`error: ${d?.exception?.description?.split('\n')[0] ?? d?.text ?? 'exception'}`);
            } else if (m.method === 'Log.entryAdded') {
                const entry = m.params?.entry as { level?: string; text?: string; url?: string } | undefined;
                if (entry?.level === 'error') this.console.push(`error: ${entry.text ?? ''}${entry.url ? ` (${entry.url})` : ''}`);
            } else if (m.method === 'Runtime.consoleAPICalled' && m.params?.type === 'error') {
                const args = (m.params.args as { value?: unknown; description?: string }[] | undefined) ?? [];
                this.console.push(`error: ${args.map((a) => String(a.value ?? a.description ?? '')).join(' ')}`);
            }
        };
    }

    /**
     * Start a browser. Ubuntu 23.10+ forbids the user namespaces Chrome's sandbox needs, and Chrome
     * then exits at once ("No usable sandbox"): in that case start again without the sandbox. Pages
     * opened here are the user's own local files.
     */
    static async start(timeoutMs = 30_000): Promise<Headless> {
        try {
            return await Headless.launch(timeoutMs, false);
        } catch (error) {
            if (!(error as Error & { exited?: boolean }).exited || process.platform !== 'linux') throw error;
            return Headless.launch(timeoutMs, true);
        }
    }

    private static async launch(timeoutMs: number, noSandbox: boolean): Promise<Headless> {
        const chrome = findChrome();
        if (!chrome) throw new Error('no Chrome, Chromium, Edge or Brave found (set LUMO_CLI_CHROME to its path)');
        const profile = await mkdtemp(join(tmpdir(), 'lumo-preview-'));
        const proc = spawn(
            chrome,
            [
                '--headless',
                '--disable-gpu',
                '--no-first-run',
                '--no-default-browser-check',
                '--hide-scrollbars',
                '--mute-audio',
                '--allow-file-access-from-files',
                // Extensions installed for the whole computer load even in a new profile, and open their own pages.
                '--disable-extensions',
                ...(noSandbox ? ['--no-sandbox'] : []),
                `--user-data-dir=${profile}`,
                '--remote-debugging-port=0',
                // Only for its end: when this process goes away, however it does, the pipe closes and the
                // browser quits. Without it every interrupted preview left a browser running for good
                // (30 of them after two days of tests, seen 23/12/2026).
                '--remote-debugging-pipe',
                'about:blank',
            ],
            { stdio: ['ignore', 'ignore', 'ignore', 'pipe', 'pipe'] }
        );
        for (const pipe of proc.stdio.slice(3)) {
            pipe?.on('error', () => undefined);
            (pipe as Readable | null)?.resume?.();
        }
        const deadline = Date.now() + timeoutMs;
        let port: string | undefined;
        while (!port && Date.now() < deadline) {
            await new Promise((r) => setTimeout(r, 100));
            port = (await readFile(join(profile, 'DevToolsActivePort'), 'utf8').catch(() => '')).split('\n')[0] || undefined;
            if (proc.exitCode !== null) break;
        }
        if (!port) {
            const exited = proc.exitCode !== null;
            proc.kill();
            await rm(profile, { recursive: true, force: true }).catch(() => undefined);
            throw Object.assign(new Error(exited ? `the browser exited at start (code ${proc.exitCode})` : 'the browser did not start in time'), { exited });
        }
        const targets = (await (await fetch(`http://127.0.0.1:${port}/json/list`)).json()) as { type: string; webSocketDebuggerUrl: string }[];
        const page = targets.find((t) => t.type === 'page');
        if (!page) throw new Error('no page in the browser');
        const ws = new WebSocket(page.webSocketDebuggerUrl);
        await new Promise<void>((ok, ko) => {
            ws.onopen = () => ok();
            ws.onerror = () => ko(new Error('could not connect to the browser'));
        });
        const h = new Headless(proc, profile, ws);
        await h.send('Page.enable');
        await h.send('Runtime.enable');
        await h.send('Log.enable');
        return h;
    }

    send(method: string, params: Record<string, unknown> = {}, timeoutMs = 30_000): Promise<Record<string, unknown>> {
        const id = ++this.seq;
        return new Promise((resolve, reject) => {
            const timer = setTimeout(() => {
                this.pending.delete(id);
                reject(new Error(`${method}: no answer from the browser`));
            }, timeoutMs);
            this.pending.set(id, {
                resolve: (v) => (clearTimeout(timer), resolve(v)),
                reject: (e) => (clearTimeout(timer), reject(e)),
            });
            this.ws.send(JSON.stringify({ id, method, params }));
        });
    }

    /** scale: device pixels per CSS pixel (2 draws small text with enough pixels for the eyes to read it). */
    async viewport(width: number, height: number, mobile = false, scale = 1): Promise<void> {
        await this.send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: scale, mobile });
        await this.send('Emulation.setTouchEmulationEnabled', { enabled: mobile });
    }

    /** Open a URL and wait for the load event (and fonts), at most timeoutMs. */
    async open(url: string, timeoutMs = 20_000): Promise<void> {
        await this.send('Page.navigate', { url });
        const deadline = Date.now() + timeoutMs;
        while (Date.now() < deadline) {
            const ready = await this.eval<string>('document.readyState').catch(() => 'loading');
            if (ready === 'complete') break;
            await new Promise((r) => setTimeout(r, 150));
        }
        await this.eval('document.fonts ? document.fonts.ready.then(() => true) : true', true).catch(() => undefined);
        await new Promise((r) => setTimeout(r, 300));
    }

    async eval<T = unknown>(expression: string, awaitPromise = false): Promise<T> {
        const r = (await this.send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise })) as {
            result?: { value?: unknown };
            exceptionDetails?: { exception?: { description?: string }; text?: string };
        };
        if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description?.split('\n')[0] ?? r.exceptionDetails.text ?? 'script error');
        return r.result?.value as T;
    }

    /** PNG (base64) of the page; full height up to maxHeight pixels. */
    async screenshot(fullPage = true, maxHeight = 4000): Promise<string> {
        let clip: Record<string, number> | undefined;
        if (fullPage) {
            const size = await this.eval<{ w: number; h: number }>(
                '({ w: Math.max(document.documentElement.clientWidth, innerWidth), h: Math.max(document.documentElement.scrollHeight, document.body ? document.body.scrollHeight : 0, innerHeight) })'
            );
            clip = { x: 0, y: 0, width: size.w, height: Math.min(size.h, maxHeight), scale: 1 };
        }
        const r = (await this.send('Page.captureScreenshot', { format: 'png', ...(clip ? { clip, captureBeyondViewport: true } : {}) }, 60_000)) as { data: string };
        return r.data;
    }

    async close(): Promise<void> {
        try {
            this.ws.close();
        } catch {
            /* already closed */
        }
        this.proc.kill();
        await new Promise((r) => setTimeout(r, 200));
        await rm(this.profile, { recursive: true, force: true }).catch(() => undefined);
    }
}
