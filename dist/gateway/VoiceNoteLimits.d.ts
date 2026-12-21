/** Bounds for one recorded Chat message in the canonical mono float32 WAV format. */
export declare class VoiceNoteLimits {
    static readonly sampleRate = 16000;
    static readonly headerBytes = 44;
    static readonly minSamples = 320;
    static readonly maxSeconds: number;
    static readonly maxSamples: number;
    static readonly maxBytes: number;
}
