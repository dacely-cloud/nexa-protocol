// SPDX-License-Identifier: LicenseRef-Proprietary

import { RobloxPreviewLimits } from './RobloxPreviewTypes.js';

const version = 'version 2.00';
const headerSize = 12;
const faceSize = 12;

/**
 * Admit a standalone FileMesh 2.00 for an offline asset ID. This is the unskinned
 * binary layout with eight floats, packed tangent and optional RGBA per vertex.
 * Require an exact payload, finite components and zero-based triangle indices.
 * The caller may pass a view into a larger frame. Do not retain or copy it.
 */
export function isRobloxLocalMesh(bytes: Uint8Array): boolean {
    if (bytes.byteLength < 26 || bytes.byteLength > RobloxPreviewLimits.maximumBytes) {
        return false;
    }
    for (let i: number = 0; i < version.length; i++) {
        if (bytes[i] !== version.charCodeAt(i)) {
            return false;
        }
    }
    const end: number = version.length + (bytes[version.length] === 13 ? 1 : 0);
    const data: DataView = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    const header: number = end + 1;
    const stride: number = data.getUint8(header + 2);
    const vertices: number = data.getUint32(header + 4, true);
    const faces: number = data.getUint32(header + 8, true);
    const firstVertex: number = header + headerSize;
    const firstFace: number = firstVertex + stride * vertices;
    if (
        bytes[end] !== 10 ||
        data.getUint16(header, true) !== headerSize ||
        (stride !== 36 && stride !== 40) ||
        data.getUint8(header + 3) !== faceSize ||
        vertices < 3 ||
        faces === 0 ||
        firstFace + faces * faceSize !== data.byteLength
    ) {
        return false;
    }
    for (let offset: number = firstVertex; offset < firstFace; offset += stride) {
        for (let field: number = 0; field < 32; field += 4) {
            if (!Number.isFinite(data.getFloat32(offset + field, true))) {
                return false;
            }
        }
    }
    for (let offset: number = firstFace; offset < data.byteLength; offset += 4) {
        if (data.getUint32(offset, true) >= vertices) {
            return false;
        }
    }
    return true;
}
