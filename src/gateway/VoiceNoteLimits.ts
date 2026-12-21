// SPDX-FileCopyrightText: 2026 Dacely <business@dacely.com>
// SPDX-License-Identifier: LicenseRef-Proprietary

/** Bounds for one recorded Chat message in the canonical mono float32 WAV format. */
export class VoiceNoteLimits {
    public static readonly sampleRate = 16_000;
    public static readonly headerBytes = 44;
    public static readonly minSamples = 320;
    public static readonly maxSeconds = 10 * 60;
    public static readonly maxSamples = VoiceNoteLimits.maxSeconds * VoiceNoteLimits.sampleRate;
    public static readonly maxBytes = VoiceNoteLimits.headerBytes + VoiceNoteLimits.maxSamples * 4;
}
