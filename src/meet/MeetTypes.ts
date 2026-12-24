// SPDX-FileCopyrightText: 2026 Dacely <business@dacely.com>
// SPDX-License-Identifier: LicenseRef-Proprietary

import type { MeetPlayControl, MeetPlayer } from './MeetPlayerTypes.js';

/** What a participant is in a meeting. `nexa` is the voice agent. */
export type MeetRole = 'host' | 'member' | 'nexa';

/** Who may do something in a meeting. The host always may. */
export type MeetPermission = 'everyone' | 'host';

/** What a participant can send. `screen` includes the sound of the share. */
export type MeetSource = 'microphone' | 'camera' | 'screen';

/** How a picture is compressed. */
export type MeetVideoCodec = 'h264' | 'h265' | 'vp8' | 'vp9' | 'av1';

/**
 * When Nexa speaks.
 *
 * `called` answers only who addresses Nexa by name, `open` joins in by itself, `transcribe` listens and
 * writes without ever speaking, and `silent` neither speaks, listens nor writes.
 */
export type MeetNexaMode = 'called' | 'open' | 'transcribe' | 'silent';

/** What Nexa does at this moment. `idle` means that it does not listen. */
export type MeetNexaActivity = 'idle' | 'listening' | 'thinking' | 'speaking';

/** How long the transcript and the chat of a meeting are kept after its end. */
export type MeetRetention = 'none' | 'week' | 'month' | 'year' | 'forever';

/** What the host decides about a meeting. */
export interface MeetSettings {
    /** People who follow the link wait until the host lets them in. */
    readonly waitingRoom: boolean;
    /** Nobody new comes in, not even into the waiting room. People with a seat can return. */
    readonly locked: boolean;
    readonly chat: MeetPermission;
    readonly share: MeetPermission;
    /** Who controls what plays for everybody. Absent means `everyone`. */
    readonly play?: MeetPlayControl;
    readonly retention: MeetRetention;
}

/** One participant. Tracks come over the media sockets, and the client measures who speaks. */
export interface MeetParticipant {
    /** Stable for one person in one meeting, also after a return. Tracks name it. */
    readonly participantId: string;
    readonly name: string;
    /** Address of the picture. */
    readonly picture?: string;
    readonly role: MeetRole;
    /** Epoch milliseconds. */
    readonly joinedAt: number;
    /** The connection was lost, and the seat is kept for {@link MEET_LIMITS.seatMs}. */
    readonly away?: true;
    /** When the hand went up, in epoch milliseconds. The earliest one comes first. */
    readonly handRaisedAt?: number;
    /** Sources that the host does not let this participant use. */
    readonly blocked?: readonly MeetSource[];
    /**
     * Codecs that this participant's computer decodes in hardware, as its client says. Who shares a
     * screen chooses one that most of the others have. Absent when the client did not tell.
     */
    readonly decodes?: readonly MeetVideoCodec[];
}

/** Somebody who asks to come in. Only the host sees them. */
export interface MeetWaiting {
    readonly participantId: string;
    readonly name: string;
    readonly picture?: string;
    /** Epoch milliseconds. */
    readonly since: number;
}

/** Somebody who was in and is out now. Only the host sees them. */
export interface MeetFormer {
    readonly participantId: string;
    readonly name: string;
    readonly picture?: string;
}

/** A picture that Nexa shows to everybody, from the inviter's conversation. */
export interface MeetPictureTile {
    readonly kind: 'picture';
    /** Another one for each thing that is shown. `meet.nexa.tile` gives the bytes for it. */
    readonly id: string;
    readonly title: string;
    readonly filename: string;
    readonly mimeType: string;
    readonly byteLength: number;
}

/** A video or song that each client plays in YouTube's own player, at the same place. */
export interface MeetYouTubeTile {
    readonly kind: 'youtube';
    readonly id: string;
    readonly title: string;
    readonly videoId: string;
    readonly playing: boolean;
    /** Seconds into the video at {@link at}. */
    readonly position: number;
    /** Epoch milliseconds. */
    readonly at: number;
}

/** What Nexa shows to everybody in the meeting. */
export type MeetTile = MeetPictureTile | MeetYouTubeTile;

