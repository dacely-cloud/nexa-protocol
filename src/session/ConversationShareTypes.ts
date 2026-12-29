// SPDX-FileCopyrightText: 2026 Dacely <business@dacely.com>
// SPDX-License-Identifier: LicenseRef-Proprietary

import type { ArtifactShareVisibility, ShareListPage } from '../artifacts/ArtifactShareTypes.js';
import type { DeliveredAttachment } from '../media/DeliveredAttachment.js';

/** Identifies a conversation owned by the requesting account. */
export interface ConversationShareTarget {
    /**
     * @minLength 1
     * @maxLength 1024
     */
    readonly sessionId: string;
}

/**
 * Publishes the owner's conversation as it is now, or revokes its link.
 *
 * @remarks
 * A link-visible conversation keeps the transcript captured when it was published. Messages sent
 * later are not included until the owner updates the link.
 */
export interface ConversationShareSetParams extends ConversationShareTarget {
    readonly visibility: ArtifactShareVisibility;
}

interface PrivateConversationShare {
    readonly visibility: typeof ArtifactShareVisibility.Private;
    readonly token: null;
}

/** The capability and capture time returned to the authenticated owner of a shared conversation. */
interface LinkConversationShare {
    readonly visibility: typeof ArtifactShareVisibility.Link;
    /**
     * Opaque 256-bit bearer token encoded as unpadded base64url.
     * @minLength 43
     * @maxLength 43
     * @pattern ^[A-Za-z0-9_-]{43}$
     */
    readonly token: string;
    /**
     * When the published transcript was captured, in Unix milliseconds.
     * @minimum 0
     */
    readonly sharedAt: number;
}

/** Current sharing state of a conversation, returned only to its authenticated owner. */
export type ConversationShareStatus = PrivateConversationShare | LinkConversationShare;

/**
 * Conversation metadata exposed to a visitor who presents a valid link token.
 *
 * @remarks
 * The transcript is newline-delimited `SessionHistoryRecord` JSON in the gateway's compact
 * display projection without delegated worker events. The visitor reads it, the list of files and
 * each listed file through the same token; no account, session credential or conversation identifier
 * is exposed.
 */
export interface ConversationShareDescriptor {
    /**
     * Conversation title when the transcript was captured.
     * @maxLength 512
     */
    readonly title: string | null;
    /**
     * When the conversation started, in Unix milliseconds.
     * @minimum 0
     */
    readonly createdAt: number;
    /**
     * When the transcript was captured, in Unix milliseconds.
     * @minimum 0
     */
    readonly sharedAt: number;
    /**
     * Exact number of bytes in the captured transcript.
     * @minimum 1
     */
    readonly byteLength: number;
    /**
     * How many saved files the visitor can open through the link; {@link ConversationShareFilePage}
     * lists them.
     * @minimum 0
     */
    readonly files: number;
}

/** One page of the saved files a visitor can open through a conversation link, by identifier. */
export interface ConversationShareFilePage {
    /** @maxItems 1000 */
    readonly files: readonly DeliveredAttachment[];
    /**
     * Pass it as `after` to read the following page. Absent on the last page.
     * @maxLength 36
     */
    readonly next?: string;
}

/** An active conversation link and its private target, returned only to its authenticated owner. */
export interface ConversationOwnedShare {
    /**
     * Opaque 256-bit bearer token encoded as unpadded base64url.
     * @minLength 43
     * @maxLength 43
     * @pattern ^[A-Za-z0-9_-]{43}$
     */
    readonly token: string;
    readonly target: ConversationShareTarget;
    /**
     * Conversation title when the transcript was captured.
     * @maxLength 512
     */
    readonly title: string | null;
    /**
     * When the published transcript was captured, in Unix milliseconds.
     * @minimum 0
     */
    readonly sharedAt: number;
    /**
     * How many saved files the visitor can open through the link.
     * @minimum 0
     */
    readonly files: number;
}

/** One page of the active conversation links owned by the authenticated account, newest first. */
export interface ConversationShareListResult extends ShareListPage {
    /** @maxItems 256 */
    readonly shares: readonly ConversationOwnedShare[];
}

/** What readers of a conversation's link would see beside its messages if it were published now. */
export interface ConversationSharePreview {
    /**
     * The title readers see, or null when the conversation has none.
     * @maxLength 512
     */
    readonly title: string | null;
    /** Names of the saved files readers can open, in the order in which a link lists them. */
    readonly files: readonly string[];
}

/** What a gateway knows of the latest publication of a conversation. */
export const ConversationSharePublicationPhase = {
    /** Nothing is being published, and the latest publication did not fail. */
    Idle: 'idle',
    /** The conversation is being published, whether or not somebody waits for it. */
    Running: 'running',
    /** The latest publication ended without changing the link. */
    Failed: 'failed',
} as const;

/** What a gateway knows of the latest publication of a conversation. */
export type ConversationSharePublicationPhase =
    (typeof ConversationSharePublicationPhase)[keyof typeof ConversationSharePublicationPhase];

/** No publication is under way; the sharing status tells what is published. */
export interface IdleConversationSharePublication {
    readonly phase: typeof ConversationSharePublicationPhase.Idle;
}

/** A publication that goes on without the connection that asked for it. */
export interface RunningConversationSharePublication {
    readonly phase: typeof ConversationSharePublicationPhase.Running;
    /**
     * When it began, in Unix milliseconds.
     * @minimum 0
     */
    readonly startedAt: number;
}

/** A publication that ended without changing the link. */
export interface FailedConversationSharePublication {
    readonly phase: typeof ConversationSharePublicationPhase.Failed;
    /**
     * When it began, in Unix milliseconds.
     * @minimum 0
     */
    readonly startedAt: number;
    /**
     * Why it ended, worded for the owner.
     * @minLength 1
     * @maxLength 1024
     */
    readonly message: string;
}

/** The latest publication of a conversation, returned only to its authenticated owner. */
export type ConversationSharePublication =
    | IdleConversationSharePublication
    | RunningConversationSharePublication
    | FailedConversationSharePublication;
