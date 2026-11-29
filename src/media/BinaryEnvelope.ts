// SPDX-FileCopyrightText: 2026 Dacely <business@dacely.com>
// SPDX-License-Identifier: LicenseRef-Proprietary

import { BinaryEnvelopeEncoder } from './BinaryEnvelopeEncoder.js';
import type { BinaryJsonValue as JsonValue } from './interface/BinaryJsonValue.js';
import { BinaryUploadHeader } from './BinaryUploadHeader.js';
import { BinaryEnvelopeDecoder } from './BinaryEnvelopeDecoder.js';
import type { BinaryDecodeAdmission } from './interface/BinaryDecodeAdmission.js';
import type { ArtifactSnapshotSource } from '../artifacts/ArtifactShareTypes.js';
import { ArtifactSnapshotIdentity } from '../artifacts/ArtifactSnapshotIdentity.js';
import { BinaryEncoding } from './interface/BinaryEncoding.js';
import { GatewayVersion } from '../gateway/GatewayVersion.js';

/** NXBF envelopes replace inline media and PCM strings with raw, contiguous bytes. */
export class BinaryEnvelope {
    /** Parses a JSON-facing message and projects admitted byte carriers into an NXBF frame. */
    public static encode(text: string): Uint8Array<ArrayBuffer> | null {
        const raw: unknown = JSON.parse(text);
        return BinaryEnvelope.encodeValue(raw);
    }

    /** Extracts carriers before JSON serialization, so large files never create giant JSON frames. */
    public static encodeValue(raw: unknown): Uint8Array<ArrayBuffer> | null {
        return BinaryEnvelopeEncoder.encode(raw);
    }

    /** Encodes one disk upload chunk without converting its bytes to a string. */
    public static encodeUploadChunk(
        requestId: string,
        uploadId: string,
        offset: string,
        bytes: Uint8Array,
    ): Uint8Array<ArrayBuffer> {
        const header: Uint8Array<ArrayBuffer> = BinaryUploadHeader.encode(
            requestId,
            uploadId,
            offset,
            bytes.byteLength,
        );
        return this.#raw(header, bytes);
    }

    /** Encodes selected snapshot bytes without base64 or an unbounded JSON carrier. */
    public static encodeArtifactSnapshot(
        requestId: string,
        source: ArtifactSnapshotSource,
        bytes: Uint8Array,
    ): Uint8Array<ArrayBuffer> {
        if (
            requestId.length < 1 ||
            requestId.length > 128 ||
            source.sessionId.length < 1 ||
            source.sessionId.length > 1024 ||
            source.filename.length < 1 ||
            source.filename.length > 8192 ||
            source.mimeType.length < 1 ||
            source.mimeType.length > 512 ||
            bytes.byteLength < 1 ||
            bytes.byteLength > ArtifactSnapshotIdentity.maximumBytes
        ) {
            throw new RangeError('Invalid captured artifact bytes or metadata');
        }
        const header: Uint8Array<ArrayBuffer> = new TextEncoder().encode(
            JSON.stringify({
                json: {
                    v: GatewayVersion.Current,
                    id: requestId,
                    method: 'artifacts.share.publishSnapshot',
                    params: {
                        sessionId: source.sessionId,
                        filename: source.filename,
                        mimeType: source.mimeType,
                        data: null,
                    },
                },
                parts: [
                    {
                        path: ['params', 'data'],
                        length: bytes.byteLength,
                        encoding: BinaryEncoding.Bytes,
                    },
                ],
            }),
        );
        return this.#raw(header, bytes);
    }

    static #raw(header: Uint8Array, bytes: Uint8Array): Uint8Array<ArrayBuffer> {
        const frame: Uint8Array<ArrayBuffer> = new Uint8Array(
            8 + header.byteLength + bytes.byteLength,
        );
        const view: DataView = new DataView(frame.buffer);
        view.setUint32(0, 0x4e584246);
        view.setUint32(4, header.byteLength);
        frame.set(header, 8);
        frame.set(bytes, 8 + header.byteLength);
        return frame;
    }

    /** Restores an admitted frame; optional allocation credit remains owned by its request. */
    public static decode(
        buffer: ArrayBuffer | Uint8Array,
        maxBytes: number,
        maxJsonBytes: number = Math.ceil(maxBytes / 3) * 4,
        admission?: BinaryDecodeAdmission,
    ): JsonValue {
        return BinaryEnvelopeDecoder.decode(buffer, maxBytes, maxJsonBytes, admission);
    }
}
