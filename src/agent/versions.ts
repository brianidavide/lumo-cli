/**
 * The work as it was before the review's corrections, kept until it is known which version is better.
 * Correcting is not always improving: on 25/12/2026, 5 works of 16 came out of it worse (a right deadline
 * removed, the heart of a text lost), and nobody compared the two.
 */
import { cp, mkdir, mkdtemp, rename, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { dirname, join, relative } from 'node:path';

import { changesSince, snapshot } from './review.js';

const MAX_BYTES = 200 * 1024 * 1024;
const MAX_FILES = 5000;
const AT_ONCE = 32;

async function copyFile(from: string, to: string): Promise<void> {
    await mkdir(dirname(to), { recursive: true });
    await cp(from, to, { preserveTimestamps: true, verbatimSymlinks: true, force: true });
}

async function copyAll(cwd: string, files: Map<string, string>, to: string): Promise<void> {
    const names = [...files.keys()];
    for (let i = 0; i < names.length; i += AT_ONCE) await Promise.all(names.slice(i, i + AT_ONCE).map((f) => copyFile(f, join(to, relative(cwd, f)))));
}

export class Versions {
    private corrected?: Map<string, string>;
    private constructor(
        private readonly cwd: string,
        /** Has the folders A (before the corrections) and B (after). */
        readonly dir: string,
        private readonly original: Map<string, string>
    ) {}

    /** Copy the project as it is now. Undefined when it is too large to copy: the corrections then stand, uncompared. */
    static async keep(cwd: string, files: Map<string, string>): Promise<Versions | undefined> {
        const bytes = [...files.values()].reduce((n, mark) => n + Number(mark.split(':')[1]), 0);
        if (files.size > MAX_FILES || bytes > MAX_BYTES) return undefined;
        const dir = await mkdtemp(join(tmpdir(), 'lumo-versions-'));
        try {
            await copyAll(cwd, files, join(dir, 'A'));
        } catch {
            await rm(dir, { recursive: true, force: true });
            return undefined;
        }
        return new Versions(cwd, dir, files);
    }

    /** Copy the corrected project next to it. False when no file changed, or when it cannot be compared. */
    async addCorrected(): Promise<boolean> {
        const now = await snapshot(this.cwd);
        if (!now || now.size > MAX_FILES) return false;
        const { created, changed } = changesSince(this.original, now, this.cwd);
        const gone = [...this.original.keys()].some((f) => !now.has(f));
        if (!created.length && !changed.length && !gone) return false;
        await copyAll(this.cwd, now, join(this.dir, 'B'));
        this.corrected = now;
        return true;
    }

    /**
     * Put the project back as it was before the corrections. What the corrections had made stays in B.
     * False, with nothing touched, when a file changed after the comparison began: someone else is working on it.
     */
    async restore(): Promise<boolean> {
        const now = await snapshot(this.cwd);
        const b = this.corrected;
        if (!now || !b || now.size !== b.size || [...now].some(([f, mark]) => b.get(f) !== mark)) return false;
        const discarded = join(this.dir, 'discarded');
        for (const [file, mark] of now) {
            const name = relative(this.cwd, file);
            if (!this.original.has(file)) {
                // Moved, not deleted: a rename can fail across disks, then a copy comes first.
                await mkdir(dirname(join(discarded, name)), { recursive: true });
                await rename(file, join(discarded, name)).catch(async () => {
                    await copyFile(file, join(discarded, name));
                    await rm(file);
                });
            } else if (this.original.get(file) !== mark) await copyFile(join(this.dir, 'A', name), file);
        }
        for (const file of this.original.keys()) if (!now.has(file)) await copyFile(join(this.dir, 'A', relative(this.cwd, file)), file);
        return true;
    }

    async discard(): Promise<void> {
        await rm(this.dir, { recursive: true, force: true }).catch(() => {});
    }
}
