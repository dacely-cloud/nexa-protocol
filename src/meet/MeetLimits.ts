// SPDX-FileCopyrightText: 2026 Dacely <business@dacely.com>
// SPDX-License-Identifier: LicenseRef-Proprietary

/** Bounds that both sides of a meeting keep to. */
export const MEET_LIMITS = {
    /** People in one meeting, without Nexa. A deployment may allow fewer. */
    participants: 50,
    waiting: 100,
    /** People who are out again that the host sees. */
    former: 20,
    /** Shares at the same time in one meeting. */
    shares: 4,
    /** How long the place of a lost connection is kept. */
    seatMs: 120_000,
    /** How long a meeting without people stays open. */
    emptyMs: 300_000,
    nameCharacters: 60,
    meetingNameCharacters: 120,
    messageCharacters: 4_000,
    lineCharacters: 4_000,
    pageSize: 200,
    /** Tracks in the queue of a meeting, with those that played. */
    tracks: 100,
    /** Tracks of one person that are still to come. */
    ownTracks: 25,
    trackTitleCharacters: 200,
    /** The longest track, in seconds. */
    trackSeconds: 86_400,
    /** The level of a player that nobody changed. */
    usualLevel: 50,
    /** A player for everybody is never silent, because nobody would see why. It is paused instead. */
    lowestLevel: 5,
    /** Messages and lines that come with a place in the meeting. */
    joinedItems: 100,
} as const;

/** What is shown, which decides what gives way on a bad line. */
export type MeetShareContent = 'text' | 'motion';

/** Height of a shared picture. */
export type MeetShareHeight = 720 | 1080 | 1440 | 2160;

/** Frames per second of a shared picture. */
export type MeetShareRate = 5 | 15 | 30 | 60;

/** What somebody chose for a share. */
export interface MeetShareChoice {
    readonly height: MeetShareHeight;
    readonly rate: MeetShareRate;
    readonly content: MeetShareContent;
}
