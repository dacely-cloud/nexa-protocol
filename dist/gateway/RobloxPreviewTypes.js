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
};
/**
 * Decoded and wire bounds for a single preview dependency. Ours, not Roblox's: one gateway
 * WebSocket frame holds 16 MiB (Nexa's own payload limit), and this is the largest file whose
 * base64 fits in one frame with 2 KiB left for the JSON around it. There is no file count.
 */
export const RobloxPreviewLimits = {
    maximumBytes: 12 * 1024 * 1024 - 2048,
    maximumBase64: 16_774_488,
};
/** A separate, user-selected dependency can also be a model containing scripts. */
export const RobloxPreviewImportType = {
    ...RobloxPreviewAssetType,
    Model: 10,
};
/** Whether a fault ended the website's player, or the game went on after it. */
export const RobloxPreviewFaultKind = { Ended: 'ended', Note: 'note' };
