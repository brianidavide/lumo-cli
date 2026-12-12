import * as openpgp from 'openpgp';
import { describe, expect, it } from 'vitest';

import { aesGcmDecrypt, RequestEncryption } from '../src/lumo/crypto.js';
import { LUMO_PUBLIC_KEY } from '../src/lumo/keys.js';

describe('U2L request encryption', () => {
    it('round-trips a turn with the request AD and rejects the wrong AD', async () => {
        const enc = await RequestEncryption.create();
        const ct = await enc.encryptTurnText('ciao Lumo');
        const plain = new TextDecoder().decode(await aesGcmDecrypt(enc.key, ct, enc.requestAd));
        expect(plain).toBe('ciao Lumo');
        await expect(aesGcmDecrypt(enc.key, ct, enc.responseAd)).rejects.toThrow();
    });

    it('lays ciphertext out as iv(12) || ciphertext || tag(16)', async () => {
        const enc = await RequestEncryption.create();
        const ct = Buffer.from(await enc.encryptTurnText('abc'), 'base64');
        expect(ct.length).toBe(12 + 3 + 16);
    });

    it('uses the AD strings of Proton\'s client', async () => {
        const enc = await RequestEncryption.fromRaw(new Uint8Array(32), 'req-1');
        expect(enc.requestAd).toBe('lumo.request.req-1.turn');
        expect(enc.responseAd).toBe('lumo.response.req-1.chunk');
    });

    it('encrypts the request key to Lumo\'s encryption subkey', async () => {
        const enc = await RequestEncryption.create();
        const b64 = await enc.encryptedRequestKey();
        const message = await openpgp.readMessage({ binaryMessage: new Uint8Array(Buffer.from(b64, 'base64')) });
        const ids = message.getEncryptionKeyIDs().map((k) => k.toHex().toUpperCase());
        const key = await openpgp.readKey({ armoredKey: LUMO_PUBLIC_KEY });
        expect(key.getFingerprint().toUpperCase()).toBe('F032A1169DDFF8EDA728E59A9A74C3EF61514A2A');
        // Subkey DA656791F790D0A297C79CCEE7DF128A8FC5DE04 → key id is its last 16 hex digits.
        expect(ids).toContain('E7DF128A8FC5DE04');
    });
});
