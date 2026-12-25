// SPDX-FileCopyrightText: 2026 Dacely <business@dacely.com>
// SPDX-License-Identifier: LicenseRef-Proprietary

import type { ConversationDataFile } from './ConversationUploadTypes.js';
import type { WorkspaceUploadPlace } from '../workspace/BrowserFilesTypes.js';
import type { DataUploadContext, DataUploadTarget } from './DataUploadTargetTypes.js';

/**
 * The credential a signed-in connection sends with its uploads and downloads.
 *
 * @remarks
 * It opens uploads of this account and downloads of files it may read in Files, while this
 * connection's sign-in is valid; the account and its right to the file are checked again for every
 * request. It travels in the body of a request, for an upload in its {@link DataUploadHead}, and never in an
 * address, a cookie or a log.
 */
export interface DataUploadPass {
    readonly pass: string;
    /** When the pass stops being accepted, in decimal milliseconds since the Unix epoch. */
    readonly expiresAtMs: string;
}

/** Uploads into an existing conversation, at the destination the client last saw for it. */
export interface DataUploadIntoConversation {
    readonly context: DataUploadContext;
}

/**
 * Uploads into a new conversation.
 *
 * @remarks
 * Uploads of one account that name the same creation land in the same conversation, whichever
 * arrives first.
 */
export interface DataUploadIntoNew {
    readonly create: string;
    /**
     * Never uses a linked computer: where the account prefers one, the answer asks for a choice.
     *
     * @remarks
     * Part of what the file was declared as, so every repeat names it again.
     */
    readonly managed?: true;
}

/** Where an upload for a conversation belongs. */
export type DataUploadDestination = DataUploadIntoConversation | DataUploadIntoNew;

/** Uploads a new file into the folders of the account, a project or the VM. */
export interface DataUploadIntoFiles {
    readonly file: WorkspaceUploadPlace;
}

/**
 * What one upload request says before its bytes; see `DataUploadFrame` for the body around it.
 *
 * @remarks
 * A file larger than one request is sent as several, which differ only in `offset` and may run in
 * parallel; whichever arrives first starts the upload. A request may be repeated: it writes the
 * same positions again, and a published file is answered again without writing.
 */
export interface DataUploadHead {
    readonly pass: string;
    /** The identity of this file, unique within the account and the same for every repeat. */
    readonly requestId: string;
    readonly target: DataUploadDestination | DataUploadIntoFiles;
    readonly filename: string;
    /** The size of the whole file, as a decimal byte count. */
    readonly byteLength: string;
    /** The position in the file of the bytes that follow, as a decimal byte count. */
    readonly offset: string;
}

/** How far an upload is after one accepted request. */
export const DataUploadAnswerState = {
    Receiving: 'receiving',
    Ready: 'ready',
    ChooseTarget: 'choose-target',
    Stored: 'stored',
} as const;

/** How far an upload is after one accepted request. */
export type DataUploadAnswerState =
    (typeof DataUploadAnswerState)[keyof typeof DataUploadAnswerState];

/** The bytes are stored; the upload still misses others. */
export interface DataUploadReceiving {
    readonly state: typeof DataUploadAnswerState.Receiving;
    /** The stored prefix without a gap, which can end before the bytes of this request. */
    readonly offset: string;
}

/** The whole file is stored under its final name and can be used in a message. */
export interface DataUploadReady {
    readonly state: typeof DataUploadAnswerState.Ready;
    readonly file: ConversationDataFile;
}

/** The whole file, or the folder its ZIP held, has its name in Files. */
export interface DataUploadStored {
    readonly state: typeof DataUploadAnswerState.Stored;
}

/** Nothing was stored: the person chooses a destination, then the client sends the file again. */
export interface DataUploadChooseTarget {
    readonly state: typeof DataUploadAnswerState.ChooseTarget;
    readonly target: DataUploadTarget;
}

/** The answer to one accepted upload request; a refused one is answered with a `WireError`. */
export type DataUploadAnswer =
    DataUploadReceiving | DataUploadReady | DataUploadChooseTarget | DataUploadStored;

/** Withdraws an upload of this account by its request, also before any answer named it. */
export interface DataUploadCancelParams {
    readonly requestId: string;
    /** Where an upload into Files was going; absent for an upload into a conversation. */
    readonly file?: WorkspaceUploadPlace;
}
