import type { ArtifactShareTarget, ArtifactSnapshotSource } from './ArtifactShareTypes.js';
/** A private owner locator for one exact reconstructed artifact revision. */
export declare class ArtifactSnapshotIdentity {
    #private;
    /** Existing captured website byte budget. Archived originals retain their separate limit. */
    static readonly maximumBytes: number;
    /** Canonical basename safe for metadata and HTTP disposition. */
    static filename(input: string): string;
    /** Canonical media type without active parameters or invalid header characters. */
    static mimeType(input: string): string;
    /** v8 IDs are reserved for deterministic snapshots. Delivered attachment IDs use v4. */
    static isSnapshot(id: string): boolean;
    /** Re-derives identity from bytes so no caller can choose the target or replace an old revision. */
    static target(source: ArtifactSnapshotSource, bytes: Uint8Array): Promise<ArtifactShareTarget>;
    private constructor();
}
