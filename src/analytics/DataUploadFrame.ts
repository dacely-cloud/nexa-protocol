// SPDX-FileCopyrightText: 2026 Dacely <business@dacely.com>
// SPDX-License-Identifier: LicenseRef-Proprietary

import { dataUploadHead } from '../schema/Validators.js';
import type { DataUploadHead } from './ConversationUploadRequests.js';
import { DATA_UPLOAD } from './DataUploadLimits.js';

/**
 * The body of an upload request.
 *
 * @remarks
 * Four bytes with the length of the head (big endian), the head as UTF-8 JSON, then the file's raw
 * bytes from the head's offset to the end of the body. An empty file has a head and no bytes. The
 * body needs no own header, so a browser sends it without asking the gateway first.
 */
export class DataUploadFrame {
    /** The bytes in front of the head. */
    public static readonly prefixBytes: number = 4;

    /**
     * The beginning of a body, to be followed by the file's bytes.
     *
     * @throws {RangeError} When the head is larger than a request may have.
     */
    public static begin(head: DataUploadHead): Uint8Array<ArrayBuffer> {
        const text: Uint8Array = new TextEncoder().encode(JSON.stringify(head));
        if (text.byteLength > DATA_UPLOAD.headBytes) {
            throw new RangeError('The upload names more than one request can hold');
        }
        const { prefixBytes }: typeof DataUploadFrame = DataUploadFrame;
        const frame: Uint8Array<ArrayBuffer> = new Uint8Array(prefixBytes + text.byteLength);
        new DataView(frame.buffer).setUint32(0, text.byteLength);
        frame.set(text, prefixBytes);
        return frame;
    }

    /**
     * The length of the head that follows a prefix.
     *
     * @returns Undefined when the prefix is incomplete or names no head a request may have.
     */
    public static headLength(prefix: Uint8Array): number | undefined {
        if (prefix.byteLength < DataUploadFrame.prefixBytes) {
            return undefined;
        }
        const length: number = new DataView(prefix.buffer, prefix.byteOffset).getUint32(0);
        return length >= 1 && length <= DATA_UPLOAD.headBytes ? length : undefined;
    }

    /**
     * Reads a head.
     *
     * @returns Undefined when the bytes are not one: they come from outside, so text that is not
     * UTF-8 or not JSON is an ordinary refusal and not a fault.
     */
    public static head(bytes: Uint8Array): DataUploadHead | undefined {
        let value: unknown;
        try {
            value = JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(bytes));
        } catch {
            return undefined;
        }
        return dataUploadHead(value) ? value : undefined;
    }
}