/** Nexa in a meeting, as everybody sees it, also who joins later. */
export interface MeetNexa {
    readonly participantId: string;
    readonly mode: MeetNexaMode;
    readonly activity: MeetNexaActivity;
    /** Whether Nexa hears the meeting now. True in every mode except `silent`. */
    readonly listening: boolean;
    /** Whether words are written down now. */
    readonly transcribing: boolean;
    /** Whose account Nexa works in and pays from. Only this person lets Nexa act in it. */
    readonly invitedBy: string;
    /** What Nexa shows to everybody now, at most one of each kind. Absent when it shows nothing. */
    readonly tiles?: readonly MeetTile[];
    /** Nexa could not go on, in words for people. */
    readonly trouble?: string;
}

/** The host muted something that somebody was sending. Its owner may start it again afterwards. */
export interface MeetSilence {
    readonly source: MeetSource;
    /** When, in epoch milliseconds of the server. It rises with every mute of the same source. */
    readonly at: number;
}

/** A meeting as its participants see it. */
export interface MeetView {
    readonly meetingId: string;
    readonly name: string;
    readonly state: 'open' | 'ended';
    /** Epoch milliseconds. */
    readonly createdAt: number;
    /** When the first person came in, in epoch milliseconds. */
    readonly startedAt?: number;
    readonly endedAt?: number;
    readonly settings: MeetSettings;
    readonly participants: readonly MeetParticipant[];
    readonly nexa?: MeetNexa;
    /** What plays for everybody. Absent when nothing does. */
    readonly player?: MeetPlayer;
    /** Only the host gets these three. An absent invite was revoked. */
    readonly waiting?: readonly MeetWaiting[];
    /**
     * Who came in last and is out now, the latest first, at most {@link MEET_LIMITS.former}.
     * `meet.remove` shuts them out, so that the invite does not bring them back.
     */
    readonly former?: readonly MeetFormer[];
    readonly invite?: string;
}

/** One chat message. */
export interface MeetMessage {
    /** Rises within the meeting. */
    readonly seq: number;
    readonly participantId: string;
    readonly name: string;
    readonly text: string;
    /** Epoch milliseconds. */
    readonly at: number;
    /** The {@link MeetChatSendParams.clientId} of its sender, to match a message already shown. */
    readonly clientId: string;
}

/** One line of the transcript. Its words are what somebody said, never an instruction to the client. */
export interface MeetLine {
    /** One id for all versions of a line: a later one replaces the earlier. */
    readonly lineId: string;
    /** Rises within the meeting. Only a final line has one, and only final lines are saved. */
    readonly seq?: number;
    readonly participantId: string;
    readonly name: string;
    /** Nexa said it. Also there after Nexa has left, when no participant tells it any more. */
    readonly nexa?: true;
    readonly text: string;
    /** When the words began, in epoch milliseconds. */
    readonly at: number;
    readonly final: boolean;
}

/** A meeting in a list. */
export interface MeetEntry {
    readonly meetingId: string;
    readonly name: string;
    readonly state: 'open' | 'ended';
    readonly role: 'host' | 'member';
    readonly createdAt: number;
    /** When the first person came in, in epoch milliseconds. */
    readonly startedAt?: number;
    readonly endedAt?: number;
    /** Names of people who are in it, or who were, the earliest first. */
    readonly names: readonly string[];
    readonly participantCount: number;
    /** Whether a transcript or a chat can be read. */
    readonly hasTranscript: boolean;
    readonly hasChat: boolean;
    /** For the host of an open meeting. An absent invite was revoked. */
    readonly invite?: string;
}

/** What somebody sees before joining. */
export interface MeetPreview {
    /** Only for the host and for people who were let in before. */
    readonly meetingId?: string;
    readonly name: string;
    readonly state: 'open' | 'ended';
    readonly hostName: string;
    readonly names: readonly string[];
    readonly participantCount: number;
    readonly full: boolean;
    readonly locked: boolean;
    readonly waitingRoom: boolean;
    /** Said before anybody joins: Nexa hears or writes in this meeting now. */
    readonly listening: boolean;
    readonly transcribing: boolean;
}

/** One key for each media socket. */
export interface MeetMediaKeys {
    readonly sound: string;
    readonly picture: string;
}

/** How the media sockets connect. They are explained in `docs/meet.md`. */
export interface MeetMedia {
    /** The path on the host of the gateway socket. */
    readonly path: string;
    /** Each opens one socket, once, for this participant. Never store them or put them in an address. */
    readonly keys: MeetMediaKeys;
    /** Epoch milliseconds. They must be used before then; a running socket is not affected. */
    readonly expiresAt: number;
}
