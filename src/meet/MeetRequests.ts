// SPDX-FileCopyrightText: 2026 Dacely <business@dacely.com>
// SPDX-License-Identifier: LicenseRef-Proprietary

import type {
    MeetEntry,
    MeetLine,
    MeetVideoCodec,
    MeetMedia,
    MeetMessage,
    MeetNexaMode,
    MeetSettings,
    MeetSilence,
    MeetSource,
    MeetView,
} from './MeetTypes.js';
import type { VoiceCleaning } from '../voice/VoiceCompanionTypes.js';

/** Opens a meeting. The caller is its host and still has to join. */
export interface MeetCreateParams {
    readonly name: string;
    readonly settings?: Partial<MeetSettings>;
}

/** The caller's meetings, running ones first and then the newest. */
export interface MeetListParams {
    /** The `next` of the page before. */
    readonly after?: string;
    readonly limit?: number;
}

export interface MeetListResult {
    readonly meetings: readonly MeetEntry[];
    /** Absent on the last page. */
    readonly next?: string;
}

/**
 * Looks at a meeting without joining, with an invite, or with the id of a meeting the caller hosts or was
 * let into before.
 */
export interface MeetPreviewParams {
    readonly invite?: string;
    readonly meetingId?: string;
}

/**
 * Joins with an invite, or with the id of a meeting the caller created or was let into before.
 *
 * @remarks One account has one place in a meeting. Joining again from another window moves it there, and
 * the window before gets a `left` event with the reason `elsewhere`.
 */
export interface MeetJoinParams {
    readonly invite?: string;
    readonly meetingId?: string;
    /** The name to show. The account's name when absent. */
    readonly name?: string;
    /** For {@link MeetParticipant.decodes}. */
    readonly decodes?: readonly MeetVideoCodec[];
}

/** The caller is in. */
export interface MeetAdmitted {
    readonly state: 'in';
    readonly participantId: string;
    /** Proves the place on a return. Keep it in memory or in the session storage of the tab. */
    readonly seat: string;
    readonly media: MeetMedia;
    readonly meeting: MeetView;
    /**
     * What the host muted since the caller came in, the latest mute of each source.
     *
     * @remarks Stop a source whose mute is newer than the last one known here, because its `silenced`
     * event was lost with the connection. Absent when there is none, and always after a new join.
     */
    readonly silences?: readonly MeetSilence[];
    /** The latest messages, oldest first. */
    readonly messages: readonly MeetMessage[];
    /** The latest final lines, oldest first. */
    readonly lines: readonly MeetLine[];
    /** Every {@link MeetEventData} with a higher `sequence` is newer than this answer. */
    readonly sequence: number;
}

/** The host decides. An `admitted` or `refused` event follows on this connection. */
export interface MeetHeld {
    readonly state: 'waiting';
    readonly meetingId: string;
    readonly participantId: string;
    readonly seat: string;
    readonly name: string;
    readonly hostName: string;
}

/**
 * Why somebody cannot come in. `elsewhere`: the meeting runs on another gateway, so join it at the other
 * address with the same invite or id.
 */
export type MeetRefusal = 'refused' | 'removed' | 'full' | 'locked' | 'ended' | 'elsewhere';

export interface MeetRefused {
    readonly state: MeetRefusal;
}

/** The outcome of joining or returning. */
export type MeetJoinResult = MeetAdmitted | MeetHeld | MeetRefused;

/** Leaving on purpose. */
export interface MeetLeaveParams {
    readonly meetingId: string;
    /** The seat that `meet.join` gave to this window. It also counts after a lost connection. */
    readonly seat: string;
}

/**
 * Takes the place back on a new gateway connection, or asks for fresh media keys.
 *
 * @remarks The answer is a complete state, so nothing is replayed: drop what was shown and show it.
 */
export interface MeetResumeParams {
    readonly meetingId: string;
    readonly seat: string;
    /** As in {@link MeetJoinParams}. What was told before stays when absent. */
    readonly decodes?: readonly MeetVideoCodec[];
}

