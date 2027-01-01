// SPDX-FileCopyrightText: 2026 Dacely <business@dacely.com>
// SPDX-License-Identifier: LicenseRef-Proprietary

/** One saved file of the account, as its storage page lists it. */
export interface StoredFileEntry {
    /** The conversation it belongs to. */
    readonly id: string;
    readonly attachmentId: string;
    /** @maxLength 8192 */
    readonly filename: string;
    /** @minimum 0 */
    readonly byteLength: number;
    /** When it is deleted by itself, in milliseconds since 1970; null while that is not set. */
    readonly expiresAt: number | null;
}

/**
 * What the account's saved files use of its storage.
 *
 * @remarks
 * A limit that is null does not hold for this account. A day is a day in UTC.
 */
export interface AccountStorage {
    /** Bytes of all files, with the uploads that are under way. */
    readonly used: number;
    /** Bytes uploaded today. */
    readonly today: number;
    readonly fileLimit: number | null;
    readonly dayLimit: number | null;
    readonly totalLimit: number | null;
    /** Whether the account has a current plan. */
    readonly paid: boolean;
    /** Uploads are turned off for this account. */
    readonly blocked: boolean;
    /**
     * Bytes of the pictures on the account's design boards, which are no files of a conversation.
     * Absent when there are none.
     *
     * @minimum 0
     */
    readonly boards?: number;
    /** The largest files, the largest first. */
    readonly largest: readonly StoredFileEntry[];
}

/** Null where this gateway does not count what accounts store. */
export interface AccountStorageResult {
    readonly storage: AccountStorage | null;
}
