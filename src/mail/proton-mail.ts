/**
 * Proton Mail through Proton Mail Bridge, as an MCP server on stdin and stdout:
 * `lumo-cli mcp serve proton-mail`, which `lumo-cli mcp add proton-mail` sets up. Bridge decrypts
 * mail on this machine and serves it over IMAP and SMTP on 127.0.0.1; nothing here leaves it.
 * Same tools as Lumo Code and the desktop app's connector: list_messages, search_messages,
 * read_message, send_email (always confirmed, also in yolo: guard.ts).
 *
 * Settings: BRIDGE_USERNAME, BRIDGE_PASSWORD (the password Bridge shows, not the account's; when it
 * is not in the environment it is read from the keychain, where `mcp add proton-mail` keeps it),
 * BRIDGE_IMAP_PORT (1143), BRIDGE_SMTP_PORT (1025), BRIDGE_IMAP_SECURITY / BRIDGE_SMTP_SECURITY
 * (`starttls` or `ssl`; BRIDGE_SECURITY sets both). Bridge's certificate is self-signed, so it is
 * not checked against a chain: acceptable only because the connection never leaves 127.0.0.1.
 */
import { ImapFlow, type FetchMessageObject, type SearchObject } from 'imapflow';
import { simpleParser, type AddressObject } from 'mailparser';
import nodemailer from 'nodemailer';
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { z } from 'zod';

import { systemKeychain } from '../auth/keychain.js';
import { configDir, CLI_VERSION } from '../config.js';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

const HOST = '127.0.0.1';
const MAX_MESSAGES = 50;
const DEFAULT_MESSAGES = 20;
export const KEYCHAIN_ACCOUNT = 'proton-mail-bridge';
export const passwordFile = () => join(configDir(), 'proton-mail-bridge.json');

export interface BridgeConfig {
    username: string;
    password: string;
    imapPort: number;
    smtpPort: number;
    imapSecurity: 'starttls' | 'ssl';
    smtpSecurity: 'starttls' | 'ssl';
}

const security = (v: string | undefined, fallback: 'starttls' | 'ssl'): 'starttls' | 'ssl' => {
    const s = (v ?? '').toLowerCase();
    if (!s) return fallback;
    if (s === 'starttls' || s === 'ssl') return s;
    throw new Error(`BRIDGE security "${v}": use starttls or ssl`);
};

export async function bridgeConfig(env = process.env): Promise<BridgeConfig> {
    const username = env.BRIDGE_USERNAME;
    if (!username) throw new Error('BRIDGE_USERNAME is not set: run lumo-cli mcp add proton-mail');
    let password = env.BRIDGE_PASSWORD;
    if (!password) {
        const kc = await systemKeychain();
        password = (kc ? await kc.get(KEYCHAIN_ACCOUNT).catch(() => null) : null) ?? undefined;
        if (!password) {
            password = await readFile(passwordFile(), 'utf8')
                .then((t) => (JSON.parse(t) as { password?: string }).password)
                .catch(() => undefined);
        }
    }
    if (!password) throw new Error('no Bridge password: run lumo-cli mcp add proton-mail');
    const both = env.BRIDGE_SECURITY;
    return {
        username,
        password,
        imapPort: Number(env.BRIDGE_IMAP_PORT ?? 1143),
        smtpPort: Number(env.BRIDGE_SMTP_PORT ?? 1025),
        imapSecurity: security(env.BRIDGE_IMAP_SECURITY ?? both, 'starttls'),
        smtpSecurity: security(env.BRIDGE_SMTP_SECURITY ?? both, 'starttls'),
    };
}

// Only 127.0.0.1, so the self-signed certificate is accepted (it is Bridge's own).
const tls = { rejectUnauthorized: false };

async function withImap<T>(c: BridgeConfig, fn: (imap: ImapFlow) => Promise<T>): Promise<T> {
    const imap = new ImapFlow({
        host: HOST,
        port: c.imapPort,
        secure: c.imapSecurity === 'ssl',
        doSTARTTLS: c.imapSecurity === 'starttls' ? true : undefined,
        tls,
        auth: { user: c.username, pass: c.password },
        logger: false,
        connectionTimeout: 30_000,
    });
    await imap.connect();
    try {
        return await fn(imap);
    } finally {
        await imap.logout().catch(() => undefined);
    }
}

const addr = (a: { name?: string; address?: string }[] | undefined) => (a ?? []).map((x) => (x.name ? `${x.name} <${x.address}>` : (x.address ?? ''))).join(', ');

