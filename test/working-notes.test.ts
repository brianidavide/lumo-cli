import { afterEach, describe, expect, it } from 'vitest';

import { workingNotes } from '../src/agent/agent.js';
import { reasoningEffort } from '../src/lumo/body.js';
import type { Turn } from '../src/lumo/types.js';

describe('working notes', () => {
    it('puts each step\'s reasoning back into its message, whole for recent steps and only the end for old ones', () => {
        const old = `${'a'.repeat(1000)}FINE-VECCHIA`;
        const turns: Turn[] = [
            { role: 'user', content: 'fai' },
            { role: 'assistant', content: '', reasoning: old },
            ...Array.from({ length: 6 }, (_, i): Turn => ({ role: 'assistant', content: `passo ${i}`, reasoning: `piano ${i}` })),
            { role: 'tool_result', content: 'ok' },
        ];
        const out = workingNotes(turns, 'plain');
        expect(out[2]!.content).toBe('[my working notes]\npiano 0\n[/my working notes]\n\npasso 0');
        expect(out[1]!.content.length).toBeLessThan(700);
        expect(out[1]!.content).toContain('FINE-VECCHIA');
        expect(out[0]).toBe(turns[0]);
        expect(turns[2]!.content).toBe('passo 0'); // the stored turns are not changed
        expect(workingNotes([{ role: 'assistant', content: 'x', reasoning: 'r' }], 'think')[0]!.content).toBe('<think>\nr\n</think>\n\nx');
    });
});

describe('reasoning effort', () => {
    afterEach(() => {
        delete process.env.LUMO_CLI_EFFORT;
    });
    it('is max unless chosen', () => {
        expect(reasoningEffort()).toBe('max');
        expect(reasoningEffort('high')).toBe('high');
        process.env.LUMO_CLI_EFFORT = 'medium';
        expect(reasoningEffort()).toBe('medium');
        expect(reasoningEffort('high')).toBe('high');
        process.env.LUMO_CLI_EFFORT = 'nonsense';
        expect(reasoningEffort()).toBe('max');
    });
});
