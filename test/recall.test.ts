import { mkdtemp, readFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import { afterEach, beforeEach, describe, expect, it } from 'vitest';

import { latestSession, listSessions, loadSession, saveTurns, searchSessions, sessionMarkdown, setEphemeral, SUMMARY_PREFIX } from '../src/agent/sessions.js';
import { readSessionTool, rememberTool, searchSessionsTool } from '../src/agent/tools/recall.js';
import { tempConfigHome } from './helpers/mock-lumo.js';

let cwd: string;
beforeEach(async () => {
    await tempConfigHome();
    cwd = await mkdtemp(join(tmpdir(), 'lumo-recall-'));
});
afterEach(() => setEphemeral(false));

async function seed(): Promise<void> {
    await saveTurns('s-old', cwd, [
        { role: 'user', content: 'Scrivi uno script di backup per Postgres con pg_dump' },
        { role: 'tool_call', content: '{"name":"write_file","arguments":{"file_path":"backup.sh"}}' },
        { role: 'tool_result', content: 'pg_dump nascosto nel risultato del tool' },
        { role: 'assistant', content: 'Ho scritto backup.sh: usa pg_dump e comprime con gzip.' },
    ], 'Backup Postgres');
    await new Promise((r) => setTimeout(r, 5));
    await saveTurns('s-new', cwd, [
        { role: 'user', content: 'Aggiungi un test per utils.ts' },
        { role: 'assistant', content: 'Fatto, test in utils.test.ts' },
    ]);
    await saveTurns('s-other', '/elsewhere', [{ role: 'user', content: 'backup del database con pg_dump in un altro progetto' }]);
}

describe('session search and export', () => {
    it('finds sessions by words, ranks the best, looks only at prompts and answers, this folder by default', async () => {
        await seed();
        const hits = await searchSessions('pg_dump backup', { cwd });
        expect(hits.map((h) => h.id)).toEqual(['s-old']);
        expect(hits[0]!.title).toBe('Backup Postgres');
        expect(hits[0]!.snippet).toContain('pg_dump');
        expect((await searchSessions('pg_dump', { cwd, allFolders: true })).map((h) => h.id).sort()).toEqual(['s-old', 's-other']);
        expect(await searchSessions('nascosto', { cwd })).toEqual([]); // tool output is not searched
        expect((await searchSessions('backup', { cwd })).map((h) => h.id)).toEqual(['s-old']); // "backup.sh" counts as "backup"
        expect((await searchSessions('utils', { cwd })).map((h) => h.id)).toEqual(['s-new']); // "utils.ts" counts as "utils"
        expect(await searchSessions('', { cwd })).toEqual([]);
    });

    it('exports Markdown and finds the latest session in a folder', async () => {
        await seed();
        const md = sessionMarkdown((await loadSession('s-old'))!);
        expect(md).toContain('# Backup Postgres');
        expect(md).toContain('## You\n\nScrivi uno script di backup');
        expect(md).toContain('> tool `write_file`');
        expect(md).toContain('## Lumo\n\nHo scritto backup.sh');
        expect((await latestSession(cwd))?.id).toBe('s-new');
        const summarized = sessionMarkdown({ id: 'x', cwd, updatedAt: 'now', turns: [{ role: 'user', content: `${SUMMARY_PREFIX}\nprima` }] });
        expect(summarized).toContain('## Summary of the earlier part\n\nprima');
    });

    it('--no-save writes nothing', async () => {
        setEphemeral(true);
        await saveTurns('s-eph', cwd, [{ role: 'user', content: 'x' }]);
        expect(await loadSession('s-eph')).toBeNull();
        expect(await listSessions(10)).toEqual([]);
    });
});

describe('recall tools', () => {
    const ctx = () => ({ cwd }) as never;

    it('search_sessions and read_session', async () => {
        await seed();
        const found = await searchSessionsTool.run({ query: 'gzip' }, ctx());
        expect(found.content).toMatch(/^s-old · .* · Backup Postgres\n  turn 3: .*gzip/);
        const read = await readSessionTool.run({ id: 's-old' }, ctx());
        expect(read.content).toContain('# Backup Postgres');
        expect((await readSessionTool.run({ id: 'nope' }, ctx())).isError).toBe(true);
        expect((await searchSessionsTool.run({ query: 'zzzz' }, ctx())).content).toBe('No earlier session matches.');
    });

    it('remember appends to LUMO.md and is not read-only', async () => {
        expect(rememberTool.readOnly).toBe(false);
        await rememberTool.run({ note: 'usa  pnpm\n non npm' }, ctx());
        expect(await readFile(join(cwd, 'LUMO.md'), 'utf8')).toBe('# Notes for Lumo\n\n- usa pnpm non npm\n');
    });
});