function summary(m: FetchMessageObject): string {
    const e = m.envelope;
    const unread = m.flags && !m.flags.has('\\Seen') ? ' [unread]' : '';
    return `uid ${m.uid}${unread} · ${e?.date ? new Date(e.date).toISOString().slice(0, 16).replace('T', ' ') : ''} · from ${addr(e?.from)} · ${e?.subject ?? '(no subject)'}`;
}

async function listing(c: BridgeConfig, mailbox: string, query: SearchObject, limit: number): Promise<string> {
    return withImap(c, async (imap) => {
        const lock = await imap.getMailboxLock(mailbox, { readOnly: true });
        try {
            const uids = ((await imap.search(query, { uid: true })) || []) as number[];
            const pick = uids.sort((a, b) => b - a).slice(0, Math.min(limit, MAX_MESSAGES));
            if (!pick.length) return `No messages in ${mailbox}.`;
            const rows: FetchMessageObject[] = [];
            for await (const m of imap.fetch(pick, { envelope: true, flags: true, uid: true }, { uid: true })) rows.push(m);
            rows.sort((a, b) => b.uid - a.uid);
            return `${rows.map(summary).join('\n')}${uids.length > pick.length ? `\n(${uids.length - pick.length} more: narrow the search)` : ''}`;
        } finally {
            lock.release();
        }
    });
}

const day = (s: string) => {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(s)) throw new Error(`"${s}" is not a date (YYYY-MM-DD)`);
    return new Date(`${s}T00:00:00Z`);
};
const noBreaks = (s: string | undefined) => {
    if (s && /[\r\n]/.test(s)) throw new Error("search values can't contain line breaks");
    return s;
};

export function searchQuery(a: { text?: string; from?: string; to?: string; subject?: string; since?: string; before?: string; unread?: boolean }): SearchObject {
    const q: SearchObject = {};
    if (noBreaks(a.text)) q.body = a.text;
    if (noBreaks(a.from)) q.from = a.from;
    if (noBreaks(a.to)) q.to = a.to;
    if (noBreaks(a.subject)) q.subject = a.subject;
    if (a.since) q.since = day(a.since);
    if (a.before) q.before = day(a.before);
    if (a.unread) q.seen = false;
    return Object.keys(q).length ? q : { all: true };
}

async function readMessage(c: BridgeConfig, mailbox: string, uid: number, format: 'text' | 'html' | 'both'): Promise<string> {
    return withImap(c, async (imap) => {
        const lock = await imap.getMailboxLock(mailbox, { readOnly: true });
        try {
            const m = await imap.fetchOne(String(uid), { source: true, uid: true }, { uid: true });
            if (!m || !m.source) return `No message with uid ${uid} in ${mailbox}.`;
            const p = await simpleParser(m.source);
            const list = (a: AddressObject | AddressObject[] | undefined) => (a ? (Array.isArray(a) ? a.map((x) => x.text).join(', ') : a.text) : '');
            const head = [`From: ${list(p.from)}`, `To: ${list(p.to)}`, p.cc ? `Cc: ${list(p.cc)}` : '', `Date: ${p.date?.toISOString() ?? ''}`, `Subject: ${p.subject ?? ''}`]
                .filter(Boolean)
                .join('\n');
            const files = p.attachments.length ? `\nAttachments: ${p.attachments.map((x) => `${x.filename ?? 'unnamed'} (${x.contentType}, ${x.size} bytes)`).join(', ')}` : '';
            const text = format !== 'html' ? `\n\n${p.text ?? '(no plain-text part)'}` : '';
            const html = format !== 'text' && p.html ? `\n\n--- HTML source ---\n${p.html}` : '';
            return `${head}${files}${text}${html}`.slice(0, 100_000);
        } finally {
            lock.release();
        }
    });
}

async function sendEmail(c: BridgeConfig, a: { to: string[]; cc?: string[]; bcc?: string[]; subject: string; body: string; html_body?: string }): Promise<string> {
    const transport = nodemailer.createTransport({
        host: HOST,
        port: c.smtpPort,
        secure: c.smtpSecurity === 'ssl',
        requireTLS: c.smtpSecurity === 'starttls',
        tls,
        auth: { user: c.username, pass: c.password },
        connectionTimeout: 30_000,
    });
    const info = await transport.sendMail({
        from: c.username,
        to: a.to,
        ...(a.cc?.length ? { cc: a.cc } : {}),
        ...(a.bcc?.length ? { bcc: a.bcc } : {}),
        subject: a.subject,
        text: a.body,
        ...(a.html_body ? { html: a.html_body } : {}),
    });
    return `Sent to ${[...a.to, ...(a.cc ?? []), ...(a.bcc ?? [])].join(', ')} (${String(info.messageId ?? '')}).`;
}

