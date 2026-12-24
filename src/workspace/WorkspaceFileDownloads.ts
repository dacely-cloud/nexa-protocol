// SPDX-FileCopyrightText: 2026 Dacely <business@dacely.com>
// SPDX-License-Identifier: LicenseRef-Proprietary

import type { BrowserFilesTarget } from './BrowserFilesTypes.js';

/** The address, limits and headers of file downloads, which clients and gateways share. */
export const WORKSPACE_FILES = {
    /** The gateway path a download is asked for with POST; a link lies one segment below it. */
    path: '/v1/workspace-files',
    /** The most bytes the body of the POST may have. */
    requestBytes: 16 * 1024,
    /** Names the download in the answer, for {@link WorkspaceDownloadRef}. */
    downloadHeader: 'x-nexa-download',
    /** The most bytes a page may gather in memory when its browser cannot write to disk. */
    memoryBytes: 128 * 1024 * 1024,
} as const;

/** How the bytes are to be delivered. */
export const WorkspaceDownloadWay = {
    /** The answer to the request is the file. */
    Bytes: 'bytes',
    /** The answer names an address the browser downloads itself, with a cookie only it can send. */
    Link: 'link',
} as const;

/** How the bytes are to be delivered. */
export type WorkspaceDownloadWay = (typeof WorkspaceDownloadWay)[keyof typeof WorkspaceDownloadWay];

/** Where an interrupted download goes on, and the only generation of the file it may go on with. */
export interface WorkspaceDownloadResume {
    /** The next byte, as a decimal byte count. */
    readonly offset: string;
    readonly revision: string;
}

/**
 * The body of `POST /v1/workspace-files`, as UTF-8 JSON with no header of its own.
 *
 * @remarks
 * The upload pass of the signed-in connection authorises it; the account's sign-in and its right to
 * the file are checked for every request.
 */
export interface WorkspaceDownloadRequest {
    readonly pass: string;
    readonly file: BrowserFilesTarget;
    readonly way: WorkspaceDownloadWay;
    /** Only with {@link WorkspaceDownloadWay.Bytes}. */
    readonly resume?: WorkspaceDownloadResume;
}

/** An address for the browser's own download of one generation of one file. */
export interface WorkspaceDownloadLink {
    /** The last segment of the address, which also names the download. */
    readonly id: string;
    readonly byteLength: string;
    readonly revision: string;
}

/** Names a download of this account. */
export interface WorkspaceDownloadRef {
    readonly id: string;
}

/** How a download stands. */
export const WorkspaceDownloadState = {
    /** The link was not used yet. */
    Waiting: 'waiting',
    Sending: 'sending',
    /** The right to the file is not confirmed yet; the bytes go on with the next confirmation. */
    Unconfirmed: 'unconfirmed',
    /** The line broke; the browser can go on. */
    Interrupted: 'interrupted',
    /** Every byte was handed to the line. */
    Sent: 'sent',
    /** The browser asked without the cookie of the link; the page fetches the file itself. */
    NoCookie: 'no-cookie',
    /** The file changed; the download starts again. */
    Changed: 'changed',
    /** The account may no longer read the file. */
    Withdrawn: 'withdrawn',
    /** The gateway knows no such download, for example after its restart. */
    Unknown: 'unknown',
} as const;

/** How a download stands. */
export type WorkspaceDownloadState =
    (typeof WorkspaceDownloadState)[keyof typeof WorkspaceDownloadState];

/** The state of one download. */
export interface WorkspaceDownloadStatus {
    readonly state: WorkspaceDownloadState;
    /** Lower-case hexadecimal digest of the file, when one connection carried all of it. */
    readonly sha256?: string;
}
