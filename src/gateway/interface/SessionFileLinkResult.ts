// SPDX-FileCopyrightText: 2026 Dacely <business@dacely.com>
// SPDX-License-Identifier: LicenseRef-Proprietary

/**
 * An address that gives whoever has it one saved file, straight from the file store.
 *
 * @remarks
 * It supports byte ranges and answers every origin. It is the whole authorization, so a client keeps
 * it out of logs and never offers it for copying; it asks for a new one when this one has ended.
 */
export interface SessionFileLink {
    /** @maxLength 2048 */
    readonly url: string;
    /** When it stops opening the file, in milliseconds since 1970. */
    readonly expiresAt: number;
}

/** Where a client loads one saved file from. */
export interface SessionFileLinkResult {
    /** Null when the file is read with `sessions.download`, because the file store does not hold it. */
    readonly link: SessionFileLink | null;
}