/** The usual failures in words a person can act on. */
export function explain(e: unknown): string {
    const err = e as { message?: string; code?: string; authenticationFailed?: boolean; responseText?: string; responseCode?: number };
    if (err.authenticationFailed || err.code === 'EAUTH' || /AUTHENTICATIONFAILED|bad password|invalid credentials/i.test(`${err.responseText ?? ''} ${err.message ?? ''}`)) {
        return "Bridge refused the username or password. Use the username and password Bridge shows for this account (not your Proton password): lumo-cli mcp add proton-mail";
    }
    if (err.code === 'ECONNREFUSED') return 'Bridge is not answering on 127.0.0.1: is Proton Mail Bridge running, and are the ports the ones it shows?';
    if (err.code === 'ETIMEDOUT' || err.code === 'ETIMEOUT') return 'Bridge did not answer in time';
    return `${err.message ?? String(e)}${err.responseText ? ` (${err.responseText})` : ''}`;
}

export function protonMailServer(config: () => Promise<BridgeConfig>): McpServer {
    const server = new McpServer({ name: 'proton-mail', version: CLI_VERSION });
    const ok = (text: string) => ({ content: [{ type: 'text' as const, text }] });
    const fail = (e: unknown) => ({ content: [{ type: 'text' as const, text: `Proton Mail Bridge: ${explain(e)}` }], isError: true });
    const readOnly = { readOnlyHint: true };
    server.registerTool(
        'list_messages',
        {
            title: 'List messages',
            description: 'List recently received messages in a mailbox, newest first. Defaults to the last 30 days.',
            inputSchema: { mailbox: z.string().default('INBOX'), limit: z.number().int().min(1).max(MAX_MESSAGES).default(DEFAULT_MESSAGES), days: z.number().int().min(1).max(365).default(30).describe('Only messages received within this many days') },
            annotations: readOnly,
        },
        async ({ mailbox, limit, days }) => {
            try {
                return ok(await listing(await config(), mailbox, { since: new Date(Date.now() - days * 86_400_000) }, limit));
            } catch (e) {
                return fail(e);
            }
        }
    );
    server.registerTool(
        'search_messages',
        {
            title: 'Search messages',
            description: 'Search a mailbox by sender, recipient, subject, text, date or unread state, newest first.',
            inputSchema: {
                mailbox: z.string().default('INBOX'),
                text: z.string().optional(),
                from: z.string().optional(),
                to: z.string().optional(),
                subject: z.string().optional(),
                since: z.string().optional().describe('Inclusive date, YYYY-MM-DD'),
                before: z.string().optional().describe('Exclusive date, YYYY-MM-DD'),
                unread: z.boolean().optional(),
                limit: z.number().int().min(1).max(MAX_MESSAGES).default(DEFAULT_MESSAGES),
            },
            annotations: readOnly,
        },
        async (a) => {
            try {
                return ok(await listing(await config(), a.mailbox, searchQuery(a), a.limit));
            } catch (e) {
                return fail(e);
            }
        }
    );
    server.registerTool(
        'read_message',
        {
            title: 'Read message',
            description: 'Read one message by mailbox and UID, as plain text, HTML or both.',
            inputSchema: { mailbox: z.string().default('INBOX'), uid: z.number().int().min(1), format: z.enum(['text', 'html', 'both']).default('text').describe('HTML comes as source, not rendered') },
            annotations: readOnly,
        },
        async ({ mailbox, uid, format }) => {
            try {
                return ok(await readMessage(await config(), mailbox, uid, format));
            } catch (e) {
                return fail(e);
            }
        }
    );
    server.registerTool(
        'send_email',
        {
            title: 'Send email',
            description: 'Send an email from the Bridge account: plain text, optionally with an HTML alternative. The user confirms every email.',
            inputSchema: {
                to: z.array(z.string()).min(1),
                cc: z.array(z.string()).optional(),
                bcc: z.array(z.string()).optional(),
                subject: z.string(),
                body: z.string().describe('The plain-text body, also the fallback for HTML'),
                html_body: z.string().optional().describe('An HTML alternative'),
            },
            annotations: { readOnlyHint: false, destructiveHint: false, openWorldHint: true },
        },
        async (a) => {
            try {
                return ok(await sendEmail(await config(), a));
            } catch (e) {
                return fail(e);
            }
        }
    );
    return server;
}

export async function serveProtonMail(): Promise<void> {
    let cached: BridgeConfig | undefined;
    const server = protonMailServer(async () => (cached ??= await bridgeConfig()));
    await server.connect(new StdioServerTransport());
}
