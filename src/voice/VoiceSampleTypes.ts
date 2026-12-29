/** Asks whether the account has a sample of its owner's voice. */
export type VoiceSampleReadParams = Readonly<Record<string, never>>;

/** What is known about the voice sample of an account. The sample itself is never given out. */
export interface VoiceSampleState {
    /** Whether this gateway can keep a sample and use it. */
    readonly offered: boolean;
    /** When the saved sample was recorded and agreed to, in milliseconds since 1970. */
    readonly savedAt?: number;
}

/**
 * Saves a sample of the voice of the account's owner, in place of an earlier one.
 *
 * @remarks
 * With it, a microphone that keeps only the voice of its owner knows that voice from the first word on.
 * The sample is stored encrypted with the account, is used for nothing else, and is deleted by
 * `voice.sample.delete` and with the account.
 */
export interface VoiceSampleSaveParams {
    /** The person was told what is saved and why, and said yes to it. */
    readonly agreed: true;
    /** Base64 PCM16, mono, at 16 kHz: somebody reading aloud for about ten seconds, 15 at most. */
    readonly pcm: string;
}

/** Why a recording is no good sample of a voice. */
export type VoiceSampleProblem =
    /** Too little was said. */
    | 'short'
    /** The voice is too soft. */
    | 'soft'
    /** The voice is so loud that it is distorted. */
    | 'loud'
    /** Too much noise is behind the voice. */
    | 'noisy'
    /** More than one voice is in it. */
    | 'voices';

/** Whether the recording was saved. With a problem nothing was, and an earlier sample stays. */
export type VoiceSampleSaved =
    | { readonly savedAt: number }
    | { readonly problem: VoiceSampleProblem };

/** Whether there was a sample to delete. */
export interface VoiceSampleDeleted {
    readonly deleted: boolean;
}
