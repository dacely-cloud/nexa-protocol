// SPDX-FileCopyrightText: 2026 Dacely <business@dacely.com>
// SPDX-License-Identifier: LicenseRef-Proprietary
/** What a gateway knows of the latest publication of a conversation. */
export const ConversationSharePublicationPhase = {
    /** Nothing is being published, and the latest publication did not fail. */
    Idle: 'idle',
    /** The conversation is being published, whether or not somebody waits for it. */
    Running: 'running',
    /** The latest publication ended without changing the link. */
    Failed: 'failed',
};