/** Names a meeting the caller is in, or was in. */
export interface MeetParams {
    readonly meetingId: string;
}

/** Changes what a meeting is called and what its settings are. Host only. */
export interface MeetUpdateParams {
    readonly meetingId: string;
    readonly name?: string;
    readonly settings?: Partial<MeetSettings>;
}

/** The invite of a meeting. Every one before it stopped working. */
export interface MeetInviteResult {
    readonly invite: string;
}

/** People who wait. Host only. */
export interface MeetWaitingParams {
    readonly meetingId: string;
    readonly participantIds: readonly string[];
}

/** One participant. Host only. */
export interface MeetParticipantParams {
    readonly meetingId: string;
    readonly participantId: string;
}

/**
 * Stops what a participant sends. Host only.
 *
 * @remarks With `block`, the participant cannot start it again until the host unblocks it. Without it, a
 * microphone is muted, and its owner can turn it on again. Nobody can turn on somebody else's source.
 */
export interface MeetSilenceParams {
    readonly meetingId: string;
    readonly participantId: string;
    readonly source: MeetSource;
    readonly block?: boolean;
}

/** Lets a participant use a blocked source again. Host only. */
export interface MeetUnblockParams {
    readonly meetingId: string;
    readonly participantId: string;
    readonly source: MeetSource;
}

/** Raises or lowers the caller's hand, or lowers somebody else's as the host. */
export interface MeetHandParams {
    readonly meetingId: string;
    readonly raised: boolean;
    readonly participantId?: string;
}

/**
 * Chooses how the caller's own microphone is cleaned before Nexa writes down what they say.
 *
 * @remarks The other people hear the microphone as it is. The choice holds until the caller leaves.
 */
export interface MeetCleanParams {
    readonly meetingId: string;
    readonly cleaning: VoiceCleaning;
}

/** What can be cleaned here. A wish for anything else changes nothing. */
export interface MeetCleaned {
    readonly offers: VoiceCleaning;
}

export interface MeetChatSendParams {
    readonly meetingId: string;
    readonly text: string;
    /** Made by the client. Sending the same one again changes nothing and returns the same message. */
    readonly clientId: string;
}

/**
 * Reads backwards from the newest.
 *
 * @remarks Whoever left reads only what was said until then, and never what came while they were out.
 */
export interface MeetPageParams {
    readonly meetingId: string;
    /** Only what has a lower `seq`. */
    readonly before?: number;
    readonly limit?: number;
}

export interface MeetChatPage {
    /** Oldest first. */
    readonly messages: readonly MeetMessage[];
    readonly more: boolean;
}

export interface MeetTranscriptPage {
    /** Oldest first, final lines only. */
    readonly lines: readonly MeetLine[];
    readonly more: boolean;
}

/**
 * Brings Nexa in, or changes its mode. Host only.
 *
 * @remarks Nexa works in the account of whoever invites it. A host who did not invite it can still make
 * it silent and send it away.
 */
export interface MeetNexaParams {
    readonly meetingId: string;
    readonly mode: MeetNexaMode;
}

/**
 * Shows a picture from the caller's own conversation to everybody.
 *
 * @remarks Only for whoever invited Nexa, on the connection that holds their place. It replaces the
 * picture before. `meet.nexa.clear` takes it away again.
 */
export interface MeetShowParams {
    readonly meetingId: string;
    readonly conversationId: string;
    /** The id of the delivered file. */
    readonly file: string;
}

/** The picture of a tile that is shown now. Anybody in the meeting. */
export interface MeetTileParams {
    readonly meetingId: string;
    readonly id: string;
}

/** Where the bytes of a tile are for a short time. */
export interface MeetTileFile {
    /** A path on this gateway that needs no other proof. Keep it out of logs and links. */
    readonly path: string;
    /** Epoch milliseconds. */
    readonly expiresAt: number;
}
