import type { DataUploadHead } from './ConversationUploadRequests.js';
/**
 * The body of an upload request.
 *
 * @remarks
 * Four bytes with the length of the head (big endian), the head as UTF-8 JSON, then the file's raw
 * bytes from the head's offset to the end of the body. An empty file has a head and no bytes. The
 * body needs no own header, so a browser sends it without asking the gateway first.
 */
export declare class DataUploadFrame {
    /** The bytes in front of the head. */
    static readonly prefixBytes: number;
    /**
     * The beginning of a body, to be followed by the file's bytes.
     *
     * @throws {RangeError} When the head is larger than a request may have.
     */
    static begin(head: DataUploadHead): Uint8Array<ArrayBuffer>;
    /**
     * The length of the head that follows a prefix.
     *
     * @returns Undefined when the prefix is incomplete or names no head a request may have.
     */
    static headLength(prefix: Uint8Array): number | undefined;
    /**
     * Reads a head.
     *
     * @returns Undefined when the bytes are not one: they come from outside, so text that is not
     * UTF-8 or not JSON is an ordinary refusal and not a fault.
     */
    static head(bytes: Uint8Array): DataUploadHead | undefined;
}
