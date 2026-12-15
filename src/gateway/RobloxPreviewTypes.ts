// SPDX-License-Identifier: LicenseRef-Proprietary

/** Asset types accepted by the preview. No executable, place or model downloads. */
export const RobloxPreviewAssetType = {
    Image: 1,
    Audio: 3,
    Mesh: 4,
    Decal: 13,
    Animation: 24,
} as const;

export type RobloxPreviewAssetType =
    (typeof RobloxPreviewAssetType)[keyof typeof RobloxPreviewAssetType];

/** Decoded and wire bounds for a single preview dependency. */
export const RobloxPreviewLimits = {
    maximumBytes: 4 * 1024 * 1024,
    maximumBase64: 5_592_408,
} as const;

/** The signed-in principal supplies the Roblox account, independently of the document. */
export interface RobloxPreviewAssetParams {
    /** Positive int64 in canonical decimal form. */
    readonly assetId: string;
}

/** Original bytes with Roblox metadata. No credential or reusable download URL. */
export interface RobloxPreviewAssetResult {
    readonly assetId: string;
    readonly assetTypeId: RobloxPreviewAssetType;
    readonly base64: string;
}
