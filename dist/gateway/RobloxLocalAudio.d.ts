/**
 * Check an uncompressed workspace sound before sending or automatically staging it for Play.
 * Walk bounded RIFF chunks in place, including odd-byte padding and optional encoder metadata.
 * Require a single PCM stream with whole frames and consistent byte rates.
 */
export declare function isRobloxPcmWave(bytes: Uint8Array): boolean;
