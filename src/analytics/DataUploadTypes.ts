// SPDX-FileCopyrightText: 2026 Dacely <business@dacely.com>
// SPDX-License-Identifier: LicenseRef-Proprietary

/** A disk-backed upload; byte counts use decimal strings on the wire. */
export interface DataUpload {
    readonly id: string;
    readonly filename: string;
    readonly byteLength: string;
}

/**
 * Direct HTTP transfer of one upload's bytes, authorized by a short-lived capability.
 *
 * @remarks
 * A part is the request `POST <gateway origin><path>/<offset>?c=<capability>` whose raw body holds
 * the bytes starting at `offset`. It needs no other header, so a browser sends it without a CORS
 * preflight. Parts may run in parallel; each answers with a `DataUploadPartReceipt` holding the
 * contiguous prefix the target has durably written, and the published file when that part completed
 * the upload. A part may be repeated: it writes the same
 * positions again. An expired capability is answered with status 401; starting the upload again
 * with the same request ID returns a fresh one.
 *
 * With `direct`, the client may send a part to the file store itself. It adds
 * `&step=address&length=<bytes>&sha256=<hex>` to the same request, with an empty body, and gets a
 * `DataUploadPartAddress`. It sends the bytes there with `PUT` and exactly the given headers, and
 * then asks for the part with `&step=stored` in place of `&step=address`, which answers like a part
 * that was sent here. Every part but the last then holds exactly `partBytes`.
 */
export interface DataUploadTransfer {
    /** Gateway path of the upload's part endpoint, without its offset segment. */
    readonly path: string;
    /** Opaque credential bound to this upload, its account and its byte count. */
    readonly capability: string;
    /** Largest part body the gateway accepts, as a decimal byte count. */
    readonly partBytes: string;
    /** Parts a client may send at the same time. */
    readonly parallelParts: number;
    /** When the capability stops being accepted, in decimal milliseconds since the Unix epoch. */
    readonly expiresAtMs: string;
    /** Present when parts may go straight to the file store. */
    readonly direct?: boolean;
}

/** Where a client sends one part of an upload without the gateway. */
export interface DataUploadPartAddress {
    /**
     * The signed address. It is the whole authorization for this one part.
     * @maxLength 4096
     */
    readonly url: string;
    /** Sent exactly like this; the signature covers them. */
    readonly headers: Readonly<Record<string, string>>;
    /** When the address stops working, in milliseconds since 1970. */
    readonly expiresAt: number;
}

/** A complete source file the agent can process directly in its workspace. */
export interface DataFile extends DataUpload {
    readonly path: string;
}
