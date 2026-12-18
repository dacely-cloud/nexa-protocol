// SPDX-FileCopyrightText: 2026 Dacely <business@dacely.com>
// SPDX-License-Identifier: LicenseRef-Proprietary

import type { ConversationDataUpload } from './ConversationUploadTypes.js';
import type {
    DataUploadTargetHost,
    DataUploadTargetLocal,
    DataUploadTargetManaged,
    DataUploadTargetUnselected,
    DataUploadTargetUnsupported,
} from './DataUploadTargetTypes.js';

/**
 * A new conversation placed on the account's managed VM.
 * @remarks
 * `upload` is the started file a create named, exactly as `data.upload.start` answers it. It is
 * absent when the create named no file or did not start it; the client then starts that file with
 * `data.upload.start` under the same request id, which answers an upload already started by the
 * create with that same upload.
 */
export interface DataUploadCreatedManaged extends DataUploadTargetManaged {
    readonly upload?: ConversationDataUpload;
}

/** A new conversation's upload target, as `data.upload.create` answers it. */
export type DataUploadCreated =
    | DataUploadTargetUnselected
    | DataUploadCreatedManaged
    | DataUploadTargetLocal
    | DataUploadTargetHost
    | DataUploadTargetUnsupported;
