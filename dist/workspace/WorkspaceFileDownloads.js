// SPDX-FileCopyrightText: 2026 Dacely <business@dacely.com>
// SPDX-License-Identifier: LicenseRef-Proprietary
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
};
/** How the bytes are to be delivered. */
export const WorkspaceDownloadWay = {
    /** The answer to the request is the file. */
    Bytes: 'bytes',
    /** The answer names an address the browser downloads itself, with a cookie only it can send. */
    Link: 'link',
};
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
};
