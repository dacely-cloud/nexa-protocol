// SPDX-FileCopyrightText: 2026 Dacely <business@dacely.com>
// SPDX-License-Identifier: LicenseRef-Proprietary

/** Asks the gateway for a picture on the public web, so that its host never sees the reader. */
export interface WebPictureParams {
    /** An absolute `http:` or `https:` address without credentials. */
    readonly url: string;
}

/** A picture the gateway fetched, or null when the address did not give one. */
export interface WebPictureResult {
    readonly picture: WebPicture | null;
}

/** The bytes of a fetched picture and the image type found in them. */
export interface WebPicture {
    readonly mimeType: string;
    /** Base64. */
    readonly data: string;
}
