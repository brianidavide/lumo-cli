/**
 * U2L ("user to Lumo") request encryption, as in Proton's `@proton/lumo-api-client`
 * (`core/encryptionParams.ts`, `crypto/index.ts`, GPL-3.0):
 *  - a fresh AES-256-GCM key and a UUID request id per request;
 *  - each turn's content is AES-GCM encrypted with AD `lumo.request.<id>.turn`;
 *  - response chunks are decrypted with AD `lumo.response.<id>.chunk`;
 *  - the raw AES key is OpenPGP-encrypted to Lumo's published public key (`request_key`).
 * Ciphertext layout: base64(iv[12] || ciphertext || tag[16]).
 */
import { randomUUID, webcrypto } from 'node:crypto';

import * as openpgp from 'openpgp';

import { LUMO_PUBLIC_KEY } from './keys.js';

const subtle = webcrypto.subtle;
const IV_BYTES = 12;
const enc = new TextEncoder();
const dec = new TextDecoder();

let cachedPublicKey: Promise<openpgp.PublicKey> | undefined;

function lumoPublicKey(): Promise<openpgp.PublicKey> {
    cachedPublicKey ??= openpgp.readKey({ armoredKey: LUMO_PUBLIC_KEY });
    return cachedPublicKey;
}

export async function aesGcmEncrypt(key: webcrypto.CryptoKey, data: Uint8Array, ad?: string): Promise<string> {
    const iv = webcrypto.getRandomValues(new Uint8Array(IV_BYTES));
    const ct = new Uint8Array(
        await subtle.encrypt({ name: 'AES-GCM', iv, ...(ad !== undefined ? { additionalData: enc.encode(ad) } : {}) }, key, data)
    );
    const out = new Uint8Array(iv.length + ct.length);
    out.set(iv, 0);
    out.set(ct, iv.length);
    return Buffer.from(out).toString('base64');
}

export async function aesGcmDecrypt(key: webcrypto.CryptoKey, b64: string, ad?: string): Promise<Uint8Array> {
    const bytes = new Uint8Array(Buffer.from(b64, 'base64'));
    const iv = bytes.slice(0, IV_BYTES);
    const ct = bytes.slice(IV_BYTES);
    return new Uint8Array(
        await subtle.decrypt({ name: 'AES-GCM', iv, ...(ad !== undefined ? { additionalData: enc.encode(ad) } : {}) }, key, ct)
    );
}

export class RequestEncryption {
    private constructor(
        readonly key: webcrypto.CryptoKey,
        readonly requestId: string
    ) {}

    static async create(): Promise<RequestEncryption> {
        const key = await subtle.generateKey({ name: 'AES-GCM', length: 256 }, true, ['encrypt', 'decrypt']);
        return new RequestEncryption(key, randomUUID());
    }

    /** For tests: build from a known raw key and id. */
    static async fromRaw(raw: Uint8Array, requestId: string): Promise<RequestEncryption> {
        const key = await subtle.importKey('raw', raw, 'AES-GCM', true, ['encrypt', 'decrypt']);
        return new RequestEncryption(key, requestId);
    }

    get requestAd(): string {
        return `lumo.request.${this.requestId}.turn`;
    }

    get responseAd(): string {
        return `lumo.response.${this.requestId}.chunk`;
    }

    encryptTurnText(text: string): Promise<string> {
        return aesGcmEncrypt(this.key, enc.encode(text), this.requestAd);
    }

    encryptTurnBytes(data: Uint8Array): Promise<string> {
        return aesGcmEncrypt(this.key, data, this.requestAd);
    }

    async decryptChunk(b64: string): Promise<string> {
        return dec.decode(await aesGcmDecrypt(this.key, b64, this.responseAd));
    }

    async decryptChunkBytes(b64: string): Promise<Uint8Array> {
        return aesGcmDecrypt(this.key, b64, this.responseAd);
    }

    /** The AES key, OpenPGP-encrypted to Lumo's public key, base64 (binary message). */
    async encryptedRequestKey(): Promise<string> {
        const raw = new Uint8Array(await subtle.exportKey('raw', this.key));
        const message = await openpgp.createMessage({ binary: raw });
        const encrypted = await openpgp.encrypt({
            message,
            encryptionKeys: await lumoPublicKey(),
            format: 'binary',
        });
        return Buffer.from(encrypted as Uint8Array).toString('base64');
    }
}
