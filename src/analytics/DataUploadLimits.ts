// SPDX-FileCopyrightText: 2026 Dacely <business@dacely.com>
// SPDX-License-Identifier: LicenseRef-Proprietary

/** The limits and the address of upload requests, which clients and gateways share. */
export const DATA_UPLOAD = {
    /** The gateway path every upload request is sent to with POST. */
    path: '/v1/uploads',
    /** The most bytes the head of a request may have. */
    headBytes: 16 * 1024,
    /** The most file bytes one request may carry. */
    partBytes: 16 * 1024 * 1024,
    /** The requests of one file a client sends at the same time. */
    parallelParts: 4,
    /** The most uploaded files one message may name, and the most attachment blocks it may have. */
    messageFiles: 1000,
} as const;
