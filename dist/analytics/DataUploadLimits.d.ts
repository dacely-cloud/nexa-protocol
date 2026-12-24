/** The limits and the address of upload requests, which clients and gateways share. */
export declare const DATA_UPLOAD: {
    /** The gateway path every upload request is sent to with POST. */
    readonly path: '/v1/uploads';
    /** The most bytes the head of a request may have. */
    readonly headBytes: number;
    /** The most file bytes one request may carry. */
    readonly partBytes: number;
    /** The requests of one file a client sends at the same time. */
    readonly parallelParts: 4;
    /** The most uploaded files one message may name, and the most attachment blocks it may have. */
    readonly messageFiles: 1000;
};
