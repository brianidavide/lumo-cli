import { mkdtemp, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import { afterEach, beforeEach, describe, expect, it } from 'vitest';

import { Agent, type AgentEvent } from '../src/agent/agent.js';
import { readFileTool } from '../src/agent/tools/files.js';
import { LumoApi } from '../src/auth/api.js';
import { saveSession } from '../src/auth/session.js';
import { installMockLumo, sse, tempConfigHome } from './helpers/mock-lumo.js';

let cwd: string;
let mock: ReturnType<typeof installMockLumo> | undefined;
const PNG = Buffer.from('89504e470d0a1a0a0000000d49484452000000010000000108020000009077053e0000000c4944415408d763f8cfc000000301010018dd8db00000000049454e44ae426082', 'hex');
const call = (id: string, name: string, args: object) =>
    sse([{ choices: [{ delta: { tool_calls: [{ index: 0, id, type: 'function', function: { name, arguments: JSON.stringify(args) } }] } }] }]);
const say = (t: string) => sse([{ choices: [{ delta: { content: t } }] }]);
const chats = () => mock!.requests.filter((r) => r.url.endsWith('/chat/completions'));
const hasImage = (msg: any) => Array.isArray(msg.content) && msg.content.some((p: any) => p.type === 'image_url');

beforeEach(async () => {
    await tempConfigHome();
    cwd = await mkdtemp(join(tmpdir(), 'lumo-img-'));
    await writeFile(join(cwd, 'shot.png'), PNG);
    await saveSession({ uid: 'u', accessToken: 'at', refreshToken: 'rt', expiresAt: new Date(Date.now() + 3600_000).toISOString(), createdAt: new Date().toISOString() });
});
afterEach(() => {
    mock?.restore();
    mock = undefined;
});

const agent = async (model: 'lumo-max' | 'lumo-lite') =>
    new Agent({ api: await LumoApi.fromStoredSession(), cwd, model, reasoning: false, mode: 'yolo', webSearch: false, images: false, clientType: 'frontend' });

describe('images from tools', () => {
    it('read_file returns an image for image files', async () => {
        const r = await readFileTool.run({ file_path: 'shot.png' }, { cwd });
        expect(r.content).toContain('attached for you to look at');
        expect(r.images).toEqual([{ data: PNG.toString('base64'), mimeType: 'image/png' }]);
    });

    it('sends tool images in a user turn after the results; with lumo-max that step goes to lumo-lite', async () => {
        mock = installMockLumo([call('c1', 'read_file', { file_path: 'shot.png' }), say('verde'), say('ok')]);
        const events: AgentEvent[] = [];
        const a = await agent('lumo-max');
        await a.run('guarda shot.png', (e) => events.push(e));
        const [first, second] = chats();
        expect(first!.body.model).toBe('lumo-max');
        expect(second!.body.model).toBe('lumo-lite');
        const msgs = second!.body.messages as any[];
        const imgIdx = msgs.findIndex(hasImage);
        expect(msgs[imgIdx].role).toBe('user');
        expect(msgs[imgIdx - 1].role).toBe('tool');
        expect(events.some((e) => e.type === 'notice' && e.message.includes('cannot see images'))).toBe(true);
        // Not offered as a prompt to rewind to.
        expect(a.userPrompts().map((p) => p.text)).toEqual(['guarda shot.png']);

        // The next prompt goes back to lumo-max, with a placeholder instead of the bytes.
        await a.run('e adesso?', () => {});
        const third = chats()[2]!;
        expect(third.body.model).toBe('lumo-max');
        expect((third.body.messages as any[]).some(hasImage)).toBe(false);
    });

    it('lumo-lite keeps its model and the image bytes', async () => {
        mock = installMockLumo([call('c1', 'read_file', { file_path: 'shot.png' }), say('verde')]);
        await (await agent('lumo-lite')).run('guarda', () => {});
        const second = chats()[1]!;
        expect(second.body.model).toBe('lumo-lite');
        expect((second.body.messages as any[]).some(hasImage)).toBe(true);
    });
});
