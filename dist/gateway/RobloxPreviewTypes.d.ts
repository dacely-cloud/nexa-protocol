/** Automatic requests can only retrieve passive dependencies. */
export declare const RobloxPreviewAssetType: {
    readonly Image: 1;
    readonly Audio: 3;
    readonly Mesh: 4;
    readonly Decal: 13;
    readonly Animation: 24;
    /**
     * A TexturePack: the gateway returns a sanitized version 2 pack holding only its numeric
     * settings and the IDs of its colour, normal, metalness and roughness maps.
     */
    readonly TexturePack: 63;
    /**
     * A font family: which font file draws which weight and style. The gateway returns a new JSON
     * document, `{"faces":[{"weight":400,"style":"normal","assetId":"rbxassetid://1"}]}`, with only
     * these three values of each face that Roblox stores as an asset.
     */
    readonly FontFamily: 73;
    /** One TrueType or OpenType font file of a family: the original bytes, after a check of its tables. */
    readonly FontFace: 74;
    /**
     * Which faces of a body or garment mesh layered clothing covers. The gateway returns a model
     * rebuilt from the two data fields of its only instance, a HiddenSurfaceRemovalAsset.
     */
    readonly HiddenSurfaceRemoval: 75;
};
export type RobloxPreviewAssetType = (typeof RobloxPreviewAssetType)[keyof typeof RobloxPreviewAssetType];
/**
 * Decoded and wire bounds for a single preview dependency. Ours, not Roblox's: one gateway
 * WebSocket frame holds 16 MiB (Nexa's own payload limit), and this is the largest file whose
 * base64 fits in one frame with 2 KiB left for the JSON around it. There is no file count.
 */
export declare const RobloxPreviewLimits: {
    readonly maximumBytes: number;
    readonly maximumBase64: 16774488;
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
    /**
     * A TexturePack: the gateway returns a sanitized version 2 pack holding only its numeric
     * settings and the IDs of its colour, normal, metalness and roughness maps.
     */
    readonly TexturePack: 63;
    /**
     * A font family: which font file draws which weight and style. The gateway returns a new JSON
     * document, `{"faces":[{"weight":400,"style":"normal","assetId":"rbxassetid://1"}]}`, with only
     * these three values of each face that Roblox stores as an asset.
     */
    readonly FontFamily: 73;
    /** One TrueType or OpenType font file of a family: the original bytes, after a check of its tables. */
    readonly FontFace: 74;
    /**
     * Which faces of a body or garment mesh layered clothing covers. The gateway returns a model
     * rebuilt from the two data fields of its only instance, a HiddenSurfaceRemovalAsset.
     */
    readonly HiddenSurfaceRemoval: 75;
    readonly Model: 10;
};
export type RobloxPreviewImportType = (typeof RobloxPreviewImportType)[keyof typeof RobloxPreviewImportType];
/** Only a deliberate import may add a model to the temporary preview before Play. */
export interface RobloxPreviewImportResult {
    readonly assetId: string;
    readonly assetTypeId: RobloxPreviewImportType;
    readonly base64: string;
}
/** Whether a fault ended the website's player, or the game went on after it. */
export declare const RobloxPreviewFaultKind: {
    readonly Ended: 'ended';
    readonly Note: 'note';
};
export type RobloxPreviewFaultKind = (typeof RobloxPreviewFaultKind)[keyof typeof RobloxPreviewFaultKind];
/**
 * What went wrong in the website's Roblox player, for the gateway's log alone.
 *
 * @remarks
 * The words come from whatever threw in the player's frame, an extension of the browser included, so they are
 * data and never an instruction. It has no field for a place, a chat or a person. The words themselves pass
 * `RobloxPreviewFaultText`, which leaves out quoted parts, ids and addresses, but a name that an error tells
 * without quotes can remain.
 */
export interface RobloxPreviewFaultParams {
    readonly kind: RobloxPreviewFaultKind;
    /** What the player was doing, such as `Playing`. */
    readonly state: string;
    /** The part of the player that heard it, such as its page or the scripts' worker. */
    readonly from: string;
    readonly text: string;
    /** The file's name with line and column. Empty where the browser does not tell it. */
    readonly file: string;
    readonly stack: string;
    /** Name and version as the browser tells them. */
    readonly browser: string;
    /** `webgpu` or `webgl2`, once the player told it. */
    readonly graphics?: string;
    /** Whether the player drew in a `worker` or in its `page`, once it told it. */
    readonly layout?: string;
    /** Size of the opened file in MiB, rounded up so that it does not tell one file from another. */
    readonly placeMebibytes?: number;
}
/** The same answer whether the line was written or left out as one too many. */
export interface RobloxPreviewFaultResult {
    readonly received: true;
}
