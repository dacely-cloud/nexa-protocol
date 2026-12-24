// SPDX-License-Identifier: LicenseRef-Proprietary

/** Automatic requests can only retrieve passive dependencies. */
export const RobloxPreviewAssetType = {
    Image: 1,
    Audio: 3,
    Mesh: 4,
    Decal: 13,
    Animation: 24,
    /**
     * A TexturePack: the gateway returns a sanitized version 2 pack holding only its numeric
     * settings and the IDs of its colour, normal, metalness and roughness maps.
     */
    TexturePack: 63,
    /**
     * A font family: which font file draws which weight and style. The gateway returns a new JSON
     * document, `{"faces":[{"weight":400,"style":"normal","assetId":"rbxassetid://1"}]}`, with only
     * these three values of each face that Roblox stores as an asset.
     */
    FontFamily: 73,
    /** One TrueType or OpenType font file of a family: the original bytes, after a check of its tables. */
    FontFace: 74,
    /**
     * Which faces of a body or garment mesh layered clothing covers. The gateway returns a model
     * rebuilt from the two data fields of its only instance, a HiddenSurfaceRemovalAsset.
     */
    HiddenSurfaceRemoval: 75,
} as const;

export type RobloxPreviewAssetType =
    (typeof RobloxPreviewAssetType)[keyof typeof RobloxPreviewAssetType];

/**
 * Decoded and wire bounds for a single preview dependency. Ours, not Roblox's: one gateway
 * WebSocket frame holds 16 MiB (Nexa's own payload limit), and this is the largest file whose
 * base64 fits in one frame with 2 KiB left for the JSON around it. There is no file count.
 */
export const RobloxPreviewLimits = {
    maximumBytes: 12 * 1024 * 1024 - 2048,
    maximumBase64: 16_774_488,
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

/** A separate, user-selected dependency can also be a model containing scripts. */
export const RobloxPreviewImportType = {
    ...RobloxPreviewAssetType,
    Model: 10,
} as const;

export type RobloxPreviewImportType =
    (typeof RobloxPreviewImportType)[keyof typeof RobloxPreviewImportType];

/** Only a deliberate import may add a model to the temporary preview before Play. */
export interface RobloxPreviewImportResult {
    readonly assetId: string;
    readonly assetTypeId: RobloxPreviewImportType;
    readonly base64: string;
}
