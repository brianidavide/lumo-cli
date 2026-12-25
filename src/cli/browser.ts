import { spawn } from 'node:child_process';

/**
 * The program that opens a web address, never through a shell. On Windows `cmd /c start` ended the
 * address at the first `&`: the sign-in page opened without its payload, and the rest ran as a command.
 */
export function browserCommand(url: string, platform: NodeJS.Platform = process.platform): { cmd: string; args: string[] } | undefined {
    // The address can come from an MCP server: only web pages, never a file or another program's scheme.
    if (!URL.canParse(url) || !/^https?:$/.test(new URL(url).protocol)) return undefined;
    if (platform === 'win32') return { cmd: 'rundll32', args: ['url.dll,FileProtocolHandler', url] };
    return { cmd: platform === 'darwin' ? 'open' : 'xdg-open', args: [url] };
}

/** Best effort: whoever calls it also prints the address. */
export function openBrowser(url: string): void {
    const command = browserCommand(url);
    if (!command) return;
    try {
        const child = spawn(command.cmd, command.args, { stdio: 'ignore', detached: true });
        child.on('error', () => {});
        child.unref();
    } catch {
        /* the URL is printed anyway */
    }
}
