// SPDX-FileCopyrightText: 2026 Dacely <business@dacely.com>
// SPDX-License-Identifier: LicenseRef-Proprietary

/** Private files have no share link. Anyone with a link token can access a link-visible file. */
export const ArtifactShareVisibility = {
    Private: 'private',
    Link: 'link',
} as const;

/** Share visibility selected by the account that owns the original. */
export type ArtifactShareVisibility =
    (typeof ArtifactShareVisibility)[keyof typeof ArtifactShareVisibility];

/** Identifies a saved original or captured revision within the requesting account's session. */
export interface ArtifactShareTarget {
    /**
     * @minLength 1
     * @maxLength 1024
     */
    readonly sessionId: string;
    /**
     * @minLength 36
     * @maxLength 36
     * @pattern ^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$
     */
    readonly attachmentId: string;
}

/** Publishes the owned original or revokes the current link. */
export interface ArtifactShareSetParams extends ArtifactShareTarget {
    readonly visibility: ArtifactShareVisibility;
}

interface PrivateArtifactShare {
    readonly visibility: typeof ArtifactShareVisibility.Private;
    readonly token: null;
}

/** The capability returned to an authenticated owner for a link-visible artifact. */
interface ArtifactLinkToken {
    /**
     * Opaque 256-bit bearer token encoded as unpadded base64url.
     * @minLength 43
     * @maxLength 43
     * @pattern ^[A-Za-z0-9_-]{43}$
     */
    readonly token: string;
}

interface LinkArtifactShare extends ArtifactLinkToken {
    readonly visibility: typeof ArtifactShareVisibility.Link;
}

/** Current sharing state returned only to the authenticated owner. */
export type ArtifactShareStatus = PrivateArtifactShare | LinkArtifactShare;

/** Selected source or assembled website, with no server filesystem or URL locator. */
export interface ArtifactSnapshotSource {
    /**
     * @minLength 1
     * @maxLength 1024
     */
    readonly sessionId: string;
    /**
     * @minLength 1
     * @maxLength 8192
     */
    readonly filename: string;
    /**
     * @minLength 1
     * @maxLength 512
     */
    readonly mimeType: string;
}

/** Metadata stub for an explicitly published binary snapshot. */
export interface ArtifactSnapshotParams extends ArtifactSnapshotSource {
    /**
     * The SDK validates an empty stub, then replaces it with the negotiated raw byte carrier.
     * @maxLength 0
     */
    readonly data: string;
}

/** The authenticated owner's share and stable content revision locator. */
export interface ArtifactSnapshotPublication {
    readonly target: ArtifactShareTarget;
    readonly share: LinkArtifactShare;
}

/** File metadata exposed to a visitor who presents a valid link token. */
export interface ArtifactShareDescriptor {
    /**
     * Original basename, without a source directory or control characters.
     * @minLength 1
     * @maxLength 8192
     */
    readonly filename: string;
    /**
     * @minLength 1
     * @maxLength 512
     */
    readonly mimeType: string;
    /**
     * Exact number of bytes in the original attachment.
     * @minimum 0
     */
    readonly byteLength: number;
    /** The server verified that the original archive contains a website entry page. */
    readonly website?: true;
}

/** An active artifact link and its private target, returned only to its authenticated owner. */
export interface ArtifactOwnedShare extends ArtifactLinkToken {
    readonly target: ArtifactShareTarget;
    readonly descriptor: ArtifactShareDescriptor;
}

/** Where a page of the owner's links begins. */
export interface ShareListParams {
    /**
     * `next` of the page before. Absent for the first page.
     * @maxLength 80
     * @pattern ^[0-9]{1,15}\.[0-9a-f]{64}$
     */
    readonly after?: string;
}

/** Where the owner's links go on after a page of them. */
export interface ShareListPage {
    /**
     * Pass it as `after` to read the following page. Absent on the last page.
     * @maxLength 80
     * @pattern ^[0-9]{1,15}\.[0-9a-f]{64}$
     */
    readonly next?: string;
}

/** One page of the active artifact links owned by the authenticated account, newest first. */
export interface ArtifactShareListResult extends ShareListPage {
    /** @maxItems 256 */
    readonly shares: readonly ArtifactOwnedShare[];
}
