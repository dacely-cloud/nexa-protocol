// SPDX-FileCopyrightText: 2026 Dacely <business@dacely.com>
// SPDX-License-Identifier: LicenseRef-Proprietary

/** Locations choose a server-resolved account root, never a host path or machine ID. */
export const BrowserFilesLocation = { Account: 'account', Vm: 'vm' } as const;

/** Persistent account storage remains available independently of VM execution. */
export type BrowserFilesLocation = (typeof BrowserFilesLocation)[keyof typeof BrowserFilesLocation];

/** Each operation retains the selected storage location, including staged upload acknowledgments. */
export interface BrowserFilesContext {
    readonly location?: BrowserFilesLocation;
    /** An owned Chat/project workspace ID, never an absolute filesystem path. */
    readonly workspaceId?: string;
}

/** Relative UTF-8 path; an empty path denotes the workspace directory. */
export interface BrowserFilesPath extends BrowserFilesContext {
    readonly path: string;
}

/** Directory cursors bind both position and directory revision. */
export interface BrowserFilesListParams extends BrowserFilesPath {
    readonly cursor?: string;
}

/** All operations after discovery retain the original account assignment. */
export interface BrowserFilesTarget extends BrowserFilesPath {
    readonly assignment: string;
}

/** Rename targets another sibling name and refuses replacement of existing data. */
export interface BrowserFilesRenameParams extends BrowserFilesTarget {
    readonly destination: string;
}

/** The new name of an upload; an existing entry is never replaced. */
export interface WorkspaceUploadPlace extends BrowserFilesTarget {
    /** Unpacks a ZIP into a new directory of this name instead of storing the ZIP. */
    readonly extractZip: boolean;
}

/** Metadata never follows symlinks, devices or mounts. */
export interface BrowserFilesEntry {
    readonly name: string;
    readonly kind: string;
    readonly byteLength: string;
    readonly modifiedAtNs: string;
}

/** Only one bounded directory page is materialized. */
export interface BrowserFilesPage {
    readonly assignment: string;
    readonly entries: readonly BrowserFilesEntry[];
    readonly nextCursor: string | null;
}

/** A committed change of one entry. */
export interface BrowserFilesDone {
    readonly ok: boolean;
}
