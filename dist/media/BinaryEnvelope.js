// SPDX-FileCopyrightText: 2026 Dacely <business@dacely.com>
// SPDX-License-Identifier: LicenseRef-Proprietary
import { BinaryEnvelopeEncoder } from './BinaryEnvelopeEncoder.js';
import { BinaryUploadHeader } from './BinaryUploadHeader.js';
import { BinaryEnvelopeDecoder } from './BinaryEnvelopeDecoder.js';
import { ArtifactSnapshotIdentity } from '../artifacts/ArtifactSnapshotIdentity.js';
import { BinaryEncoding } from './interface/BinaryEncoding.js';
import { GatewayVersion } from '../gateway/GatewayVersion.js';
/** NXBF envelopes replace inline media and PCM strings with raw, contiguous bytes. */
export class BinaryEnvelope {
    /** Parses a JSON-facing message and projects admitted byte carriers into an NXBF frame. */
    static encode(text) {
        const raw = JSON.parse(text);
        return BinaryEnvelope.encodeValue(raw);
    }
    /** Extracts carriers before JSON serialization, so large files never create giant JSON frames. */
    static encodeValue(raw) {
        return BinaryEnvelopeEncoder.encode(raw);
    }
    /** Encodes one disk upload chunk without converting its bytes to a string. */
    static encodeUploadChunk(requestId, uploadId, offset, bytes) {
        const header = BinaryUploadHeader.encode(requestId, uploadId, offset, bytes.byteLength);
        return this.#raw(header, bytes);
    }
    /** Encodes selected snapshot bytes without base64 or an unbounded JSON carrier. */
    static encodeArtifactSnapshot(requestId, source, bytes) {
        if (requestId.length < 1 ||
            requestId.length > 128 ||
            source.sessionId.length < 1 ||
            source.sessionId.length > 1024 ||
            source.filename.length < 1 ||
            source.filename.length > 8192 ||
            source.mimeType.length < 1 ||
            source.mimeType.length > 512 ||
            bytes.byteLength < 1 ||
            bytes.byteLength > ArtifactSnapshotIdentity.maximumBytes) {
            throw new RangeError('Invalid captured artifact bytes or metadata');
        }
        const header = new TextEncoder().encode(JSON.stringify({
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
        }));
        return this.#raw(header, bytes);
    }
    static #raw(header, bytes) {
        const frame = new Uint8Array(8 + header.byteLength + bytes.byteLength);
        const view = new DataView(frame.buffer);
        view.setUint32(0, 0x4e584246);
        view.setUint32(4, header.byteLength);
        frame.set(header, 8);
        frame.set(bytes, 8 + header.byteLength);
        return frame;
    }
    /** Restores an admitted frame; optional allocation credit remains owned by its request. */
    static decode(buffer, maxBytes, maxJsonBytes = Math.ceil(maxBytes / 3) * 4, admission) {
        return BinaryEnvelopeDecoder.decode(buffer, maxBytes, maxJsonBytes, admission);
    }
}
