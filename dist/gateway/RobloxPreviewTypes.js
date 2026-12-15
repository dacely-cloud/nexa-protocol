// SPDX-License-Identifier: LicenseRef-Proprietary
/** Asset types accepted by the preview. No executable, place or model downloads. */
export const RobloxPreviewAssetType = {
    Image: 1,
    Audio: 3,
    Mesh: 4,
    Decal: 13,
    Animation: 24,
};
/** Decoded and wire bounds for a single preview dependency. */
export const RobloxPreviewLimits = {
    maximumBytes: 4 * 1024 * 1024,
    maximumBase64: 5_592_408,
};
