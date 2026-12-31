/**
 * Whose program is at the other end of a connection. The address that opens the window reaches the browser on
 * its command line, and on Linux every user of the machine can read that: the code in it opens the window only
 * for the person who started lumo-cli (or for root, who can do anything anyway).
 */
import { readFile } from 'node:fs/promises';

const LOCAL4 = '0100007F';
const LOCAL6 = '0000000000000000FFFF00000100007F';

/** The user id in the kernel's table of connections, for the end on `from` that talks to `to`. */
export function ownerIn(table: string, from: number, to: number): number | undefined {
    const hex = (n: number) => n.toString(16).toUpperCase().padStart(4, '0');
    for (const line of table.split('\n').slice(1)) {
        const f = line.trim().split(/\s+/);
        const [ip, port] = (f[1] ?? '').split(':');
        const [ip2, port2] = (f[2] ?? '').split(':');
        if ((ip === LOCAL4 || ip === LOCAL6) && ip2 === ip && port === hex(from) && port2 === hex(to)) return Number(f[7]);
    }
    return undefined;
}

/** False only when the connection is known to be another user's; where the system does not say, true. */
export async function sameUser(from: number | undefined, to: number): Promise<boolean> {
    if (process.platform !== 'linux' || !from) return true;
    for (const file of ['/proc/net/tcp', '/proc/net/tcp6']) {
        const owner = ownerIn(await readFile(file, 'utf8').catch(() => ''), from, to);
        if (owner !== undefined) return owner === 0 || owner === process.getuid!();
    }
    return true;
}
