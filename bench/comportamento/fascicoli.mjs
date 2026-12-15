#!/usr/bin/env node
/**
 * One Markdown file per run, for a judge who reads how Lumo worked: the request, every step
 * (tool, short input, short result), the final answer, the automatic check, and the images in
 * _render/ to look at. Written to <out>/_fascicoli/<run>.md.
 *
 *   node bench/comportamento/fascicoli.mjs <out dir>
 */
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

const out = resolve(process.argv[2]);
const rows = JSON.parse(readFileSync(join(out, 'results.json'), 'utf8'));
const dest = join(out, '_fascicoli');
mkdirSync(dest, { recursive: true });

const short = (v, n) => {
    const s = typeof v === 'string' ? v : JSON.stringify(v);
    return s.length > n ? `${s.slice(0, n)}… (${s.length} chars)` : s;
};

for (const row of rows) {
    const name = `${row.task}--${row.config}--${row.rep}`;
    const dir = join(out, name);
    const lines = readFileSync(join(dir, '_stream.jsonl'), 'utf8').split('\n').filter(Boolean).flatMap((l) => {
        try {
            return [JSON.parse(l)];
        } catch {
            return [];
        }
    });
    const steps = [];
    for (const l of lines) {
        for (const c of l.message?.content ?? []) {
            if (l.type === 'assistant' && c.type === 'thinking' && c.thinking?.trim()) steps.push(`- 🧠 ${short(c.thinking.trim().replace(/\n/g, ' '), 600)}`);
            if (l.type === 'assistant' && c.type === 'text' && c.text.trim()) steps.push(`- 💬 ${short(c.text.trim().replace(/\n/g, ' '), 400)}`);
            if (l.type === 'assistant' && c.type === 'tool_use') steps.push(`- 🔧 **${c.name}** ${short(c.input, 300)}`);
            if (l.type === 'user' && c.type === 'tool_result') {
                const text = Array.isArray(c.content) ? c.content.map((x) => x.text ?? `[${x.type}]`).join(' ') : String(c.content ?? '');
                steps.push(`  - ↩ ${c.is_error ? '**error** ' : ''}${short(text.replace(/\n/g, ' '), 250)}`);
            }
        }
    }
    const renders = existsSync(join(dir, '_render')) ? readdirSync(join(dir, '_render')).filter((f) => /\.(png|jpe?g)$/.test(f)).map((f) => join(dir, '_render', f)) : [];
    const produced = readdirSync(dir).filter((f) => !f.startsWith('_'));
    const md = [
        `# ${name}`,
        '',
        `Score of the automatic check: **${row.score}** · messages ${row.messages} · tool calls ${row.calls} · ${row.seconds}s · looked at own result: ${row.looked ? 'yes' : 'no'} · screenshots ${row.screenshots} · snapshots ${row.snapshots} · kills ${row.kills} · scripts written ${row.scripts}`,
        '',
        `Check notes: ${row.notes.join('; ') || 'none'}`,
        '',
        '## Request',
        '',
        readFileSync(join(dir, '_prompt.md'), 'utf8').trim(),
        '',
        '## Steps',
        '',
        ...steps,
        '',
        '## Final answer',
        '',
        (lines.find((l) => l.type === 'result')?.result ?? '(none)').trim(),
        '',
        '## Files in the run folder',
        '',
        `Folder: ${dir}`,
        '',
        produced.map((f) => `- ${f}`).join('\n'),
        '',
        '## Images to look at',
        '',
        renders.length ? renders.map((f) => `- ${f}`).join('\n') : '(none)',
        '',
    ].join('\n');
    writeFileSync(join(dest, `${name}.md`), md);
}
console.log(`${rows.length} files in ${dest}`);
