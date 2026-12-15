import { describe, expect, it } from 'vitest';

import { LineSplitter, StreamParser } from '../src/lumo/stream.js';

describe('StreamParser', () => {
    it('parses OpenAI deltas, reasoning, tool calls, usage and comments', () => {
        const p = new StreamParser();
        const ev = [
            ': queued',
            'data: {"model":"lumo-max-2","choices":[{"delta":{"content":"QUJD","encrypted":true}}]}',
            'data: {"choices":[{"delta":{"reasoning_content":"hmm"}}]}',
            'data: {"choices":[{"delta":{"tool_calls":[{"index":0,"id":"c1","function":{"name":"read_file","arguments":"{\\"file_"}}]}}]}',
            'data: {"choices":[{"delta":{"tool_calls":[{"index":0,"function":{"arguments":"path\\":\\"a\\"}"}}]},"finish_reason":"tool_calls"}]}',
            'data: {"usage":{"prompt_tokens":10,"completion_tokens":2,"remaining_limits":{"max":9}}}',
            'data: [DONE]',
        ].flatMap((l) => p.parseLine(l));
        expect(ev.map((e) => e.kind)).toEqual([
            'queued',
            'model',
            'text',
            'reasoning',
            'tool_call_delta',
            'tool_call_delta',
            'tool_calls_finish',
            'finish',
            'usage',
            'done',
        ]);
        expect(ev[2]).toMatchObject({ kind: 'text', content: 'QUJD', encrypted: true });
    });

    it('parses Lumo server tool and image chunks', () => {
        const p = new StreamParser();
        const ev = [
            'data: {"object":"chat.tool_call","tool_call":{"id":"s1","name":"web_search","arguments":"xx","encrypted":true}}',
            'data: {"object":"chat.tool_result","tool_result":{"call_id":"s1","content":"yy","encrypted":true}}',
            'data: {"object":"lumo.image_data","image":{"id":"i1","data":"zz","seed":3,"encrypted":true}}',
            'data: {"object":"lumo.max_wait"}',
        ].flatMap((l) => p.parseLine(l));
        expect(ev).toEqual([
            { kind: 'server_tool_call', id: 's1', name: 'web_search', arguments: 'xx', encrypted: true },
            { kind: 'server_tool_result', id: 's1', content: 'yy', encrypted: true },
            { kind: 'image', id: 'i1', data: 'zz', seed: 3, encrypted: true },
        ]);
    });

    it('maps stream errors', () => {
        const p = new StreamParser();
        expect(p.parseLine('data: {"type":"rejected"}')[0]).toMatchObject({ kind: 'error', code: 'rejected' });
        expect(p.parseLine('data: {"error":{"code":"context_length_exceeded","message":"too long"}}')[0]).toMatchObject({
            kind: 'error',
            code: 'context_length_exceeded',
        });
    });
});

describe('LineSplitter', () => {
    it('reassembles lines across chunk boundaries, including multibyte characters', () => {
        const s = new LineSplitter();
        const bytes = new TextEncoder().encode('data: è\r\ndata: ok\npartial');
        const lines = [...s.push(bytes.slice(0, 7)), ...s.push(bytes.slice(7)), ...s.flush()];
        expect(lines).toEqual(['data: è', 'data: ok', 'partial']);
    });
});
