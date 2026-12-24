// SPDX-FileCopyrightText: 2026 Dacely <business@dacely.com>
// SPDX-License-Identifier: LicenseRef-Proprietary

/** A disk-backed upload; byte counts use decimal strings on the wire. */
export interface DataUpload {
    readonly id: string;
    readonly filename: string;
    readonly byteLength: string;
}

/** A complete source file the agent can process directly in its workspace. */
export interface DataFile extends DataUpload {
    readonly path: string;
}
