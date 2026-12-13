import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync } from 'node:fs';
import { createServer as createTls, type Server as TlsServer } from 'node:tls';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { InMemoryTransport } from '@modelcontextprotocol/sdk/inMemory.js';
import { SMTPServer } from 'smtp-server';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';

import { riskyCall } from '../src/agent/guard.js';
import { protonMailServer, searchQuery, type BridgeConfig } from '../src/mail/proton-mail.js';

const RAW = [
    'From: Anna Rossi <anna@example.org>',
    'To: me@proton.test',
    'Subject: Fattura dicembre',
    'Date: Fri, 12 Dec 2026 10:00:00 +0000',
    'Content-Type: text/plain; charset=utf-8',
    '',
    'Ciao, in allegato la fattura di dicembre: 1.200 euro.',
    '',
].join('\r\n');

let key = '';
let cert = '';
let imap: TlsServer;
let smtp: SMTPServer;
let imapPort = 0;
let smtpPort = 0;
const sent: string[] = [];
const commands: string[] = [];

/** Just enough IMAP over TLS for ImapFlow: login, examine, uid search, uid fetch. */
function fakeImap(): TlsServer {
    const envelope = (n: number) =>
        n === 1
            ? '("Thu, 11 Dec 2026 09:00:00 +0000" "Riunione" (("Bruno" NIL "bruno" "example.org")) NIL NIL ((NIL NIL "me" "proton.test")) NIL NIL NIL "<1@x>")'
            : '("Fri, 12 Dec 2026 10:00:00 +0000" "Fattura dicembre" (("Anna Rossi" NIL "anna" "example.org")) NIL NIL ((NIL NIL "me" "proton.test")) NIL NIL NIL "<2@x>")';
    return createTls({ key, cert }, (sock) => {
        sock.write('* OK [CAPABILITY IMAP4rev1] fake bridge ready\r\n');
        let buf = '';
        sock.on('data', (d) => {
            buf += d.toString();
            let i: number;
            while ((i = buf.indexOf('\r\n')) >= 0) {
                const line = buf.slice(0, i);
                buf = buf.slice(i + 2);
                const [tag, ...words] = line.split(' ');
                const cmd = words.join(' ');
                commands.push(cmd.replace(/LOGIN .*/, 'LOGIN ***'));
                const ok = (extra = '') => sock.write(`${extra}${tag} OK done\r\n`);
                const up = (words[0] ?? '').toUpperCase();
                if (up === 'CAPABILITY') ok('* CAPABILITY IMAP4rev1\r\n');
                else if (up === 'LOGIN') (cmd.includes('"bridge-pass"') || cmd.endsWith('bridge-pass') ? ok() : sock.write(`${tag} NO bad password\r\n`));
                else if (up === 'LIST') ok('* LIST () "/" INBOX\r\n');
                else if (up === 'EXAMINE' || up === 'SELECT') ok('* 2 EXISTS\r\n* OK [UIDVALIDITY 7] ok\r\n* OK [UIDNEXT 3] ok\r\n* FLAGS (\\Seen)\r\n');
                else if (up === 'UID' && /SEARCH/i.test(cmd)) ok(/FROM "?anna/i.test(cmd) ? '* SEARCH 2\r\n' : '* SEARCH 1 2\r\n');
                else if (up === 'UID' && /FETCH/i.test(cmd) && /BODY/i.test(cmd)) {
                    ok(`* 2 FETCH (UID 2 BODY[] {${Buffer.byteLength(RAW)}}\r\n${RAW})\r\n`);
                } else if (up === 'UID' && /FETCH/i.test(cmd)) {
                    const uids = /FETCH (\S+)/i.exec(cmd)![1]!.split(',').flatMap((p) => (p.includes(':') ? [1, 2] : [Number(p)]));
                    ok(uids.map((u) => `* ${u} FETCH (UID ${u} FLAGS (${u === 1 ? '\\Seen' : ''}) ENVELOPE ${envelope(u)})\r\n`).join(''));
                } else if (up === 'LOGOUT') {
                    sock.write(`* BYE\r\n${tag} OK bye\r\n`);
                    sock.end();
                } else ok();
            }
        });
        sock.on('error', () => undefined);
    });
}

beforeAll(async () => {
    const dir = mkdtempSync(join(tmpdir(), 'bridge-'));
    execFileSync('openssl', ['req', '-x509', '-newkey', 'rsa:2048', '-nodes', '-subj', '/CN=127.0.0.1', '-days', '1', '-keyout', join(dir, 'k.pem'), '-out', join(dir, 'c.pem')], { stdio: 'ignore' });
    key = readFileSync(join(dir, 'k.pem'), 'utf8');
    cert = readFileSync(join(dir, 'c.pem'), 'utf8');
    imap = fakeImap();
    await new Promise<void>((r) => imap.listen(0, '127.0.0.1', r));
    imapPort = (imap.address() as { port: number }).port;
    smtp = new SMTPServer({
        secure: true,
        key,
        cert,
        authOptional: false,
        onAuth: (auth, _s, cb) => (auth.username === 'me@proton.test' && auth.password === 'bridge-pass' ? cb(null, { user: 'me' }) : cb(new Error('bad'))),
        onData: (stream, _s, cb) => {
            let d = '';
            stream.on('data', (c) => (d += c));
            stream.on('end', () => {
                sent.push(d);
                cb();
            });
        },
        logger: false,
    });
    await new Promise<void>((r) => smtp.listen(0, '127.0.0.1', r));
    smtpPort = (smtp.server.address() as { port: number }).port;
});
afterAll(() => {
    imap?.close();
    smtp?.close();
});

async function client(password = 'bridge-pass') {
    const config: BridgeConfig = { username: 'me@proton.test', password, imapPort, smtpPort, imapSecurity: 'ssl', smtpSecurity: 'ssl' };
    const server = protonMailServer(async () => config);
    const [a, b] = InMemoryTransport.createLinkedPair();
    await server.connect(a);
    const c = new Client({ name: 't', version: '1' });
    await c.connect(b);
    const call = async (name: string, args: Record<string, unknown> = {}) => {
        const r = await c.callTool({ name, arguments: args });
        return { text: (r.content as { text: string }[])[0]!.text, isError: Boolean(r.isError) };
    };
    return { c, call };
}

describe('Proton Mail through Bridge', () => {
    it('lists, searches and reads mail over TLS on 127.0.0.1, and sends', async () => {
        const { c, call } = await client();
        const tools = (await c.listTools()).tools;
        expect(tools.map((t) => [t.name, t.annotations?.readOnlyHint])).toEqual([
            ['list_messages', true],
            ['search_messages', true],
            ['read_message', true],
            ['send_email', false],
        ]);
        const list = await call('list_messages', { limit: 5 });
        expect(list.text).toBe(
            'uid 2 [unread] · 2026-12-12 10:00 · from Anna Rossi <anna@example.org> · Fattura dicembre\nuid 1 · 2026-12-11 09:00 · from Bruno <bruno@example.org> · Riunione'
        );
        const found = await call('search_messages', { from: 'anna', since: '2026-12-01' });
        expect(found.text).toMatch(/^uid 2 .*Fattura dicembre$/);
        expect(commands.some((x) => /UID SEARCH .*FROM.*anna.*SINCE/i.test(x))).toBe(true);
        const read = await call('read_message', { uid: 2 });
        expect(read.text).toContain('From: "Anna Rossi" <anna@example.org>');
        expect(read.text).toContain('Subject: Fattura dicembre');
        expect(read.text).toContain('1.200 euro');
        const send = await call('send_email', { to: ['anna@example.org'], subject: 'Re: Fattura', body: 'Ricevuta, grazie.' });
        expect(send.text).toMatch(/^Sent to anna@example.org/);
        expect(sent[0]).toContain('Subject: Re: Fattura');
        expect(sent[0]).toContain('Ricevuta, grazie.');
        await c.close();
    });

    it('a wrong Bridge password is an error result, not a crash', async () => {
        const { c, call } = await client('wrong');
        const r = await call('list_messages');
        expect(r.isError).toBe(true);
        expect(r.text).toMatch(/^Proton Mail Bridge: /);
        expect(r.text).toContain('Bridge refused the username or password');
        await c.close();
    });

    it('says when Bridge is not running', async () => {
        const config: BridgeConfig = { username: 'u', password: 'p', imapPort: 1, smtpPort: 1, imapSecurity: 'ssl', smtpSecurity: 'ssl' };
        const server = protonMailServer(async () => config);
        const [a, b] = InMemoryTransport.createLinkedPair();
        await server.connect(a);
        const c = new Client({ name: 't', version: '1' });
        await c.connect(b);
        const r = await c.callTool({ name: 'list_messages', arguments: {} });
        expect((r.content as { text: string }[])[0]!.text).toContain('Bridge is not answering on 127.0.0.1');
        await c.close();
    });

    it('search values without line breaks; dates checked; sending is always confirmed', () => {
        expect(searchQuery({})).toEqual({ all: true });
        expect(searchQuery({ unread: true, subject: 'x' })).toEqual({ seen: false, subject: 'x' });
        expect(() => searchQuery({ text: 'a\r\nb' })).toThrow(/line breaks/);
        expect(() => searchQuery({ since: '12/01/2026' })).toThrow(/not a date/);
        expect(riskyCall('mcp__proton-mail__send_email', { to: ['x'] }, '/')).toBe('sends an email');
        expect(riskyCall('mcp__proton-mail__read_message', { uid: 1 }, '/')).toBeUndefined();
    });
});
