/** Automatic requests can only retrieve passive dependencies. */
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
/** A separate, user-selected dependency can also be a model containing scripts. */
export declare const RobloxPreviewImportType: {
    readonly Image: 1;
    readonly Audio: 3;
    readonly Mesh: 4;
    readonly Decal: 13;
    readonly Animation: 24;
    readonly Model: 10;
};
export type RobloxPreviewImportType = (typeof RobloxPreviewImportType)[keyof typeof RobloxPreviewImportType];
/** Only a deliberate import may add a model to the temporary preview before Play. */
export interface RobloxPreviewImportResult {
    readonly assetId: string;
    readonly assetTypeId: RobloxPreviewImportType;
    readonly base64: string;
}
