// SPDX-FileCopyrightText: 2026 Dacely <business@dacely.com>
// SPDX-License-Identifier: LicenseRef-Proprietary

import type { ArtifactShareTarget, ArtifactSnapshotSource } from './ArtifactShareTypes.js';

/** A private owner locator for one exact reconstructed artifact revision. */
export class ArtifactSnapshotIdentity {
    /** Existing captured website byte budget. Archived originals retain their separate limit. */
    public static readonly maximumBytes: number = 10 * 1024 * 1024;

    /** Canonical basename safe for metadata and HTTP disposition. */
    public static filename(input: string): string {
        const basename: string = input.split(/[\\/]/u).at(-1) ?? '';
        const clean: string = Array.from(basename.toWellFormed())
            .filter((character: string): boolean => !/[\p{Cc}\p{Cf}]/u.test(character))
            .join('')
            .trim();
        return clean === '' || clean === '.' || clean === '..' ? 'artifact' : clean;
    }

    /** Canonical media type without active parameters or invalid header characters. */
    public static mimeType(input: string): string {
        const type: string = (input.split(';', 1)[0] ?? '').trim().toLowerCase();
        return /^[a-z0-9][a-z0-9!#$&^_.+-]{0,126}\/[a-z0-9][a-z0-9!#$&^_.+-]{0,126}$/u.test(type)
            ? type
            : 'application/octet-stream';
    }

    /** v8 IDs are reserved for deterministic snapshots. Delivered attachment IDs use v4. */
    public static isSnapshot(id: string): boolean {
        return /^[a-f0-9]{8}-[a-f0-9]{4}-8[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/u.test(id);
    }

    /** Re-derives identity from bytes so no caller can choose the target or replace an old revision. */
    public static async target(
        source: ArtifactSnapshotSource,
        bytes: Uint8Array,
    ): Promise<ArtifactShareTarget> {
        if (bytes.byteLength === 0 || bytes.byteLength > this.maximumBytes) {
            throw new RangeError('Captured artifact exceeds its supported size');
        }
        const input: Uint8Array<ArrayBuffer> =
            bytes.buffer instanceof ArrayBuffer
                ? new Uint8Array(bytes.buffer, bytes.byteOffset, bytes.byteLength)
                : Uint8Array.from(bytes);
        const digest: string = this.#hex(
            new Uint8Array(await crypto.subtle.digest('SHA-256', input)),
        );
        const identity: Uint8Array = new Uint8Array(
            await crypto.subtle.digest(
                'SHA-256',
                new TextEncoder().encode(
                    JSON.stringify([
                        'nexa/artifact-snapshot/1',
                        source.sessionId,
                        this.filename(source.filename),
                        this.mimeType(source.mimeType),
                        digest,
                    ]),
                ),
            ),
        );
        const hex: string = this.#hex(identity.subarray(0, 16));
        const variant: string = ((Number.parseInt(hex[16] ?? '0', 16) & 3) | 8).toString(16);
        return {
            sessionId: source.sessionId,
            attachmentId: `${hex.slice(0, 8)}-${hex.slice(8, 12)}-8${hex.slice(13, 16)}-${variant}${hex.slice(17, 20)}-${hex.slice(20, 32)}`,
        };
    }

    static #hex(bytes: Uint8Array): string {
        return Array.from(bytes, (byte: number): string => byte.toString(16).padStart(2, '0')).join(
            '',
        );
    }

    private constructor() {}
}
