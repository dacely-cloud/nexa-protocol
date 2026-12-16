// SPDX-License-Identifier: LicenseRef-Proprietary

import { RobloxPreviewLimits } from './RobloxPreviewTypes.js';

const Chunk = {
    Riff: 0x52494646,
    Wave: 0x57415645,
    Format: 0x666d7420,
    Samples: 0x64617461,
} as const;

/**
 * Check an uncompressed workspace sound before sending or automatically staging it for Play.
 * Walk bounded RIFF chunks in place, including odd-byte padding and optional encoder metadata.
 * Require a single PCM stream with whole frames and consistent byte rates.
 */
export function isRobloxPcmWave(bytes: Uint8Array): boolean {
    if (bytes.byteLength < 44 || bytes.byteLength > RobloxPreviewLimits.maximumBytes) {
        return false;
    }
    const data: DataView = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    if (
        data.getUint32(0) !== Chunk.Riff ||
        data.getUint32(4, true) !== data.byteLength - 8 ||
        data.getUint32(8) !== Chunk.Wave
    ) {
        return false;
    }
    let offset: number = 12;
    let frame: number = 0;
    let samples: boolean = false;
    for (let index: number = 0; index < 256 && offset + 8 <= data.byteLength; index++) {
        const kind: number = data.getUint32(offset);
        const size: number = data.getUint32(offset + 4, true);
        offset += 8;
        const next: number = offset + size + (size % 2);
        if (next > data.byteLength) {
            return false;
        }
        if (kind === Chunk.Format) {
            if (frame || size < 16 || data.getUint16(offset, true) !== 1) {
                return false;
            }
            const channels: number = data.getUint16(offset + 2, true);
            const rate: number = data.getUint32(offset + 4, true);
            const bits: number = data.getUint16(offset + 14, true);
            frame = data.getUint16(offset + 12, true);
            if (
                (channels !== 1 && channels !== 2) ||
                rate < 8000 ||
                rate > 96000 ||
                ![8, 16, 24, 32].includes(bits) ||
                frame !== (channels * bits) / 8 ||
                data.getUint32(offset + 8, true) !== rate * frame
            ) {
                return false;
            }
        } else if (kind === Chunk.Samples) {
            if (!frame || samples || !size || size % frame !== 0) {
                return false;
            }
            samples = true;
        }
        offset = next;
    }
    return samples && offset === data.byteLength;
}
