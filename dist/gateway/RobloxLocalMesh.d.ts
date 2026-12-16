/**
 * Admit a standalone FileMesh 2.00 for an offline asset ID. This is the unskinned
 * binary layout with eight floats, packed tangent and optional RGBA per vertex.
 * Require an exact payload, finite components and zero-based triangle indices.
 * The caller may pass a view into a larger frame. Do not retain or copy it.
 */
export declare function isRobloxLocalMesh(bytes: Uint8Array): boolean;
