// SPDX-License-Identifier: LicenseRef-Proprietary

/** A file delivered to an application through the gateway. */
export interface DeliveredAttachment {
    /**
     * Stable delivery identifier shared by the event and terminal result.
     * @maxLength 36
     */
    readonly id: string;
    /** @maxLength 8192 */
    readonly filename: string;
    /** @maxLength 512 */
    readonly mimeType: string;
    /**
     * Size of the file, whether its bytes come as a binary WebSocket payload or from `download`.
     * @minimum 0
     * @maximum 1073741824
     */
    readonly byteLength: number;
    /** @maxLength 65536 */
    readonly description?: string;
    readonly asFile?: boolean;
    /** The server verified that the bounded ZIP contains a website entry page. */
    readonly website?: boolean;
    /**
     * Capability path on the gateway's HTTP origin that serves this file's bytes to a plain GET.
     *
     * @remarks
     * Resolve it against the gateway URL, with `wss:` read as `https:` and `ws:` as `http:`. The path
     * itself is the authorization, so it carries no other credential and must be kept private like
     * one. The response has `Content-Length`, answers byte `Range` requests and may be cached as
     * immutable, so a video can play from it while it streams. It serves the bytes while the agent
     * still reads the file, and the response ends early when that read fails. It expires; the saved
     * file stays available through the conversation's history. Present on every live delivery of a
     * file that the conversation saves or that goes to a client asking for metadata only, and absent
     * from the history and from an unsaved file whose bytes the client received over the WebSocket.
     * @pattern ^/v1/files/[A-Za-z0-9_-]{43}$
     */
    readonly download?: string;
}
