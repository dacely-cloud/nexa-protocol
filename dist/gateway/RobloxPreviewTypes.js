// SPDX-License-Identifier: LicenseRef-Proprietary
/** Automatic requests can only retrieve passive dependencies. */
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
/** A separate, user-selected dependency can also be a model containing scripts. */
export const RobloxPreviewImportType = {
    ...RobloxPreviewAssetType,
    Model: 10,
};
