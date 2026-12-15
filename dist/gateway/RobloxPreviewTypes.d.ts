/** Asset types accepted by the preview. No executable, place or model downloads. */
export declare const RobloxPreviewAssetType: {
    readonly Image: 1;
    readonly Audio: 3;
    readonly Mesh: 4;
    readonly Decal: 13;
    readonly Animation: 24;
};
export type RobloxPreviewAssetType = (typeof RobloxPreviewAssetType)[keyof typeof RobloxPreviewAssetType];
/** Decoded and wire bounds for a single preview dependency. */
export declare const RobloxPreviewLimits: {
    readonly maximumBytes: number;
    readonly maximumBase64: 5592408;
};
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
