/**
 * An image from the system clipboard, for Ctrl+V in the REPL (as Lumo Code and Claude Code do).
 * Linux: wl-paste (Wayland) or xclip (X11); macOS: osascript; Windows and WSL: PowerShell.
 * Returns base64 PNG, or undefined when the clipboard holds no image or no tool is there.
 */
import { execFile } from 'node:child_process';

function run(cmd: string, args: string[], encoding: 'buffer' | 'utf8' = 'utf8'): Promise<Buffer | string | undefined> {
    return new Promise((resolve) => {
        execFile(cmd, args, { encoding, timeout: 5000, maxBuffer: 64 * 1024 * 1024, windowsHide: true }, (error, stdout) =>
            resolve(error ? undefined : (stdout as Buffer | string))
        );
    });
}

const PNG = Buffer.from([0x89, 0x50, 0x4e, 0x47]);
const isPng = (b: Buffer | undefined): b is Buffer => Boolean(b && b.length > 8 && b.subarray(0, 4).equals(PNG));

const POWERSHELL =
    'Add-Type -AssemblyName System.Windows.Forms; Add-Type -AssemblyName System.Drawing; ' +
    '$i = [Windows.Forms.Clipboard]::GetImage(); if ($i) { $m = New-Object IO.MemoryStream; ' +
    '$i.Save($m, [Drawing.Imaging.ImageFormat]::Png); [Convert]::ToBase64String($m.ToArray()) }';

export async function clipboardImage(platform = process.platform, env = process.env): Promise<string | undefined> {
    if (platform === 'darwin') {
        const out = (await run('osascript', ['-e', 'the clipboard as «class PNGf»'])) as string | undefined;
        const hex = /«data PNGf([0-9A-Fa-f]+)»/.exec(out ?? '')?.[1];
        return hex ? Buffer.from(hex, 'hex').toString('base64') : undefined;
    }
    if (platform === 'win32' || env.WSL_DISTRO_NAME) {
        const exe = platform === 'win32' ? 'powershell' : 'powershell.exe';
        const out = ((await run(exe, ['-NoProfile', '-STA', '-Command', POWERSHELL])) as string | undefined)?.trim();
        return out && /^[A-Za-z0-9+/=]+$/.test(out) ? out : undefined;
    }
    if (env.WAYLAND_DISPLAY) {
        const types = (await run('wl-paste', ['--list-types'])) as string | undefined;
        if (types?.split('\n').includes('image/png')) {
            const b = (await run('wl-paste', ['--no-newline', '--type', 'image/png'], 'buffer')) as Buffer | undefined;
            if (isPng(b)) return b.toString('base64');
        }
    }
    const targets = (await run('xclip', ['-selection', 'clipboard', '-t', 'TARGETS', '-o'])) as string | undefined;
    if (targets?.split('\n').includes('image/png')) {
        const b = (await run('xclip', ['-selection', 'clipboard', '-t', 'image/png', '-o'], 'buffer')) as Buffer | undefined;
        if (isPng(b)) return b.toString('base64');
    }
    return undefined;
}

/** Pasted text longer than this, or on more than one line, is folded into a placeholder. */
export const FOLD_CHARS = 800;

/** Pastes kept out of the input line: the line shows `[Pasted text #n +L lines]`. */
export class Pastes {
    private texts: string[] = [];

    /** The placeholder for `text`, or undefined to leave it in the line as it is. */
    fold(text: string): string | undefined {
        const lines = text.split('\n').length;
        if (lines < 2 && text.length <= FOLD_CHARS) return undefined;
        this.texts.push(text);
        const n = this.texts.length;
        return lines > 1 ? `[Pasted text #${n} +${lines} lines]` : `[Pasted text #${n} ${text.length} chars]`;
    }

    /** The line with every placeholder replaced by its text, marked as pasted. */
    expand(line: string): string {
        return line.replace(/\[Pasted text #(\d+) [^\]]*\]/g, (m, n: string) => {
            const text = this.texts[Number(n) - 1];
            return text === undefined ? m : `\n<pasted_text n="${n}">\n${text}\n</pasted_text>\n`;
        });
    }
}
