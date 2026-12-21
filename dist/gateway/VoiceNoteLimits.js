// SPDX-FileCopyrightText: 2026 Dacely <business@dacely.com>
// SPDX-License-Identifier: LicenseRef-Proprietary
/** Bounds for one recorded Chat message in the canonical mono float32 WAV format. */
export class VoiceNoteLimits {
    static sampleRate = 16_000;
    static headerBytes = 44;
    static minSamples = 320;
    static maxSeconds = 10 * 60;
    static maxSamples = VoiceNoteLimits.maxSeconds * VoiceNoteLimits.sampleRate;
    static maxBytes = VoiceNoteLimits.headerBytes + VoiceNoteLimits.maxSamples * 4;
}
