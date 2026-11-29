// SPDX-FileCopyrightText: 2026 Dacely <business@dacely.com>
// SPDX-License-Identifier: LicenseRef-Proprietary
/** A private owner locator for one exact reconstructed artifact revision. */
export class ArtifactSnapshotIdentity {
    /** Existing captured website byte budget. Archived originals retain their separate limit. */
    static maximumBytes = 10 * 1024 * 1024;
    /** Canonical basename safe for metadata and HTTP disposition. */
    static filename(input) {
        const basename = input.split(/[\\/]/u).at(-1) ?? '';
        const clean = Array.from(basename.toWellFormed())
            .filter((character) => !/[\p{Cc}\p{Cf}]/u.test(character))
            .join('')
            .trim();
        return clean === '' || clean === '.' || clean === '..' ? 'artifact' : clean;
    }
    /** Canonical media type without active parameters or invalid header characters. */
    static mimeType(input) {
        const type = (input.split(';', 1)[0] ?? '').trim().toLowerCase();
        return /^[a-z0-9][a-z0-9!#$&^_.+-]{0,126}\/[a-z0-9][a-z0-9!#$&^_.+-]{0,126}$/u.test(type)
            ? type
            : 'application/octet-stream';
    }
    /** v8 IDs are reserved for deterministic snapshots. Delivered attachment IDs use v4. */
    static isSnapshot(id) {
        return /^[a-f0-9]{8}-[a-f0-9]{4}-8[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/u.test(id);
    }
    /** Re-derives identity from bytes so no caller can choose the target or replace an old revision. */
    static async target(source, bytes) {
        if (bytes.byteLength === 0 || bytes.byteLength > this.maximumBytes) {
            throw new RangeError('Captured artifact exceeds its supported size');
        }
        const input = bytes.buffer instanceof ArrayBuffer
            ? new Uint8Array(bytes.buffer, bytes.byteOffset, bytes.byteLength)
            : Uint8Array.from(bytes);
        const digest = this.#hex(new Uint8Array(await crypto.subtle.digest('SHA-256', input)));
        const identity = new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(JSON.stringify([
            'nexa/artifact-snapshot/1',
            source.sessionId,
            this.filename(source.filename),
            this.mimeType(source.mimeType),
            digest,
        ]))));
        const hex = this.#hex(identity.subarray(0, 16));
        const variant = ((Number.parseInt(hex[16] ?? '0', 16) & 3) | 8).toString(16);
        return {
            sessionId: source.sessionId,
            attachmentId: `${hex.slice(0, 8)}-${hex.slice(8, 12)}-8${hex.slice(13, 16)}-${variant}${hex.slice(17, 20)}-${hex.slice(20, 32)}`,
        };
    }
    static #hex(bytes) {
        return Array.from(bytes, (byte) => byte.toString(16).padStart(2, '0')).join('');
    }
    constructor() { }
}
