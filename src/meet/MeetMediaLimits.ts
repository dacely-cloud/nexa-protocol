// SPDX-FileCopyrightText: 2026 Dacely <business@dacely.com>
// SPDX-License-Identifier: LicenseRef-Proprietary

/** Bounds of the media sockets of a meeting, which both sides keep to. */
export const MEET_MEDIA = {
    /** The path on the host of the gateway socket. */
    path: '/meet/media',
    /** Characters of one control message. */
    controlCharacters: 65_536,
    /** Bytes of one encoded sound packet. */
    soundBytes: 4_096,
    /** Bytes of one encoded picture, all parts together. */
    pictureBytes: 4_194_304,
    /** Bytes of one part of a picture, without its header. */
    partBytes: 65_536,
    layers: 3,
    /** How long a new socket has to say hello. */
    helloMs: 5_000,
    pingMs: 2_000,
    /** A socket that is silent for so long is closed. */
    silentMs: 15_000,
    /** A receiver confirms what arrived after so many bytes, and at least so often while it arrives. */
    confirmBytes: 65_536,
    confirmMs: 100,
    /** How long the tracks of a lost socket keep their ids. */
    keptMs: 20_000,
    /** The least time between two requests for a key frame of one track. */
    keyFrameMs: 500,
} as const;

/** Why the gateway closed a media socket, as its close code. */
export const MeetMediaClose = {
    /** It broke the contract. Do not come back in the same way. */
    Violation: 4400,
    /** The key is unknown, used or too old. `meet.resume` gives new ones. */
    Key: 4401,
    /** The person is not in the meeting any more. */
    Out: 4403,
    /** It was silent for too long. */
    Silent: 4408,
    /** Another socket of the same person took its lane. */
    Moved: 4409,
    /** There is no room for it now. Try again later. */
    Busy: 4429,
} as const;
export type MeetMediaClose = (typeof MeetMediaClose)[keyof typeof MeetMediaClose];
