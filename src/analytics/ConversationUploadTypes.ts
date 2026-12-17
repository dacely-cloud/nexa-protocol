// SPDX-FileCopyrightText: 2026 Dacely <business@dacely.com>
// SPDX-License-Identifier: LicenseRef-Proprietary

import type { DataUploadContext } from './DataUploadTargetTypes.js';
import type { DataUpload, DataUploadTransfer } from './DataUploadTypes.js';

/** Observation state controls recovery; a completed or uncertain original never restarts receiving bytes. */
export const ConversationDataUploadState = {
    Receiving: 'receiving',
    Publishing: 'publishing',
    Complete: 'complete',
    Canceled: 'canceled',
    Unconfirmed: 'unconfirmed',
} as const;

/** No absence/error is interpreted as an empty new upload. */
export type ConversationDataUploadState =
    (typeof ConversationDataUploadState)[keyof typeof ConversationDataUploadState];

/** Upload byte admission always returns its exact conversation placement comparison. */
export interface ConversationDataUpload extends DataUpload {
    readonly context: DataUploadContext;
    readonly offset: string;
    readonly state: ConversationDataUploadState;
    /** Present while bytes are still accepted and the gateway serves direct HTTP parts. */
    readonly transfer?: DataUploadTransfer;
}

/** Completed files remain opaque source references, with a display path only after verified delivery. */
export interface ConversationDataFile extends ConversationDataUpload {
    readonly state: typeof ConversationDataUploadState.Complete;
    readonly path: string;
    readonly sha256: string | null;
}

/**
 * Answer to one direct HTTP part: the durable offset, and the published file once that part
 * completed the upload.
 *
 * @remarks
 * `offset` is the contiguous prefix durable on the target, which can be below the end of the part
 * when an earlier part is still missing. When `file` is present the upload is published and the
 * client does not call `data.upload.finish`; when the last byte is durable but `file` is absent,
 * the client calls finish, which reports the outcome.
 */
export interface DataUploadPartReceipt {
    readonly id: string;
    readonly offset: string;
    readonly file?: ConversationDataFile;
}
