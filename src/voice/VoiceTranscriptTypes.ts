// SPDX-FileCopyrightText: 2026 Dacely <business@dacely.com>
// SPDX-License-Identifier: LicenseRef-Proprietary

/** Whose line of a voice call it is. A step is something the companion did. */
export type VoiceCallSpeaker = 'caller' | 'companion' | 'step';

/** A format in which a voice call can be downloaded. */
export type VoiceCallFormat = 'markdown' | 'text';

/** Something the companion did during a call. */
export interface VoiceCallStep {
    /** The companion's own name for it, such as `send`, `voice` or the kind of a screen action. */
    readonly step: string;
    readonly ok: boolean;
    readonly detail?: string;
    /** The caller's words that led to it. */
    readonly asked?: string;
    /** What was passed on to a chat. */
    readonly prompt?: string;
    readonly chatId?: string;
    readonly runId?: string;
    readonly target?: 'nexa' | 'maestro';
    /** The companion's short name of the work. */
    readonly handle?: string;
    readonly voiceId?: string;
    readonly name?: string;
}

/** One line of a voice call, in the order it happened. */
export interface VoiceCallLine {
    readonly seq: number;
    /** Epoch milliseconds. */
    readonly at: number;
    readonly speaker: VoiceCallSpeaker;
    /** The words said, or for the companion the words really heard. Empty for a step. */
    readonly words: string;
    /** The companion was cut off after these words. */
    readonly cut?: boolean;
    /** Playback had begun, and nothing confirmed that all of these words were heard. */
    readonly unsure?: boolean;
    readonly step?: VoiceCallStep;
}

/** A saved voice call without its lines. */
export interface VoiceCallSummary {
    readonly callId: string;
    /** The kind of client, such as `web`. */
    readonly surface: string;
    /** The kind of device, such as `phone`. */
    readonly form: string;
    readonly mode: string;
    readonly locale?: string;
    /** The chat that was open on screen. */
    readonly chatId?: string;
    /** Epoch milliseconds. */
    readonly startedAt: number;
    /** When the last line was saved. */
    readonly updatedAt: number;
    /** Absent while the call runs, and when its end was not recorded. */
    readonly endedAt?: number;
    /** The caller's first words. */
    readonly opening: string;
}

/** A call in a list. */
export interface VoiceCallEntry extends VoiceCallSummary {
    /** The latest line that holds the searched words. */
    readonly match?: VoiceCallLine;
}

/** Which of the account's calls to list, newest first. */
export interface VoiceCallListParams {
    /** Only calls with a line that holds every one of these words. */
    readonly query?: string;
    /** Only calls that started before this moment: the `startedAt` of the last call already read. */
    readonly before?: number;
    readonly limit?: number;
}

/** A page of calls. */
export interface VoiceCallListResult {
    readonly calls: readonly VoiceCallEntry[];
    /** Whether older calls follow. */
    readonly more: boolean;
}

/** Which lines of one call to read. */
export interface VoiceCallReadParams {
    readonly callId: string;
    /** Only lines after this `seq`. */
    readonly after?: number;
    readonly limit?: number;
}

/** A call and a page of its lines. */
export interface VoiceCallReadResult {
    readonly call: VoiceCallSummary;
    readonly lines: readonly VoiceCallLine[];
    /** Whether later lines follow. */
    readonly more: boolean;
}

/** One call as a document. */
export interface VoiceCallExportParams {
    readonly callId: string;
    readonly format: VoiceCallFormat;
    /** An IANA time zone for the times in the document. UTC when absent. */
    readonly timeZone?: string;
}

/** A complete document to save. */
export interface VoiceCallExportResult {
    readonly fileName: string;
    readonly mimeType: string;
    readonly content: string;
}

/** The call to delete for good. */
export interface VoiceCallDeleteParams {
    readonly callId: string;
}
