import type { DataUploadContext } from './DataUploadTargetTypes.js';
import type { DataUpload, DataUploadTransfer } from './DataUploadTypes.js';
/** Observation state controls recovery; a completed or uncertain original never restarts receiving bytes. */
export declare const ConversationDataUploadState: {
    readonly Receiving: 'receiving';
    readonly Publishing: 'publishing';
    readonly Complete: 'complete';
    readonly Canceled: 'canceled';
    readonly Unconfirmed: 'unconfirmed';
};
/** No absence/error is interpreted as an empty new upload. */
export type ConversationDataUploadState = (typeof ConversationDataUploadState)[keyof typeof ConversationDataUploadState];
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
